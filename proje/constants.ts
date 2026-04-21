import { LucideIcon, Calculator, Atom, FlaskConical, Microscope, Languages, BookOpen, Code, BarChart3 } from 'lucide-react';

export type Language = 'tr' | 'en' | 'de';

export interface Translation {
  welcome: string;
  subtitle: string;
  streak: string;
  level: string;
  xp: string;
  weeklyProgress: string;
  dailyTasks: string;
  seeAll: string;
  lessons: string;
  aiTeacher: string;
  questionSolver: string;
  profile: string;
  solveQuestion: string;
  uploadPhoto: string;
  writeQuestion: string;
  solving: string;
  newQuestion: string;
  achievements: string;
  stats: string;
  solvedQuestions: string;
  studyTime: string;
  accuracy: string;
  selectLanguage: string;
  startLearning: string;
  online: string;
  testYourself: string;
  back: string;
  send: string;
  placeholder: string;
  leaderboard: string;
  rank: string;
  points: string;
  topStudents: string;
  voiceSettings: string;
  maleVoice: string;
  femaleVoice: string;
  listen: string;
  testAnalysis: string;
  explanation: string;
  wrongAnswer: string;
  correctAnswer: string;
  difficulty: string;
  easy: string;
  medium: string;
  hard: string;
  takeTest: string;
  learningCoach: string;
  studyPlan: string;
  recommendedLessons: string;
  weakTopics: string;
  social: string;
  friends: string;
  school: string;
  global: string;
  addFriend: string;
  challenge: string;
  groups: string;
  notifications: string;
  dailyGoals: string;
  coachMessage: string;
}

