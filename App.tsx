import React, { useState } from 'react';
import { STATIC_QUESTIONS, TEST_MENU } from './constants';
import { ExamScreen } from './components/ExamScreen';
import { AppStatus, Question, TestCategory } from './types';
import { aiService } from './services/aiService';
import { 
  PieChart, BookOpen, GraduationCap, Trophy, 
  Calculator, TrendingUp, Heart, BrainCircuit, Globe, ArrowRight, Loader2
} from 'lucide-react';

const App: React.FC = () => {
  const [status, setStatus] = useState<AppStatus>(AppStatus.IDLE);
  const [activeQuestions, setActiveQuestions] = useState<Question[]>([]);
  const [finalScore, setFinalScore] = useState<{score: number, total: number} | null>(null);
  
  const apiKeyAvailable = !!process.env.API_KEY;

  const handleSelectTest = async (category: TestCategory) => {
    if (category.isAi) {
      if (!apiKeyAvailable) {
        alert("Se requiere API Key para generar tests con IA.");
        return;
      }
      setStatus(AppStatus.LOADING_TEST);
      try {
        const questions = await aiService.generateExamBatch(5); // Generate 5 questions for speed
        setActiveQuestions(questions);
        setStatus(AppStatus.EXAM);
      } catch (e) {
        alert("Error generando test. Intenta de nuevo.");
        setStatus(AppStatus.IDLE);
      }
    } else {
      // Filter static questions based on category
      let filtered = [];
      if (category.filterTopic) {
        filtered = STATIC_QUESTIONS.filter(q => 
            q.topic.includes(category.filterTopic!) || 
            (category.filterTopic === 'Mercados Financieros' && q.topic.includes('Divisas'))
        );
      } else {
        filtered = [...STATIC_QUESTIONS];
      }
      
      // Shuffle and slice to mock a "10 question test" if we had enough data
      // For now, we return what we have, duplicated if needed to reach at least a decent number for demo
      if (filtered.length < 5) {
         // Just for demo feel, duplicate array to make it feel like a "test" if data is scarce
         filtered = [...filtered, ...filtered]; 
      }
      
      setActiveQuestions(filtered);
      setStatus(AppStatus.EXAM);
    }
  };

  const finishExam = (score: number, total: number) => {
    setFinalScore({ score, total });
    setStatus(AppStatus.RESULTS);
  };

  const restart = () => {
    setFinalScore(null);
    setStatus(AppStatus.IDLE);
  };

  const getIcon = (iconName: string, size: number = 24) => {
    switch (iconName) {
      case 'book': return <BookOpen size={size} className="text-blue-500" />;
      case 'calculator': return <Calculator size={size} className="text-emerald-500" />;
      case 'trending': return <TrendingUp size={size} className="text-orange-500" />;
      case 'heart': return <Heart size={size} className="text-rose-500" />;
      case 'brain': return <BrainCircuit size={size} className="text-purple-600" />;
      case 'graduation': return <GraduationCap size={size} className="text-slate-600" />;
      default: return <Globe size={size} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col font-sans">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 py-4 px-6 shadow-sm sticky top-0 z-10">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer" onClick={restart}>
            <div className="bg-blue-600 text-white p-2 rounded-lg">
              <PieChart size={24} />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-800 hidden md:block">FinanzaMaster</h1>
              <h1 className="text-xl font-bold text-slate-800 md:hidden">FM</h1>
              <p className="text-xs text-slate-500 font-medium">MBA Exam Prep</p>
            </div>
          </div>
          {apiKeyAvailable && (
             <span className="text-xs font-semibold px-3 py-1 bg-purple-100 text-purple-700 rounded-full border border-purple-200 flex items-center gap-2">
                <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse"></div>
                AI Power
             </span>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-5xl mx-auto w-full p-4 md:p-6">
        
        {status === AppStatus.IDLE && (
          <div className="animate-fade-in">
             <div className="mb-8 mt-4">
                <h2 className="text-2xl font-bold text-slate-900">Tests Disponibles</h2>
                <p className="text-slate-500">Selecciona un tema para practicar o genera un test personalizado.</p>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {TEST_MENU.map((test) => (
                   <button 
                     key={test.id}
                     onClick={() => handleSelectTest(test)}
                     className={`relative bg-white p-6 rounded-2xl shadow-sm border border-slate-200 text-left transition-all duration-300 hover:shadow-lg hover:-translate-y-1 group flex flex-col justify-between min-h-[180px] ${test.isAi ? 'bg-gradient-to-br from-white to-purple-50 border-purple-200 ring-1 ring-purple-100' : ''}`}
                   >
                      <div>
                        <div className="flex justify-between items-start mb-4">
                           <div className={`p-3 rounded-xl ${test.isAi ? 'bg-purple-100' : 'bg-slate-50'}`}>
                              {getIcon(test.icon)}
                           </div>
                           {test.isAi && (
                             <span className="bg-purple-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">NUEVO</span>
                           )}
                        </div>
                        <h3 className="text-lg font-bold text-slate-800 mb-2 group-hover:text-blue-700 transition-colors">
                          {test.title}
                        </h3>
                        <p className="text-sm text-slate-500 leading-relaxed mb-4">
                          {test.description}
                        </p>
                      </div>
                      
                      <div className="flex items-center text-sm font-semibold text-slate-400 group-hover:text-blue-600 transition-colors mt-auto">
                         <span>Comenzar Test</span>
                         <ArrowRight size={16} className="ml-2 transform group-hover:translate-x-1 transition-transform" />
                      </div>
                   </button>
                ))}
             </div>
          </div>
        )}

        {status === AppStatus.LOADING_TEST && (
          <div className="flex-1 flex flex-col items-center justify-center min-h-[60vh] animate-fade-in">
             <Loader2 size={48} className="text-purple-600 animate-spin mb-6" />
             <h3 className="text-xl font-bold text-slate-800 mb-2">Generando Test con IA</h3>
             <p className="text-slate-500 text-center max-w-md">
               Analizando el material del MBA y creando preguntas únicas para ti...
             </p>
          </div>
        )}

        {status === AppStatus.EXAM && (
          <ExamScreen 
            questions={activeQuestions} 
            onFinish={finishExam} 
            apiKeyAvailable={apiKeyAvailable}
          />
        )}

        {status === AppStatus.RESULTS && finalScore && (
          <div className="flex-1 flex flex-col items-center justify-center min-h-[60vh] text-center animate-fade-in">
             <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl max-w-lg w-full border border-slate-100">
                <div className="w-24 h-24 bg-yellow-100 text-yellow-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Trophy size={48} />
                </div>
                <h2 className="text-3xl font-bold text-slate-900 mb-2">Resultados</h2>
                <div className="text-6xl font-black text-blue-600 mb-4 tracking-tight">
                  {Math.round((finalScore.score / finalScore.total) * 100)}%
                </div>
                <p className="text-slate-500 mb-8 text-lg">
                  Has acertado <strong className="text-slate-800">{finalScore.score}</strong> de <strong className="text-slate-800">{finalScore.total}</strong> preguntas.
                </p>
                
                <div className="grid grid-cols-2 gap-4">
                    <button 
                      onClick={restart}
                      className="px-6 py-3 bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 rounded-xl font-bold transition-colors"
                    >
                      Menú Principal
                    </button>
                    {/* Retry logic would typically go here, effectively just restart for now */}
                    <button 
                      onClick={restart}
                      className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold transition-colors"
                    >
                      Repetir Test
                    </button>
                </div>
             </div>
          </div>
        )}
      </main>

      <footer className="py-8 text-center text-slate-400 text-sm border-t border-slate-200 mt-auto bg-white">
        <p>© 2026 FinanzaMaster MBA. Based on University Materials.</p>
      </footer>
    </div>
  );
};

export default App;