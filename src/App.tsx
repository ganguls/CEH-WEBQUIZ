import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShieldCheck, 
  Award, 
  Flame, 
  Bookmark, 
  HelpCircle, 
  BarChart3, 
  BookOpen, 
  RotateCw, 
  Search, 
  ChevronLeft, 
  ChevronRight, 
  Sparkles, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  SlidersHorizontal,
  BookmarkCheck,
  Check,
  AlertCircle,
  Brain,
  ListFilter
} from 'lucide-react';
import { questions } from './data/questions';
import { Question } from './types';

// Storage Key Constants
const ANSWERS_STORAGE_KEY = 'ceh_v13_answers';
const SAVED_STORAGE_KEY = 'ceh_v13_saved';
const STREAK_STORAGE_KEY = 'ceh_v13_streak';
const LAST_DATE_STORAGE_KEY = 'ceh_v13_last_date';

export default function App() {
  // Mobile UI Tabs: 'quiz' | 'flashcards' | 'saved' | 'stats'
  const [activeTab, setActiveTab] = useState<'quiz' | 'flashcards' | 'saved' | 'stats'>('quiz');
  
  // Quiz State
  const [answers, setAnswers] = useState<Record<number, number>>(() => {
    try {
      const persisted = localStorage.getItem(ANSWERS_STORAGE_KEY);
      return persisted ? JSON.parse(persisted) : {};
    } catch {
      return {};
    }
  });

  const [saved, setSaved] = useState<Record<number, boolean>>(() => {
    try {
      const persisted = localStorage.getItem(SAVED_STORAGE_KEY);
      return persisted ? JSON.parse(persisted) : {};
    } catch {
      return {};
    }
  });

  // Study Configuration
  const [isExamMode, setIsExamMode] = useState<boolean>(false);
  const [examSubmitted, setExamSubmitted] = useState<boolean>(false);
  const [examTimeRemaining, setExamTimeRemaining] = useState<number>(14400); // 4 hours in seconds (real CEH exam length)
  const [isTimerActive, setIsTimerActive] = useState<boolean>(false);
  
  // Navigation / Pagination States (Mobile Single-Card navigation by default, toggleable to view all)
  const [viewMode, setViewMode] = useState<'card' | 'list'>('card');
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState<number>(0);
  
  // Search & Filters
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'unanswered' | 'correct' | 'wrong'>('all');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  
  // Daily Streak Support
  const [streak, setStreak] = useState<number>(() => {
    try {
      const s = localStorage.getItem(STREAK_STORAGE_KEY);
      return s ? parseInt(s, 10) : 0;
    } catch {
      return 0;
    }
  });

  // Flashcards state
  const [flippedCards, setFlippedCards] = useState<Record<number, boolean>>({});

  // Persistence hooks
  useEffect(() => {
    localStorage.setItem(ANSWERS_STORAGE_KEY, JSON.stringify(answers));
  }, [answers]);

  useEffect(() => {
    localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(saved));
  }, [saved]);

  // Exam timer clock effect
  useEffect(() => {
    let timerId: NodeJS.Timeout;
    if (isExamMode && isTimerActive && examTimeRemaining > 0 && !examSubmitted) {
      timerId = setInterval(() => {
        setExamTimeRemaining(prev => {
          if (prev <= 1) {
            handleCompleteExam();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (timerId) clearInterval(timerId);
    };
  }, [isExamMode, isTimerActive, examTimeRemaining, examSubmitted]);

  // Handle streak calculations on device boot
  useEffect(() => {
    const checkStreak = () => {
      try {
        const todayStr = new Date().toDateString();
        const lastActive = localStorage.getItem(LAST_DATE_STORAGE_KEY);
        
        if (lastActive) {
          const yesterday = new Date();
          yesterday.setDate(yesterday.getDate() - 1);
          const yesterdayStr = yesterday.toDateString();

          if (lastActive === todayStr) {
            // Already active today; do nothing
          } else if (lastActive === yesterdayStr) {
            // Incremented streak
            const newStreak = streak === 0 ? 1 : streak;
            setStreak(newStreak);
            localStorage.setItem(STREAK_STORAGE_KEY, newStreak.toString());
            localStorage.setItem(LAST_DATE_STORAGE_KEY, todayStr);
          } else {
            // Streak broken, reset to 1
            setStreak(1);
            localStorage.setItem(STREAK_STORAGE_KEY, '1');
            localStorage.setItem(LAST_DATE_STORAGE_KEY, todayStr);
          }
        } else {
          // First time launching applet
          setStreak(1);
          localStorage.setItem(STREAK_STORAGE_KEY, '1');
          localStorage.setItem(LAST_DATE_STORAGE_KEY, todayStr);
        }
      } catch (err) {
        console.error('Failed to sync streak', err);
      }
    };
    checkStreak();
  }, []);

  // Format countdown string
  const formatTime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Toggle saving a question
  const toggleSaveQuestion = (qId: number, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setSaved(prev => ({
      ...prev,
      [qId]: !prev[qId]
    }));
  };

  // Record answer selection
  const handleAnswerSelect = (qId: number, optionIdx: number) => {
    if (isExamMode && examSubmitted) return;
    if (!isExamMode && answers[qId] !== undefined) return; // Answered already in practice mode

    setAnswers(prev => ({
      ...prev,
      [qId]: optionIdx
    }));

    // Increment streak on active session
    try {
      const todayStr = new Date().toDateString();
      const lastActive = localStorage.getItem(LAST_DATE_STORAGE_KEY);
      if (lastActive !== todayStr) {
        const newStreak = streak + 1;
        setStreak(newStreak);
        localStorage.setItem(STREAK_STORAGE_KEY, newStreak.toString());
        localStorage.setItem(LAST_DATE_STORAGE_KEY, todayStr);
      }
    } catch {}
  };

  // Start exam mode
  const handleStartExam = () => {
    setIsExamMode(true);
    setExamSubmitted(false);
    setExamTimeRemaining(14400); // 4 Hours standard
    setAnswers({});
    setIsTimerActive(true);
    setCurrentQuestionIdx(0);
  };

  // End exam mode, compute scores
  const handleCompleteExam = () => {
    setIsTimerActive(false);
    setExamSubmitted(true);
  };

  // Exit exam simulation back to practice mode
  const handleExitExam = () => {
    if (confirm("Are you sure you want to exit the exam simulation? Your answers will be cleared.")) {
      setIsExamMode(false);
      setExamSubmitted(false);
      setIsTimerActive(false);
      setAnswers({});
      setCurrentQuestionIdx(0);
    }
  };

  // Reset progress data
  const handleResetProgress = () => {
    if (confirm("This will erase all your answered history and bookmarks. Reset fully?")) {
      setAnswers({});
      setSaved({});
      setExamSubmitted(false);
      setIsExamMode(false);
      setIsTimerActive(false);
      setCurrentQuestionIdx(0);
      localStorage.removeItem(ANSWERS_STORAGE_KEY);
      localStorage.removeItem(SAVED_STORAGE_KEY);
    }
  };

  // Get distinct list of categories/tags from dynamic list
  const tags = useMemo(() => {
    const unique = new Map<string, string>();
    questions.forEach(q => {
      unique.set(q.tag, q.tagLabel);
    });
    return Array.from(unique.entries()).map(([tag, tagLabel]) => ({
      tag,
      tagLabel
    }));
  }, []);

  // Helper calculation to verify if a logged question has a matching correct answer state
  const isCorrect = (qId: number) => {
    const q = questions.find(item => item.id === qId);
    return q && answers[qId] !== undefined && answers[qId] === q.answer;
  };

  // Compute stats metrics
  const stats = useMemo(() => {
    const total = questions.length;
    const answered = Object.keys(answers).length;
    let correct = 0;
    let wrong = 0;

    questions.forEach(q => {
      if (answers[q.id] !== undefined) {
        if (answers[q.id] === q.answer) {
          correct++;
        } else {
          wrong++;
        }
      }
    });

    const completionPct = Math.round((answered / total) * 100) || 0;
    const accuracyPct = answered > 0 ? Math.round((correct / answered) * 100) : 0;

    // Tag-wise breakdown maps
    const tagStats: Record<string, { total: number; answered: number; correct: number; label: string }> = {};
    questions.forEach(q => {
      if (!tagStats[q.tag]) {
        tagStats[q.tag] = { total: 0, answered: 0, correct: 0, label: q.tagLabel };
      }
      tagStats[q.tag].total++;
      if (answers[q.id] !== undefined) {
        tagStats[q.tag].answered++;
        if (answers[q.id] === q.answer) {
          tagStats[q.tag].correct++;
        }
      }
    });

    return {
      total,
      answered,
      correct,
      wrong,
      completionPct,
      accuracyPct,
      tagStats
    };
  }, [answers]);

  // Apply Search + Tags + Answer status filters together
  const filteredQuestions = useMemo(() => {
    return questions.filter(q => {
      // 1. Search Query filter (matches on ID, Text, or choice texts)
      const matchesSearch = 
        q.text.toLowerCase().includes(searchQuery.toLowerCase()) || 
        q.id.toString() === searchQuery.trim() ||
        q.options.some(opt => opt.toLowerCase().includes(searchQuery.toLowerCase()));

      // 2. Main answer status filters
      let matchesStatus = true;
      if (statusFilter === 'unanswered') {
        matchesStatus = answers[q.id] === undefined;
      } else if (statusFilter === 'correct') {
        matchesStatus = answers[q.id] !== undefined && answers[q.id] === q.answer;
      } else if (statusFilter === 'wrong') {
        matchesStatus = answers[q.id] !== undefined && answers[q.id] !== q.answer;
      }

      // 3. Category tags filter
      const matchesTag = !selectedTag || q.tag === selectedTag;

      // 4. Saved filter (only when navigating via bookmarks context/tab)
      const matchesSaved = activeTab !== 'saved' || !!saved[q.id];

      return matchesSearch && matchesStatus && matchesTag && matchesSaved;
    });
  }, [searchQuery, statusFilter, selectedTag, activeTab, answers, saved]);

  // Handle safe single index navigation bounds
  const currentQuestion: Question | undefined = useMemo(() => {
    if (filteredQuestions.length === 0) return undefined;
    if (currentQuestionIdx >= filteredQuestions.length) {
      setCurrentQuestionIdx(Math.max(0, filteredQuestions.length - 1));
      return filteredQuestions[Math.max(0, filteredQuestions.length - 1)];
    }
    return filteredQuestions[currentQuestionIdx];
  }, [filteredQuestions, currentQuestionIdx]);

  // Move forward/backward in mobile card view with bounds checking
  const handlePrevQuestion = () => {
    if (currentQuestionIdx > 0) {
      setCurrentQuestionIdx(prev => prev - 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestionIdx < filteredQuestions.length - 1) {
      setCurrentQuestionIdx(prev => prev + 1);
    }
  };

  const currentTagColor = (tag: string) => {
    const map: Record<string, string> = {
      crypto: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
      network: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
      malware: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
      cloud: 'bg-teal-500/10 text-teal-400 border-teal-500/20',
      web: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
      social: 'bg-pink-500/10 text-pink-400 border-pink-500/20',
      mobile: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
      general: 'bg-slate-500/10 text-slate-400 border-slate-500/20'
    };
    return map[tag] || 'bg-slate-500/10 text-slate-400 border-slate-500/20';
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#070b13] text-[#f1f5f9] select-none font-sans overflow-x-hidden pb-24">
      {/* GLOWING AMBIENT BACKGROUNDS FOR MOBILE AESTHETICS */}
      <div className="absolute top-0 left-0 w-full h-[350px] bg-gradient-to-b from-brand-blue/5 via-transparent to-transparent pointer-events-none z-0" />
      <div className="absolute top-1/4 right-0 w-[200px] h-[200px] bg-brand-purple/5 blur-[100px] pointer-events-none z-0" />
      <div className="absolute bottom-1/4 left-0 w-[250px] h-[250px] bg-brand-primary/3 blur-[120px] pointer-events-none z-0" />

      {/* TOP HEADER */}
      <header className="sticky top-0 z-40 bg-[#070b13]/85 backdrop-blur-md border-b border-slate-800/80 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 bg-gradient-to-tr from-brand-blue to-brand-purple rounded-xl flex items-center justify-center shadow-lg shadow-brand-blue/20">
            <ShieldCheck className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="font-extrabold text-sm tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
              CEH v13
            </h1>
            <p className="text-[10px] text-[#94a3b8] font-semibold tracking-widest uppercase">
              Exam Prep Suite
            </p>
          </div>
        </div>

        {/* TOP METRICS GRID FOR QUICK ASSESSMENT */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 bg-brand-primary/10 border border-brand-primary/20 px-2.5 py-1 rounded-lg">
            <Flame className="w-4 h-4 text-brand-primary animate-pulse" />
            <span className="text-xs font-black text-brand-primary">{streak}d</span>
          </div>

          {!isExamMode ? (
            <button
              onClick={handleStartExam}
              className="px-3 py-1.5 bg-gradient-to-r from-brand-blue to-brand-purple text-xs font-bold rounded-lg shadow-lg hover:shadow-brand-blue/30 active:scale-95 transition-transform flex items-center gap-1"
            >
              <Clock className="w-3.5 h-3.5" />
              <span>Simulate Exam</span>
            </button>
          ) : (
            <button
              onClick={handleExitExam}
              className="px-2.5 py-1.5 bg-rose-500/10 border border-rose-500/25 text-rose-400 text-xs font-bold rounded-lg active:scale-95 transition-transform flex items-center gap-1"
            >
              <AlertCircle className="w-3.5 h-3.5" />
              <span>Exit Exam</span>
            </button>
          )}
        </div>
      </header>

      {/* TIMED EXAM MODE BANNER */}
      {isExamMode && (
        <div className="bg-gradient-to-r from-slate-900 via-brand-blue/10 to-slate-900 border-b border-brand-blue/20 px-4 py-2 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs">
            <div className="w-2 h-2 rounded-full bg-brand-blue animate-pulse" />
            <span className="font-semibold text-slate-300">Exam Mode Activated</span>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1 text-xs font-mono bg-black/40 border border-slate-800 px-2 py-0.5 rounded-md">
              <Clock className="w-3 text-brand-blue" />
              <span className="text-brand-blue font-bold tracking-wide">{formatTime(examTimeRemaining)}</span>
            </div>

            {!examSubmitted ? (
              <button
                onClick={handleCompleteExam}
                className="bg-brand-primary font-bold text-black text-xs px-3 py-1 rounded-md active:scale-95 transition"
              >
                Submit Exam
              </button>
            ) : (
              <span className="text-brand-primary text-xs font-extrabold flex items-center gap-1 bg-brand-primary/10 px-2 py-1 rounded-md border border-brand-primary/20">
                <Check className="w-3.5" /> Checked
              </span>
            )}
          </div>
        </div>
      )}

      {/* MAIN CONTAINER */}
      <main className="flex-1 px-4 py-4 max-w-md mx-auto w-full z-10">
        
        {/* QUIZ TAB VIEW */}
        {activeTab === 'quiz' && (
          <div className="space-y-4">
            
            {/* SEARCH AND QUICK FILTER CONTROLS */}
            <div className="space-y-2">
              <div className="relative">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input
                  type="text"
                  placeholder="Query question index or topic keywords..."
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setCurrentQuestionIdx(0);
                  }}
                  className="w-full bg-slate-900/60 border border-slate-800 rounded-xl py-2.5 pl-10 pr-4 text-sm focus:border-brand-blue focus:outline-none transition-all placeholder:text-slate-600 placeholder:text-xs text-[#f1f5f9]"
                />
              </div>

              {/* SEARCH & FILTER EXTRA DRAWER ICON & SWITCH VIEW */}
              <div className="flex items-center justify-between gap-2 overflow-x-auto py-1 scrollbar-none">
                <div className="flex items-center gap-1 bg-slate-950 p-1 border border-slate-800 rounded-lg">
                  <button
                    onClick={() => { setViewMode('card'); setCurrentQuestionIdx(0); }}
                    className={`px-3 py-1 rounded-md text-xs font-semibold select-none transition ${viewMode === 'card' ? 'bg-brand-blue text-white' : 'text-slate-400'}`}
                  >
                    Card
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`px-3 py-1 rounded-md text-xs font-semibold select-none transition ${viewMode === 'list' ? 'bg-brand-blue text-white' : 'text-slate-400'}`}
                  >
                    List
                  </button>
                </div>

                <div className="flex items-center gap-1">
                  <span className="text-[10px] text-slate-500 font-bold uppercase mr-1">Status:</span>
                  {(['all', 'unanswered', 'correct', 'wrong'] as const).map((status) => {
                    const labelMap = { all: 'All', unanswered: '⬜ Unans', correct: '✅ Correct', wrong: '❌ Incorrect' };
                    // Calculate quick labels count
                    const count = questions.filter(q => {
                      if (status === 'unanswered') return answers[q.id] === undefined;
                      if (status === 'correct') return answers[q.id] !== undefined && answers[q.id] === q.answer;
                      if (status === 'wrong') return answers[q.id] !== undefined && answers[q.id] !== q.answer;
                      return true;
                    }).length;

                    return (
                      <button
                        key={status}
                        onClick={() => {
                          setStatusFilter(status);
                          setCurrentQuestionIdx(0);
                        }}
                        className={`px-2.5 py-1 text-[11px] font-bold rounded-lg border transition ${
                          statusFilter === status 
                          ? 'bg-brand-blue/15 border-brand-blue text-brand-blue' 
                          : 'bg-slate-900/70 border-slate-800 text-slate-400'
                        }`}
                      >
                        {labelMap[status]} ({count})
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* FLOATING TOPICS CAROUSEL FOR COMPACT MOBILE CHIPS */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1.5 scrollbar-none">
                <button
                  onClick={() => { setSelectedTag(null); setCurrentQuestionIdx(0); }}
                  className={`flex-shrink-0 px-3 py-1 text-xs rounded-full border transition-all ${
                    selectedTag === null
                    ? 'bg-brand-purple border-brand-purple text-white font-semibold'
                    : 'bg-slate-900 border-slate-800 text-slate-400'
                  }`}
                >
                  All Categories
                </button>
                {tags.map((t) => (
                  <button
                    key={t.tag}
                    onClick={() => { setSelectedTag(t.tag); setCurrentQuestionIdx(0); }}
                    className={`flex-shrink-0 px-3 py-1 text-xs rounded-full border transition-all ${
                      selectedTag === t.tag
                      ? 'bg-brand-purple border-brand-purple text-white font-semibold shadow-md shadow-brand-purple/20'
                      : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    {t.tagLabel}
                  </button>
                ))}
              </div>
            </div>

            {/* RESULTS STATE WHEN EXAM MODE IS SUBMITTED */}
            {isExamMode && examSubmitted && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-slate-900/90 border border-brand-blue/30 p-5 rounded-2xl relative overflow-hidden shadow-2xl"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-blue/10 rounded-full blur-2xl" />
                <div className="text-center relative z-10 space-y-3">
                  <div className="inline-flex p-3 bg-brand-blue/15 rounded-2xl">
                    <Award className="w-8 h-8 text-brand-blue" />
                  </div>
                  <h3 className="text-lg font-bold">Exam Results Submitted</h3>
                  <p className="text-sm text-slate-400">
                    You answered <span className="font-bold text-white">{stats.answered}</span> out of <span className="font-bold text-white">{stats.total}</span> questions.
                  </p>
                  
                  {/* Accuracy Bar inside exam */}
                  <div className="py-2">
                    <div className="flex justify-between items-center text-xs text-slate-400 mb-1">
                      <span>Correct Answers Ratio</span>
                      <span className="font-black text-brand-primary">{stats.accuracyPct}% Accuracy</span>
                    </div>
                    <div className="w-full bg-slate-950 h-2.5 rounded-full overflow-hidden border border-slate-800">
                      <div 
                        className="bg-gradient-to-r from-brand-blue to-brand-purple h-full rounded-full transition-all duration-500"
                        style={{ width: `${stats.accuracyPct}%` }}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-2">
                    <div className="p-2 bg-slate-950 rounded-xl border border-slate-800 text-center">
                      <span className="text-[10px] text-slate-500 font-extrabold block">CORRECT</span>
                      <span className="text-base font-black text-brand-primary">{stats.correct}</span>
                    </div>
                    <div className="p-2 bg-slate-950 rounded-xl border border-slate-800 text-center">
                      <span className="text-[10px] text-slate-500 font-extrabold block">WRONG</span>
                      <span className="text-base font-black text-rose-400">{stats.wrong}</span>
                    </div>
                  </div>

                  {stats.accuracyPct >= 70 ? (
                    <div className="bg-brand-primary/10 border border-brand-primary/30 p-3 rounded-xl text-left flex items-start gap-2">
                      <Sparkles className="w-5 h-5 text-brand-primary flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="text-xs font-bold text-brand-primary">Congratulations!</h4>
                        <p className="text-[11px] text-slate-300">Your score exceeds the real CEH passing limit of 70%. You demonstrated expert compliance!</p>
                      </div>
                    </div>
                  ) : (
                    <div className="bg-rose-500/10 border border-rose-500/20 p-3 rounded-xl text-left flex items-start gap-2">
                      <AlertCircle className="w-5 h-5 text-rose-400 flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="text-xs font-bold text-rose-400">Review Required</h4>
                        <p className="text-[11px] text-slate-300">CEH requires at least an active 70% threshold. Try practice mode to read detailed explanations.</p>
                      </div>
                    </div>
                  )}

                  <button
                    onClick={handleExitExam}
                    className="w-full py-2 bg-slate-800 text-sm font-extrabold rounded-xl hover:bg-slate-750 transition"
                  >
                    Return to Practice Session
                  </button>
                </div>
              </motion.div>
            )}

            {/* IF NO RESULTS FOUND */}
            {filteredQuestions.length === 0 && (
              <div className="bg-slate-900 border border-slate-800 py-12 px-6 rounded-2xl text-center space-y-3">
                <HelpCircle className="w-8 h-8 text-slate-600 mx-auto" />
                <h3 className="font-bold text-slate-400 text-sm">No Matching Questions</h3>
                <p className="text-xs text-slate-500">
                  Try clearing active queries, selecting a different topic chip or resetting answer filters.
                </p>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setStatusFilter('all');
                    setSelectedTag(null);
                  }}
                  className="px-4 py-2 bg-slate-800 text-xs font-bold rounded-lg text-slate-300 hover:text-white"
                >
                  Clear Filters
                </button>
              </div>
            )}

            {/* MODE 1: SINGLE CARD MODE (Great for mobile index paging) */}
            {viewMode === 'card' && currentQuestion && (
              <div className="space-y-4">
                
                {/* PROGRESS HEADER FOR ACTIVE SUBSET */}
                <div className="flex items-center justify-between text-xs text-slate-500 bg-slate-950 px-3 py-2 border border-slate-800/60 rounded-xl">
                  <span>
                    Question <strong className="text-slate-200">{currentQuestionIdx + 1}</strong> of <strong className="text-slate-200">{filteredQuestions.length}</strong> filtered
                  </span>
                  <span>ID #{currentQuestion.id}</span>
                </div>

                {/* VISUAL EXAM CARD */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentQuestion.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.15 }}
                    className="bg-slate-900 border border-slate-850 rounded-2xl p-5 shadow-xl space-y-4 relative"
                  >
                    {/* BOOKMARK AND CATEGORY CHIP */}
                    <div className="flex items-center justify-between gap-4">
                      <span className={`px-2.5 py-1 rounded-md text-[10px] font-extrabold tracking-wider uppercase border ${currentTagColor(currentQuestion.tag)}`}>
                        {currentQuestion.tagLabel}
                      </span>

                      <button
                        onClick={(e) => toggleSaveQuestion(currentQuestion.id, e)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-white transition active:scale-95"
                      >
                        {saved[currentQuestion.id] ? (
                          <BookmarkCheck className="w-5 h-5 text-brand-primary" />
                        ) : (
                          <Bookmark className="w-5 h-5" />
                        )}
                      </button>
                    </div>

                    {/* QUESTION TEXT */}
                    <h3 className="text-sm md:text-base font-medium leading-relaxed text-slate-100 font-sans select-text">
                      {currentQuestion.text}
                    </h3>

                    {/* OPTIONS SELECTION GRID */}
                    <div className="space-y-2 pt-2">
                      {currentQuestion.options.map((option, idx) => {
                        const letter = ['A', 'B', 'C', 'D'][idx];
                        const isSelected = answers[currentQuestion.id] === idx;
                        const answered = answers[currentQuestion.id] !== undefined;
                        const isCorrectOption = idx === currentQuestion.answer;

                        // Visual styling states (different for study mode vs exam mode)
                        let containerStyle = "bg-[#0b101d] border-slate-800 text-slate-300";
                        let keyStyle = "bg-slate-800 text-slate-400 border-slate-700";

                        if (isExamMode) {
                          if (isSelected) {
                            containerStyle = "bg-brand-blue/15 border-brand-blue text-brand-blue font-semibold";
                            keyStyle = "bg-brand-blue text-white border-brand-blue";
                          }
                          if (examSubmitted) {
                            if (isCorrectOption) {
                              containerStyle = "bg-brand-primary/15 border-brand-primary text-brand-primary font-bold";
                              keyStyle = "bg-brand-primary text-black border-brand-primary";
                            } else if (isSelected) {
                              containerStyle = "bg-rose-500/15 border-rose-500 text-rose-400";
                              keyStyle = "bg-rose-500 text-white border-rose-500";
                            }
                          }
                        } else {
                          // Practice study mode
                          if (answered) {
                            if (isCorrectOption) {
                              containerStyle = "bg-[#102b21] border-brand-primary text-brand-primary font-bold shadow-md shadow-brand-primary/5";
                              keyStyle = "bg-brand-primary text-black border-brand-primary";
                            } else if (isSelected) {
                              containerStyle = "bg-[#2d1818] border-rose-500 text-rose-400";
                              keyStyle = "bg-rose-500 text-white border-rose-500";
                            } else {
                              containerStyle = "opacity-50 bg-[#070b13] border-slate-900 text-slate-500";
                              keyStyle = "bg-slate-950 text-slate-600 border-slate-900";
                            }
                          } else {
                            containerStyle = "hover:border-slate-700 hover:bg-[#0f1725] active:bg-[#111e33] cursor-pointer transition-all duration-150";
                          }
                        }

                        return (
                          <div
                            key={idx}
                            id={`opt-${currentQuestion.id}-${idx}`}
                            onClick={() => handleAnswerSelect(currentQuestion.id, idx)}
                            className={`flex items-start gap-3 p-3.5 rounded-xl border text-left text-xs md:text-sm select-text transition-transform active:scale-[0.99] ${containerStyle}`}
                            style={{ WebkitTapHighlightColor: 'transparent' }}
                          >
                            <span className={`w-6 h-6 rounded-md font-black text-[11px] flex items-center justify-center border shrink-0 ${keyStyle}`}>
                              {letter}
                            </span>
                            <span className="leading-relaxed leading-6 flex-1 font-mono pt-0.5">
                              {option}
                            </span>

                            {/* Correct / wrong visual cues */}
                            {!isExamMode && answered && (
                              <span className="shrink-0 self-center">
                                {isCorrectOption ? (
                                  <CheckCircle2 className="w-5 h-5 text-brand-primary" />
                                ) : (
                                  isSelected && <XCircle className="w-5 h-5 text-rose-400" />
                                )}
                              </span>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {/* PRACTICE STUDY EXPLANATION POPUP */}
                    {!isExamMode && answers[currentQuestion.id] !== undefined && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`p-4 rounded-xl text-xs space-y-1.5 border leading-relaxed bg-black/40 ${
                          isCorrect(currentQuestion.id) 
                          ? 'border-brand-primary/20 text-slate-300' 
                          : 'border-rose-500/20 text-slate-300'
                        }`}
                      >
                        <h4 className={`font-black tracking-wider uppercase text-[10px] flex items-center gap-1.5 ${
                          isCorrect(currentQuestion.id) ? 'text-brand-primary' : 'text-rose-400'
                        }`}>
                          <Brain className="w-4 h-4" />
                          <span>Detailed Explanation</span>
                        </h4>
                        <p className="text-[#94a3b8] leading-relaxed font-sans select-text">
                          {currentQuestion.explanation}
                        </p>
                      </motion.div>
                    )}
                  </motion.div>
                </AnimatePresence>

                {/* BOTTOM PAGINATION CONTROLLER BAR – OPTIMIZED FOR COMFORTABLE THUMB TOUCH TARGETER */}
                <div className="flex gap-2 items-center justify-between">
                  <button
                    onClick={handlePrevQuestion}
                    disabled={currentQuestionIdx === 0}
                    className="flex-1 py-3 px-4 bg-slate-900 border border-slate-800 disabled:opacity-40 disabled:pointer-events-none rounded-xl font-bold text-xs flex items-center justify-center gap-1 active:bg-slate-800 text-slate-300 transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Previous</span>
                  </button>

                  <button
                    onClick={handleNextQuestion}
                    disabled={currentQuestionIdx === filteredQuestions.length - 1}
                    className="flex-1 py-3 px-4 bg-slate-900 border border-slate-800 disabled:opacity-40 disabled:pointer-events-none rounded-xl font-bold text-xs flex items-center justify-center gap-1 active:bg-slate-800 text-slate-300 transition-colors"
                  >
                    <span>Next</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* MODE 2: CONTINUOUS SCROLL LIST VIEW */}
            {viewMode === 'list' && (
              <div className="space-y-4">
                {filteredQuestions.map((q, qIndex) => (
                  <div
                    key={q.id}
                    id={`card-list-${q.id}`}
                    className="bg-slate-900 border border-slate-850 p-4 rounded-2xl space-y-3 relative"
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] bg-slate-950 font-bold px-2.5 py-1 text-slate-500 rounded-md">
                        #{q.id}
                      </span>
                      <span className={`px-2 py-0.5 rounded text-[9px] font-black uppercase border ${currentTagColor(q.tag)}`}>
                        {q.tagLabel}
                      </span>
                    </div>

                    <h3 className="text-xs md:text-sm text-slate-200 select-text leading-relaxed">
                      {q.text}
                    </h3>

                    {/* Options */}
                    <div className="space-y-1.5 pt-1">
                      {q.options.map((option, idx) => {
                        const letter = ['A', 'B', 'C', 'D'][idx];
                        const isSelected = answers[q.id] === idx;
                        const answered = answers[q.id] !== undefined;
                        const isCorrectOption = idx === q.answer;

                        let style = "bg-[#0b101d] border-slate-850 text-slate-400";
                        if (answered) {
                          if (isCorrectOption) {
                            style = "bg-brand-primary/10 border-brand-primary text-brand-primary font-bold";
                          } else if (isSelected) {
                            style = "bg-rose-500/10 border-rose-500 text-rose-400";
                          } else {
                            style = "opacity-40 bg-slate-950 border-transparent text-slate-500";
                          }
                        }

                        return (
                          <div
                            key={idx}
                            onClick={() => handleAnswerSelect(q.id, idx)}
                            className={`flex gap-2 items-start p-2 rounded-lg border text-xs select-text transition active:scale-[0.99] ${style}`}
                          >
                            <span className={`w-5 h-5 border rounded flex shrink-0 items-center justify-center font-bold font-mono text-[9px] ${
                              isSelected ? 'bg-brand-blue border-brand-blue text-white' : 'bg-slate-800 border-slate-750 text-slate-500'
                            }`}>
                              {letter}
                            </span>
                            <span className="flex-1 font-mono pt-0.5">{option}</span>
                          </div>
                        );
                      })}
                    </div>

                    {/* Explanation */}
                    {!isExamMode && answers[q.id] !== undefined && (
                      <div className="p-3 bg-black/30 border border-slate-800 rounded-lg text-[11px] text-slate-400 font-sans leading-relaxed select-text">
                        <strong>Explanation:</strong> {q.explanation}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* STUDY MODE: SMART FLASHCARDS INTERACTIVE STUDIER */}
        {activeTab === 'flashcards' && (
          <div className="space-y-5">
            <div className="text-center">
              <h2 className="text-base font-bold text-white flex items-center justify-center gap-2">
                <BookOpen className="w-5 h-5 text-brand-purple" />
                <span>CEH v13 Study Flashcards</span>
              </h2>
              <p className="text-xs text-[#94a3b8] mt-1">
                Tap card to reveal the correct answer and core ethical rationale.
              </p>
            </div>

            {/* Filter pills for flashcards */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1.5 scrollbar-none justify-center">
              <button
                onClick={() => setSelectedTag(null)}
                className={`px-3 py-1 text-[11px] rounded-full border transition ${
                  selectedTag === null ? 'bg-brand-purple border-brand-purple text-white' : 'bg-slate-900 border-slate-800 text-slate-400'
                }`}
              >
                All (126)
              </button>
              {tags.map(t => (
                <button
                  key={t.tag}
                  onClick={() => setSelectedTag(t.tag)}
                  className={`px-3 py-1 text-[11px] rounded-full border transition ${
                    selectedTag === t.tag ? 'bg-brand-purple border-brand-purple text-white' : 'bg-slate-900 border-slate-800 text-slate-400'
                  }`}
                >
                  {t.tagLabel}
                </button>
              ))}
            </div>

            {filteredQuestions.length > 0 ? (
              <div className="space-y-4">
                {/* Visual state indicator */}
                <div className="text-xs text-slate-500 bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-800 text-center">
                  Showing <strong>{filteredQuestions.length}</strong> available study cards
                </div>

                <AnimatePresence mode="wait">
                  {currentQuestion && (
                    <div className="space-y-4">
                      <div 
                        onClick={() => setFlippedCards(p => ({ ...p, [currentQuestion.id]: !p[currentQuestion.id] }))}
                        className="cursor-pointer min-h-[280px] perspective-1000 md:min-h-[300px] flex"
                      >
                        <motion.div
                          key={currentQuestion.id}
                          className="w-full relative shadow-lg rounded-2xl"
                          style={{ transformStyle: 'preserve-3d' }}
                          animate={{ rotateY: flippedCards[currentQuestion.id] ? 180 : 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          {/* FRONT SIDE (Question) */}
                          <div 
                            className="absolute inset-0 bg-slate-900 border border-slate-800 p-6 rounded-2xl flex flex-col justify-between"
                            style={{ backfaceVisibility: 'hidden' }}
                          >
                            <div className="flex justify-between items-center text-xs text-slate-500">
                              <span>#{currentQuestion.id}</span>
                              <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase border ${currentTagColor(currentQuestion.tag)}`}>
                                {currentQuestion.tagLabel}
                              </span>
                            </div>

                            <div className="my-auto py-4">
                              <h3 className="text-sm md:text-base font-medium leading-relaxed text-slate-100 text-center">
                                {currentQuestion.text}
                              </h3>
                            </div>

                            <div className="text-center text-[10px] text-brand-purple font-bold tracking-wider uppercase animate-bounce">
                              👇 Tap Card to Reveal Answer
                            </div>
                          </div>

                          {/* BACK SIDE (Answer & Rationale) */}
                          <div 
                            className="absolute inset-0 bg-[#081324] border border-brand-blue/30 p-6 rounded-2xl flex flex-col justify-between text-slate-300"
                            style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                          >
                            <div className="flex justify-between items-center text-xs">
                              <span className="text-brand-primary font-black uppercase">Correct Key</span>
                              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black bg-brand-primary/10 text-brand-primary border border-brand-primary/20">
                                OPTION {['A', 'B', 'C', 'D'][currentQuestion.answer]}
                              </span>
                            </div>

                            <div className="my-auto py-3 space-y-3">
                              <div className="bg-[#0b1a30] border border-slate-800 p-3 rounded-xl text-xs flex items-start gap-2">
                                <span className="bg-brand-primary font-black text-black w-5 h-5 rounded flex items-center justify-center shrink-0">
                                  {['A', 'B', 'C', 'D'][currentQuestion.answer]}
                                </span>
                                <p className="font-mono text-slate-200">
                                  {currentQuestion.options[currentQuestion.answer]}
                                </p>
                              </div>

                              <div className="text-xs text-slate-400 leading-relaxed font-sans">
                                <strong>Rationale:</strong> {currentQuestion.explanation}
                              </div>
                            </div>

                            <div className="text-center text-[10px] text-slate-500 font-bold uppercase">
                              Tap Card to flip back
                            </div>
                          </div>
                        </motion.div>
                      </div>

                      {/* Card Page Navigator */}
                      <div className="flex gap-2 justify-between">
                        <button
                          onClick={handlePrevQuestion}
                          disabled={currentQuestionIdx === 0}
                          className="flex-1 py-3 px-4 bg-slate-900 border border-slate-800 disabled:opacity-40 disabled:pointer-events-none rounded-xl font-bold text-xs flex items-center justify-center gap-1 active:bg-[#101725] text-slate-300 transition-all"
                        >
                          <ChevronLeft className="w-4 h-4" />
                          <span>Prev Card</span>
                        </button>

                        <button
                          onClick={handleNextQuestion}
                          disabled={currentQuestionIdx === filteredQuestions.length - 1}
                          className="flex-1 py-3 px-4 bg-slate-900 border border-slate-800 disabled:opacity-40 disabled:pointer-events-none rounded-xl font-bold text-xs flex items-center justify-center gap-1 active:bg-[#101725] text-slate-300 transition-all"
                        >
                          <span>Next Card</span>
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 text-center text-slate-500 text-xs">
                No cards match this filter topic. Select another chip.
              </div>
            )}
          </div>
        )}

        {/* BOOKMARKS STUDY CONTAINER */}
        {activeTab === 'saved' && (
          <div className="space-y-4">
            <div className="text-center space-y-1">
              <h2 className="text-base font-bold text-white flex items-center justify-center gap-2">
                <Bookmark className="w-5 h-5 text-brand-primary" />
                <span>Bookmarks & Saved Cards</span>
              </h2>
              <p className="text-xs text-slate-400">
                Study resources flagged in practice sessions for comprehensive review.
              </p>
            </div>

            {filteredQuestions.length > 0 ? (
              <div className="space-y-4">
                {/* Saved list options */}
                <div className="bg-slate-950 px-3 py-1.5 text-center text-xs text-slate-500 rounded-lg border border-slate-800">
                  You have bookmarked <strong>{filteredQuestions.length}</strong> items.
                </div>

                {filteredQuestions.map((q) => (
                  <div key={q.id} className="bg-slate-900 border border-slate-850 rounded-2xl p-4 space-y-3 relative">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-500">ID #{q.id}</span>
                      <div className="flex items-center gap-2">
                        <span className={`px-2 py-0.5 rounded text-[9px] font-extrabold uppercase border ${currentTagColor(q.tag)}`}>
                          {q.tagLabel}
                        </span>
                        <button
                          onClick={() => toggleSaveQuestion(q.id)}
                          className="text-brand-primary shrink-0 active:scale-90"
                        >
                          <BookmarkCheck className="w-5 h-5" />
                        </button>
                      </div>
                    </div>

                    <h3 className="text-xs md:text-sm text-slate-200 leading-relaxed font-sans font-medium">
                      {q.text}
                    </h3>

                    <div className="bg-brand-primary/10 border border-brand-primary/20 p-3 rounded-xl text-xs">
                      <div className="flex items-center gap-1.5 text-brand-primary font-extrabold text-[10px] uppercase mb-1">
                        <Check className="w-4 h-4" /> Correct Answer Option {['A', 'B', 'C', 'D'][q.answer]}
                      </div>
                      <p className="text-slate-100 font-mono mb-2">
                        {q.options[q.answer]}
                      </p>
                      <hr className="border-slate-800/80 my-2" />
                      <p className="text-slate-400 text-[11px] leading-relaxed">
                        {q.explanation}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-slate-900 border border-slate-800 py-12 px-6 rounded-2xl text-center space-y-3 text-slate-500">
                <Bookmark className="w-8 h-8 mx-auto opacity-50 text-slate-600" />
                <h3 className="font-bold text-slate-400 text-sm">No Saved Bookmarks</h3>
                <p className="text-xs text-slate-500">
                  Tap the bookmark ribbon icon inside cards or questions while practicing to save objects here for future reference.
                </p>
              </div>
            )}
          </div>
        )}

        {/* STUDY ANALYTICS DASHBOARD */}
        {activeTab === 'stats' && (
          <div className="space-y-4">
            <div className="text-center space-y-1">
              <h2 className="text-base font-bold text-white flex items-center justify-center gap-2">
                <BarChart3 className="w-5 h-5 text-brand-blue" />
                <span>Enterprise Security Analytics</span>
              </h2>
              <p className="text-xs text-slate-500">
                Interactive metrics reporting diagnostic scores and streak ratios.
              </p>
            </div>

            {/* QUICK STATS ROUND CARDS */}
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl flex items-center gap-3">
                <div className="p-2.5 bg-brand-blue/10 rounded-lg text-brand-blue">
                  <BarChart3 className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 font-extrabold block">TOTAL EFFORT</span>
                  <span className="text-sm font-black text-slate-100">{stats.answered} / {stats.total}</span>
                </div>
              </div>

              <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl flex items-center gap-3">
                <div className="p-2.5 bg-brand-primary/10 rounded-lg text-brand-primary">
                  <Flame className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 font-extrabold block">DAILY STREAK</span>
                  <span className="text-sm font-black text-brand-primary">{streak} Days</span>
                </div>
              </div>
            </div>

            {/* RING SCORE COMPLETION SUMMARY */}
            <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl flex items-center gap-5">
              <div className="relative w-20 h-20 shrink-0">
                {/* Visual Circle Meter */}
                <svg className="w-full h-full" viewBox="0 0 36 36">
                  <path
                    className="text-slate-950 font-bold"
                    strokeWidth="3"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                  <path
                    className="text-brand-blue"
                    strokeWidth="3.5"
                    strokeDasharray={`${stats.completionPct}, 100`}
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-sm font-black text-brand-blue">{stats.completionPct}%</span>
                  <span className="text-[8px] text-slate-500 font-bold uppercase">Done</span>
                </div>
              </div>

              <div className="flex-1 space-y-1">
                <h4 className="font-bold text-xs text-slate-200">Study Progress Track</h4>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  You resolved <strong className="text-slate-200">{stats.answered}</strong> questions out of <strong className="text-slate-200">126</strong> available items. Answer remaining {126 - stats.answered} cards to achieve complete preparation.
                </p>
              </div>
            </div>

            {/* PERFORMANCE ANALYSIS */}
            <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl space-y-3">
              <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
                <Brain className="w-4 h-4 text-brand-purple" />
                <span>Domain Performance Metrics</span>
              </h3>

              <div className="space-y-3.5">
                {Object.entries(stats.tagStats).map(([key, rawValue]) => {
                  const value = rawValue as { total: number; answered: number; correct: number; label: string };
                  const accuracy = value.answered > 0 ? Math.round((value.correct / value.answered) * 100) : 0;
                  return (
                    <div key={key} className="space-y-1">
                      <div className="flex justify-between items-center text-[11px]">
                        <span className="font-semibold text-slate-300">{value.label}</span>
                        <div className="text-[10px] text-slate-400">
                          {value.correct}/{value.answered} correct • <strong className="text-brand-primary">{accuracy}%</strong>
                        </div>
                      </div>
                      
                      {/* Metric Bar */}
                      <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden border border-slate-800/80">
                        <div 
                          className="bg-gradient-to-r from-brand-blue to-brand-purple h-full rounded-full transition-all"
                          style={{ width: `${accuracy}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* DANGER CONTROL ACTIONS */}
            <div className="bg-slate-900/40 border border-slate-800/60 p-4 rounded-2xl space-y-3">
              <div className="space-y-1">
                <h4 className="text-xs font-bold text-slate-200">Database Management</h4>
                <p className="text-[10px] text-slate-500 leading-relaxed">
                  Reset parameters anytime to restart exam prep simulations or erase active streak logs completely.
                </p>
              </div>

              <button
                onClick={handleResetProgress}
                className="w-full py-2 bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-black rounded-xl active:scale-95 transition-all"
              >
                Reset All Progress & Stats
              </button>
            </div>
          </div>
        )}
      </main>

      {/* MOBILE-FIRST FLOATING THUMB ACTIONS BOTTOM BAR */}
      <nav className="fixed bottom-0 left-0 right-0 z-45 bg-[#070b13]/90 backdrop-blur-xl border-t border-slate-800/80 px-4 py-2 shadow-2xl shadow-black/80">
        <div className="max-w-md mx-auto flex justify-between items-center">
          
          <button
            onClick={() => { setActiveTab('quiz'); setStatusFilter('all'); setSelectedTag(null); }}
            className={`flex flex-col items-center gap-1 p-2 rounded-xl transition ${
              activeTab === 'quiz' ? 'text-brand-primary' : 'text-slate-400'
            }`}
          >
            <ShieldCheck className="w-5.5 h-5.5" />
            <span className="text-[10px] font-bold">Quiz Prep</span>
          </button>

          <button
            onClick={() => { setActiveTab('flashcards'); setSelectedTag(null); }}
            className={`flex flex-col items-center gap-1 p-2 rounded-xl transition ${
              activeTab === 'flashcards' ? 'text-brand-purple' : 'text-slate-400'
            }`}
          >
            <BookOpen className="w-5.5 h-5.5" />
            <span className="text-[10px] font-bold">Flashcards</span>
          </button>

          <button
            onClick={() => { setActiveTab('saved'); setStatusFilter('all'); setSelectedTag(null); }}
            className={`flex flex-col items-center gap-1 p-2 rounded-xl transition ${
              activeTab === 'saved' ? 'text-brand-primary' : 'text-slate-400'
            }`}
          >
            <Bookmark className="w-5.5 h-5.5" />
            <span className="text-[10px] font-bold">Bookmarks</span>
          </button>

          <button
            onClick={() => setActiveTab('stats')}
            className={`flex flex-col items-center gap-1 p-2 rounded-xl transition relative ${
              activeTab === 'stats' ? 'text-brand-blue' : 'text-slate-400'
            }`}
          >
            <BarChart3 className="w-5.5 h-5.5" />
            <span className="text-[10px] font-bold">Analytics</span>
          </button>

        </div>
      </nav>
    </div>
  );
}
