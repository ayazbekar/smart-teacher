import React, { useState, useRef, useEffect } from 'react';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  RotateCw, 
  Volume2, 
  VolumeX,
  Gauge,
  Loader2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../utils';
import { generateSpeech } from '../services/geminiService';
import { Language } from '../constants';

interface AudioPlayerProps {
  text: string;
  voice: 'male' | 'female';
  lang: Language;
  className?: string;
}

export const AudioPlayer: React.FC<AudioPlayerProps> = ({ text, voice, lang, className }) => {
  const [loading, setLoading] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [showSpeedMenu, setShowSpeedMenu] = useState(false);
  const [progress, setProgress] = useState(0);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const speeds = [0.5, 1, 2];

  useEffect(() => {
    // Reset audio when text or voice changes
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
    setIsPlaying(false);
    setProgress(0);
    if (audioUrl) URL.revokeObjectURL(audioUrl);
    setAudioUrl(null);
  }, [text, voice, lang]);

  useEffect(() => {
    const updateProgress = () => {
      if (audioRef.current) {
        const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
        setProgress(p || 0);
      }
    };

    const interval = setInterval(updateProgress, 100);
    return () => {
      clearInterval(interval);
      if (audioUrl) URL.revokeObjectURL(audioUrl);
    };
  }, [audioUrl]);

  const initAudio = async () => {
    setLoading(true);
    try {
      const cleanText = text.replace(/[#*`]/g, '').trim();
      const { data, mimeType } = await generateSpeech(cleanText, voice, lang);
      
      if (data) {
        const byteCharacters = atob(data);
        const byteNumbers = new Array(byteCharacters.length);
        for (let i = 0; i < byteCharacters.length; i++) {
          byteNumbers[i] = byteCharacters.charCodeAt(i);
        }
        const byteArray = new Uint8Array(byteNumbers);
        const blob = new Blob([byteArray], { type: mimeType });
        const url = URL.createObjectURL(blob);
        
        setAudioUrl(url);
        const audio = new Audio(url);
        audioRef.current = audio;
        audio.playbackRate = playbackRate;
        
        audio.onended = () => {
          setIsPlaying(false);
          setProgress(0);
        };
        audio.onplay = () => setIsPlaying(true);
        audio.onpause = () => setIsPlaying(false);
        
        await audio.play();
        setIsPlaying(true);
      }
    } catch (error) {
      console.error("Audio generation failed:", error);
    } finally {
      setLoading(false);
    }
  };

  const togglePlay = async () => {
    if (!audioRef.current) {
      await initAudio();
      return;
    }

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      await audioRef.current.play();
    }
  };

  const skip = (seconds: number) => {
    if (audioRef.current) {
      audioRef.current.currentTime += seconds;
    }
  };

  const changeSpeed = (speed: number) => {
    setPlaybackRate(speed);
    if (audioRef.current) {
      audioRef.current.playbackRate = speed;
    }
    setShowSpeedMenu(false);
  };

  return (
    <div className={cn("bg-slate-50 rounded-2xl p-3 border border-slate-100 shadow-sm", className)}>
      <div className="flex items-center justify-between gap-2">
        {/* Main Controls */}
        <div className="flex items-center gap-1">
          <button 
            onClick={() => skip(-10)}
            disabled={!audioRef.current || loading}
            className="p-2 text-slate-500 hover:text-blue-600 disabled:opacity-30 transition-colors"
            title="10s Geri"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          <button 
            onClick={togglePlay}
            disabled={loading}
            className={cn(
              "w-10 h-10 rounded-full flex items-center justify-center transition-all shadow-sm",
              isPlaying ? "bg-rose-500 text-white" : "bg-blue-600 text-white"
            )}
          >
            {loading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : isPlaying ? (
              <Pause className="w-5 h-5 fill-current" />
            ) : (
              <Play className="w-5 h-5 fill-current ml-0.5" />
            )}
          </button>

          <button 
            onClick={() => skip(10)}
            disabled={!audioRef.current || loading}
            className="p-2 text-slate-500 hover:text-blue-600 disabled:opacity-30 transition-colors"
            title="10s İleri"
          >
            <RotateCw className="w-4 h-4" />
          </button>
        </div>

        {/* Speed Selector */}
        <div className="relative">
          <button 
            onClick={() => setShowSpeedMenu(!showSpeedMenu)}
            className="flex items-center gap-1 px-2 py-1 rounded-lg bg-white border border-slate-200 text-[10px] font-bold text-slate-600 hover:border-blue-300 transition-all"
          >
            <Gauge className="w-3 h-3" />
            {playbackRate}x
          </button>

          <AnimatePresence>
            {showSpeedMenu && (
              <motion.div 
                initial={{ opacity: 0, y: 10, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.9 }}
                className="absolute bottom-full right-0 mb-2 bg-white border border-slate-100 rounded-xl shadow-xl z-20 overflow-hidden min-w-[80px]"
              >
                {speeds.map((s) => (
                  <button
                    key={s}
                    onClick={() => changeSpeed(s)}
                    className={cn(
                      "w-full px-4 py-2 text-left text-[10px] font-bold hover:bg-slate-50 transition-colors",
                      playbackRate === s ? "text-[#1e3a8a] bg-[#f0f4f8]" : "text-slate-600"
                    )}
                  >
                    {s}x {s === 1 ? '(Normal)' : s < 1 ? '(Yavaş)' : '(Hızlı)'}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
      
      {/* Progress Bar */}
      {audioRef.current && (
        <div className="mt-2 h-1 bg-slate-200 rounded-full overflow-hidden">
          <div 
            className="h-full bg-blue-500 transition-all duration-100 ease-linear"
            style={{ width: `${progress}%` }}
          />
        </div>
      )}
    </div>
  );
};
