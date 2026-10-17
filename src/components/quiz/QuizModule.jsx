import React, { useState } from 'react';
import {
  QUIZ_LEVELS,
  QUIZ_QUESTIONS,
} from '../../data/quizQuestions';
import { sounds } from '../../audio/soundEffects';
import MysteryChestModal from './MysteryChestModal';
import {
  Sparkles,
  Flame,
  CheckCircle2,
  XCircle,
  ArrowRight,
  RotateCcw,
  Award,
  HelpCircle,
} from 'lucide-react';

/**
 * QuizModule - Mathigon Polypad clean styled multi-level quiz interface
 */
export default function QuizModule({
  userCoins,
  setUserCoins,
  userXp,
  setUserXp,
}) {
  const [selectedLevelId, setSelectedLevelId] = useState(1);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [streak, setStreak] = useState(0);
  const [score, setScore] = useState(0);
  const [showChest, setShowChest] = useState(false);
  const [quizFinished, setQuizFinished] = useState(false);

  const currentQuestions = QUIZ_QUESTIONS[selectedLevelId] || [];
  const currentQ = currentQuestions[questionIndex];
  const activeLevel = QUIZ_LEVELS.find((l) => l.id === selectedLevelId) || QUIZ_LEVELS[0];

  // 4 Vibrant Answer Button Styles
  const answerThemes = [
    { bg: 'bg-rose-50 text-rose-900 border-rose-200 hover:bg-rose-100', symbol: '▲', symbolBg: 'bg-rose-500 text-white' },
    { bg: 'bg-blue-50 text-blue-900 border-blue-200 hover:bg-blue-100', symbol: '◆', symbolBg: 'bg-blue-600 text-white' },
    { bg: 'bg-emerald-50 text-emerald-900 border-emerald-200 hover:bg-emerald-100', symbol: '●', symbolBg: 'bg-emerald-600 text-white' },
    { bg: 'bg-amber-50 text-amber-900 border-amber-200 hover:bg-amber-100', symbol: '■', symbolBg: 'bg-amber-500 text-white' },
  ];

  const handleSelectOption = (option) => {
    if (isAnswered) return;

    setSelectedOption(option);
    setIsAnswered(true);

    const isCorrect = option === currentQ.correctAnswer;
    if (isCorrect) {
      sounds.playCorrect();
      setScore((prev) => prev + 1);
      setStreak((prev) => prev + 1);
      setUserCoins((prev) => prev + 10);
      setUserXp((prev) => prev + 25);
    } else {
      sounds.playWrong();
      setStreak(0);
    }
  };

  const handleNextQuestion = () => {
    sounds.playClick();
    if (questionIndex + 1 < currentQuestions.length) {
      setQuestionIndex((prev) => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setQuizFinished(true);
      setShowChest(true);
    }
  };

  const handleRestartQuiz = () => {
    sounds.playClick();
    setQuestionIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setStreak(0);
    setQuizFinished(false);
  };

  const handleSwitchLevel = (lvlId) => {
    sounds.playPop();
    setSelectedLevelId(lvlId);
    setQuestionIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setStreak(0);
    setQuizFinished(false);
  };

  return (
    <div className="space-y-6">
      {/* 1. Level Navigation Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {QUIZ_LEVELS.map((lvl) => {
          const isActive = lvl.id === selectedLevelId;
          return (
            <button
              key={lvl.id}
              type="button"
              onClick={() => handleSwitchLevel(lvl.id)}
              className={`p-4 rounded-xl text-left transition-all border ${
                isActive
                  ? 'bg-blue-50/80 border-blue-600 shadow-sm ring-1 ring-blue-500'
                  : 'bg-white hover:bg-slate-50 border-slate-200'
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span
                  className="px-2 py-0.5 rounded text-[10px] font-extrabold text-white"
                  style={{ backgroundColor: lvl.color }}
                >
                  Level {lvl.id}
                </span>
                <span className="text-xs font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                  +{lvl.rewardCoins} 🪙
                </span>
              </div>
              <h4 className="text-xs sm:text-sm font-extrabold text-slate-900">{lvl.name}</h4>
              <p className="text-[11px] text-slate-500 mt-1 line-clamp-2">
                {lvl.desc}
              </p>
            </button>
          );
        })}
      </div>

      {/* 2. Main Question Container */}
      {!quizFinished && currentQ ? (
        <div className="poly-card p-6 space-y-5 bg-white border border-slate-200 shadow-sm">
          {/* Header Stats Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold uppercase text-slate-500">
                Pertanyaan {questionIndex + 1} dari {currentQuestions.length}
              </span>
              <div className="w-32 sm:w-44 h-2 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
                <div
                  className="h-full bg-blue-600 transition-all duration-300"
                  style={{
                    width: `${((questionIndex + 1) / currentQuestions.length) * 100}%`,
                  }}
                />
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-orange-50 text-orange-700 border border-orange-200 text-xs font-bold">
                <Flame className="w-3.5 h-3.5" />
                <span>Streak: {streak}🔥</span>
              </div>
              <div className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 border border-slate-200 text-xs font-bold">
                Skor: {score} / {currentQuestions.length}
              </div>
            </div>
          </div>

          {/* Question Text Box */}
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
            <span className="inline-block px-2 py-0.5 rounded text-[10px] font-extrabold uppercase bg-blue-600 text-white mb-2">
              {currentQ.shape.toUpperCase().replace('_', ' ')}
            </span>
            <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-relaxed">
              {currentQ.question}
            </h3>
          </div>

          {/* Diagram Hint Pill */}
          {currentQ.diagram && currentQ.diagram.knownPerimeter && (
            <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 flex items-center gap-2 text-xs text-amber-900 font-medium">
              <span>🔍</span>
              <span>
                Petunjuk: Total Keliling bangun di atas ={' '}
                <strong className="text-amber-950 font-bold underline">
                  {currentQ.diagram.knownPerimeter} cm
                </strong>
                . Tentukan nilai sisi yang hilang (?)!
              </span>
            </div>
          )}

          {/* 4 Interactive Answer Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {currentQ.options.map((option, optIdx) => {
              const theme = answerThemes[optIdx % answerThemes.length];
              const isSelected = selectedOption === option;
              const isCorrectAnswer = option === currentQ.correctAnswer;

              let buttonStyle = `${theme.bg} border shadow-xs`;

              if (isAnswered) {
                if (isCorrectAnswer) {
                  buttonStyle = 'bg-emerald-600 text-white border-emerald-700 shadow-md ring-2 ring-emerald-300';
                } else if (isSelected && !isCorrectAnswer) {
                  buttonStyle = 'bg-rose-600 text-white border-rose-700 shadow-md';
                } else {
                  buttonStyle = 'bg-slate-50 text-slate-400 border-slate-200 opacity-40';
                }
              }

              return (
                <button
                  key={optIdx}
                  type="button"
                  disabled={isAnswered}
                  onClick={() => handleSelectOption(option)}
                  className={`p-4 rounded-xl font-extrabold text-base transition-all flex items-center justify-between cursor-pointer ${buttonStyle}`}
                >
                  <div className="flex items-center gap-3">
                    <span className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-black ${
                      isAnswered && (isCorrectAnswer || isSelected)
                        ? 'bg-white/30 text-white'
                        : theme.symbolBg
                    }`}>
                      {theme.symbol}
                    </span>
                    <span>{option}</span>
                  </div>

                  {isAnswered && isCorrectAnswer && (
                    <CheckCircle2 className="w-5 h-5 text-white animate-bounce" />
                  )}
                  {isAnswered && isSelected && !isCorrectAnswer && (
                    <XCircle className="w-5 h-5 text-white" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Step Breakdown Explanation Card */}
          {isAnswered && (
            <div
              className={`p-4 rounded-xl border animate-in fade-in duration-200 ${
                selectedOption === currentQ.correctAnswer
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                  : 'bg-rose-50 border-rose-200 text-rose-950'
              }`}
            >
              <div className="flex items-center gap-2 mb-2 font-bold text-sm">
                {selectedOption === currentQ.correctAnswer ? (
                  <>
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    <span className="text-emerald-700">Jawaban Kamu Tepat Sekali! (+10 🪙)</span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-5 h-5 text-rose-600" />
                    <span className="text-rose-700">Kurang Tepat. Jawaban yang benar: {currentQ.correctAnswer}</span>
                  </>
                )}
              </div>

              <div className="space-y-1 text-xs text-slate-700 bg-white/70 p-3 rounded-lg border border-slate-200 mb-3">
                <span className="font-bold text-slate-900 block mb-0.5">Langkah Penyelesaian:</span>
                {currentQ.stepBreakdown.map((step, sIdx) => (
                  <div key={sIdx} className="flex items-start gap-1.5">
                    <span className="text-blue-600 font-bold">{sIdx + 1}.</span>
                    <span>{step}</span>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={handleNextQuestion}
                className="w-full py-2.5 rounded-xl font-bold text-xs text-white btn-poly-primary uppercase tracking-wide flex items-center justify-center gap-2"
              >
                <span>
                  {questionIndex + 1 < currentQuestions.length
                    ? 'Lanjut ke Pertanyaan Berikutnya'
                    : 'Selesaikan & Buka Peti Hadiah!'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      ) : (
        /* Level Finished Summary Card */
        <div className="poly-card p-8 text-center space-y-4 bg-white border border-slate-200 shadow-sm">
          <div className="w-14 h-14 rounded-2xl bg-amber-50 text-amber-600 mx-auto flex items-center justify-center">
            <Award className="w-8 h-8 animate-bounce" />
          </div>

          <h3 className="text-xl font-extrabold text-slate-900">
            Level {selectedLevelId} Selesai!
          </h3>

          <p className="text-slate-600 text-xs sm:text-sm max-w-md mx-auto">
            Kamu berhasil menjawab <strong className="text-emerald-600">{score}</strong> dari{' '}
            <strong>{currentQuestions.length}</strong> soal dengan benar.
          </p>

          <div className="flex justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={handleRestartQuiz}
              className="px-5 py-2.5 rounded-xl font-bold text-xs text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-200 flex items-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Ulangi Level</span>
            </button>

            <button
              type="button"
              onClick={() => {
                if (selectedLevelId < 3) {
                  handleSwitchLevel(selectedLevelId + 1);
                } else {
                  handleSwitchLevel(1);
                }
              }}
              className="px-5 py-2.5 rounded-xl font-bold text-xs text-white btn-poly-primary flex items-center gap-1.5"
            >
              <span>
                {selectedLevelId < 3
                  ? `Lanjut ke Level ${selectedLevelId + 1}`
                  : 'Mainkan Level 1 Lagi'}
              </span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Mystery Chest Modal */}
      <MysteryChestModal
        isOpen={showChest}
        onClose={() => setShowChest(false)}
        coinsAwarded={activeLevel.rewardCoins}
        xpAwarded={100}
        levelCompleted={selectedLevelId}
      />
    </div>
  );
}
