import React from 'react';
import { Outlet, Link, useLocation } from 'react-router';
import { LayoutDashboard, FileText, BarChart3, Settings, Bell, Search, User } from 'lucide-react';

export function Layout() {
  const location = useLocation();
  
  const navItems = [
    { path: '/', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/pengaduan', label: 'Data Pengaduan', icon: FileText },
    { path: '/laporan', label: 'Laporan', icon: BarChart3 },
  ];

  return (
    <div className="flex h-screen bg-gray-50 font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-[#1E3A8A] text-white flex flex-col shadow-xl z-10">
        <div className="p-6">
          <h1 className="text-2xl font-bold tracking-tight">SIPebaru</h1>
          <p className="text-blue-200 text-xs mt-1 font-medium">Sistem Pengaduan Barang Rusak</p>
        </div>
        
        <nav className="flex-1 px-4 space-y-2 mt-4">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                  isActive 
                    ? 'bg-blue-800/80 text-white font-medium shadow-sm' 
                    : 'text-blue-100 hover:bg-blue-800/50 hover:text-white'
                }`}
              >
                <Icon size={20} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
        
        <div className="p-4 border-t border-blue-800/50 bg-blue-900/20">
          <div className="flex items-center space-x-3 px-4 py-2">
            <div className="w-9 h-9 rounded-full bg-blue-600 flex items-center justify-center border border-blue-500 shadow-sm">
              <User size={18} className="text-white" />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">Admin User</p>
              <p className="text-xs text-blue-300 font-medium">Administrator</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden relative">
        {/* Topbar */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-8 shrink-0 shadow-sm z-10">
          <div className="flex items-center text-gray-500 bg-gray-50 px-4 py-2 rounded-lg border border-gray-200 focus-within:ring-2 focus-within:ring-blue-100 focus-within:border-blue-300 transition-all">
            <Search size={18} className="mr-2 text-gray-400" />
            <input 
              type="text" 
              placeholder="Cari menu atau data..." 
              className="bg-transparent border-none focus:ring-0 text-sm w-64 outline-none text-gray-700 placeholder-gray-400"
            />
          </div>
          <div className="flex items-center space-x-3 text-gray-500">
            <button className="p-2 hover:bg-gray-100 rounded-full relative transition-colors">
              <Bell size={20} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <Settings size={20} />
            </button>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 overflow-auto bg-[#F8FAFC]">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
