import { NavLink, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, BookOpen, BarChart3, Users, User, ChevronLeft, ChevronRight, Languages } from 'lucide-react';
import { clsx } from 'clsx';
import { useUIStore } from '@/store/uiStore';
import { useAuthStore } from '@/store/authStore';

const navItems = [
  { path: '/', icon: Home, label: '首页' },
  { path: '/courses', icon: BookOpen, label: '课程' },
  { path: '/progress', icon: BarChart3, label: '进度' },
  { path: '/community', icon: Users, label: '社区' },
  { path: '/profile', icon: User, label: '我的' },
];

export default function Sidebar() {
  const location = useLocation();
  const { sidebarCollapsed, toggleSidebar } = useUIStore();
  const user = useAuthStore(s => s.user);

  return (
    <motion.aside
      initial={false}
      animate={{ width: sidebarCollapsed ? 72 : 240 }}
      className="fixed left-0 top-0 h-full bg-[#0f0f23] border-r border-white/[0.06] flex flex-col z-40"
    >
      <div className={clsx('flex items-center gap-3 p-5', sidebarCollapsed && 'justify-center')}>
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#e94560] to-[#0f9b8e] flex items-center justify-center flex-shrink-0">
          <Languages size={18} className="text-white" />
        </div>
        {!sidebarCollapsed && (
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-white font-bold text-lg whitespace-nowrap"
          >
            语桥
          </motion.span>
        )}
      </div>

      <nav className="flex-1 px-3 space-y-1">
        {navItems.map((item) => {
          const isActive = item.path === '/' ? location.pathname === '/' : location.pathname.startsWith(item.path);
          return (
            <NavLink key={item.path} to={item.path}>
              <motion.div
                whileHover={{ x: 2 }}
                className={clsx(
                  'flex items-center gap-3 px-3 py-2.5 rounded-xl transition-colors group',
                  sidebarCollapsed && 'justify-center px-0',
                  isActive
                    ? 'bg-[#e94560]/10 text-[#e94560]'
                    : 'text-white/40 hover:text-white hover:bg-white/[0.04]'
                )}
              >
                <item.icon size={20} />
                {!sidebarCollapsed && (
                  <span className="text-sm font-medium whitespace-nowrap">{item.label}</span>
                )}
              </motion.div>
            </NavLink>
          );
        })}
      </nav>

      <div className="p-3 border-t border-white/[0.06]">
        <button
          onClick={toggleSidebar}
          className="w-full flex items-center justify-center p-2 rounded-lg text-white/30 hover:text-white/60 hover:bg-white/[0.04] transition-colors"
        >
          {sidebarCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </button>
      </div>

      {!sidebarCollapsed && user && (
        <div className="p-4 border-t border-white/[0.06]">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#e94560] to-[#0f9b8e] flex items-center justify-center text-white text-xs font-bold">
              {user.nickname.charAt(0)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-white truncate">{user.nickname}</p>
              <p className="text-xs text-white/30">Lv.{Math.floor(user.totalXP / 1000) + 1}</p>
            </div>
          </div>
        </div>
      )}
    </motion.aside>
  );
}