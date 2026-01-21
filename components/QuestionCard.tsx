import React from 'react';
import { Question, Option } from '../types';
import { CheckCircle2, XCircle, Calculator, BookOpen } from 'lucide-react';

interface QuestionCardProps {
  question: Question;
  selectedOptionId?: string;
  onSelectOption: (id: string) => void;
  showResult: boolean;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  selectedOptionId,
  onSelectOption,
  showResult,
}) => {
  if (!question) {
    return <div className="text-center p-8">Cargando pregunta...</div>;
  }

  const options = question.options || [];

  const getOptionStyle = (optionId: string) => {
    let base = "w-full p-4 text-left border rounded-lg transition-all duration-200 flex justify-between items-center ";
    
    if (!showResult) {
      if (selectedOptionId === optionId) {
        return base + "border-blue-500 bg-blue-50 text-blue-900 font-semibold shadow-sm";
      }
      return base + "border-slate-200 hover:bg-slate-50 hover:border-blue-300";
    }

    // Result mode
    if (optionId === question.correctOptionId) {
      return base + "border-green-500 bg-green-50 text-green-900 font-semibold";
    }
    if (selectedOptionId === optionId && optionId !== question.correctOptionId) {
      return base + "border-red-500 bg-red-50 text-red-900";
    }
    return base + "border-slate-200 opacity-60";
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 max-w-2xl w-full mx-auto animate-fade-in">
      <div className="flex items-center gap-2 mb-4 text-sm text-slate-500 uppercase tracking-wide font-bold">
        {question.type === 'math' ? <Calculator size={16} /> : <BookOpen size={16} />}
        <span>{question.topic}</span>
        <span className="px-2 py-0.5 rounded-full bg-slate-100 text-xs">{question.difficulty}</span>
      </div>

      <h2 className="text-xl md:text-2xl font-bold text-slate-800 mb-6 leading-tight">
        {question.text}
      </h2>

      <div className="space-y-3">
        {options.map((option) => (
          <button
            key={option.id}
            onClick={() => !showResult && onSelectOption(option.id)}
            disabled={showResult}
            className={getOptionStyle(option.id)}
          >
            <span>{option.text}</span>
            {showResult && option.id === question.correctOptionId && (
              <CheckCircle2 className="text-green-600" size={20} />
            )}
            {showResult && selectedOptionId === option.id && option.id !== question.correctOptionId && (
              <XCircle className="text-red-600" size={20} />
            )}
          </button>
        ))}
      </div>

      {showResult && (
        <div className="mt-6 p-4 bg-indigo-50 border border-indigo-100 rounded-lg">
          <h3 className="font-bold text-indigo-900 mb-1 flex items-center gap-2">
            <BookOpen size={18}/> Explicación
          </h3>
          <p className="text-indigo-800 text-sm leading-relaxed">
            {question.explanation}
          </p>
        </div>
      )}
    </div>
  );
};