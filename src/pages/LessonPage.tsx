import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  X,
  Heart,
  CheckCircle2,
  XCircle,
  Clock,
  Zap,
  Target,
  ArrowRight,
} from 'lucide-react';

import type { Level, LessonResult } from '../types/education';


interface LessonPageProps {
  findLevelById: (id: string) => Level | undefined;
  lives: number;
  onLoseLife: () => void;
  onCompleteLesson: (result: LessonResult) => void;
}

const formatTime = (seconds: number): string => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
};

export const LessonPage: React.FC<LessonPageProps> = ({
  findLevelById,
  lives,
  onLoseLife,
  onCompleteLesson,
}) => {
  const { levelId } = useParams<{ levelId: string }>();
  const navigate = useNavigate();

  const level = levelId ? findLevelById(levelId) : undefined;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [answerState, setAnswerState] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [correctCount, setCorrectCount] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  // Cronómetro que se detiene al terminar la lección
  useEffect(() => {
    if (isFinished || !level) return;
    const timer = setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [isFinished, level]);

  if (!level) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-slate-50 text-center">
        <h2 className="text-2xl font-extrabold text-slate-800 mb-2">Lección no encontrada</h2>
        <button
          onClick={() => navigate('/')}
          className="mt-4 px-6 py-3 bg-emerald-500 text-white font-bold rounded-xl border-b-4 border-emerald-700"
        >
          Volver al inicio
        </button>
      </div>
    );
  }

  const questions = level.questions;
  const currentQuestion = questions[currentIndex];
  const progressPercent = ((currentIndex + (answerState !== 'idle' ? 1 : 0)) / questions.length) * 100;

  const handleCheckAnswer = () => {
    if (selectedOption === null) return;

    const isCorrect = selectedOption === currentQuestion.correctIndex;
    if (isCorrect) {
      setAnswerState('correct');
      setCorrectCount((prev) => prev + 1);
    } else {
      setAnswerState('wrong');
      //Metodo para perder Vidas
      onLoseLife();
    }
  };

  const handleNext = () => {
    const isLastQuestion = currentIndex === questions.length - 1;

    if (isLastQuestion) {
      const finalCorrect = correctCount;
      const accuracy = Math.round((finalCorrect / questions.length) * 100);
      const xpEarned = Math.max(10, Math.round((level.xpReward * finalCorrect) / questions.length));

      setIsFinished(true);
      onCompleteLesson({
        levelId: level.id,
        xpEarned,
        timeSeconds: elapsedSeconds,
        accuracy,
        correctCount: finalCorrect,
        totalQuestions: questions.length,
      });
    } else {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      setAnswerState('idle');
    }
  };

  // Pantalla de Resumen Final
  if (isFinished) {
    const accuracy = Math.round((correctCount / questions.length) * 100);
    const xpEarned = Math.max(10, Math.round((level.xpReward * correctCount) / questions.length));

    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
        <div className="bg-white border-2 border-slate-200 rounded-3xl p-8 max-w-md w-full text-center shadow-sm">
          <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-amber-100 flex items-center justify-center">
            <Zap className="w-10 h-10 text-amber-500 fill-amber-500" />
          </div>

          <h1 className="text-3xl font-extrabold text-amber-500 mb-1">¡Lección completada!</h1>
          <p className="text-slate-500 font-medium mb-8">{level.title}</p>

          {/* Tarjetas de resumen */}
          <div className="grid grid-cols-3 gap-3 mb-8">
            <div className="rounded-2xl border-2 border-amber-400 bg-amber-50 p-3">
              <div className="text-[11px] font-extrabold uppercase text-amber-600 mb-1 flex items-center justify-center gap-1">
                <Zap className="w-3.5 h-3.5" /> XP
              </div>
              <div className="text-xl font-extrabold text-amber-700">+{xpEarned}</div>
            </div>

            <div className="rounded-2xl border-2 border-sky-400 bg-sky-50 p-3">
              <div className="text-[11px] font-extrabold uppercase text-sky-600 mb-1 flex items-center justify-center gap-1">
                <Clock className="w-3.5 h-3.5" /> Tiempo
              </div>
              <div className="text-xl font-extrabold text-sky-700">
                {formatTime(elapsedSeconds)}
              </div>
            </div>

            <div className="rounded-2xl border-2 border-emerald-400 bg-emerald-50 p-3">
              <div className="text-[11px] font-extrabold uppercase text-emerald-600 mb-1 flex items-center justify-center gap-1">
                <Target className="w-3.5 h-3.5" /> Precisión
              </div>
              <div className="text-xl font-extrabold text-emerald-700">{accuracy}%</div>
            </div>
          </div>

          <button
            onClick={() => navigate('/')}
            className="w-full py-3.5 bg-emerald-500 hover:bg-emerald-400 text-white font-extrabold uppercase tracking-wider rounded-2xl border-b-4 border-emerald-700 active:border-b-0 active:translate-y-1 transition-all flex items-center justify-center gap-2"
          >
            Continuar <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    );
  }

  // Vista activa de la Lección
  return (
    <div className="min-h-screen bg-white flex flex-col justify-between">
      {/* Header superior: Cerrar, Progreso, Vidas */}
      <header className="max-w-3xl w-full mx-auto px-6 pt-8 pb-4 flex items-center gap-4">
        <button
          onClick={() => navigate('/')}
          aria-label="Salir de la lección"
          className="text-slate-400 hover:text-slate-600 p-1"
        >
          <X className="w-7 h-7" />
        </button>

        <div className="flex-1 h-4 bg-slate-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-emerald-500 rounded-full transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        <div className="flex items-center gap-1.5 font-extrabold text-rose-500">
          <Heart className="w-6 h-6 fill-rose-500" />
          <span>{lives}</span>
        </div>
      </header>

      {/* Cuerpo de la pregunta */}
      <main className="max-w-2xl w-full mx-auto px-6 py-8 flex-1 flex flex-col justify-center">
        <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-600 mb-2">
          Pregunta {currentIndex + 1} de {questions.length}
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-800 mb-8">
          {currentQuestion.prompt}
        </h1>

        <div className="flex flex-col gap-4">
          {currentQuestion.options.map((option, idx) => {
            const isSelected:boolean = selectedOption === idx;
            const isDisabled:boolean = answerState !== 'idle';

            let optionStyle = 'border-slate-200 bg-white hover:bg-slate-50 text-slate-700';
            if (isSelected && answerState === 'idle') {
              optionStyle = 'border-sky-400 bg-sky-50 text-sky-700';
            } else if (answerState !== 'idle' && idx === currentQuestion.correctIndex) {
              optionStyle = 'border-emerald-500 bg-emerald-50 text-emerald-800';
            } else if (answerState === 'wrong' && isSelected) {
              optionStyle = 'border-rose-500 bg-rose-50 text-rose-800';
            }

            return (
              <button
                key={idx}
                disabled={isDisabled}
                onClick={() => setSelectedOption(idx)}
                className={`p-4 rounded-2xl border-2 border-b-4 text-left font-bold transition-all flex items-center gap-3 ${optionStyle} ${
                  !isDisabled ? 'active:border-b-2 active:translate-y-0.5' : ''
                }`}
              >
                <span className="w-7 h-7 rounded-lg border-2 border-current/30 flex items-center justify-center text-xs font-extrabold shrink-0">
                  {idx + 1}
                </span>
                
                {currentQuestion.type === 'text' ? <span>{option}</span> : currentQuestion.type === 'img' && <img src={option} className='w-50'></img>}
              </button>
            );
          })}
        </div>
      </main>

      {/* Footer de verificación / feedback */}
      <footer
        className={`border-t-2 transition-colors ${
          answerState === 'correct'
            ? 'bg-emerald-100 border-emerald-200'
            : answerState === 'wrong'
            ? 'bg-rose-100 border-rose-200'
            : 'bg-white border-slate-200'
        }`}
      >
        <div className="max-w-3xl mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          {answerState === 'idle' ? (
            <>
              <div className="text-sm font-bold text-slate-400">
                Tiempo: {formatTime(elapsedSeconds)}
              </div>
              <button
                disabled={selectedOption === null}
                onClick={handleCheckAnswer}
                className={`w-full sm:w-auto px-10 py-3.5 rounded-2xl font-extrabold uppercase tracking-wider border-b-4 transition-all ${
                  selectedOption === null
                    ? 'bg-slate-200 border-slate-300 text-slate-400 cursor-not-allowed'
                    : 'bg-emerald-500 border-emerald-700 text-white hover:bg-emerald-400 active:border-b-0 active:translate-y-1'
                }`}
              >
                Comprobar
              </button>
            </>
          ) : (
            <>
              <div className="flex items-start gap-3">
                {answerState === 'correct' ? (
                  <CheckCircle2 className="w-8 h-8 text-emerald-600 shrink-0" />
                ) : (
                  <XCircle className="w-8 h-8 text-rose-600 shrink-0" />
                )}
                <div>
                  <h3
                    className={`font-extrabold text-lg ${
                      answerState === 'correct' ? 'text-emerald-700' : 'text-rose-700'
                    }`}
                  >
                    {answerState === 'correct' ? '¡Excelente!' : 'Respuesta incorrecta'}
                  </h3>
                  <p className="text-sm text-slate-700">{currentQuestion.explanation}</p>
                </div>
              </div>

              <button
                onClick={handleNext}
                className={`w-full sm:w-auto px-10 py-3.5 rounded-2xl font-extrabold uppercase tracking-wider text-white border-b-4 active:border-b-0 active:translate-y-1 transition-all ${
                  answerState === 'correct'
                    ? 'bg-emerald-500 border-emerald-700 hover:bg-emerald-400'
                    : 'bg-rose-500 border-rose-700 hover:bg-rose-400'
                }`}
              >
                {currentIndex === questions.length - 1 ? 'Ver resumen' : 'Siguiente'}
              </button>
            </>
          )}
        </div>
      </footer>
    </div>
  );
};