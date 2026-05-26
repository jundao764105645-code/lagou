import { motion } from 'framer-motion';
import { clsx } from 'clsx';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
  type?: 'button' | 'submit';
}

export default function Button({ children, variant = 'primary', size = 'md', className, onClick, disabled, type = 'button' }: ButtonProps) {
  return (
    <motion.button
      type={type}
      whileHover={{ scale: disabled ? 1 : 1.02 }}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
      onClick={onClick}
      disabled={disabled}
      className={clsx(
        'rounded-full font-medium transition-all duration-200 inline-flex items-center justify-center gap-2',
        {
          'bg-[#e94560] text-white hover:bg-[#d63850] shadow-lg shadow-[#e94560]/25': variant === 'primary',
          'bg-white/10 text-white hover:bg-white/20 border border-white/20': variant === 'secondary',
          'bg-transparent text-white/60 hover:text-white hover:bg-white/5': variant === 'ghost',
          'bg-red-500/20 text-red-400 hover:bg-red-500/30': variant === 'danger',
        },
        {
          'px-4 py-2 text-sm': size === 'sm',
          'px-6 py-2.5 text-base': size === 'md',
          'px-8 py-3 text-lg': size === 'lg',
        },
        disabled && 'opacity-50 cursor-not-allowed',
        className
      )}
    >
      {children}
    </motion.button>
  );
}