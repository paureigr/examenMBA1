import React, { useState, useEffect } from 'react';
import { Question, ExamState } from '../types';
import { QuestionCard } from './QuestionCard';
import { ArrowRight, RotateCcw, BrainCircuit, PlusCircle } from 'lucide-react';
import { aiService } from '../services/aiService';

interface ExamScreenProps {
  questions: Question[];
  onFinish: (score: number, total: number) => void;
  apiKeyAvailable: boolean;
}

export const ExamScreen: React.FC<ExamScreenProps> = ({ questions: initialQuestions, onFinish, apiKeyAvailable }) => {
  const [questions, setQuestions] = useState<Question[]>(initialQuestions);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | undefined>(undefined);
  const [isAnswerChecked, setIsAnswerChecked] = useState(false);
  const [score, setScore] = useState(0);
  const [loadingAI, setLoadingAI] = useState(false);

  const currentQuestion = questions[currentIdx];
  const isLastQuestion = currentIdx === questions.length - 1;

  const handleCheck = () => {
    if (!selectedOption || !currentQuestion) return;
    setIsAnswerChecked(true);
    if (selectedOption === currentQuestion.correctOptionId) {
      setScore(s => s + 1);
    }
  };

  const handleNext = () => {
    if (isLastQuestion && !apiKeyAvailable) {
      onFinish(score, questions.length);
    } else if (isLastQuestion && apiKeyAvailable) {
       // Ask user if they want to finish or generate more
       onFinish(score, questions.length);
    } else {
      setCurrentIdx(p => p + 1);
      setSelectedOption(undefined);
      setIsAnswerChecked(false);
    }
  };

  const handleGenerateAI = async () => {
    if (!apiKeyAvailable || !currentQuestion) return;
    setLoadingAI(true);
    try {
      // Generate question similar to the current one (e.g. math if current is math)
      const newQ = await aiService.generateQuestion(currentQuestion.topic, currentQuestion.type);
      
      // Update state: append question AND move index in one go conceptually
      // Note: In React, we must ensure the array update happens before we access the index.
      // But separate state updates are batched. 
      setQuestions(prev => [...prev, newQ]);
      setCurrentIdx(p => p + 1);
      
      setSelectedOption(undefined);
      setIsAnswerChecked(false);
    } catch (e) {
      alert("Error generando pregunta con IA");
    } finally {
      setLoadingAI(false);
    }
  };
  
  if (!currentQuestion) {
      return (
          <div className="w-full h-64 flex items-center justify-center">
              <div className="text-slate-500">Cargando pregunta...</div>
          </div>
      );
  }

  return (
    <div className="w-full max-w-3xl mx-auto px-4 py-8">
      <div className="mb-6 flex justify-between items-center text-sm font-medium text-slate-500">
        <span>Pregunta {currentIdx + 1} de {questions.length}</span>
        <span className="text-blue-600">Puntuación: {score}</span>
      </div>

      <div className="w-full bg-slate-200 rounded-full h-2 mb-8">
        <div 
          className="bg-blue-600 h-2 rounded-full transition-all duration-300"
          style={{ width: `${((currentIdx + 1) / questions.length) * 100}%` }}
        ></div>
      </div>

      <QuestionCard 
        question={currentQuestion}
        selectedOptionId={selectedOption}
        onSelectOption={setSelectedOption}
        showResult={isAnswerChecked}
      />

      <div className="mt-8 flex flex-col md:flex-row justify-between items-center gap-4">
        {/* AI Generation Button */}
        {apiKeyAvailable && isAnswerChecked && isLastQuestion && (
             <button
             onClick={handleGenerateAI}
             disabled={loadingAI}
             className="w-full md:w-auto flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition-colors disabled:opacity-50 shadow-md animate-pulse"
           >
             {loadingAI ? (
               <span>Generando...</span>
             ) : (
               <>
                 <PlusCircle size={20} />
                 <span>Generar Pregunta IA (Similar)</span>
               </>
             )}
           </button>
        )}

        <div className="flex-1 flex justify-end w-full md:w-auto">
            {!isAnswerChecked ? (
            <button
                onClick={handleCheck}
                disabled={!selectedOption}
                className="w-full md:w-auto px-8 py-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
                Comprobar
            </button>
            ) : (
            <button
                onClick={handleNext}
                className={`w-full md:w-auto flex items-center justify-center gap-2 px-8 py-3 rounded-lg font-bold transition-colors ${
                  isLastQuestion 
                    ? 'bg-slate-200 text-slate-700 hover:bg-slate-300' // Less prominent "Finish" if we can generate more
                    : 'bg-slate-800 hover:bg-slate-900 text-white'
                }`}
            >
                {isLastQuestion ? 'Finalizar Examen' : 'Siguiente'}
                <ArrowRight size={20} />
            </button>
            )}
        </div>
      </div>
    </div>
  );
};