import { useEffect, useState } from 'react';
import { useAuth } from './context/AuthContext.jsx';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import LoginModal from './components/LoginModal.jsx';
import Home from './pages/Home.jsx';
import Profile from './pages/Profile.jsx';

export default function App() {
  const { user } = useAuth();
  const [page, setPage] = useState('home');
  useEffect(() => { if (!user) setPage('home'); }, [user]);
  return (
    <>
      <Header setPage={setPage} />
      {page === 'profile' && user ? <Profile /> : <Home />}
      <Footer />
      <LoginModal />
    </>
  );
}