export const TRANSLATIONS: Record<Language, Translation> = {
  tr: {
    welcome: "Merhaba, Ayaz! 👋",
    subtitle: "Bugün yeni bir şeyler öğrenmeye hazır mısın?",
    streak: "Günlük Seri",
    level: "Seviye",
    xp: "XP",
    weeklyProgress: "Haftalık İlerleme",
    dailyTasks: "Günlük Görevler",
    seeAll: "Hepsini Gör",
    lessons: "Dersler",
    aiTeacher: "Özel Eğitmen",
    questionSolver: "Soru Analizi",
    profile: "Hesabım",
    solveQuestion: "Analiz Et",
    uploadPhoto: "Görsel Yükle",
    writeQuestion: "Veya soruyu buraya yazın...",
    solving: "Analiz ediliyor...",
    newQuestion: "Yeni Analiz",
    achievements: "Başarılar",
    stats: "Performans",
    solvedQuestions: "Tamamlanan Analizler",
    studyTime: "Odaklanma Süresi",
    accuracy: "Başarı Oranı",
    selectLanguage: "Dil Seçimi",
    startLearning: "Eğitime Başla",
    online: "Müsait",
    testYourself: "Kendini Sına",
    back: "Geri",
    send: "Gönder",
    placeholder: "Sorunuzu buraya yazın...",
    leaderboard: "Akademi Sıralaması",
    rank: "Sıra",
    points: "Puan",
    topStudents: "Öne Çıkan Öğrenciler",
    voiceSettings: "Ses Tercihleri",
    maleVoice: "Bay Öğretmen",
    femaleVoice: "Bayan Öğretmen",
    listen: "Dinle",
    testAnalysis: "Akademik Analiz",
    explanation: "Konu Anlatımı",
    wrongAnswer: "Geliştirilmeli",
    correctAnswer: "Mükemmel",
    difficulty: "Seviye",
    easy: "Temel",
    medium: "Orta",
    hard: "İleri",
    takeTest: "Sınava Gir",
    learningCoach: "Eğitim Danışmanı",
    studyPlan: "Akademik Plan",
    recommendedLessons: "Önerilen Çalışmalar",
    weakTopics: "Gelişim Alanları",
    social: "Akademi",
    friends: "Meslektaşlar",
    school: "Kampüs",
    global: "Global",
    addFriend: "Kişi Ekle",
    challenge: "Düelloya Davet Et",
    groups: "Kulüpler",
    notifications: "Bildirimler",
    dailyGoals: "Günlük Hedefler",
    coachMessage: "Danışman Notu"
  },
  en: {
    welcome: "Hello, Ayaz! 👋",
    subtitle: "Ready to learn something new today?",
    streak: "Day Streak",
    level: "Level",
    xp: "XP",
    weeklyProgress: "Weekly Progress",
    dailyTasks: "Daily Tasks",
    seeAll: "See All",
    lessons: "Lessons",
    aiTeacher: "AI Teacher",
    questionSolver: "Question Solver",
    profile: "Profile",
    solveQuestion: "Solve Question",
    uploadPhoto: "Upload Photo",
    writeQuestion: "Or write the question here...",
    solving: "Solving...",
    newQuestion: "New Question",
    achievements: "Achievements",
    stats: "Statistics",
    solvedQuestions: "Solved Questions",
    studyTime: "Study Time",
    accuracy: "Accuracy Rate",
    selectLanguage: "Select Language",
    startLearning: "Start Learning",
    online: "Online",
    testYourself: "Take Test",
    back: "Back",
    send: "Send",
    placeholder: "Write your question here...",
    leaderboard: "Leaderboard",
    rank: "Rank",
    points: "Points",
    topStudents: "Top Students",
    voiceSettings: "Voice Settings",
    maleVoice: "Male Teacher",
    femaleVoice: "Female Teacher",
    listen: "Listen",
    testAnalysis: "Test Analysis",
    explanation: "Explanation",
    wrongAnswer: "Wrong Answer",
    correctAnswer: "Correct Answer",
    difficulty: "Difficulty",
    easy: "Easy",
    medium: "Medium",
    hard: "Hard",
    takeTest: "Take Test",
    learningCoach: "Learning Coach",
    studyPlan: "Study Plan",
    recommendedLessons: "Recommended Lessons",
    weakTopics: "Weak Topics",
    social: "Social",
    friends: "Friends",
    school: "School",
    global: "Global",
    addFriend: "Add Friend",
    challenge: "Challenge",
    groups: "Groups",
    notifications: "Notifications",
    dailyGoals: "Daily Goals",
    coachMessage: "Coach Message"
  },
  de: {
    welcome: "Hallo, Ayaz! 👋",
    subtitle: "Bereit, heute etwas Neues zu lernen?",
    streak: "Tages-Serie",
    level: "Level",
    xp: "XP",
    weeklyProgress: "Wöchentlicher Fortschritt",
    dailyTasks: "Tägliche Aufgaben",
    seeAll: "Alle ansehen",
    lessons: "Lektionen",
    aiTeacher: "KI-Lehrer",
    questionSolver: "Fragenlöser",
    profile: "Profil",
    solveQuestion: "Frage lösen",
    uploadPhoto: "Foto hochladen",
    writeQuestion: "Oder schreibe die Frage hier...",
    solving: "Lösen...",
    newQuestion: "Neue Frage",
    achievements: "Erfolge",
    stats: "Statistiken",
    solvedQuestions: "Gelöste Fragen",
    studyTime: "Lernzeit",
    accuracy: "Genauigkeitsrate",
    selectLanguage: "Sprache wählen",
    startLearning: "Lernen starten",
    online: "Online",
    testYourself: "Test machen",
    back: "Zurück",
    send: "Senden",
    placeholder: "Schreibe deine Frage hier...",
    leaderboard: "Bestenliste",
    rank: "Rang",
    points: "Punkte",
    topStudents: "Top-Studenten",
    voiceSettings: "Stimmeinstellungen",
    maleVoice: "Männlicher Lehrer",
    femaleVoice: "Weibliche Lehrerin",
    listen: "Hören",
    testAnalysis: "Testanalyse",
    explanation: "Erklärung",
    wrongAnswer: "Falsche Antwort",
    correctAnswer: "Richtige Antwort",
    difficulty: "Schwierigkeit",
    easy: "Einfach",
    medium: "Mittel",
    hard: "Schwer",
    takeTest: "Test machen",
    learningCoach: "Lerncoach",
    studyPlan: "Studienplan",
    recommendedLessons: "Empfohlene Lektionen",
    weakTopics: "Schwache Themen",
    social: "Sozial",
    friends: "Freunde",
    school: "Schule",
    global: "Global",
    addFriend: "Freund hinzufügen",
    challenge: "Herausforderung",
    groups: "Gruppen",
    notifications: "Benachrichtigungen",
    dailyGoals: "Tägliche Ziele",
    coachMessage: "Coach-Nachricht"
  }
};

export interface Teacher {
  name: string;
  avatar: string;
  description: Record<Language, string>;
}

export interface LessonCategory {
  id: string;
  name: Record<Language, string>;
  icon: LucideIcon;
  color: string;
  teacher: Teacher;
}

