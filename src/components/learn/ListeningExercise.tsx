import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, SkipForward } from 'lucide-react';
import { ListeningContent } from '@/types';

interface ListeningExerciseProps {
  content: ListeningContent;
  onComplete: (score: number) => void;
}

export default function ListeningExercise({ content, onComplete }: ListeningExerciseProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [fillAnswer, setFillAnswer] = useState('');
  const [showResult, setShowResult] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const question = content.questions[currentIndex];
  const isFinished = currentIndex >= content.questions.length;

  const handlePlayToggle = () => {
    setIsPlaying(!isPlaying);
    setTimeout(() => setIsPlaying(false), 3000);
  };

  const handleSubmit = () => {
    const answer = question.type === 'fill' ? fillAnswer : selectedAnswer;
    if (!answer) return;
    setShowResult(true);
    if (answer === question.correctAnswer) {
      setCorrectCount(prev => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < content.questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setFillAnswer('');
      setShowResult(false);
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
        <div className="text-5xl mb-4">{score >= 80 ? '🎧' : '👂'}</div>
        <h3 className="text-xl font-bold text-white mb-2">听力训练完成！</h3>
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
            <div key={i} className={`w-2 h-2 rounded-full ${i === currentIndex ? 'bg-[#e94560]' : i < currentIndex ? 'bg-[#0f9b8e]/40' : 'bg-white/10'}`} />
          ))}
        </div>
      </div>

      <div className="bg-white/[0.03] border border-white/[0.08] rounded-2xl p-6 mb-6">
        <div className="flex items-center gap-4">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handlePlayToggle}
            className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
              isPlaying
                ? 'bg-[#e94560] text-white shadow-lg shadow-[#e94560]/30'
                : 'bg-white/[0.06] border border-white/[0.1] text-white/60'
            }`}
          >
            {isPlaying ? <Pause size={18} /> : <Play size={18} className="ml-0.5" />}
          </motion.button>
          <div className="flex-1">
            <div className="h-2 bg-white/[0.06] rounded-full overflow-hidden">
              <motion.div
                animate={{ width: isPlaying ? '100%' : '0%' }}
                transition={{ duration: 3, ease: 'linear' }}
                className="h-full bg-gradient-to-r from-[#e94560] to-[#0f9b8e] rounded-full"
              />
            </div>
            <div className="flex items-center justify-between mt-2">
              <span className="text-xs text-white/20">🎵 点击播放音频</span>
              <span className="text-xs text-white/20">可播放 3 次</span>
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={question.id} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
          <p className="text-lg text-white font-medium mb-6">{question.question}</p>

          {question.type === 'choice' && question.options && (
            <div className="space-y-3">
              {question.options.map((option) => {
                let borderColor = 'border-white/[0.08]';
                if (showResult) {
                  if (option === question.correctAnswer) borderColor = 'border-[#0f9b8e]/40';
                  else if (option === selectedAnswer) borderColor = 'border-red-400/40';
                } else if (option === selectedAnswer) {
                  borderColor = 'border-[#e94560]/30';
                }
                return (
                  <motion.button
                    key={option}
                    whileHover={!showResult ? { scale: 1.01 } : {}}
                    onClick={() => !showResult && setSelectedAnswer(option)}
                    className={`w-full text-left p-4 rounded-xl border ${borderColor} bg-white/[0.02] transition-colors`}
                  >
                    <span className="text-white/80">{option}</span>
                  </motion.button>
                );
              })}
            </div>
          )}

          {question.type === 'fill' && (
            <div>
              <input
                type="text"
                value={fillAnswer}
                onChange={(e) => setFillAnswer(e.target.value)}
                disabled={showResult}
                placeholder="输入你的答案..."
                className={`w-full p-4 rounded-xl border bg-white/[0.02] text-white placeholder-white/20 outline-none transition-colors ${
                  showResult
                    ? fillAnswer === question.correctAnswer
                      ? 'border-[#0f9b8e]/40'
                      : 'border-red-400/40'
                    : 'border-white/[0.08] focus:border-[#e94560]/30'
                }`}
              />
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {showResult && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-4 space-y-3">
          <p className={`text-sm px-4 py-2 rounded-lg ${
            (question.type === 'fill' ? fillAnswer : selectedAnswer) === question.correctAnswer
              ? 'bg-[#0f9b8e]/10 text-[#0f9b8e]'
              : 'bg-red-500/10 text-red-400'
          }`}>
            {(
              question.type === 'fill' ? fillAnswer : selectedAnswer
            ) === question.correctAnswer ? '✅ 回答正确！' : `❌ 正确答案：${question.correctAnswer}`}
          </p>
          <button
            onClick={handleNext}
            className="w-full py-3 rounded-xl bg-[#e94560] text-white font-medium hover:bg-[#d63850] transition-colors"
          >
            {currentIndex < content.questions.length - 1 ? '下一题' : '完成练习'}
          </button>
        </motion.div>
      )}

      {!showResult && (
        <button
          onClick={handleSubmit}
          disabled={question.type === 'fill' ? !fillAnswer : !selectedAnswer}
          className="w-full mt-6 py-3 rounded-xl bg-[#e94560] text-white font-medium hover:bg-[#d63850] transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
        >
          提交答案
        </button>
      )}
    </div>
  );
}