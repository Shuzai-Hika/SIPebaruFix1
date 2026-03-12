import { FileEdit, FileSearch, LogOut, User } from 'lucide-react';
import type { User as UserType } from '../App';

type Page = 'user-home' | 'user-form' | 'user-status';

interface UserHomeProps {
  user: UserType;
  onNavigate: (page: Page) => void;
  onLogout: () => void;
}

export default function UserHome({ user, onNavigate, onLogout }: UserHomeProps) {
  return (
    <div className="min-h-screen bg-[#F8F9FA] flex flex-col">
      {/* Header Topbar */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-8 py-4 flex items-center justify-between">
          {/* Left: Logo & Brand */}
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-blue-700 to-blue-900 p-2 rounded-xl">
              <FileEdit className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">SIPebaru</span>
          </div>

          {/* Right: User Info */}
          <div className="flex items-center gap-6">
            <p className="text-gray-700 hidden sm:block">Halo, <span className="font-semibold text-gray-900">{user.nama}</span></p>
            <div className="flex items-center gap-3">
              <div className="bg-blue-100 p-2 rounded-full hidden sm:block">
                <User className="w-5 h-5 text-blue-700" />
              </div>
              <button
                onClick={onLogout}
                className="text-gray-600 hover:text-red-600 hover:bg-red-50 transition-colors p-2 rounded-xl flex items-center gap-2 font-medium"
              >
                <LogOut className="w-5 h-5" />
                <span className="hidden sm:block">Keluar</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-8 py-10">
        {/* Welcome Banner */}
        <div className="bg-gradient-to-r from-blue-700 to-blue-900 rounded-[20px] shadow-lg p-10 mb-10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full -ml-24 -mb-24"></div>
          <div className="relative z-10">
            <h2 className="text-2xl font-bold text-white mb-6">Selamat Datang di SIPebaru, {user.nama}!</h2>
            <div className="grid grid-cols-2 gap-8 max-w-md">
              <div>
                <p className="text-blue-200 text-sm mb-1">NPK</p>
                <p className="text-white font-medium text-lg">{user.npk}</p>
              </div>
              <div>
                <p className="text-blue-200 text-sm mb-1">Unit Kerja</p>
                <p className="text-white font-medium text-lg">{user.unitKerja}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Menu Cards */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Card 1: Ajukan Pengaduan */}
          <div className="bg-white rounded-[20px] shadow-sm hover:shadow-xl transition-all border border-gray-100 overflow-hidden group">
            <div className="p-8">
              <div className="bg-blue-50 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <FileEdit className="w-8 h-8 text-blue-700" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Ajukan Pengaduan</h3>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Laporkan barang atau fasilitas yang rusak di area kerja Anda agar dapat segera ditindaklanjuti oleh tim maintenance.
              </p>
              <button
                onClick={() => onNavigate('user-form')}
                className="w-full bg-[#1E3A8A] text-white font-semibold py-4 rounded-xl hover:bg-blue-900 transition-colors shadow-md"
              >
                Buat Laporan
              </button>
            </div>
          </div>

          {/* Card 2: Cek Status */}
          <div className="bg-white rounded-[20px] shadow-sm hover:shadow-xl transition-all border border-gray-100 overflow-hidden group">
            <div className="p-8">
              <div className="bg-blue-50 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <FileSearch className="w-8 h-8 text-blue-700" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Cek Status Pengaduan</h3>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Pantau progres laporan pengaduan yang telah Anda ajukan beserta catatan dan update dari tim terkait.
              </p>
              <button
                onClick={() => onNavigate('user-status')}
                className="w-full bg-white text-[#1E3A8A] border-2 border-[#1E3A8A] font-semibold py-4 rounded-xl hover:bg-blue-50 transition-colors"
              >
                Lihat Status
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white py-6 border-t border-gray-200 mt-auto">
        <div className="max-w-7xl mx-auto px-8 flex items-center justify-center gap-2">
          <FileEdit className="w-4 h-4 text-gray-400" />
          <p className="text-gray-500 text-sm">
            © 2026 SIPebaru - Sistem Informasi Pengaduan Barang Rusak. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}