import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Volume2 } from 'lucide-react';
import { VocabularyContent } from '@/types';

interface VocabularyCardProps {
  content: VocabularyContent;
  onComplete: (score: number) => void;
}

export default function VocabularyCard({ content, onComplete }: VocabularyCardProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [results, setResults] = useState<Record<string, 'known' | 'unknown'>>({});
  const word = content.words[currentIndex];
  const isFinished = currentIndex >= content.words.length;

  const handleSwipe = (type: 'known' | 'unknown') => {
    setResults(prev => ({ ...prev, [word.id]: type }));
    setFlipped(false);
    if (currentIndex < content.words.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      const knownCount = Object.values({ ...results, [word.id]: type }).filter(v => v === 'known').length;
      const score = Math.round((knownCount / content.words.length) * 100);
      onComplete(score);
      setCurrentIndex(prev => prev + 1);
    }
  };

  if (isFinished) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-12"
      >
        <div className="text-5xl mb-4">🎉</div>
        <h3 className="text-xl font-bold text-white mb-2">单词学习完成！</h3>
        <p className="text-white/50">
          已学习 {content.words.length} 个单词
        </p>
      </motion.div>
    );
  }

  return (
    <div className="max-w-md mx-auto">
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={() => currentIndex > 0 && setCurrentIndex(prev => prev - 1)}
          disabled={currentIndex === 0}
          className="text-white/30 hover:text-white disabled:opacity-20"
        >
          <ChevronLeft size={24} />
        </button>
        <span className="text-sm text-white/40">{currentIndex + 1} / {content.words.length}</span>
        <button
          onClick={() => currentIndex < content.words.length - 1 && setCurrentIndex(prev => prev + 1)}
          disabled={currentIndex >= content.words.length - 1}
          className="text-white/30 hover:text-white disabled:opacity-20"
        >
          <ChevronRight size={24} />
        </button>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={word.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="perspective-1000"
        >
          <motion.div
            animate={{ rotateY: flipped ? 180 : 0 }}
            transition={{ duration: 0.4 }}
            className="relative w-full aspect-[4/3] cursor-pointer preserve-3d"
            onClick={() => setFlipped(!flipped)}
            style={{ transformStyle: 'preserve-3d' }}
          >
            <div
              className="absolute inset-0 bg-white/[0.04] border border-white/[0.08] rounded-2xl flex flex-col items-center justify-center p-8"
              style={{ backfaceVisibility: 'hidden' }}
            >
              <p className="text-3xl font-bold text-white mb-3">{word.word}</p>
              <p className="text-white/40 text-lg">{word.pronunciation}</p>
              <div className="mt-4 flex items-center gap-2 text-white/20">
                <Volume2 size={16} />
                <span className="text-xs">点击翻转查看释义</span>
              </div>
            </div>
            <div
              className="absolute inset-0 bg-[#0f9b8e]/10 border border-[#0f9b8e]/20 rounded-2xl flex flex-col items-center justify-center p-8"
              style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
            >
              <p className="text-2xl font-bold text-white mb-2">{word.meaning}</p>
              <p className="text-white/50 text-sm mb-4">{word.example}</p>
              <p className="text-white/30 text-xs">{word.exampleTranslation}</p>
            </div>
          </motion.div>
        </motion.div>
      </AnimatePresence>

      {flipped && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex gap-3 mt-6"
        >
          <button
            onClick={() => handleSwipe('unknown')}
            className="flex-1 py-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20 transition-colors font-medium"
          >
            还需学习
          </button>
          <button
            onClick={() => handleSwipe('known')}
            className="flex-1 py-3 rounded-xl bg-[#0f9b8e]/10 border border-[#0f9b8e]/20 text-[#0f9b8e] hover:bg-[#0f9b8e]/20 transition-colors font-medium"
          >
            已经掌握
          </button>
        </motion.div>
      )}

      <div className="flex justify-center gap-1.5 mt-4">
        {content.words.map((w, i) => (
          <div
            key={w.id}
            className={`w-2 h-2 rounded-full transition-colors ${
              i === currentIndex ? 'bg-[#e94560]' :
              results[w.id] === 'known' ? 'bg-[#0f9b8e]' :
              results[w.id] === 'unknown' ? 'bg-red-400' :
              'bg-white/10'
            }`}
          />
        ))}
      </div>
    </div>
  );
}