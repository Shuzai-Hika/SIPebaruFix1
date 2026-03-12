import { useState } from 'react';
import { 
  Menu, X, LayoutDashboard, FileText, 
  Building2, Users, FileBarChart, LogOut,
  User as UserIcon, FileEdit
} from 'lucide-react';
import type { User } from '../App';

type AdminPage = 'dashboard' | 'complaints' | 'units' | 'users' | 'reports';

interface AdminLayoutProps {
  user: User;
  currentPage: AdminPage;
  onNavigate: (page: AdminPage) => void;
  onLogout: () => void;
  children: React.ReactNode;
}

export default function AdminLayout({ 
  user, 
  currentPage, 
  onNavigate, 
  onLogout,
  children 
}: AdminLayoutProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'complaints', label: 'Data Pengaduan', icon: FileText },
    { id: 'units', label: 'Data Unit Kerja', icon: Building2 },
    { id: 'users', label: 'Data User', icon: Users },
    { id: 'reports', label: 'Laporan', icon: FileBarChart },
  ] as const;

  return (
    <div className="min-h-screen bg-[#F8F9FA] flex flex-col md:flex-row">
      {/* Mobile Topbar for Hamburger (visible only on mobile) */}
      <div className="md:hidden bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50 w-full h-[72px] flex items-center px-4 gap-4">
        <button
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="p-2 -ml-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-600"
        >
          {isSidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
        <div className="flex items-center gap-3">
          <div className="bg-gradient-to-br from-blue-700 to-blue-900 p-2 rounded-xl">
            <FileEdit className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold text-gray-900 tracking-tight">SIPEBARU</span>
        </div>
      </div>

      <div className="flex flex-1 h-[calc(100vh-72px)] md:h-screen overflow-hidden">
        {/* Desktop Sidebar */}
        <aside 
          className={`bg-white border-r border-gray-200 transition-all duration-300 ease-in-out z-40 flex flex-col relative
            ${isSidebarOpen ? 'w-72' : 'w-20'} 
            hidden md:flex`}
        >
          <div className="p-6 border-b border-gray-100 flex flex-col items-start overflow-hidden">
            {/* Toggle Sidebar Button integrated inside header */}
            <div className={`w-full flex items-center mb-6 ${isSidebarOpen ? 'justify-between' : 'justify-center flex-col gap-4'}`}>
              {isSidebarOpen ? (
                <div className="flex items-center gap-3">
                  <div className="bg-gradient-to-br from-blue-700 to-blue-900 p-2.5 rounded-xl shrink-0">
                    <FileEdit className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xl font-black text-gray-900 tracking-tight leading-none">SIPEBARU</span>
                    <span className="text-[10px] text-gray-500 font-medium tracking-wide mt-0.5">Pengaduan Barang Rusak</span>
                  </div>
                </div>
              ) : (
                <div className="bg-gradient-to-br from-blue-700 to-blue-900 p-2.5 rounded-xl shrink-0">
                  <FileEdit className="w-6 h-6 text-white" />
                </div>
              )}
              
              <button 
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                className="p-1.5 hover:bg-gray-100 text-gray-500 rounded-lg transition-colors hidden md:block"
                title="Toggle Menu"
              >
                <Menu className="w-5 h-5" />
              </button>
            </div>
            
            {isSidebarOpen && (
              <div className="bg-gray-50 w-full p-4 rounded-2xl border border-gray-100 flex items-center gap-4">
                <div className="bg-blue-100 p-2.5 rounded-full shrink-0">
                  <UserIcon className="w-5 h-5 text-blue-700" />
                </div>
                <div className="flex flex-col overflow-hidden text-left">
                  <span className="text-sm font-bold text-gray-900 truncate">{user.nama}</span>
                  <span className="text-xs text-gray-500 truncate">{user.role === 'admin' ? 'Administrator' : 'User'} • {user.npk}</span>
                </div>
              </div>
            )}
          </div>

          <div className="flex-1 py-6 flex flex-col gap-2 px-4 overflow-y-auto">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPage === item.id;
              
              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className={`flex items-center gap-3 px-3 py-3.5 rounded-xl transition-all group relative text-left
                    ${isActive 
                      ? 'bg-[#1E3A8A] text-white shadow-md' 
                      : 'text-gray-600 hover:bg-gray-50 hover:text-[#1E3A8A]'
                    }
                    ${!isSidebarOpen && 'justify-center'}
                  `}
                  title={!isSidebarOpen ? item.label : undefined}
                >
                  <Icon className={`w-5 h-5 shrink-0 ${isActive ? 'text-white' : 'text-gray-500 group-hover:text-[#1E3A8A]'}`} />
                  {isSidebarOpen && (
                    <span className={`font-medium whitespace-nowrap ${isActive ? 'text-white' : 'text-gray-700 group-hover:text-[#1E3A8A]'}`}>
                      {item.label}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="p-4 border-t border-gray-200">
            <button
              onClick={onLogout}
              className={`flex items-center gap-3 px-3 py-3.5 rounded-xl text-red-600 hover:bg-red-50 transition-colors w-full text-left
                ${!isSidebarOpen && 'justify-center'}
              `}
              title={!isSidebarOpen ? "Logout" : undefined}
            >
              <LogOut className="w-5 h-5 shrink-0" />
              {isSidebarOpen && <span className="font-medium whitespace-nowrap">Logout</span>}
            </button>
          </div>
        </aside>

        {/* Mobile Sidebar Overlay */}
        <div 
          className={`md:hidden fixed inset-0 bg-black/50 z-40 transition-opacity duration-300 ${
            isSidebarOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
          onClick={() => setIsSidebarOpen(false)}
        />
        
        {/* Mobile Sidebar */}
        <aside 
          className={`md:hidden fixed inset-y-[72px] left-0 bg-white w-72 border-r border-gray-200 transition-transform duration-300 ease-in-out z-50 flex flex-col
            ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}
        >
          <div className="p-6 border-b border-gray-100 bg-gray-50/50">
            <div className="bg-white w-full p-4 rounded-2xl border border-gray-100 flex items-center gap-4 shadow-sm">
              <div className="bg-blue-100 p-2.5 rounded-full shrink-0">
                <UserIcon className="w-5 h-5 text-blue-700" />
              </div>
              <div className="flex flex-col overflow-hidden text-left">
                <span className="text-sm font-bold text-gray-900 truncate">{user.nama}</span>
                <span className="text-xs text-gray-500 truncate">{user.role === 'admin' ? 'Administrator' : 'User'} • {user.npk}</span>
              </div>
            </div>
          </div>
          
          <div className="flex-1 py-6 flex flex-col gap-2 px-4 overflow-y-auto">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPage === item.id;
              
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onNavigate(item.id);
                    setIsSidebarOpen(false);
                  }}
                  className={`flex items-center gap-3 px-3 py-3.5 rounded-xl transition-all text-left
                    ${isActive 
                      ? 'bg-[#1E3A8A] text-white shadow-md' 
                      : 'text-gray-600 hover:bg-gray-50'
                    }
                  `}
                >
                  <Icon className={`w-5 h-5 shrink-0 ${isActive ? 'text-white' : 'text-gray-500'}`} />
                  <span className="font-medium whitespace-nowrap">{item.label}</span>
                </button>
              );
            })}
          </div>
          <div className="p-4 border-t border-gray-200 bg-gray-50">
            <button
              onClick={onLogout}
              className="flex items-center gap-3 px-4 py-3.5 rounded-xl text-red-600 hover:bg-red-50 transition-colors w-full border border-red-100 bg-white shadow-sm text-left"
            >
              <LogOut className="w-5 h-5 shrink-0" />
              <span className="font-medium whitespace-nowrap">Logout</span>
            </button>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto overflow-x-hidden bg-[#F8F9FA] relative">
          {children}
        </main>
      </div>
    </div>
  );
}