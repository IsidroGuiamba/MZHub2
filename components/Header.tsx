
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { User, UserRole } from '../types';

interface HeaderProps {
  user: User | null;
  onLogout: () => void;
  onLogin: (role: UserRole) => void;
}

const Header: React.FC<HeaderProps> = ({ user, onLogout, onLogin }) => {
  const location = useLocation();

  const navLinks = [
    { label: 'Feed', path: '/feed', icon: '🏠' },
    { label: 'Mapa', path: '/explore', icon: '📍' },
    { label: 'Mensagens', path: '/chat', icon: '💬' },
  ];

  return (
    <header className="sticky top-0 z-50 glass-effect border-b border-gray-200">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent">
            MZHub
          </span>
        </Link>

        {user ? (
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`flex items-center gap-1.5 font-medium transition-colors ${
                  location.pathname === link.path ? 'text-blue-600' : 'text-gray-600 hover:text-blue-500'
                }`}
              >
                <span>{link.icon}</span>
                {link.label}
              </Link>
            ))}
          </nav>
        ) : null}

        <div className="flex items-center gap-4">
          {user ? (
            <div className="flex items-center gap-4">
              {user.role === UserRole.BUSINESS && (
                <Link to="/my-business" className="hidden sm:block text-xs font-bold bg-blue-100 text-blue-700 px-3 py-1 rounded-full hover:bg-blue-200 transition">
                  💼 GESTÃO
                </Link>
              )}
              <Link to="/subscription" className="hidden sm:block text-xs font-bold bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full">
                👑 PREMIUM
              </Link>
              <div className="flex items-center gap-2">
                <img src={user.avatar} alt={user.name} className="w-8 h-8 rounded-full border border-gray-200" />
                <span className="hidden sm:inline text-sm font-medium">{user.name}</span>
              </div>
              <button onClick={onLogout} className="text-gray-500 hover:text-red-500 transition">
                Sair
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link to="/register" className="text-sm font-medium text-gray-700 hover:text-blue-600 transition">Entrar</Link>
              <Link to="/register" className="bg-blue-600 text-white text-sm font-bold px-4 py-2 rounded-lg shadow-sm hover:bg-blue-700 transition">
                Registar Agora
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
