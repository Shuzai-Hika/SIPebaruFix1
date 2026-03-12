import { useState, useRef, useEffect } from 'react';
import { useAuth } from './AuthContext';
import { ChevronDown, User, LogOut } from 'lucide-react';

interface HeaderProps {
  onNavigate: (page: 'profil-user') => void;
}

export default function Header({ onNavigate }: HeaderProps) {
  const { user, logout } = useAuth();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex justify-between items-center w-full">
        <div className="flex items-center gap-3">
          <h1 className="text-xl font-bold text-gray-900 tracking-tight">
            {user?.role === 'admin' && 'Admin Dashboard'}
            {user?.role === 'petugas' && 'Petugas Dashboard'}
            {user?.role === 'masyarakat' && 'Dashboard Saya'}
          </h1>
        </div>

        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            {user?.photo ? (
              <img
                src={user.photo}
                alt={user.name}
                className="w-10 h-10 rounded-full object-cover"
              />
            ) : (
              <div className="w-10 h-10 rounded-full bg-green-600 text-white flex items-center justify-center">
                {getInitials(user?.name || 'U')}
              </div>
            )}
            <div className="text-left">
              <p className="text-gray-900">{user?.name}</p>
              <p className="text-gray-500 capitalize">{user?.role}</p>
            </div>
            <ChevronDown className={`w-5 h-5 text-gray-600 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} />
          </button>

          {dropdownOpen && (
            <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
              <button
                onClick={() => {
                  setDropdownOpen(false);
                  onNavigate('profil-user');
                }}
                className="w-full px-4 py-2 text-left hover:bg-gray-100 flex items-center gap-3 text-gray-700"
              >
                <User className="w-4 h-4" />
                Profile
              </button>
              <hr className="my-2 border-gray-200" />
              <button
                onClick={logout}
                className="w-full px-4 py-2 text-left hover:bg-gray-100 flex items-center gap-3 text-red-600"
              >
                <LogOut className="w-4 h-4" />
                Keluar
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
