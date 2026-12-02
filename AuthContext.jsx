
import { createContext, useContext, useEffect, useState } from 'react';
import { api } from '../services/api.js';

const Ctx = createContext();
export const useAuth = () => useContext(Ctx);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loginOpen, setLoginOpen] = useState(false);

  useEffect(() => {
    if (localStorage.getItem('bss_token')) api.me().then(setUser).catch(() => localStorage.removeItem('bss_token'));
  }, []);
  // Estudiante = tema claro · Tutor = tema oscuro
  useEffect(() => { document.documentElement.dataset.theme = user?.es_tutor ? 'dark' : 'light'; }, [user]);

  const login = ({ token, user }) => { localStorage.setItem('bss_token', token); setUser(user); setLoginOpen(false); };
  const logout = () => { localStorage.removeItem('bss_token'); setUser(null); };
  const toggleTutor = async () => {
    if (!user) return setLoginOpen(true);
    setUser(await api.setTutor(!user.es_tutor));
  };

  return <Ctx.Provider value={{ user, setUser, login, logout, toggleTutor, loginOpen, setLoginOpen }}>{children}</Ctx.Provider>;
};
