import { motion } from 'framer-motion';
import { clsx } from 'clsx';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  onClick?: () => void;
}

export default function Card({ children, className, hover = false, onClick }: CardProps) {
  return (
    <motion.div
      whileHover={hover ? { y: -2, scale: 1.01 } : undefined}
      onClick={onClick}
      className={clsx(
        'bg-white/[0.03] backdrop-blur-sm border border-white/[0.06] rounded-2xl p-6',
        hover && 'cursor-pointer hover:bg-white/[0.06] hover:border-white/[0.12] transition-colors',
        className
      )}
    >
      {children}
    </motion.div>
  );
}