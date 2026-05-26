import { Outlet } from 'react-router-dom';
import { motion } from 'framer-motion';
import Sidebar from './Sidebar';
import { useUIStore } from '@/store/uiStore';

export default function Layout() {
  const sidebarCollapsed = useUIStore(s => s.sidebarCollapsed);

  return (
    <div className="min-h-screen bg-[#12122a] text-white">
      <Sidebar />
      <motion.main
        initial={false}
        animate={{ marginLeft: sidebarCollapsed ? 72 : 240 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className="min-h-screen"
      >
        <div className="p-6 md:p-8 max-w-[1200px] mx-auto">
          <Outlet />
        </div>
      </motion.main>
    </div>
  );
}