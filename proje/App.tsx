import React, { useState, useEffect, useRef } from 'react';
import { 
  Home, 
  MessageSquare, 
  Camera, 
  User, 
  Flame, 
  Trophy, 
  ChevronRight, 
  Plus, 
  Send, 
  Image as ImageIcon,
  CheckCircle2,
  Clock,
  Zap,
  ArrowLeft,
  Search,
  BookOpen,
  BarChart3,
  Medal,
  Star,
  Volume2,
  VolumeX,
  Settings,
  Users,
  Target,
  Bell,
  BrainCircuit,
  Award,
  TrendingUp,
  RefreshCw
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import ReactMarkdown from 'react-markdown';
import { CATEGORIES, INITIAL_STATS, UserStats, LessonCategory, Language, TRANSLATIONS, Translation, AppNotification, Achievement } from './constants';
import { cn } from './utils';
import { askTeacher, solveQuestion, generateTest, generateSpeech, getCoachPlan } from './services/geminiService';
import { AudioPlayer } from './components/AudioPlayer';

// --- Components ---

const SplashScreen = ({ onComplete }: { onComplete: () => void }) => (
  <motion.div 
    initial={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.8 }}
    className="fixed inset-0 z-[200] bg-gradient-to-br from-blue-600 via-indigo-700 to-purple-800 flex flex-col items-center justify-between p-12 text-center overflow-hidden"
  >
    {/* Decorative background elements */}
    <div className="absolute top-[-10%] left-[-10%] w-64 h-64 bg-white/10 rounded-full blur-3xl animate-pulse" />
    <div className="absolute bottom-[-10%] right-[-10%] w-80 h-80 bg-purple-400/20 rounded-full blur-3xl animate-pulse" />

    <div className="flex-1 flex flex-col items-center justify-center space-y-8">
      <motion.div 
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="w-32 h-32 bg-white rounded-[40px] flex items-center justify-center shadow-2xl shadow-blue-900/50 relative"
      >
        <BookOpen className="w-16 h-16 text-blue-600" />
        <motion.div 
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute inset-0 bg-white/40 rounded-[40px] -z-10"
        />
      </motion.div>
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="space-y-3"
      >
        <h1 className="text-4xl font-black text-white italic tracking-tighter">SmartTeacher</h1>
        <p className="text-blue-100 font-bold text-sm uppercase tracking-[0.3em] opacity-80">
          Yapay Zekâ Destekli Kişisel Öğretmen
        </p>
      </motion.div>
    </div>

    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.2, duration: 1 }}
      className="w-full max-w-sm space-y-6 pb-8"
    >
      <div className="h-px bg-white/20 w-full" />
      <div className="grid gap-4 text-left">
        <div className="space-y-1">
          <p className="text-[10px] font-black text-blue-200 uppercase tracking-widest">Vizyon</p>
          <p className="text-xs text-white/90 font-medium">Herkes için erişilebilir yapay zekâ öğretmeni sunmak.</p>
        </div>
        <div className="space-y-1">
          <p className="text-[10px] font-black text-blue-200 uppercase tracking-widest">Misyon</p>
          <p className="text-xs text-white/90 font-medium">Öğrencilerin daha hızlı, daha akıllı ve daha eğlenceli öğrenmesini sağlamak.</p>
        </div>
        <div className="space-y-1">
          <p className="text-[10px] font-black text-blue-200 uppercase tracking-widest">Amacımız</p>
          <p className="text-xs text-white/90 font-medium">Her öğrencinin potansiyeline ulaşmasına yardımcı olmak.</p>
        </div>
      </div>
    </motion.div>
  </motion.div>
);

const LanguageSelector = ({ onSelect }: { onSelect: (lang: Language) => void }) => (
  <div className="fixed inset-0 z-[100] bg-white flex flex-col items-center justify-center p-6 text-center">
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8 w-full max-w-xs"
    >
      <div className="w-20 h-20 bg-blue-600 rounded-3xl flex items-center justify-center mx-auto shadow-xl shadow-blue-200">
        <BookOpen className="w-10 h-10 text-white" />
      </div>
      <div>
        <h1 className="text-3xl font-bold text-slate-900">SmartTeacher</h1>
        <p className="text-slate-500 mt-2">Choose your language to start</p>
      </div>
      <div className="grid gap-3">
        {[
          { id: 'tr', label: 'Türkçe', flag: '🇹🇷' },
          { id: 'en', label: 'English', flag: '🇺🇸' },
          { id: 'de', label: 'Deutsch', flag: '🇩🇪' },
        ].map((lang) => (
          <button
            key={lang.id}
            onClick={() => onSelect(lang.id as Language)}
            className="flex items-center justify-between p-4 bg-slate-50 hover:bg-blue-50 border border-slate-100 hover:border-blue-200 rounded-2xl transition-all group"
          >
            <span className="text-2xl">{lang.flag}</span>
            <span className="font-bold text-slate-700 group-hover:text-blue-700">{lang.label}</span>
            <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-blue-400" />
          </button>
        ))}
      </div>
    </motion.div>
  </div>
);

const ProgressBar = ({ value, max, className }: { value: number; max: number; className?: string }) => (
  <div className={cn("h-2 w-full bg-slate-100 rounded-full overflow-hidden", className)}>
    <motion.div 
      initial={{ width: 0 }}
      animate={{ width: `${(value / max) * 100}%` }}
      className="h-full bg-blue-500 rounded-full"
    />
  </div>
);

const Card = ({ children, className, onClick }: { children: React.ReactNode; className?: string; onClick?: () => void }) => (
  <div 
    onClick={onClick}
    className={cn("bg-white rounded-2xl p-4 shadow-sm border border-slate-100", className)}
  >
    {children}
  </div>
);

// --- Pages ---

