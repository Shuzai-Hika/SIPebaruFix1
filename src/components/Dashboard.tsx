import { FileSearch, FileEdit, Building2, LogOut } from 'lucide-react';
import type { User } from '../App';

type Page = 'dashboard' | 'form' | 'list';

interface DashboardProps {
  user: User;
  onNavigate: (page: Page) => void;
  onLogout: () => void;
}

export default function Dashboard({ user, onNavigate, onLogout }: DashboardProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-blue-600 p-2 rounded-lg">
                <Building2 className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-gray-900">Sistem Pengaduan Barang Rusak</h1>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-gray-700">{user.nama}</p>
                <p className="text-gray-500">NPK: {user.npk}</p>
              </div>
              <button
                onClick={onLogout}
                className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <LogOut className="w-5 h-5" />
                <span>Keluar</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="text-center mb-12">
          <h2 className="text-gray-900 mb-2">Selamat Datang</h2>
          <p className="text-gray-600">
            Pilih menu di bawah ini untuk melaporkan atau melihat status pengaduan Anda
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Cek Pengaduan Card */}
          <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow border border-gray-200 overflow-hidden">
            <div className="p-8">
              <div className="bg-blue-100 w-16 h-16 rounded-xl flex items-center justify-center mb-6">
                <FileSearch className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-gray-900 mb-3">Cek Pengaduan</h3>
              <p className="text-gray-600 mb-6">
                Melihat status pengaduan yang sudah diajukan dan memantau proses penyelesaiannya.
              </p>
              <button
                onClick={() => onNavigate('list')}
                className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors shadow-md"
              >
                Lihat Pengaduan
              </button>
            </div>
          </div>

          {/* Ajukan Pengaduan Card */}
          <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow border border-gray-200 overflow-hidden">
            <div className="p-8">
              <div className="bg-green-100 w-16 h-16 rounded-xl flex items-center justify-center mb-6">
                <FileEdit className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-gray-900 mb-3">Ajukan Pengaduan</h3>
              <p className="text-gray-600 mb-6">
                Membuat laporan pengaduan barang rusak untuk ditindaklanjuti oleh tim terkait.
              </p>
              <button
                onClick={() => onNavigate('form')}
                className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition-colors shadow-md"
              >
                Buat Pengaduan
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
