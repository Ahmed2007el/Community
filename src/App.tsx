import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, XCircle, ChevronRight, RefreshCw, Activity, Check } from 'lucide-react';
import { questions, Question } from './data/questions';

type GameState = 'welcome' | 'playing' | 'summary';

export default function App() {
  const [gameState, setGameState] = useState<GameState>(() => {
    try {
      const saved = localStorage.getItem('quiz_state');
      if (saved) return JSON.parse(saved).gameState ?? 'welcome';
    } catch {}
    return 'welcome';
  });
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(() => {
    try {
      const saved = localStorage.getItem('quiz_state');
      if (saved) return JSON.parse(saved).currentQuestionIndex ?? 0;
    } catch {}
    return 0;
  });
  const [selectedOptionIndex, setSelectedOptionIndex] = useState<number | null>(() => {
    try {
      const saved = localStorage.getItem('quiz_state');
      if (saved) {
        const val = JSON.parse(saved).selectedOptionIndex;
        return val !== undefined ? val : null;
      }
    } catch {}
    return null;
  });
  const [isAnswerRevealed, setIsAnswerRevealed] = useState(() => {
    try {
      const saved = localStorage.getItem('quiz_state');
      if (saved) return JSON.parse(saved).isAnswerRevealed ?? false;
    } catch {}
    return false;
  });
  const [score, setScore] = useState(() => {
    try {
      const saved = localStorage.getItem('quiz_state');
      if (saved) return JSON.parse(saved).score ?? 0;
    } catch {}
    return 0;
  });
  const [answers, setAnswers] = useState<boolean[]>(() => {
    try {
      const saved = localStorage.getItem('quiz_state');
      if (saved) return JSON.parse(saved).answers ?? [];
    } catch {}
    return [];
  });

  useEffect(() => {
    const state = {
      gameState,
      currentQuestionIndex,
      selectedOptionIndex,
      isAnswerRevealed,
      score,
      answers,
    };
    localStorage.setItem('quiz_state', JSON.stringify(state));
  }, [gameState, currentQuestionIndex, selectedOptionIndex, isAnswerRevealed, score, answers]);

  const totalQuestions = questions.length;
  const currentQuestion: Question = questions[currentQuestionIndex];

  const handleStartQuiz = () => {
    setGameState('playing');
    setCurrentQuestionIndex(0);
    setScore(0);
    setSelectedOptionIndex(null);
    setIsAnswerRevealed(false);
    setAnswers([]);
  };

  const handleOptionSelect = (index: number) => {
    if (isAnswerRevealed) return;
    
    setSelectedOptionIndex(index);
    setIsAnswerRevealed(true);

    const isCorrect = index === currentQuestion.correctAnswerIndex;
    if (isCorrect) {
      setScore((prev) => prev + 1);
    }
    
    setAnswers(prev => {
      const newAnswers = [...prev];
      newAnswers[currentQuestionIndex] = isCorrect;
      return newAnswers;
    });
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
      setSelectedOptionIndex(null);
      setIsAnswerRevealed(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setGameState('summary');
    }
  };

  const progressPercentage = (currentQuestionIndex / totalQuestions) * 100;

  return (
    <div className="min-h-screen bg-sky-50 text-slate-900 font-sans flex flex-col selection:bg-indigo-100 overflow-x-hidden">
      {/* Header */}
      <header className="bg-indigo-600 p-4 md:p-6 flex flex-wrap justify-between items-center shadow-lg z-10 sticky top-0">
        <div className="flex items-center gap-4">
          <div className="bg-white/20 p-2 md:p-3 rounded-2xl">
            <Activity className="w-6 h-6 md:w-8 md:h-8 text-white" />
          </div>
          <div>
            <h1 className="text-xl md:text-2xl font-bold text-white leading-tight">
              Health Delivery System Exam
            </h1>
            <p className="text-indigo-100 text-xs md:text-sm">Health administration & delivery</p>
          </div>
        </div>
        
        {gameState !== 'welcome' && (
           <div className="flex items-center gap-4 md:gap-6 mt-4 md:mt-0 ml-auto md:ml-0">
             {gameState === 'playing' && (
               <div className="hidden sm:block text-right mr-2">
                 <div className="text-xs text-indigo-200 uppercase tracking-widest font-bold">Progress</div>
                 <div className="text-xl md:text-2xl font-mono font-black text-white">{currentQuestionIndex + 1}/{totalQuestions}</div>
               </div>
             )}
            <button 
              onClick={() => { if(confirm('Are you sure you want to restart?')) handleStartQuiz() }}
              className="bg-orange-400 hover:bg-orange-500 text-white font-bold py-2 md:py-3 px-4 md:px-6 rounded-2xl shadow-md transition-all whitespace-nowrap text-sm md:text-base"
            >
              Restart
            </button>
          </div>
        )}
      </header>

      {/* Main Content Area */}
      <main className={`flex-1 flex w-full max-w-7xl mx-auto p-4 md:p-8 ${gameState === 'playing' ? 'flex-col md:flex-row gap-6' : 'items-center justify-center'}`}>
        <AnimatePresence mode="wait">
          {gameState === 'welcome' && (
            <motion.div
              key="welcome"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-2xl w-full bg-white rounded-[40px] shadow-xl overflow-hidden p-8 md:p-12 text-center border-4 border-indigo-100"
            >
              <div className="w-20 h-20 bg-indigo-100 text-indigo-600 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-sm">
                <Activity className="w-10 h-10" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 tracking-tight text-slate-800 leading-snug">
                Welcome to the Exam
              </h2>
              <p className="text-lg md:text-xl text-slate-600 mb-10 leading-relaxed font-medium">
                Test your knowledge on health systems, their building blocks, policies, and management functions. The quiz consists of 50 questions.
              </p>
              <button
                onClick={handleStartQuiz}
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-5 px-8 rounded-3xl shadow-lg shadow-indigo-200 transition-all transform active:scale-[0.98] flex items-center justify-center gap-3 text-xl"
              >
                Start Exam <ChevronRight className="w-6 h-6" />
              </button>
            </motion.div>
          )}

          {gameState === 'playing' && (
            <motion.div
              key="playing"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="flex-1 flex flex-col gap-6 min-w-0"
            >
              <div className="bg-white rounded-[40px] shadow-xl p-6 md:p-10 flex-1 relative border-4 border-indigo-100 overflow-hidden">
                <div className="absolute top-0 left-0 w-2 h-full bg-indigo-500"></div>
                <div className="mb-8">
                  <span className="bg-indigo-100 text-indigo-700 px-4 py-2 rounded-full font-bold text-sm uppercase tracking-wide inline-block">
                    Question {String(currentQuestionIndex + 1).padStart(2, '0')} of {totalQuestions}
                  </span>
                  <h2 className="text-2xl md:text-3xl font-bold text-slate-800 mt-6 md:mt-8 leading-snug lg:leading-tight">
                    {currentQuestion.text}
                  </h2>
                </div>

                {/* Options */}
                <div className="space-y-4">
                  {currentQuestion.options.map((option, index) => {
                    const isSelected = selectedOptionIndex === index;
                    const isCorrect = index === currentQuestion.correctAnswerIndex;
                    const showSuccess = isAnswerRevealed && isCorrect;
                    const showError = isAnswerRevealed && isSelected && !isCorrect;
                    const isFaded = isAnswerRevealed && !isSelected && !isCorrect;

                    return (
                      <button
                        key={index}
                        onClick={() => handleOptionSelect(index)}
                        disabled={isAnswerRevealed}
                        className={`
                          w-full group relative flex items-center p-4 md:p-5 rounded-3xl border-2 text-left transition-all
                          ${!isAnswerRevealed ? 'cursor-pointer border-slate-100 hover:border-indigo-500 hover:bg-indigo-50 bg-white' : ''}
                          ${isSelected && !isAnswerRevealed ? 'border-indigo-500 bg-indigo-50' : ''}
                          ${showSuccess ? 'border-green-500 bg-green-50 z-10' : ''}
                          ${showError ? 'border-red-500 bg-red-50' : ''}
                          ${isFaded ? 'opacity-50 border-slate-100 bg-slate-50' : ''}
                          ${isAnswerRevealed && !showSuccess && !showError && !isFaded ? 'border-slate-100 bg-white' : ''}
                        `}
                      >
                        <div className={`
                          shrink-0 w-10 h-10 rounded-full border-2 flex items-center justify-center mr-4 font-bold transition-all
                          ${!isAnswerRevealed && !isSelected ? 'border-indigo-200 text-indigo-400 group-hover:bg-indigo-500 group-hover:text-white group-hover:border-indigo-500' : ''}
                          ${isSelected && !isAnswerRevealed ? 'bg-indigo-500 text-white border-indigo-500' : ''}
                          ${showSuccess ? 'bg-green-500 text-white border-green-500' : ''}
                          ${showError ? 'bg-red-500 text-white border-red-500' : ''}
                          ${isFaded ? 'border-slate-200 text-slate-400' : ''}
                        `}>
                          {showSuccess ? <Check className="w-6 h-6" strokeWidth={3} /> :
                           showError ? <XCircle className="w-6 h-6" /> :
                           String.fromCharCode(65 + index)}
                        </div>
                        
                        <span className={`text-lg md:text-xl font-medium leading-snug flex-1 ${isFaded ? 'text-slate-500' : 'text-slate-700'} ${showSuccess || (isSelected && !isAnswerRevealed) ? 'font-bold text-slate-800' : ''}`}>
                          {option}
                        </span>

                        {showSuccess && (
                          <div className="hidden sm:block ml-auto bg-green-500 rounded-full p-1 shadow-sm">
                            <Check className="w-5 h-5 text-white" strokeWidth={3} />
                          </div>
                        )}
                        {showError && (
                          <div className="hidden sm:block ml-auto bg-red-500 rounded-full p-1 shadow-sm">
                            <XCircle className="w-5 h-5 text-white" strokeWidth={3} />
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Action Footer */}
              <div className="flex justify-end items-center px-2 md:px-4 min-h-[64px]">
                <AnimatePresence>
                  {isAnswerRevealed && (
                    <motion.button
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      onClick={handleNextQuestion}
                      className="bg-indigo-600 text-white font-bold py-4 px-10 rounded-3xl shadow-lg shadow-indigo-200 flex items-center gap-2 hover:bg-indigo-700 transition-all transform active:scale-95 text-lg"
                    >
                      {currentQuestionIndex === totalQuestions - 1 ? 'Complete Exam' : 'Next Question'}
                      <ChevronRight className="w-6 h-6" />
                    </motion.button>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          )}

          {gameState === 'playing' && (
            <motion.aside 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="w-full md:w-80 bg-white rounded-[40px] shadow-lg border-2 border-slate-100 p-6 md:p-8 flex flex-col shrink-0 self-start sticky top-28"
            >
              <h3 className="text-xl font-black text-slate-800 mb-6 flex items-center gap-2">
                <CheckCircle2 className="w-6 h-6 text-indigo-500" />
                Progress Map
              </h3>
              <div className="grid grid-cols-5 sm:grid-cols-10 md:grid-cols-5 gap-2 overflow-y-auto pr-2 max-h-[30vh] md:max-h-[60vh] scrollbar-hide">
                {questions.map((q, idx) => {
                  let statusClass = "border-2 border-slate-200 text-slate-400";
                  if (idx < currentQuestionIndex) {
                    if (answers[idx]) {
                      statusClass = "bg-green-500 text-white shadow-sm border-2 border-green-500";
                    } else {
                      statusClass = "bg-red-500 text-white shadow-sm border-2 border-red-500";
                    }
                  } else if (idx === currentQuestionIndex) {
                    statusClass = "bg-indigo-600 text-white shadow-lg ring-4 ring-indigo-200 border-2 border-indigo-600";
                  }
                  return (
                    <div key={q.id} className={`aspect-square flex items-center justify-center rounded-xl font-bold text-xs md:text-sm transition-all sm:aspect-auto sm:h-10 md:aspect-square ${statusClass}`}>
                      {idx + 1}
                    </div>
                  );
                })}
              </div>
              <div className="mt-8 pt-6 border-t border-slate-100">
                <div className="flex justify-between text-xs font-bold mb-3">
                  <span className="text-slate-500 uppercase tracking-wider">Completion</span>
                  <span className="text-indigo-600 text-sm">{progressPercentage.toFixed(0)}%</span>
                </div>
                <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                  <motion.div 
                    className="h-full bg-indigo-500" 
                    initial={{ width: 0 }}
                    animate={{ width: `${progressPercentage}%` }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                  />
                </div>
                <div className="flex flex-wrap gap-4 mt-6">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    <span className="text-xs font-bold text-slate-600">Correct</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <span className="text-xs font-bold text-slate-600">Incorrect</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-slate-200"></div>
                    <span className="text-xs font-bold text-slate-600">Unseen</span>
                  </div>
                </div>
              </div>
            </motion.aside>
          )}

          {gameState === 'summary' && (
            <motion.div
              key="summary"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-2xl w-full bg-white rounded-[40px] shadow-xl overflow-hidden p-8 md:p-12 text-center border-4 border-indigo-100 mx-auto mt-10"
            >
              <div className="w-24 h-24 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-8 shadow-sm">
                <CheckCircle2 className="w-12 h-12" strokeWidth={3} />
              </div>
              
              <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight text-slate-800">
                Exam Completed!
              </h2>
              
              <p className="text-lg md:text-xl text-slate-600 mb-8 font-medium">
                You've successfully finished Module 4: Systems & Frameworks
              </p>

              <div className="bg-indigo-50 border-2 border-indigo-100 rounded-3xl p-8 mb-10">
                <div className="text-7xl md:text-8xl font-black text-indigo-600 tracking-tighter mb-4 drop-shadow-sm">
                  {score}<span className="text-4xl text-indigo-300 font-bold">/{totalQuestions}</span>
                </div>
                <div className="text-sm md:text-base font-bold text-indigo-700 uppercase tracking-widest bg-white inline-block px-4 py-2 rounded-full shadow-sm">
                  Final Score: {(score / totalQuestions * 100).toFixed(0)}%
                </div>
              </div>

              <button
                onClick={handleStartQuiz}
                className="w-full bg-orange-400 hover:bg-orange-500 text-white font-bold py-5 px-8 rounded-3xl transition-all flex items-center justify-center gap-2 text-xl shadow-lg shadow-orange-200 active:scale-[0.98]"
              >
                <RefreshCw className="w-6 h-6" /> Retake Exam
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}