const Dashboard = ({ stats, onCategorySelect, lang, onNavigate }: { stats: UserStats; onCategorySelect: (cat: LessonCategory) => void; lang: Language; onNavigate: (tab: any) => void }) => {
  const t = TRANSLATIONS[lang];
  const nextLevelXp = stats.level * 1000;
  const progressPercent = (stats.xp / nextLevelXp) * 100;
  const [coachData, setCoachData] = useState<any>(null);

  const completedGoalsCount = stats.dailyGoals.filter(g => g.completed).length;
  const totalGoalsCount = stats.dailyGoals.length;
  const nextAchievement = stats.achievements.find(a => !a.unlockedAt);

  useEffect(() => {
    const fetchCoach = async () => {
      try {
        const data = await getCoachPlan(stats, lang);
        setCoachData(data);
      } catch (e) {
        console.error(e);
      }
    };
    fetchCoach();
  }, [lang]);

  return (
    <div className="pb-24 space-y-6">
      {/* Header */}
      <div className="bg-white p-6 rounded-b-[40px] shadow-sm border-b border-slate-100">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center border-2 border-white shadow-sm overflow-hidden">
                <User className="w-8 h-8 text-blue-600" />
              </div>
              <motion.div 
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute -bottom-1 -right-1 bg-blue-600 text-white w-6 h-6 rounded-lg flex items-center justify-center border-2 border-white font-black text-[10px]"
              >
                {stats.level}
              </motion.div>
            </div>
            <div>
              <h1 className="text-lg font-black text-slate-900 tracking-tight">Ayaz Bekar</h1>
              <div className="flex items-center gap-1">
                <Medal className="w-3 h-3 text-yellow-500" />
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Altın Lig</span>
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            <button 
              onClick={() => onNavigate('social')}
              className="relative p-2.5 bg-slate-50 rounded-xl border border-slate-100 text-slate-400 hover:text-blue-600 transition-colors"
            >
              <Bell className="w-5 h-5" />
              {stats.notifications?.length > 0 && (
                <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-white" />
              )}
            </button>
            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="bg-orange-50 px-4 py-2 rounded-2xl flex items-center gap-2 border border-orange-100 shadow-sm"
            >
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Flame className="w-5 h-5 text-orange-500 fill-orange-500" />
              </motion.div>
              <span className="text-base font-black text-orange-700">{stats.streak}</span>
            </motion.div>
          </div>
        </div>

        {/* Progress Card */}
        <Card className="bg-slate-900 text-white border-none p-6 shadow-2xl shadow-blue-900/20 relative overflow-hidden group">
          <div className="absolute -right-10 -top-10 w-40 h-40 bg-blue-600/20 rounded-full blur-3xl group-hover:bg-blue-600/30 transition-colors" />
          <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-purple-600/20 rounded-full blur-3xl group-hover:bg-purple-600/30 transition-colors" />
          
          <div className="flex justify-between items-end mb-6 relative z-10">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 bg-blue-600 rounded-md text-[9px] font-black uppercase tracking-widest">PRO</span>
                <p className="text-blue-200 text-[10px] font-bold uppercase tracking-[0.2em]">{t.level} {stats.level}</p>
              </div>
              <h3 className="text-3xl font-black italic tracking-tighter">
                {stats.xp} 
                <span className="text-sm font-bold text-slate-500 ml-2">/ {nextLevelXp} {t.xp}</span>
              </h3>
            </div>
            <div className="text-right">
              <p className="text-[10px] font-black text-blue-400 uppercase tracking-widest mb-1">SIRALAMA</p>
              <p className="text-xl font-black italic">#124</p>
            </div>
          </div>

          <div className="space-y-3 relative z-10">
            <div className="h-4 bg-white/5 rounded-full overflow-hidden p-1 border border-white/10">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${progressPercent}%` }}
                className="h-full bg-gradient-to-r from-blue-500 via-indigo-400 to-cyan-300 rounded-full shadow-[0_0_20px_rgba(59,130,246,0.5)] relative"
              >
                <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.3)_50%,transparent_100%)] animate-[shimmer_2s_infinite]" />
              </motion.div>
            </div>
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-1.5">
                <Zap className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                <p className="text-[10px] text-blue-100 font-bold uppercase tracking-wider">
                  {lang === 'tr' ? `${nextLevelXp - stats.xp} XP sonra Seviye ${stats.level + 1}` : `${nextLevelXp - stats.xp} XP to Level ${stats.level + 1}`}
                </p>
              </div>
              <p className="text-[10px] text-white font-black">
                %{Math.round(progressPercent)}
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Daily Goals & Next Badge */}
      <div className="px-4 grid grid-cols-1 gap-4">
        <div className="flex gap-4">
          <Card className="flex-1 p-5 bg-white border-slate-100 shadow-sm relative overflow-hidden group">
            <div className="absolute right-0 top-0 w-16 h-16 bg-emerald-50 rounded-bl-[40px] -z-0 group-hover:scale-110 transition-transform" />
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center text-emerald-600">
                  <Target className="w-6 h-6" />
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{t.dailyGoals}</p>
                  <p className="text-lg font-black text-emerald-600">{completedGoalsCount}/{totalGoalsCount}</p>
                </div>
              </div>
              <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${(completedGoalsCount / totalGoalsCount) * 100}%` }}
                  className="h-full bg-emerald-500"
                />
              </div>
            </div>
          </Card>

          {nextAchievement && (
            <Card className="flex-1 p-5 bg-white border-slate-100 shadow-sm relative overflow-hidden group cursor-pointer" onClick={() => onNavigate('profile')}>
              <div className="absolute right-0 top-0 w-16 h-16 bg-amber-50 rounded-bl-[40px] -z-0 group-hover:scale-110 transition-transform" />
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center text-amber-600">
                    <Award className="w-6 h-6" />
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">SIRADAKİ</p>
                    <span className="text-xl">{nextAchievement.icon}</span>
                  </div>
                </div>
                <p className="text-[10px] font-bold text-slate-700 truncate">{nextAchievement.title}</p>
              </div>
            </Card>
          )}
        </div>
      </div>

      {/* Daily Goals List */}
      <div className="px-4">
        <div className="flex items-center justify-between mb-4 px-2">
          <h3 className="text-lg font-black italic text-slate-800 uppercase tracking-tight">{t.dailyGoals}</h3>
          <span className="text-[10px] font-black text-blue-600 bg-blue-50 px-2 py-1 rounded-lg uppercase tracking-widest">YENİLENDİ</span>
        </div>
        <div className="space-y-3">
          {stats.dailyGoals.map((goal) => (
            <Card key={goal.id} className={cn(
              "flex items-center justify-between p-4 group cursor-pointer transition-all border-2",
              goal.completed ? "bg-slate-50 border-transparent" : "bg-white border-slate-100 hover:border-blue-200 hover:shadow-md"
            )}>
              <div className="flex items-center gap-4">
                <div className={cn(
                  "w-12 h-12 rounded-2xl flex items-center justify-center transition-all shadow-sm",
                  goal.completed ? "bg-emerald-500 text-white" : "bg-slate-50 text-slate-400 group-hover:bg-blue-600 group-hover:text-white"
                )}>
                  {goal.completed ? <CheckCircle2 className="w-6 h-6" /> : <Plus className="w-6 h-6" />}
                </div>
                <div>
                  <p className={cn("text-sm font-black tracking-tight", goal.completed ? "text-slate-400 line-through" : "text-slate-800")}>{goal.title[lang]}</p>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <Zap className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                    <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest">+{goal.xp} XP</p>
                  </div>
                </div>
              </div>
              {!goal.completed && <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-blue-500 transition-colors" />}
            </Card>
          ))}
        </div>
      </div>

      {/* Weak Topics Analysis */}
      <div className="px-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-lg font-bold text-slate-800">{t.weakTopics}</h3>
          <TrendingUp className="w-5 h-5 text-rose-400" />
        </div>
        <div className="flex flex-wrap gap-2">
          {stats.weakTopics.map((topic, i) => (
            <span key={i} className="bg-rose-50 text-rose-600 text-[10px] font-bold px-3 py-1.5 rounded-full border border-rose-100 uppercase tracking-wider">
              {topic}
            </span>
          ))}
        </div>
      </div>

      {/* Weekly Progress Graph */}
      <div className="px-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-lg font-bold text-slate-800">{t.weeklyProgress}</h3>
          <BarChart3 className="w-5 h-5 text-slate-400" />
        </div>
        <Card className="p-4 h-48">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={stats.progress}>
              <defs>
                <linearGradient id="colorXp" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis 
                dataKey="date" 
                axisLine={false} 
                tickLine={false} 
                tick={{fontSize: 10, fill: '#94a3b8'}}
                dy={10}
              />
              <Tooltip 
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                labelStyle={{ fontWeight: 'bold', marginBottom: '4px' }}
              />
              <Area 
                type="monotone" 
                dataKey="xp" 
                stroke="#3b82f6" 
                strokeWidth={3}
                fillOpacity={1} 
                fill="url(#colorXp)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Categories */}
      <div className="px-4">
        <h3 className="text-lg font-bold mb-3 text-slate-800">{t.lessons}</h3>
        <div className="grid grid-cols-2 gap-4">
          {CATEGORIES.map((cat) => (
            <motion.div 
              key={cat.id}
              whileTap={{ scale: 0.95 }}
              onClick={() => onCategorySelect(cat)}
            >
              <Card className="flex flex-col items-center text-center gap-3 cursor-pointer hover:border-blue-200 transition-all p-5 h-full group">
                <div className={cn("w-16 h-16 rounded-2xl flex items-center justify-center text-white text-3xl shadow-lg transform group-hover:scale-110 transition-transform", cat.color)}>
                  <cat.icon className="w-8 h-8" />
                </div>
                <div className="space-y-1">
                  <p className="font-bold text-slate-800 text-sm">{cat.name[lang]}</p>
                  <p className="text-[10px] text-slate-500 leading-tight line-clamp-2">{cat.teacher.description[lang]}</p>
                </div>
                <div className="mt-auto pt-2">
                  <span className="text-[9px] font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded-full uppercase tracking-wider">
                    {cat.teacher.name}
                  </span>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

const AITeacher = ({ initialCategory, lang, voice, onVoiceChange }: { initialCategory?: LessonCategory; lang: Language; voice: 'male' | 'female'; onVoiceChange: (v: 'male' | 'female') => void }) => {
  const [messages, setMessages] = useState<{role: 'user' | 'ai', content: string}[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const t = TRANSLATIONS[lang];

  useEffect(() => {
    if (initialCategory) {
      const welcomeMsg = lang === 'tr' 
        ? `Merhaba! Ben senin ${initialCategory.name[lang]} öğretmenin ${initialCategory.teacher.name}. Bugün hangi konuyu çalışalım? İstersen sana konu anlatabilirim veya örnek soru çözebiliriz.`
        : lang === 'en'
        ? `Hello! I am your ${initialCategory.name[lang]} teacher ${initialCategory.teacher.name}. What subject shall we study today? I can explain a topic or solve sample questions.`
        : `Hallo! Ich bin dein ${initialCategory.name[lang]}-Lehrer ${initialCategory.teacher.name}. Welches Thema sollen wir heute lernen? Ich kann ein Thema erklären oder Beispielfragen lösen.`;
      
      setMessages([{
        role: 'ai',
        content: welcomeMsg
      }]);
    } else {
      const generalWelcome = lang === 'tr'
        ? "Merhaba! Ben SmartTeacher. Bugün sana nasıl yardımcı olabilirim? Herhangi bir ders hakkında soru sorabilirsin."
        : lang === 'en'
        ? "Hello! I am SmartTeacher. How can I help you today? You can ask questions about any lesson."
        : "Hallo! Ich bin SmartTeacher. Wie kann ich dir heute helfen? Du kannst Fragen zu jeder Lektion stellen.";

      setMessages([{
        role: 'ai',
        content: generalWelcome
      }]);
    }
  }, [initialCategory, lang]);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;
    
    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setLoading(true);

    try {
      const response = await askTeacher(
        userMsg, 
        initialCategory?.name[lang], 
        initialCategory?.teacher.name,
        lang
      );
      setMessages(prev => [...prev, { role: 'ai', content: response || "..." }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'ai', content: "Error occurred. Please try again." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-slate-50">
      {/* Voice Selection Header */}
      <div className="bg-white px-4 py-2 border-b border-slate-100 flex items-center justify-between">
        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{t.voiceSettings}</span>
        <div className="flex bg-slate-100 p-1 rounded-xl">
          <button 
            onClick={() => onVoiceChange('female')}
            className={cn(
              "px-3 py-1 rounded-lg text-[10px] font-bold transition-all",
              voice === 'female' ? "bg-white text-blue-600 shadow-sm" : "text-slate-500"
            )}
          >
            {t.femaleVoice}
          </button>
          <button 
            onClick={() => onVoiceChange('male')}
            className={cn(
              "px-3 py-1 rounded-lg text-[10px] font-bold transition-all",
              voice === 'male' ? "bg-white text-blue-600 shadow-sm" : "text-slate-500"
            )}
          >
            {t.maleVoice}
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            className={cn(
              "flex w-full",
              msg.role === 'user' ? "justify-end" : "justify-start"
            )}
          >
            <div className={cn(
              "max-w-[85%] p-4 rounded-2xl text-sm shadow-sm relative group",
              msg.role === 'user' 
                ? "bg-blue-600 text-white rounded-tr-none" 
                : "bg-white text-slate-800 rounded-tl-none border border-slate-100"
            )}>
              <div className="prose prose-sm prose-invert max-w-none">
                <ReactMarkdown>{msg.content}</ReactMarkdown>
              </div>
              {msg.role === 'ai' && (
                <div className="mt-3 pt-3 border-t border-slate-50">
                  <AudioPlayer 
                    text={msg.content} 
                    voice={voice} 
                    lang={lang} 
                  />
                </div>
              )}
            </div>
          </motion.div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-white p-4 rounded-2xl rounded-tl-none border border-slate-100 shadow-sm flex gap-1">
              <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1 }} className="w-1.5 h-1.5 bg-slate-400 rounded-full" />
              <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1, delay: 0.2 }} className="w-1.5 h-1.5 bg-slate-400 rounded-full" />
              <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1, delay: 0.4 }} className="w-1.5 h-1.5 bg-slate-400 rounded-full" />
            </div>
          </div>
        )}
        <div ref={scrollRef} />
      </div>

      <div className="p-4 bg-white border-t border-slate-100">
        <div className="flex gap-2">
          <input 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder={t.placeholder}
            className="flex-1 bg-slate-50 border-none rounded-2xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
          />
          <button 
            onClick={handleSend}
            disabled={!input.trim() || loading}
            className="bg-blue-600 text-white p-3 rounded-2xl disabled:opacity-50 shadow-md shadow-blue-100"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

const QuestionSolver = ({ lang, voice, onSolved, onVoiceChange }: { lang: Language; voice: 'male' | 'female'; onSolved: () => void; onVoiceChange: (v: 'male' | 'female') => void }) => {
  const [image, setImage] = useState<string | null>(null);
  const [text, setText] = useState('');
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const t = TRANSLATIONS[lang];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSolve = async () => {
    if ((!image && !text) || loading) return;
    setLoading(true);
    try {
      const solution = await solveQuestion(image || undefined, text || undefined, lang);
      setResult(solution || "...");
      onSolved();
    } catch (error) {
      setResult("Error occurred.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 space-y-6 pb-24 bg-slate-50 min-h-screen">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold text-slate-900">{t.questionSolver}</h2>
        <p className="text-slate-500 text-sm">{t.subtitle}</p>
      </div>

      {!result ? (
        <div className="space-y-4">
          <div 
            onClick={() => fileInputRef.current?.click()}
            className="aspect-video bg-white border-2 border-dashed border-slate-200 rounded-3xl flex flex-col items-center justify-center cursor-pointer hover:border-blue-400 transition-colors overflow-hidden relative shadow-sm"
          >
            {image ? (
              <img src={image} alt="Soru" className="w-full h-full object-contain" />
            ) : (
              <>
                <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mb-3">
                  <Camera className="w-8 h-8 text-blue-600" />
                </div>
                <p className="font-medium text-slate-700">{t.uploadPhoto}</p>
                <p className="text-xs text-slate-400">PNG, JPG, JPEG</p>
              </>
            )}
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleFileChange} 
              className="hidden" 
              accept="image/*" 
            />
          </div>

          <div className="relative">
            <textarea 
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder={t.writeQuestion}
              className="w-full bg-white border border-slate-200 rounded-2xl p-4 text-sm min-h-[120px] focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none shadow-sm"
            />
          </div>

          <button 
            onClick={handleSolve}
            disabled={loading || (!image && !text)}
            className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold shadow-lg shadow-blue-200 disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {loading ? (
              <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }}>
                <Zap className="w-5 h-5" />
              </motion.div>
            ) : <Zap className="w-5 h-5" />}
            {loading ? t.solving : t.solveQuestion}
          </button>
        </div>
      ) : (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="space-y-4"
        >
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-lg text-slate-800">{t.aiTeacher}</h3>
              <button 
                onClick={() => {setResult(null); setImage(null); setText('');}}
                className="text-blue-600 text-sm font-bold"
              >
                {t.newQuestion}
              </button>
            </div>
            <div className="prose prose-sm max-w-none">
              <ReactMarkdown>{result}</ReactMarkdown>
            </div>
            <div className="mt-6 pt-6 border-t border-slate-100 flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{t.voiceSettings}</span>
                <div className="flex bg-slate-100 p-1 rounded-xl">
                  <button 
                    onClick={() => onVoiceChange('female')}
                    className={cn(
                      "px-3 py-1 rounded-lg text-[10px] font-bold transition-all",
                      voice === 'female' ? "bg-white text-blue-600 shadow-sm" : "text-slate-500"
                    )}
                  >
                    {t.femaleVoice}
                  </button>
                  <button 
                    onClick={() => onVoiceChange('male')}
                    className={cn(
                      "px-3 py-1 rounded-lg text-[10px] font-bold transition-all",
                      voice === 'male' ? "bg-white text-blue-600 shadow-sm" : "text-slate-500"
                    )}
                  >
                    {t.maleVoice}
                  </button>
                </div>
              </div>
              
              <AudioPlayer 
                text={result || ""} 
                voice={voice} 
                lang={lang} 
              />
            </div>
          </Card>
        </motion.div>
      )}
    </div>
  );
};

