import { useAuthStore } from '@/store/authStore';
import { useNavigate } from 'react-router-dom';
import { Language } from '@/types';

export function useAuth() {
  const { user, isAuthenticated, login, register, logout, updateUser, loadFromStorage } = useAuthStore();
  const navigate = useNavigate();

  const handleLogin = (email: string, password: string) => {
    const success = login(email, password);
    if (success) navigate('/');
    return success;
  };

  const handleRegister = (email: string, nickname: string, password: string, targetLanguage: Language) => {
    const success = register(email, nickname, password, targetLanguage);
    if (success) navigate('/');
    return success;
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return {
    user,
    isAuthenticated,
    login: handleLogin,
    register: handleRegister,
    logout: handleLogout,
    updateUser,
    loadFromStorage,
  };
}