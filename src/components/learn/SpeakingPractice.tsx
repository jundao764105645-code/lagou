import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Play, Mic, Square, RefreshCw, ChevronLeft, ChevronRight } from 'lucide-react';
import { SpeakingContent } from '@/types';

interface SpeakingPracticeProps {
  content: SpeakingContent;
  onComplete: (score: number) => void;
}

export default function SpeakingPractice({ content, onComplete }: SpeakingPracticeProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [hasRecorded, setHasRecorded] = useState(false);
  const sentence = content.sentences[currentIndex];
  const isFinished = currentIndex >= content.sentences.length;

  const handleToggleRecording = () => {
    if (isRecording) {
      setIsRecording(false);
      setHasRecorded(true);
    } else {
      setIsRecording(true);
      setHasRecorded(false);
    }
  };

  const handleNext = () => {
    if (currentIndex < content.sentences.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setIsRecording(false);
      setHasRecorded(false);
    } else {
      onComplete(80);
      setCurrentIndex(prev => prev + 1);
    }
  };

  if (isFinished) {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-12">
        <div className="text-5xl mb-4">🎙️</div>
        <h3 className="text-xl font-bold text-white mb-2">口语训练完成！</h3>
        <p className="text-white/50">已练习 {content.sentences.length} 个句子</p>
      </motion.div>
    );
  }

  return (
    <div className="max-w-lg mx-auto">
      <div className="flex items-center justify-between mb-8">
        <button
          onClick={() => currentIndex > 0 && setCurrentIndex(prev => prev - 1)}
          disabled={currentIndex === 0}
          className="text-white/30 hover:text-white disabled:opacity-20"
        >
          <ChevronLeft size={24} />
        </button>
        <span className="text-sm text-white/40">{currentIndex + 1} / {content.sentences.length}</span>
        <button
          onClick={() => currentIndex < content.sentences.length - 1 && handleNext()}
          disabled={currentIndex >= content.sentences.length - 1}
          className="text-white/30 hover:text-white disabled:opacity-20"
        >
          <ChevronRight size={24} />
        </button>
      </div>

      <motion.div
        key={sentence.id}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white/[0.03] border border-white/[0.08] rounded-2xl p-8 text-center"
      >
        <p className="text-2xl font-bold text-white mb-3">{sentence.original}</p>
        <p className="text-white/40 text-sm mb-2">{sentence.pronunciation}</p>
        <p className="text-white/30 text-sm">{sentence.translation}</p>
      </motion.div>

      <div className="flex items-center justify-center gap-4 mt-8">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="w-12 h-12 rounded-full bg-white/[0.06] border border-white/[0.1] flex items-center justify-center text-white/60 hover:text-white hover:bg-white/[0.1] transition-colors"
        >
          <Play size={20} />
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleToggleRecording}
          className={`w-16 h-16 rounded-full flex items-center justify-center transition-all ${
            isRecording
              ? 'bg-red-500 text-white shadow-lg shadow-red-500/30 animate-pulse'
              : 'bg-[#e94560] text-white shadow-lg shadow-[#e94560]/30'
          }`}
        >
          {isRecording ? <Square size={24} /> : <Mic size={24} />}
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className={`w-12 h-12 rounded-full border flex items-center justify-center transition-colors ${
            hasRecorded
              ? 'bg-[#0f9b8e]/10 border-[#0f9b8e]/20 text-[#0f9b8e] hover:bg-[#0f9b8e]/20'
              : 'bg-white/[0.06] border-white/[0.1] text-white/30'
          }`}
        >
          <RefreshCw size={20} />
        </motion.button>
      </div>

      <p className="text-center text-xs text-white/20 mt-4">
        {isRecording ? '正在录音中...' : hasRecorded ? '录音完成，点击重录或下一句' : '点击麦克风开始跟读'}
      </p>

      {hasRecorded && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-6">
          <div className="bg-white/[0.02] rounded-xl p-4 h-16 flex items-center justify-center">
            <div className="flex items-end gap-[2px] h-8">
              {Array.from({ length: 40 }).map((_, i) => (
                <motion.div
                  key={i}
                  animate={{ height: `${Math.random() * 80 + 10}%` }}
                  transition={{ repeat: Infinity, duration: 0.8, delay: i * 0.03, repeatType: 'reverse' }}
                  className="w-[3px] bg-[#0f9b8e]/40 rounded-full"
                />
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}