
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import FeedPage from './pages/FeedPage';
import ExplorePage from './pages/ExplorePage';
import SubscriptionPage from './pages/SubscriptionPage';
import BusinessProfile from './pages/BusinessProfile';
import AdminDashboard from './pages/AdminDashboard';
import RegisterPage from './pages/RegisterPage';
import MyBusinessPage from './pages/MyBusinessPage';
import ChatPage from './pages/ChatPage';
import AboutPage from './pages/AboutPage';
import TermsPage from './pages/TermsPage';
import PrivacyPage from './pages/PrivacyPage';
import Header from './components/Header';
import Footer from './components/Footer';
// Fix: Import SubscriptionTier to use it in the mockUser object
import { User, UserRole, SubscriptionTier } from './types';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // Simple simulated auth check
  useEffect(() => {
    const savedUser = localStorage.getItem('mzhub_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = (role: UserRole) => {
    // Fix: Adding the required 'tier' property to satisfy the User interface
    const mockUser: User = {
      id: 'user_123',
      name: 'Isidro Guiamba',
      email: 'isidro@example.com',
      role: role,
      tier: role === UserRole.BUSINESS ? SubscriptionTier.PRO : SubscriptionTier.FREE,
      avatar: 'https://picsum.photos/seed/user/100/100',
      isBusinessActive: role === UserRole.BUSINESS
    };
    setUser(mockUser);
    localStorage.setItem('mzhub_user', JSON.stringify(mockUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('mzhub_user');
  };

  if (loading) return <div className="h-screen flex items-center justify-center">Carregando...</div>;

  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Header user={user} onLogout={logout} onLogin={login} />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={user ? <Navigate to="/feed" /> : <LandingPage onLogin={login} />} />
            <Route path="/register" element={<RegisterPage onLogin={login} />} />
            <Route path="/feed" element={<FeedPage user={user} />} />
            <Route path="/explore" element={<ExplorePage />} />
            <Route path="/chat" element={user ? <ChatPage user={user} /> : <Navigate to="/" />} />
            <Route path="/my-business" element={user?.role === UserRole.BUSINESS ? <MyBusinessPage user={user} /> : <Navigate to="/" />} />
            <Route path="/business/:id" element={<BusinessProfile user={user} />} />
            <Route path="/subscription" element={<SubscriptionPage user={user} />} />
            <Route path="/admin" element={user?.role === UserRole.ADMIN ? <AdminDashboard /> : <Navigate to="/" />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
};

export default App;