const Leaderboard = ({ stats, lang }: { stats: UserStats; lang: Language }) => {
  const t = TRANSLATIONS[lang];
  const [filter, setFilter] = useState<'friends' | 'school' | 'global'>('global');
  
  const mockUsers = {
    global: [
      { name: "Selin Y.", xp: 15200, level: 15, avatar: "👩‍🎓" },
      { name: "Can K.", xp: 12400, level: 12, avatar: "👨‍🎓" },
      { name: "Elif B.", xp: 9800, level: 10, avatar: "👩‍🎓" },
      { name: "Ayaz B. (Sen)", xp: stats.xp + (stats.level - 1) * 1000, level: stats.level, avatar: "👤", isMe: true },
      { name: "Mert A.", xp: 8500, level: 9, avatar: "👨‍🎓" },
      { name: "Zeynep T.", xp: 7200, level: 7, avatar: "👩‍🎓" },
    ],
    friends: [
      { name: "Elif Y.", xp: 14200, level: 14, avatar: "👩‍🎓" },
      { name: "Ayaz B. (Sen)", xp: stats.xp + (stats.level - 1) * 1000, level: stats.level, avatar: "👤", isMe: true },
      { name: "Mert K.", xp: 12100, level: 12, avatar: "👨‍🎓" },
    ],
    school: [
      { name: "Burak S.", xp: 22000, level: 22, avatar: "👨‍🎓" },
      { name: "Ayaz B. (Sen)", xp: stats.xp + (stats.level - 1) * 1000, level: stats.level, avatar: "👤", isMe: true },
      { name: "Deniz G.", xp: 11000, level: 11, avatar: "👩‍🎓" },
    ]
  }[filter].sort((a, b) => b.xp - a.xp);

  return (
    <div className="pb-24 bg-slate-50 min-h-screen">
      <div className="bg-blue-600 p-8 rounded-b-[40px] text-white text-center shadow-lg">
        <Trophy className="w-12 h-12 mx-auto mb-4 text-yellow-400 fill-yellow-400" />
        <h2 className="text-2xl font-bold">{t.leaderboard}</h2>
        <p className="text-blue-100 text-sm opacity-80">{t.topStudents}</p>
        
        <div className="flex bg-white/10 p-1 rounded-2xl mt-6">
          {(['friends', 'school', 'global'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn(
                "flex-1 py-2 rounded-xl text-xs font-bold transition-all",
                filter === f ? "bg-[#f0f4f8] text-[#1e3a8a] shadow-sm" : "text-white/60"
              )}
            >
              {t[f]}
            </button>
          ))}
        </div>
      </div>

      <div className="px-4 -mt-6 space-y-3">
        {mockUsers.map((user, i) => (
          <Card 
            key={i} 
            className={cn(
              "flex items-center gap-4 p-4 transition-all",
              user.isMe ? "border-[#1e3a8a] bg-[#f0f4f8] shadow-md scale-[1.02]" : "hover:border-slate-200"
            )}
          >
            <div className={cn(
              "w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm",
              i === 0 ? "bg-yellow-400 text-white" : 
              i === 1 ? "bg-slate-300 text-white" : 
              i === 2 ? "bg-orange-400 text-white" : "text-slate-400"
            )}>
              {i + 1}
            </div>
            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-xl shadow-sm">
              {user.avatar}
            </div>
            <div className="flex-1">
              <p className={cn("font-bold text-sm", user.isMe ? "text-[#1e3a8a]" : "text-slate-800")}>{user.name}</p>
              <p className="text-[10px] text-slate-500 font-medium">Lvl {user.level}</p>
            </div>
            <div className="text-right">
              <p className="text-sm font-bold text-slate-900">{user.xp}</p>
              <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">{t.xp}</p>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

const LearningCoach = ({ stats, lang }: { stats: UserStats; lang: Language }) => {
  const t = TRANSLATIONS[lang];
  const [coachData, setCoachData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const fetchCoach = async () => {
    setLoading(true);
    try {
      const data = await getCoachPlan(stats, lang);
      setCoachData(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCoach();
  }, [lang]);

  if (loading) return (
    <div className="flex flex-col items-center justify-center p-12 space-y-4 min-h-[400px]">
      <motion.div 
        animate={{ 
          rotate: [0, 360],
          scale: [1, 1.2, 1]
        }} 
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <BrainCircuit className="w-16 h-16 text-blue-600" />
      </motion.div>
      <div className="text-center">
        <p className="text-slate-900 font-black italic uppercase tracking-widest">{t.solving}</p>
        <p className="text-slate-400 text-[10px] font-bold uppercase mt-1">Yapay Zeka Planın Hazırlanıyor...</p>
      </div>
    </div>
  );

  return (
    <div className="pb-24 bg-slate-50 min-h-screen">
      <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-8 rounded-b-[40px] text-white text-center shadow-lg relative overflow-hidden">
        <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-blue-400/20 rounded-full blur-3xl" />
        
        <div className="relative z-10">
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
          >
            <BrainCircuit className="w-16 h-16 mx-auto mb-4 text-white" />
            <h2 className="text-2xl font-black italic tracking-tight uppercase">{t.learningCoach}</h2>
            <div className="mt-4 bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20">
              <p className="text-blue-50 text-sm font-medium italic">"{coachData.motivation}"</p>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="p-4 space-y-6 -mt-6 relative z-20">
        <Card className="p-6 space-y-6 border-2 border-blue-100 shadow-xl shadow-blue-50/50">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center">
                <Target className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="font-black italic text-slate-800 uppercase tracking-tight">{t.studyPlan}</h3>
            </div>
            <button 
              onClick={fetchCoach}
              className="p-2 hover:bg-slate-100 rounded-xl transition-colors text-slate-400"
            >
              <RefreshCw className="w-5 h-5" />
            </button>
          </div>
          
          <div className="grid gap-3">
            {coachData?.plan?.map((item: string, i: number) => (
              <motion.div 
                key={i}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: i * 0.1 }}
                className="flex items-start gap-4 bg-white p-4 rounded-2xl border border-slate-100 shadow-sm hover:border-blue-200 transition-all"
              >
                <div className="w-6 h-6 bg-blue-600 text-white rounded-lg flex items-center justify-center text-xs font-black shrink-0 mt-0.5">
                  {i + 1}
                </div>
                <p className="text-sm text-slate-700 font-bold leading-relaxed">{item}</p>
              </motion.div>
            ))}
          </div>
        </Card>

        <section className="space-y-4">
          <div className="flex items-center gap-2 px-2">
            <TrendingUp className="w-5 h-5 text-emerald-500" />
            <h3 className="text-lg font-black italic text-slate-800 uppercase tracking-tight">
              {t.recommendedLessons}
            </h3>
          </div>
          <div className="grid grid-cols-1 gap-3">
            {coachData?.recommendations?.map((rec: string, i: number) => (
              <motion.div
                key={i}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 + (i * 0.1) }}
              >
                <Card className="flex items-center justify-between p-4 hover:border-blue-200 transition-all cursor-pointer group bg-white border-2 border-transparent">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-all duration-300">
                      <BookOpen className="w-6 h-6" />
                    </div>
                    <span className="font-black text-slate-700 uppercase tracking-tight">{rec}</span>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center group-hover:bg-blue-50 transition-colors">
                    <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-blue-600" />
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        {stats.weakTopics.length > 0 && (
          <section className="space-y-4">
            <div className="flex items-center gap-2 px-2">
              <VolumeX className="w-5 h-5 text-rose-500" />
              <h3 className="text-lg font-black italic text-slate-800 uppercase tracking-tight">
                {t.weakTopics}
              </h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {stats.weakTopics.map((topic, i) => (
                <motion.span 
                  key={i}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', delay: i * 0.05 }}
                  className="bg-rose-50 text-rose-600 text-[10px] font-black px-4 py-2 rounded-xl border-2 border-rose-100 uppercase tracking-widest shadow-sm"
                >
                  {topic}
                </motion.span>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

const SocialLearning = ({ stats, lang }: { stats: UserStats; lang: Language }) => {
  const t = TRANSLATIONS[lang];
  const [activeSubTab, setActiveSubTab] = useState<'friends' | 'groups' | 'notifications'>('friends');

  return (
    <div className="pb-24 bg-slate-50 min-h-screen">
      <div className="bg-white p-6 rounded-b-[40px] shadow-sm border-b border-slate-100">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-black italic text-slate-900 uppercase tracking-tight">{t.social}</h2>
          <button className="p-2 bg-blue-50 text-blue-600 rounded-xl">
            <Plus className="w-6 h-6" />
          </button>
        </div>

        <div className="flex bg-slate-100 p-1 rounded-2xl">
          {(['friends', 'groups', 'notifications'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveSubTab(tab)}
              className={cn(
                "flex-1 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2",
                activeSubTab === tab ? "bg-[#f0f4f8] text-[#1e3a8a] shadow-sm" : "text-slate-500"
              )}
            >
              {tab === 'friends' && <Users className="w-4 h-4" />}
              {tab === 'groups' && <BookOpen className="w-4 h-4" />}
              {tab === 'notifications' && <Bell className="w-4 h-4" />}
              {t[tab]}
            </button>
          ))}
        </div>
      </div>

      <div className="p-4 space-y-4">
        {activeSubTab === 'friends' && (
          <div className="space-y-3">
            {stats.friends?.map((friend) => (
              <Card key={friend.id} className="flex items-center gap-4 p-4 hover:border-blue-200 transition-all group">
                <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center text-2xl shadow-inner">
                  {friend.avatar}
                </div>
                <div className="flex-1">
                  <p className="font-bold text-slate-800">{friend.name}</p>
                  <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Lvl {friend.level} • {friend.xp} XP</p>
                </div>
                <button className="px-4 py-2 bg-blue-600 text-white text-[10px] font-black uppercase tracking-wider rounded-xl shadow-md shadow-blue-100 active:scale-95 transition-transform">
                  {t.challenge}
                </button>
              </Card>
            ))}
            <button className="w-full py-4 border-2 border-dashed border-slate-200 rounded-2xl text-slate-400 font-bold text-sm hover:border-blue-400 hover:text-blue-600 transition-all flex items-center justify-center gap-2">
              <Plus className="w-5 h-5" />
              {t.addFriend}
            </button>
          </div>
        )}

        {activeSubTab === 'groups' && (
          <div className="space-y-3">
            {stats.groups?.map((group) => (
              <Card key={group.id} className="flex items-center gap-4 p-4 hover:border-blue-200 transition-all cursor-pointer">
                <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center text-2xl">
                  {group.icon}
                </div>
                <div className="flex-1">
                  <p className="font-bold text-slate-800">{group.name}</p>
                  <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">{group.members} {t.friends}</p>
                </div>
                <ChevronRight className="w-5 h-5 text-slate-300" />
              </Card>
            ))}
          </div>
        )}

        {activeSubTab === 'notifications' && (
          <div className="space-y-3">
            {stats.notifications?.map((notif) => (
              <Card key={notif.id} className={cn(
                "flex items-start gap-4 p-4 border-l-4",
                notif.type === 'social' ? "border-l-blue-500" : "border-l-emerald-500"
              )}>
                <div className={cn(
                  "w-10 h-10 rounded-xl flex items-center justify-center shrink-0",
                  notif.type === 'social' ? "bg-blue-50 text-blue-600" : "bg-emerald-50 text-emerald-600"
                )}>
                  {notif.type === 'social' ? <Users className="w-5 h-5" /> : <Award className="w-5 h-5" />}
                </div>
                <div>
                  <p className="text-sm text-slate-700 font-medium leading-relaxed">{notif.message[lang]}</p>
                  <p className="text-[10px] text-slate-400 mt-1 font-bold uppercase tracking-wider">{new Date(notif.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const Profile = ({ stats, lang, onUpdateVoice }: { stats: UserStats; lang: Language; onUpdateVoice: (v: 'male' | 'female') => void }) => {
  const t = TRANSLATIONS[lang];
  const nextLevelXp = stats.level * 1000;
  const progressPercent = (stats.xp / nextLevelXp) * 100;
  
  const unlockedAchievements = stats.achievements.filter(a => a.unlockedAt).length;
  const totalAchievements = stats.achievements.length;

  return (
    <div className="pb-24 bg-slate-50 min-h-screen">
      <div className="bg-white p-8 rounded-b-[50px] shadow-sm border-b border-slate-100 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-full -mr-16 -mt-16 blur-3xl opacity-50" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-purple-50 rounded-full -ml-16 -mb-16 blur-3xl opacity-50" />
        
        <div className="flex flex-col items-center gap-6 relative z-10">
          <div className="relative">
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="w-32 h-32 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-[40px] flex items-center justify-center border-4 border-white shadow-xl relative overflow-hidden"
            >
              <User className="w-16 h-16 text-blue-600" />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-600/10 to-transparent" />
            </motion.div>
            <motion.div 
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="absolute -bottom-2 -right-2 bg-blue-600 text-white px-3 py-1.5 rounded-2xl flex items-center gap-1 border-4 border-white font-black text-xs shadow-lg"
            >
              <Zap className="w-3 h-3 fill-white" />
              {t.level} {stats.level}
            </motion.div>
          </div>
          
          <div className="text-center space-y-1">
            <h2 className="text-2xl font-black text-slate-900 tracking-tight uppercase italic">Ayaz Bekar</h2>
            <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.3em]">Geleceğin Yazılımcısı</p>
          </div>

          <div className="w-full max-w-xs space-y-2">
            <div className="flex justify-between items-end px-1">
              <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest">{stats.xp} XP</p>
              <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">{nextLevelXp} XP</p>
            </div>
            <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden p-0.5 border border-slate-50">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${progressPercent}%` }}
                className="h-full bg-blue-600 rounded-full shadow-[0_0_10px_rgba(37,99,235,0.3)]"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-8 w-full pt-4 border-t border-slate-50 mt-2">
            <div className="text-center">
              <p className="text-xl font-black text-slate-900 italic">{stats.streak}</p>
              <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{t.streak}</p>
            </div>
            <div className="text-center">
              <p className="text-xl font-black text-slate-900 italic">{stats.solvedCount}</p>
              <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{t.solvedQuestions}</p>
            </div>
            <div className="text-center">
              <p className="text-xl font-black text-slate-900 italic">{unlockedAchievements}</p>
              <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">ROZET</p>
            </div>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-8 mt-6">
        {/* Achievement Trophy Case */}
        <section>
          <div className="flex items-center justify-between mb-4 px-2">
            <h3 className="text-lg font-black italic text-slate-800 uppercase tracking-tight">{t.achievements}</h3>
            <span className="text-[10px] font-black text-amber-600 bg-amber-50 px-2 py-1 rounded-lg uppercase tracking-widest">
              {unlockedAchievements}/{totalAchievements}
            </span>
          </div>
          <div className="grid grid-cols-3 gap-4">
            {stats.achievements.map((ach) => (
              <motion.div
                key={ach.id}
                whileHover={ach.unlockedAt ? { scale: 1.05, rotate: 2 } : {}}
                className="relative"
              >
                <Card className={cn(
                  "flex flex-col items-center gap-3 text-center p-4 h-full border-2 transition-all",
                  ach.unlockedAt 
                    ? "bg-white border-amber-100 shadow-md shadow-amber-50" 
                    : "bg-slate-50 border-transparent opacity-40 grayscale"
                )}>
                  <div className={cn(
                    "w-12 h-12 rounded-2xl flex items-center justify-center text-3xl shadow-inner",
                    ach.unlockedAt ? "bg-amber-50" : "bg-slate-100"
                  )}>
                    {ach.icon}
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] font-black text-slate-800 leading-tight uppercase tracking-tight">{ach.title}</p>
                    {ach.unlockedAt && (
                      <p className="text-[8px] font-bold text-amber-600 uppercase tracking-widest">AÇILDI</p>
                    )}
                  </div>
                </Card>
                {ach.unlockedAt && (
                  <div className="absolute -top-1 -right-1 bg-amber-500 text-white w-5 h-5 rounded-full flex items-center justify-center border-2 border-white shadow-sm">
                    <CheckCircle2 className="w-3 h-3" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </section>

        {/* Detailed Stats */}
        <section>
          <h3 className="text-lg font-black italic text-slate-800 uppercase tracking-tight mb-4 px-2">{t.stats}</h3>
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: t.solvedQuestions, value: stats.solvedCount.toString(), icon: CheckCircle2, color: 'bg-emerald-50 text-emerald-600', border: 'border-emerald-100' },
              { label: t.studyTime, value: '24s 15dk', icon: Clock, color: 'bg-blue-50 text-blue-600', border: 'border-blue-100' },
              { label: t.accuracy, value: '%88', icon: Zap, color: 'bg-orange-50 text-orange-600', border: 'border-orange-100' },
              { label: 'Akademi Puanı', value: '8.450', icon: Trophy, color: 'bg-purple-50 text-purple-600', border: 'border-purple-100' },
            ].map((item, i) => (
              <Card key={i} className={cn("flex flex-col gap-3 p-5 border-2", item.border)}>
                <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center", item.color)}>
                  <item.icon className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xl font-black text-slate-900 italic">{item.value}</p>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{item.label}</p>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Settings */}
        <section>
          <h3 className="text-lg font-black italic text-slate-800 uppercase tracking-tight mb-4 px-2 flex items-center gap-2">
            <Settings className="w-5 h-5 text-slate-400" />
            {t.voiceSettings}
          </h3>
          <Card className="flex p-1.5 bg-slate-100 rounded-2xl border-none">
            <button 
              onClick={() => onUpdateVoice('female')}
              className={cn(
                "flex-1 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all",
                stats.voice === 'female' ? "bg-[#f0f4f8] text-[#1e3a8a] shadow-md" : "text-slate-500"
              )}
            >
              {t.femaleVoice}
            </button>
            <button 
              onClick={() => onUpdateVoice('male')}
              className={cn(
                "flex-1 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all",
                stats.voice === 'male' ? "bg-[#f0f4f8] text-[#1e3a8a] shadow-md" : "text-slate-500"
              )}
            >
              {t.maleVoice}
            </button>
          </Card>
        </section>
      </div>
    </div>
  );
};

const TestSelection = ({ lang, onSelect }: { lang: Language; onSelect: (cat: LessonCategory, difficulty: string) => void }) => {
  const t = TRANSLATIONS[lang];
  const [selectedCat, setSelectedCat] = useState<LessonCategory | null>(null);

  return (
    <div className="p-4 space-y-6 pb-24 bg-slate-50 min-h-screen">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold text-slate-900">{t.takeTest}</h2>
        <p className="text-slate-500 text-sm">{t.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {CATEGORIES.map((cat) => (
          <Card 
            key={cat.id} 
            onClick={() => setSelectedCat(cat)}
            className={cn(
              "flex items-center gap-4 p-5 cursor-pointer transition-all border-2",
              selectedCat?.id === cat.id ? "border-[#1e3a8a] bg-[#f0f4f8] shadow-md" : "border-transparent"
            )}
          >
            <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center text-white text-2xl shadow-sm", cat.color)}>
              <cat.icon className="w-6 h-6" />
            </div>
            <div className="flex-1 text-left">
              <p className="font-bold text-slate-800">{cat.name[lang]}</p>
              <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">{cat.teacher.name}</p>
            </div>
            <ChevronRight className="w-5 h-5 text-slate-300" />
          </Card>
        ))}
      </div>

      {selectedCat && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4 pt-4"
        >
          <h3 className="font-bold text-slate-800 px-2">{t.difficulty}</h3>
          <div className="grid grid-cols-3 gap-3">
            {['easy', 'medium', 'hard'].map((diff) => (
              <button
                key={diff}
                onClick={() => onSelect(selectedCat, diff)}
                className="bg-white border border-slate-200 p-4 rounded-2xl font-bold text-sm text-slate-700 hover:border-blue-500 hover:text-blue-600 transition-all shadow-sm"
              >
                {t[diff as keyof Translation]}
              </button>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
};

const TestSystem = ({ category, difficulty, onComplete, onWrongAnswer, lang, voice }: { category: LessonCategory; difficulty: string; onComplete: (score: number) => void; onWrongAnswer: (topic: string) => void; lang: Language; voice: 'male' | 'female' }) => {
  const [questions, setQuestions] = useState<any[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [loading, setLoading] = useState(true);
  const [finished, setFinished] = useState(false);
  const [showAnalysis, setShowAnalysis] = useState(false);
  const t = TRANSLATIONS[lang];

  useEffect(() => {
    const loadTest = async () => {
      try {
        const data = await generateTest(category.name[lang], difficulty, lang);
        setQuestions(data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    loadTest();
  }, [category, difficulty, lang]);

  const handleNext = () => {
    const isCorrect = selectedOption === questions[currentIdx].correctAnswer;
    
    if (isCorrect) {
      setScore(s => s + 1);
      proceed();
    } else {
      onWrongAnswer(category.name[lang]);
      setShowAnalysis(true);
    }
  };

  const proceed = () => {
    setShowAnalysis(false);
    if (currentIdx < questions.length - 1) {
      setCurrentIdx(i => i + 1);
      setSelectedOption(null);
    } else {
      setFinished(true);
    }
  };

  if (loading) return (
    <div className="flex flex-col items-center justify-center p-12 space-y-4 min-h-[400px]">
      <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }}>
        <Zap className="w-12 h-12 text-blue-600" />
      </motion.div>
      <p className="text-slate-500 font-bold">{t.solving}</p>
    </div>
  );

  if (finished) return (
    <div className="p-8 text-center space-y-6">
      <div className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-[32px] flex items-center justify-center mx-auto shadow-lg shadow-emerald-100">
        <Trophy className="w-12 h-12" />
      </div>
      <div>
        <h2 className="text-3xl font-black text-slate-900 italic tracking-tight">Test Tamamlandı!</h2>
        <p className="text-slate-500 font-bold mt-2">Skorun: {score} / {questions.length}</p>
      </div>
      <div className="bg-blue-600 p-6 rounded-3xl shadow-xl shadow-blue-100">
        <p className="text-white font-black text-xl">+{score * 20} XP Kazandın!</p>
      </div>
      <button 
        onClick={() => onComplete(score)}
        className="w-full bg-slate-900 text-white py-5 rounded-2xl font-black italic tracking-wider shadow-lg"
      >
        ANA SAYFAYA DÖN
      </button>
    </div>
  );

  const q = questions[currentIdx];

  if (showAnalysis) {
    return (
      <div className="p-4 space-y-6">
        <div className="bg-rose-50 border-2 border-rose-100 p-6 rounded-[32px] space-y-4">
          <div className="flex items-center gap-3 text-rose-600">
            <VolumeX className="w-6 h-6" />
            <h3 className="font-black italic text-xl uppercase tracking-tight">{t.wrongAnswer}</h3>
          </div>
          <p className="text-slate-600 font-medium">{t.correctAnswer}: <span className="font-bold text-emerald-600">{q.options[q.correctAnswer]}</span></p>
        </div>

        <Card className="p-6 space-y-4 border-2 border-blue-100 shadow-xl shadow-blue-50">
          <h4 className="font-black italic text-blue-600 uppercase tracking-tight">{t.explanation}</h4>
          <AudioPlayer 
            text={q.explanation} 
            voice={voice} 
            lang={lang} 
          />
          <div className="prose prose-sm max-w-none text-slate-700 leading-relaxed">
            <ReactMarkdown>{q.explanation}</ReactMarkdown>
          </div>
        </Card>

        <button 
          onClick={proceed}
          className="w-full bg-blue-600 text-white py-5 rounded-2xl font-black italic tracking-wider shadow-lg shadow-blue-100"
        >
          ANLADIM, DEVAM ET
        </button>
      </div>
    );
  }

  return (
    <div className="p-4 space-y-6">
      <div className="flex justify-between items-center px-2">
        <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Soru {currentIdx + 1} / {questions.length}</span>
        <div className="flex gap-1.5">
          {questions.map((_, i) => (
            <div key={i} className={cn("w-8 h-1.5 rounded-full transition-all duration-500", i <= currentIdx ? "bg-blue-600" : "bg-slate-200")} />
          ))}
        </div>
      </div>

      <Card className="p-8 border-2 border-slate-100 shadow-xl shadow-slate-100/50">
        <h3 className="text-xl font-bold text-slate-800 mb-8 leading-tight">{q.question}</h3>
        <div className="space-y-4">
          {q.options.map((opt: string, i: number) => (
            <button 
              key={i}
              onClick={() => setSelectedOption(i)}
              className={cn(
                "w-full p-5 rounded-2xl text-left border-2 transition-all flex items-center gap-4",
                selectedOption === i 
                  ? "border-[#1e3a8a] bg-[#f0f4f8] text-[#1e3a8a] font-bold shadow-md shadow-blue-100" 
                  : "border-slate-50 bg-slate-50/50 hover:border-slate-200 text-slate-600"
              )}
            >
              <div className={cn(
                "w-10 h-10 rounded-xl flex items-center justify-center border-2 font-black italic",
                selectedOption === i ? "border-[#1e3a8a] bg-[#1e3a8a] text-white shadow-lg" : "border-slate-200 text-slate-400"
              )}>
                {String.fromCharCode(65 + i)}
              </div>
              <span className="flex-1">{opt}</span>
            </button>
          ))}
        </div>
      </Card>

      <button 
        onClick={handleNext}
        disabled={selectedOption === null}
        className="w-full bg-blue-600 text-white py-5 rounded-2xl font-black italic tracking-wider shadow-lg shadow-blue-100 disabled:opacity-50"
      >
        {currentIdx === questions.length - 1 ? "TESTİ BİTİR" : "SONRAKİ SORU"}
      </button>
    </div>
  );
};

const LevelUpModal = ({ level, onClose }: { level: number; onClose: () => void }) => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-900/80 backdrop-blur-sm"
    >
      <motion.div 
        initial={{ scale: 0.5, y: 50 }}
        animate={{ scale: 1, y: 0 }}
        className="bg-white rounded-[40px] p-8 w-full max-w-sm text-center space-y-6 shadow-2xl relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-yellow-400 via-orange-500 to-yellow-400 animate-gradient" />
        
        <div className="relative">
          <motion.div 
            animate={{ 
              rotate: [0, 10, -10, 10, 0],
              scale: [1, 1.1, 1]
            }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="w-24 h-24 bg-yellow-100 rounded-full flex items-center justify-center mx-auto"
          >
            <Trophy className="w-12 h-12 text-yellow-600" />
          </motion.div>
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3 }}
            className="absolute -top-2 -right-2 bg-blue-600 text-white w-10 h-10 rounded-full flex items-center justify-center font-black border-4 border-white"
          >
            {level}
          </motion.div>
        </div>

        <div className="space-y-2">
          <h2 className="text-3xl font-black italic text-slate-900 uppercase tracking-tight">TEBRİKLER!</h2>
          <p className="text-slate-600 font-medium">Seviye Atladın!</p>
        </div>

        <div className="bg-slate-50 p-4 rounded-2xl border-2 border-slate-100">
          <p className="text-sm text-slate-500 font-bold uppercase tracking-wider mb-1">Yeni Seviye</p>
          <p className="text-4xl font-black text-blue-600 italic">LEVEL {level}</p>
        </div>

        <button 
          onClick={onClose}
          className="w-full bg-slate-900 text-white py-5 rounded-2xl font-black italic tracking-wider shadow-lg hover:bg-slate-800 transition-colors"
        >
          HARİKA, DEVAM ET!
        </button>
      </motion.div>
    </motion.div>
  );
};

const BadgeModal = ({ badge, onClose }: { badge: Achievement; onClose: () => void }) => {
  const Icon = badge.icon === 'Trophy' ? Trophy : 
               badge.icon === 'Star' ? Star : 
               badge.icon === 'Zap' ? Zap : 
               badge.icon === 'Target' ? Target : 
               badge.icon === 'Flame' ? Flame : Award;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-900/80 backdrop-blur-sm"
    >
      <motion.div 
        initial={{ scale: 0.5, y: 50 }}
        animate={{ scale: 1, y: 0 }}
        className="bg-white rounded-[40px] p-8 w-full max-w-sm text-center space-y-6 shadow-2xl relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-emerald-400 via-teal-500 to-emerald-400 animate-gradient" />
        
        <div className="relative">
          <motion.div 
            animate={{ 
              y: [0, -10, 0],
              scale: [1, 1.1, 1]
            }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center mx-auto"
          >
            <Icon className="w-12 h-12 text-emerald-600" />
          </motion.div>
        </div>

        <div className="space-y-2">
          <h2 className="text-3xl font-black italic text-slate-900 uppercase tracking-tight">YENİ ROZET!</h2>
          <p className="text-slate-600 font-medium">Harika bir başarı kazandın!</p>
        </div>

        <div className="bg-slate-50 p-4 rounded-2xl border-2 border-slate-100">
          <p className="text-sm text-slate-500 font-bold uppercase tracking-wider mb-1">Kazanılan Rozet</p>
          <p className="text-2xl font-black text-emerald-600 italic">{badge.title}</p>
        </div>

        <button 
          onClick={onClose}
          className="w-full bg-slate-900 text-white py-5 rounded-2xl font-black italic tracking-wider shadow-lg hover:bg-slate-800 transition-colors"
        >
          KOLEKSİYONA EKLE
        </button>
      </motion.div>
    </motion.div>
  );
};

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [showLevelUp, setShowLevelUp] = useState(false);
  const [unlockedBadge, setUnlockedBadge] = useState<Achievement | null>(null);
  const [activeTab, setActiveTab] = useState<'home' | 'ai' | 'solver' | 'profile' | 'test' | 'leaderboard' | 'test-selection' | 'coach' | 'social'>('home');
  const [selectedCategory, setSelectedCategory] = useState<LessonCategory | null>(null);
  const [testDifficulty, setTestDifficulty] = useState<string>('medium');
  const [stats, setStats] = useState<UserStats>(() => {
    const saved = localStorage.getItem('smartteacher_stats');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        const merged = { ...INITIAL_STATS, ...parsed };
        // Check if last active was yesterday to increment streak
        const lastDate = new Date(merged.lastActive).toDateString();
        const today = new Date().toDateString();
        if (lastDate !== today) {
          const yesterday = new Date();
          yesterday.setDate(yesterday.getDate() - 1);
          if (lastDate === yesterday.toDateString()) {
            merged.streak += 1;
          } else {
            merged.streak = 1;
          }
          merged.lastActive = new Date().toISOString();
        }
        return merged;
      } catch (e) {
        return INITIAL_STATS;
      }
    }
    return INITIAL_STATS;
  });
  const [lang, setLang] = useState<Language | null>(() => {
    const savedLang = localStorage.getItem('smartteacher_lang');
    if (savedLang) return savedLang as Language;
    return 'tr'; // Default to Turkish
  });

  const prevUnlockedCount = useRef(stats.achievements.filter(a => a.unlockedAt).length);

  useEffect(() => {
    const currentUnlocked = stats.achievements.filter(a => a.unlockedAt);
    if (currentUnlocked.length > prevUnlockedCount.current) {
      const latest = [...currentUnlocked].sort((a, b) => 
        new Date(b.unlockedAt!).getTime() - new Date(a.unlockedAt!).getTime()
      )[0];
      setUnlockedBadge(latest);
    }
    prevUnlockedCount.current = currentUnlocked.length;
  }, [stats.achievements]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (lang) localStorage.setItem('smartteacher_lang', lang);
  }, [lang]);

  useEffect(() => {
    localStorage.setItem('smartteacher_stats', JSON.stringify(stats));
  }, [stats]);

  const gainXp = (amount: number) => {
    setStats(prev => {
      const newXp = prev.xp + amount;
      const nextLevelThreshold = prev.level * 1000;
      let newLevel = prev.level;
      let finalXp = newXp;

      if (newXp >= nextLevelThreshold) {
        newLevel += 1;
        finalXp = newXp - nextLevelThreshold;
        setShowLevelUp(true);
      }

      // Achievement checks
      const newAchievements = [...prev.achievements];
      
      // Level 10 Achievement
      if (newLevel >= 10 && !newAchievements.find(a => a.id === 'level10')?.unlockedAt) {
        const idx = newAchievements.findIndex(a => a.id === 'level10');
        if (idx !== -1) newAchievements[idx].unlockedAt = new Date().toISOString();
      }

      // 50 Questions solved
      if (prev.solvedCount >= 50 && !newAchievements.find(a => a.id === 'solver50')?.unlockedAt) {
        const idx = newAchievements.findIndex(a => a.id === 'solver50');
        if (idx !== -1) newAchievements[idx].unlockedAt = new Date().toISOString();
      }

      return {
        ...prev,
        xp: finalXp,
        level: newLevel,
        achievements: newAchievements
      };
    });
  };

  const handleCategorySelect = (cat: LessonCategory) => {
    setSelectedCategory(cat);
    setActiveTab('ai');
  };

  const handleTestComplete = (score: number) => {
    const xpEarned = score * 20;
    gainXp(xpEarned);
    setStats(prev => ({
      ...prev,
      solvedCount: prev.solvedCount + 3
    }));
    setActiveTab('home');
    setSelectedCategory(null);
  };

  const handleQuestionSolved = () => {
    gainXp(50);
    setStats(prev => ({
      ...prev,
      solvedCount: prev.solvedCount + 1
    }));
  };

  const handleTestSelection = (cat: LessonCategory, diff: string) => {
    setSelectedCategory(cat);
    setTestDifficulty(diff);
    setActiveTab('test');
  };

  if (!lang) {
    return <LanguageSelector onSelect={setLang} />;
  }

  const t = TRANSLATIONS[lang];

  return (
    <div className="max-w-md mx-auto bg-slate-50 min-h-screen font-sans selection:bg-blue-100 relative">
      <AnimatePresence>
        {showSplash && <SplashScreen onComplete={() => setShowSplash(false)} />}
        {showLevelUp && <LevelUpModal level={stats.level} onClose={() => setShowLevelUp(false)} />}
        {unlockedBadge && <BadgeModal badge={unlockedBadge} onClose={() => setUnlockedBadge(null)} />}
      </AnimatePresence>

      <main className="min-h-screen pb-20">
        <AnimatePresence mode="wait">
          {activeTab === 'home' && (
            <motion.div 
              key="home"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
            >
              <Dashboard stats={stats} onCategorySelect={handleCategorySelect} lang={lang} onNavigate={setActiveTab} />
            </motion.div>
          )}
          {activeTab === 'ai' && (
            <motion.div 
              key="ai"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              className="h-screen flex flex-col"
            >
              <div className="bg-white p-4 border-b border-slate-100 flex items-center gap-3 sticky top-0 z-10">
                <button onClick={() => {setActiveTab('home'); setSelectedCategory(null);}} className="p-2 hover:bg-slate-100 rounded-full">
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <div>
                  <h2 className="font-bold text-slate-900">{t.aiTeacher}</h2>
                  <p className="text-[10px] text-emerald-500 font-bold uppercase tracking-widest">{t.online}</p>
                </div>
                {selectedCategory && (
                  <div className="ml-auto flex gap-2">
                    <button 
                      onClick={() => setActiveTab('test-selection')}
                      className="px-3 py-1 rounded-full text-[10px] font-bold bg-orange-500 text-white flex items-center gap-1 shadow-sm"
                    >
                      <Zap className="w-3 h-3 fill-white" />
                      {t.testYourself}
                    </button>
                  </div>
                )}
              </div>
              <div className="flex-1 overflow-hidden">
                <AITeacher 
                  initialCategory={selectedCategory || undefined} 
                  lang={lang} 
                  voice={stats.voice} 
                  onVoiceChange={(v) => setStats(prev => ({ ...prev, voice: v }))}
                />
              </div>
            </motion.div>
          )}
          {activeTab === 'test-selection' && (
            <motion.div 
              key="test-selection"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <div className="bg-white p-4 border-b border-slate-100 flex items-center gap-3 sticky top-0 z-10">
                <button onClick={() => setActiveTab('home')} className="p-2 hover:bg-slate-100 rounded-full">
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <h2 className="font-bold text-slate-900">{t.takeTest}</h2>
              </div>
              <TestSelection lang={lang} onSelect={handleTestSelection} />
            </motion.div>
          )}
          {activeTab === 'test' && selectedCategory && (
            <motion.div 
              key="test"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <div className="bg-white p-4 border-b border-slate-100 flex items-center gap-3 sticky top-0 z-10">
                <button onClick={() => setActiveTab('test-selection')} className="p-2 hover:bg-slate-100 rounded-full">
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <h2 className="font-bold text-slate-900">{selectedCategory.name[lang]} {t.testYourself}</h2>
              </div>
              <TestSystem 
                category={selectedCategory} 
                difficulty={testDifficulty}
                onComplete={handleTestComplete} 
                onWrongAnswer={(topic) => {
                  setStats(prev => {
                    if (prev.weakTopics.includes(topic)) return prev;
                    return {
                      ...prev,
                      weakTopics: [...prev.weakTopics, topic].slice(-5) // Keep last 5 weak topics
                    };
                  });
                }}
                lang={lang} 
                voice={stats.voice}
              />
            </motion.div>
          )}
          {activeTab === 'solver' && (
            <motion.div 
              key="solver"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <QuestionSolver 
                lang={lang} 
                voice={stats.voice}
                onSolved={handleQuestionSolved} 
                onVoiceChange={(v) => setStats(prev => ({ ...prev, voice: v }))}
              />
            </motion.div>
          )}
          {activeTab === 'profile' && (
            <motion.div 
              key="profile"
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
            >
              <Profile 
                stats={stats} 
                lang={lang} 
                onUpdateVoice={(v) => setStats(prev => ({ ...prev, voice: v }))} 
              />
            </motion.div>
          )}
          {activeTab === 'leaderboard' && (
            <motion.div 
              key="leaderboard"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <Leaderboard stats={stats} lang={lang} />
            </motion.div>
          )}
          {activeTab === 'coach' && (
            <motion.div 
              key="coach"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1 }}
            >
              <LearningCoach stats={stats} lang={lang} />
            </motion.div>
          )}
          {activeTab === 'social' && (
            <motion.div 
              key="social"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <SocialLearning stats={stats} lang={lang} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white/90 backdrop-blur-xl border-t border-slate-100 px-6 py-3 flex justify-between items-center z-50 shadow-[0_-4px_20px_rgba(0,0,0,0.03)]">
        <NavButton 
          active={activeTab === 'home'} 
          onClick={() => {setActiveTab('home'); setSelectedCategory(null);}} 
          icon={Home} 
          label={lang === 'tr' ? 'Ana Sayfa' : lang === 'en' ? 'Home' : 'Start'} 
        />
        <NavButton 
          active={activeTab === 'coach'} 
          onClick={() => setActiveTab('coach')} 
          icon={BrainCircuit} 
          label={t.learningCoach} 
        />
        <NavButton 
          active={activeTab === 'test-selection'} 
          onClick={() => setActiveTab('test-selection')} 
          icon={BookOpen} 
          label={t.takeTest} 
        />
        <NavButton 
          active={activeTab === 'ai'} 
          onClick={() => setActiveTab('ai')} 
          icon={MessageSquare} 
          label={t.aiTeacher} 
        />
        <NavButton 
          active={activeTab === 'leaderboard'} 
          onClick={() => setActiveTab('leaderboard')} 
          icon={Trophy} 
          label={t.leaderboard} 
        />
        <NavButton 
          active={activeTab === 'profile'} 
          onClick={() => setActiveTab('profile')} 
          icon={User} 
          label={t.profile} 
        />
      </nav>
    </div>
  );
}

const NavButton = ({ active, onClick, icon: Icon, label }: { active: boolean; onClick: () => void; icon: any; label: string }) => (
  <button 
    onClick={onClick}
    className={cn(
      "flex flex-col items-center gap-1 transition-all duration-300",
      active ? "text-[#1e3a8a] scale-110" : "text-slate-400 hover:text-slate-600"
    )}
  >
    <div className={cn(
      "p-1.5 rounded-xl transition-colors",
      active && "bg-[#f0f4f8]"
    )}>
      <Icon className="w-6 h-6" />
    </div>
    <span className="text-[10px] font-bold uppercase tracking-tighter">{label}</span>
  </button>
);
