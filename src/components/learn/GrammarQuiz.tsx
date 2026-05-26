import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lightbulb } from 'lucide-react';
import { GrammarContent } from '@/types';

interface GrammarQuizProps {
  content: GrammarContent;
  onComplete: (score: number) => void;
}

export default function GrammarQuiz({ content, onComplete }: GrammarQuizProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const question = content.questions[currentIndex];
  const isFinished = currentIndex >= content.questions.length;

  const handleSelect = (index: number) => {
    if (showResult) return;
    setSelectedOption(index);
    setShowResult(true);
    if (index === question.correctIndex) {
      setCorrectCount(prev => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < content.questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setSelectedOption(null);
      setShowResult(false);
      setShowHint(false);
    } else {
      const score = Math.round((correctCount / content.questions.length) * 100);
      onComplete(score);
      setCurrentIndex(prev => prev + 1);
    }
  };

  if (isFinished) {
    const score = Math.round((correctCount / content.questions.length) * 100);
    return (
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-12">
        <div className="text-5xl mb-4">{score >= 80 ? '🌟' : score >= 50 ? '👍' : '💪'}</div>
        <h3 className="text-xl font-bold text-white mb-2">语法练习完成！</h3>
        <p className="text-white/50 mb-1">正确率 {score}%</p>
        <p className="text-white/30 text-sm">{correctCount}/{content.questions.length} 题正确</p>
      </motion.div>
    );
  }

  return (
    <div className="max-w-lg mx-auto">
      <div className="flex items-center justify-between mb-6">
        <span className="text-sm text-white/40">第 {currentIndex + 1}/{content.questions.length} 题</span>
        <div className="flex gap-1.5">
          {content.questions.map((_, i) => (
            <div
              key={i}
              className={`w-2 h-2 rounded-full ${i === currentIndex ? 'bg-[#e94560]' : i < currentIndex ? 'bg-[#0f9b8e]/40' : 'bg-white/10'}`}
            />
          ))}
        </div>
      </div>

      <div className="bg-white/[0.03] border border-white/[0.08] rounded-2xl p-6 mb-6">
        <p className="text-sm text-[#0f9b8e] mb-3">📖 {content.explanation}</p>
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={question.id} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
          <p className="text-lg text-white font-medium mb-6">{question.question}</p>

          <div className="space-y-3">
            {question.options.map((option, i) => {
              let borderColor = 'border-white/[0.08]';
              let bgColor = 'bg-white/[0.02]';
              if (showResult) {
                if (i === question.correctIndex) {
                  borderColor = 'border-[#0f9b8e]/40';
                  bgColor = 'bg-[#0f9b8e]/10';
                } else if (i === selectedOption) {
                  borderColor = 'border-red-400/40';
                  bgColor = 'bg-red-400/5';
                }
              } else if (i === selectedOption) {
                borderColor = 'border-[#e94560]/30';
                bgColor = 'bg-[#e94560]/5';
              }

              return (
                <motion.button
                  key={i}
                  whileHover={!showResult ? { scale: 1.01 } : {}}
                  whileTap={!showResult ? { scale: 0.99 } : {}}
                  onClick={() => handleSelect(i)}
                  disabled={showResult}
                  className={`w-full text-left p-4 rounded-xl border ${borderColor} ${bgColor} transition-colors`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-6 h-6 rounded-full border ${showResult && i === question.correctIndex ? 'border-[#0f9b8e] bg-[#0f9b8e] text-white' : showResult && i === selectedOption ? 'border-red-400 bg-red-400 text-white' : 'border-white/20'} flex items-center justify-center text-xs`}>
                      {String.fromCharCode(65 + i)}
                    </div>
                    <span className="text-white/80">{option}</span>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </motion.div>
      </AnimatePresence>

      {showResult && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-6 space-y-3">
          {!showHint && (
            <button
              onClick={() => setShowHint(true)}
              className="flex items-center gap-2 text-sm text-[#e94560]/70 hover:text-[#e94560]"
            >
              <Lightbulb size={14} />
              查看提示
            </button>
          )}
          {showHint && (
            <p className="text-sm text-white/50 bg-white/[0.03] rounded-xl p-3">💡 {question.hint}</p>
          )}
          <button
            onClick={handleNext}
            className="w-full py-3 rounded-xl bg-[#e94560] text-white font-medium hover:bg-[#d63850] transition-colors"
          >
            {currentIndex < content.questions.length - 1 ? '下一题' : '完成练习'}
          </button>
        </motion.div>
      )}
    </div>
  );
}