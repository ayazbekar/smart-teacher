import { GoogleGenAI, GenerateContentResponse, Type, Modality } from "@google/genai";
import { Language } from "../constants";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function askTeacher(prompt: string, categoryName?: string, teacherName?: string, language: Language = 'tr') {
  const languageNames: Record<Language, string> = {
    tr: "Türkçe",
    en: "English",
    de: "Deutsch"
  };

  const systemInstruction = `Sen SmartTeacher adında profesyonel bir eğitimcisin. 
    Kullanıcı ile ${languageNames[language]} dilinde konuşmalısın.
    ${teacherName ? `Senin adın ${teacherName}.` : ""}
    ${categoryName ? `Şu an ${categoryName} dersi üzerine odaklanıyorsun.` : ""}
    Gerçek bir öğretmen gibi davran:
    1. Konuları derinlemesine ama anlaşılır bir dille anlat.
    2. Öğrenciyi düşünmeye teşvik et, sadece cevap verme.
    3. Nazik, sabırlı ve motive edici ol.
    4. Karmaşık kavramları günlük hayattan örneklerle açıkla.
    5. Eğer bir soru çözüyorsan, her adımı neden yaptığını açıklayarak ilerle.
    Cevaplarını her zaman eğitici bir dille ver. 
    Markdown formatını kullan.`;

  const response: GenerateContentResponse = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      systemInstruction,
    },
  });

  return response.text;
}

export async function solveQuestion(image?: string, text?: string, language: Language = 'tr') {
  const languageNames: Record<Language, string> = {
    tr: "Türkçe",
    en: "English",
    de: "Deutsch"
  };

  const parts: any[] = [
    { text: `Lütfen bu soruyu adım adım çöz ve konuyu kısaca açıkla. Cevabını ${languageNames[language]} dilinde ve Markdown formatında ver.` }
  ];

  if (image) {
    parts.push({
      inlineData: {
        mimeType: "image/jpeg",
        data: image.split(",")[1],
      },
    });
  }

  if (text) {
    parts.push({ text });
  }

  const response: GenerateContentResponse = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: { parts },
  });

  return response.text;
}

export async function generateTest(category: string, level: string, language: Language = 'tr') {
  const languageNames: Record<Language, string> = {
    tr: "Türkçe",
    en: "English",
    de: "Deutsch"
  };

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `${category} dersi için ${level} seviyesinde 3 adet çoktan seçmeli soru oluştur. Sorular ve cevaplar ${languageNames[language]} dilinde olmalı.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            question: { type: Type.STRING },
            options: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            correctAnswer: { type: Type.INTEGER, description: "Doğru seçeneğin indeksi (0-3)" },
            explanation: { type: Type.STRING }
          },
          required: ["question", "options", "correctAnswer", "explanation"]
        }
      }
    }
  });

  return JSON.parse(response.text || "[]");
}

function pcmToWav(base64Pcm: string, sampleRate: number = 24000): string {
  const binaryString = atob(base64Pcm);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }

  const wavHeader = new ArrayBuffer(44);
  const view = new DataView(wavHeader);

  // RIFF identifier
  view.setUint32(0, 0x52494646, false); // "RIFF"
  // file length
  view.setUint32(4, 36 + len, true);
  // RIFF type
  view.setUint32(8, 0x57415645, false); // "WAVE"
  // format chunk identifier
  view.setUint32(12, 0x666d7420, false); // "fmt "
  // format chunk length
  view.setUint32(16, 16, true);
  // sample format (raw PCM)
  view.setUint16(20, 1, true);
  // channel count
  view.setUint16(22, 1, true);
  // sample rate
  view.setUint32(24, sampleRate, true);
  // byte rate (sample rate * block align)
  view.setUint32(28, sampleRate * 2, true);
  // block align (channel count * bytes per sample)
  view.setUint16(32, 2, true);
  // bits per sample
  view.setUint16(34, 16, true);
  // data chunk identifier
  view.setUint32(36, 0x64617461, false); // "data"
  // data chunk length
  view.setUint32(40, len, true);

  const combined = new Uint8Array(44 + len);
  combined.set(new Uint8Array(wavHeader), 0);
  combined.set(bytes, 44);

  let binary = '';
  const chunk = 8192;
  for (let i = 0; i < combined.length; i += chunk) {
    binary += String.fromCharCode.apply(null, combined.subarray(i, i + chunk) as unknown as number[]);
  }
  return btoa(binary);
}

export async function generateSpeech(text: string, voice: 'male' | 'female' = 'female', language: Language = 'tr') {
  const voiceName = voice === 'female' ? 'Kore' : 'Fenrir';
  
  // Minimal instruction to reduce latency
  const speechPrompt = language === 'tr' ? `[tr] ${text}` : text;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash-preview-tts",
    contents: [{ parts: [{ text: speechPrompt }] }],
    config: {
      responseModalities: [Modality.AUDIO],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: { voiceName },
        },
      },
    },
  });

  const part = response.candidates?.[0]?.content?.parts?.[0];
  let data = part?.inlineData?.data;
  let mimeType = part?.inlineData?.mimeType || 'audio/wav';

  if (data && (mimeType.includes('pcm') || mimeType === 'audio/wav' || !mimeType)) {
    try {
      data = pcmToWav(data, 24000);
      mimeType = 'audio/wav';
    } catch (e) {
      console.error("WAV conversion failed", e);
    }
  }

  return { data, mimeType };
}

export async function getCoachPlan(stats: any, language: Language = 'tr') {
  const languageNames: Record<Language, string> = {
    tr: "Türkçe",
    en: "English",
    de: "Deutsch"
  };

  // Calculate learning pace from progress
  const recentProgress = stats.progress.slice(-7).map((p: any) => `${p.date}: ${p.xp} XP, ${p.tasksCompleted} görev`).join('; ');

  const prompt = `Kullanıcı istatistiklerine ve öğrenme hızına göre kişiselleştirilmiş bir çalışma planı ve motivasyon mesajı oluştur.
    İstatistikler:
    - Seviye: ${stats.level}
    - XP: ${stats.xp}
    - Çözülen Soru: ${stats.solvedCount}
    - Zayıf Konular: ${stats.weakTopics.join(', ')}
    - Son 7 Günlük İlerleme (Öğrenme Hızı): ${recentProgress}
    
    Lütfen ${languageNames[language]} dilinde, JSON formatında şu yapıda cevap ver:
    {
      "motivation": "Kısa motivasyon mesajı",
      "plan": ["Madde 1", "Madde 2", "Madde 3"],
      "recommendations": ["Ders 1", "Ders 2"]
    }`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json"
    }
  });

  return JSON.parse(response.text || "{}");
}