export const CATEGORIES: LessonCategory[] = [
  { 
    id: 'math', 
    name: { tr: 'Matematik', en: 'Mathematics', de: 'Mathematik' }, 
    icon: Calculator, 
    color: 'bg-blue-500',
    teacher: {
      name: 'Dr. Ada',
      avatar: '👩‍🔬',
      description: {
        tr: 'Matematik ve mantık uzmanı.',
        en: 'Expert in mathematics and logic.',
        de: 'Expertin für Mathematik und Logik.'
      }
    }
  },
  { 
    id: 'physics', 
    name: { tr: 'Fizik', en: 'Physics', de: 'Physik' }, 
    icon: Atom, 
    color: 'bg-indigo-500',
    teacher: {
      name: 'Prof. Newton',
      avatar: '👨‍🏫',
      description: {
        tr: 'Evrenin yasalarını keşfetmene yardımcı olur.',
        en: 'Helps you discover the laws of the universe.',
        de: 'Hilft dir, die Gesetze des Universums zu entdecken.'
      }
    }
  },
  { 
    id: 'chemistry', 
    name: { tr: 'Kimya', en: 'Chemistry', de: 'Chemie' }, 
    icon: FlaskConical, 
    color: 'bg-pink-500',
    teacher: {
      name: 'Dr. Curie',
      avatar: '👩‍🔬',
      description: {
        tr: 'Moleküllerin ve tepkimelerin dünyası.',
        en: 'World of molecules and reactions.',
        de: 'Welt der Moleküle und Reaktionen.'
      }
    }
  },
  { 
    id: 'biology', 
    name: { tr: 'Biyoloji', en: 'Biology', de: 'Biologie' }, 
    icon: Microscope, 
    color: 'bg-emerald-500',
    teacher: {
      name: 'BioMaster',
      avatar: '🌿',
      description: {
        tr: 'Yaşamın sırlarını çözer.',
        en: 'Unlocks the secrets of life.',
        de: 'Entschlüsselt die Geheimnisse des Lebens.'
      }
    }
  },
  { 
    id: 'programming', 
    name: { tr: 'Programlama', en: 'Programming', de: 'Programmierung' }, 
    icon: Code, 
    color: 'bg-slate-800',
    teacher: {
      name: 'CodeMaster',
      avatar: '💻',
      description: {
        tr: 'Kod yazmanın ve algoritmaların ustası.',
        en: 'Master of coding and algorithms.',
        de: 'Meister des Codierens und der Algorithmen.'
      }
    }
  }
];

export interface UserStats {
  xp: number;
  level: number;
  streak: number;
  lastActive: string;
  achievements: Achievement[];
  progress: DailyProgress[];
  solvedCount: number;
  voice: 'male' | 'female';
  weakTopics: string[];
  dailyGoals: DailyGoal[];
  friends: Friend[];
  groups: Group[];
  notifications: AppNotification[];
}

export interface DailyGoal {
  id: string;
  title: Record<Language, string>;
  xp: number;
  completed: boolean;
}

export interface Friend {
  id: string;
  name: string;
  xp: number;
  level: number;
  avatar: string;
}

export interface Group {
  id: string;
  name: string;
  members: number;
  icon: string;
}

export interface AppNotification {
  id: string;
  message: Record<Language, string>;
  type: 'social' | 'coach' | 'achievement';
  timestamp: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlockedAt?: string;
}

export interface DailyProgress {
  date: string;
  xp: number;
  tasksCompleted: number;
}

export const INITIAL_STATS: UserStats = {
  xp: 1250,
  level: 5,
  streak: 7,
  solvedCount: 142,
  lastActive: new Date().toISOString(),
  voice: 'female',
  weakTopics: ['Trigonometri', 'Hücre Bölünmesi', 'Algoritmalar'],
  dailyGoals: [
    { id: '1', title: { tr: '5 Matematik Sorusu Çöz', en: 'Solve 5 Math Questions', de: 'Löse 5 Mathe-Fragen' }, xp: 50, completed: false },
    { id: '2', title: { tr: 'Bir Test Bitir', en: 'Finish a Test', de: 'Beende einen Test' }, xp: 100, completed: false },
  ],
  friends: [
    { id: 'f1', name: 'Elif Y.', xp: 14200, level: 14, avatar: '👩‍🎓' },
    { id: 'f2', name: 'Mert K.', xp: 12100, level: 12, avatar: '👨‍🎓' },
  ],
  groups: [
    { id: 'g1', name: 'YKS 2024 Tayfa', members: 124, icon: '📚' },
    { id: 'g2', name: 'Kodlama Atölyesi', members: 45, icon: '💻' },
  ],
  notifications: [
    { id: 'n1', message: { tr: 'Elif seni matematik testinde geçti!', en: 'Elif passed you in math test!', de: 'Elif hat dich im Mathe-Test überholt!' }, type: 'social', timestamp: new Date().toISOString() },
  ],
  achievements: [
    { id: '1', title: 'Hızlı Başlangıç', description: 'İlk dersini tamamla', icon: '🚀', unlockedAt: '2024-03-01' },
    { id: '2', title: 'Gece Kuşu', description: 'Gece 12\'den sonra ders çalış', icon: '🦉', unlockedAt: '2024-03-05' },
    { id: 'level10', title: 'On Numara', description: '10. seviyeye ulaş', icon: '🔟' },
    { id: 'solver50', title: 'Soru Canavarı', description: '50 soru çöz', icon: '👾' },
    { id: 'streak7', title: 'Haftalık Seri', description: '7 günlük seri yap', icon: '🔥', unlockedAt: '2024-03-07' },
    { id: 'test5', title: 'Test Ustası', description: '5 test bitir', icon: '🏆' },
  ],
  progress: [
    { date: 'Pzt', xp: 120, tasksCompleted: 3 },
    { date: 'Sal', xp: 250, tasksCompleted: 5 },
    { date: 'Çar', xp: 180, tasksCompleted: 4 },
    { date: 'Per', xp: 300, tasksCompleted: 6 },
    { date: 'Cum', xp: 220, tasksCompleted: 4 },
    { date: 'Cmt', xp: 150, tasksCompleted: 3 },
    { date: 'Paz', xp: 280, tasksCompleted: 5 },
  ]
};
