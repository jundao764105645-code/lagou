import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Languages, Mail, Lock, User, Eye, EyeOff, Globe } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { Language } from '@/types';

const languageOptions: { value: Language; label: string; flag: string }[] = [
  { value: 'english', label: '英语', flag: '🇬🇧' },
  { value: 'japanese', label: '日语', flag: '🇯🇵' },
  { value: 'korean', label: '韩语', flag: '🇰🇷' },
];

export default function Register() {
  const [email, setEmail] = useState('');
  const [nickname, setNickname] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [targetLanguage, setTargetLanguage] = useState<Language>('english');
  const [error, setError] = useState('');
  const [step, setStep] = useState(0);
  const { register } = useAuth();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (password.length < 6) {
      setError('密码长度至少6位');
      return;
    }
    register(email, nickname, password, targetLanguage);
  };

  return (
    <div className="min-h-screen bg-[#12122a] flex">
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        className="hidden lg:flex flex-1 items-center justify-center bg-gradient-to-br from-[#1a1a2e] via-[#16213e] to-[#0f3460] relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMiI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />
        <div className="relative z-10 text-center px-12">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#e94560] to-[#0f9b8e] flex items-center justify-center mx-auto mb-8 shadow-2xl shadow-[#e94560]/20">
            <Languages size={36} className="text-white" />
          </div>
          <h1 className="text-4xl font-bold text-white mb-4">加入语桥</h1>
          <p className="text-lg text-white/50 max-w-md leading-relaxed">
            每天15分钟，轻松掌握一门外语。今天开始你的语言学习之旅。
          </p>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="flex-1 flex items-center justify-center p-8"
      >
        <div className="w-full max-w-sm">
          <div className="mb-10">
            <h2 className="text-2xl font-bold text-white mb-2">创建账号</h2>
            <p className="text-white/40">填写信息，开启多语种学习之旅</p>
          </div>

          <div className="flex gap-2 mb-8">
            {[0, 1].map((s) => (
              <div
                key={s}
                className={`flex-1 h-1 rounded-full transition-all ${s <= step ? 'bg-[#e94560]' : 'bg-white/[0.06]'}`}
              />
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {step === 0 ? (
              <>
                <div className="relative">
                  <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" />
                  <input
                    type="text"
                    value={nickname}
                    onChange={(e) => setNickname(e.target.value)}
                    placeholder="昵称"
                    required
                    className="w-full pl-12 pr-4 py-3.5 bg-white/[0.03] border border-white/[0.08] rounded-xl text-white placeholder-white/20 outline-none focus:border-[#e94560]/30 transition-colors"
                  />
                </div>

                <div className="relative">
                  <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="邮箱地址"
                    required
                    className="w-full pl-12 pr-4 py-3.5 bg-white/[0.03] border border-white/[0.08] rounded-xl text-white placeholder-white/20 outline-none focus:border-[#e94560]/30 transition-colors"
                  />
                </div>

                <div className="relative">
                  <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="密码（至少6位）"
                    required
                    className="w-full pl-12 pr-12 py-3.5 bg-white/[0.03] border border-white/[0.08] rounded-xl text-white placeholder-white/20 outline-none focus:border-[#e94560]/30 transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-white/20 hover:text-white/40"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className="text-center mb-2">
                  <Globe size={32} className="text-[#e94560] mx-auto mb-3" />
                  <p className="text-white/70 font-medium">选择你想学习的语言</p>
                </div>
                <div className="space-y-3">
                  {languageOptions.map((lang) => (
                    <motion.button
                      key={lang.value}
                      type="button"
                      whileHover={{ scale: 1.01 }}
                      onClick={() => setTargetLanguage(lang.value)}
                      className={`w-full flex items-center gap-4 p-4 rounded-xl border transition-all ${
                        targetLanguage === lang.value
                          ? 'border-[#e94560]/40 bg-[#e94560]/10'
                          : 'border-white/[0.08] bg-white/[0.02] hover:bg-white/[0.04]'
                      }`}
                    >
                      <span className="text-2xl">{lang.flag}</span>
                      <span className="text-white font-medium">{lang.label}</span>
                      {targetLanguage === lang.value && (
                        <div className="ml-auto w-5 h-5 rounded-full bg-[#e94560] flex items-center justify-center">
                          <svg width="12" height="12" viewBox="0 0 12 12"><path d="M2 6l3 3 5-5" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
                        </div>
                      )}
                    </motion.button>
                  ))}
                </div>
              </>
            )}

            {error && (
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-red-400 text-sm">{error}</motion.p>
            )}

            <div className="flex gap-3">
              {step === 1 && (
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => setStep(0)}
                  className="flex-1 py-3.5 bg-white/[0.04] text-white/60 rounded-xl font-medium hover:bg-white/[0.08] transition-colors border border-white/[0.08]"
                >
                  上一步
                </motion.button>
              )}

              {step === 0 ? (
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => {
                    if (nickname && email && password.length >= 6) setStep(1);
                    else setError('请填写所有信息，密码至少6位');
                  }}
                  className="flex-1 py-3.5 bg-[#e94560] text-white rounded-xl font-medium hover:bg-[#d63850] transition-colors shadow-lg shadow-[#e94560]/20"
                >
                  下一步
                </motion.button>
              ) : (
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  className="flex-1 py-3.5 bg-[#e94560] text-white rounded-xl font-medium hover:bg-[#d63850] transition-colors shadow-lg shadow-[#e94560]/20"
                >
                  开始学习
                </motion.button>
              )}
            </div>
          </form>

          <p className="text-center text-sm text-white/30 mt-8">
            已有账号？
            <Link to="/login" className="text-[#e94560] hover:text-[#d63850] ml-1 font-medium transition-colors">
              立即登录
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}