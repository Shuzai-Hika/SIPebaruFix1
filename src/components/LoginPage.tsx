import { useState } from 'react';
import { Building2, AlertCircle, FileEdit } from 'lucide-react';

interface LoginPageProps {
  onLogin: (npk: string) => boolean;
}

export default function LoginPage({ onLogin }: LoginPageProps) {
  const [npk, setNpk] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!npk) {
      setError('NPK harus diisi');
      return;
    }

    const success = onLogin(npk);
    
    if (!success) {
      setError('NPK tidak ditemukan atau akun tidak aktif');
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans bg-gray-50">
      {/* Header Solid White */}
      <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center z-20 shadow-sm relative">
        <div className="flex items-center gap-3">
          <div className="bg-gradient-to-br from-blue-700 to-blue-900 p-2 rounded-lg shadow-sm">
            <Building2 className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-black text-gray-900 tracking-tight leading-none">SIPEBARU</h1>
            <p className="text-xs text-gray-500 font-medium mt-1">Sistem Informasi Pengaduan Barang Rusak</p>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 bg-gradient-to-br from-[#1E3A8A] to-[#3B82F6] relative overflow-hidden flex flex-col justify-center items-center">
        {/* Abstract Decorative Circles */}
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-white opacity-10 blur-[80px] pointer-events-none"></div>
        <div className="absolute bottom-[-15%] right-[-10%] w-[600px] h-[600px] rounded-full bg-blue-300 opacity-20 blur-[100px] pointer-events-none"></div>
        <div className="absolute top-[20%] right-[15%] w-[300px] h-[300px] rounded-full bg-blue-100 opacity-10 blur-[60px] pointer-events-none"></div>

        {/* Main Content */}
        <div className="z-10 w-full max-w-[480px] p-6 py-12">
          <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl border border-white/20 p-10">
            {/* Logo & Title */}
            <div className="flex flex-col items-center mb-8">
              <div className="bg-gradient-to-br from-blue-700 to-blue-900 p-4 rounded-2xl mb-5 shadow-lg">
                <Building2 className="w-10 h-10 text-white" />
              </div>
              <h1 className="text-3xl font-black text-gray-900 text-center tracking-tight">SIPEBARU</h1>
              <p className="text-sm text-gray-500 font-light text-center mt-1">Sistem Informasi Pengaduan Barang Rusak</p>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6 flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                <p className="text-red-800 text-sm">{error}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="npk" className="block font-semibold text-gray-700 mb-2 text-sm">
                  NPK Karyawan
                </label>
                <input
                  id="npk"
                  type="text"
                  value={npk}
                  onChange={(e) => setNpk(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50/50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all focus:bg-white"
                  placeholder="Masukkan NPK Anda"
                  autoFocus
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#1E3A8A] text-white font-semibold py-3.5 rounded-xl hover:bg-blue-800 active:bg-blue-900 transition-all shadow-md hover:shadow-lg text-base"
              >
                Masuk
              </button>
            </form>

            <div className="mt-8 pt-6 border-t border-gray-100">
              <p className="text-gray-500 mb-3 text-center text-xs font-medium uppercase tracking-wider">Demo Credentials</p>
              <div className="flex flex-col gap-2 text-gray-600 text-sm bg-gray-50 p-4 rounded-xl">
                <div className="flex justify-between items-center">
                  <span>Admin</span>
                  <strong className="text-blue-900 font-mono">100001</strong>
                </div>
                <div className="flex justify-between items-center">
                  <span>User</span>
                  <strong className="text-blue-900 font-mono">200001</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer Solid White */}
      <footer className="bg-white border-t border-gray-200 py-4 px-6 z-20 text-center relative shadow-[0_-1px_2px_rgba(0,0,0,0.05)]">
        <p className="text-gray-500 text-sm font-medium">
          Hak Cipta &copy; 2026 SIPEBARU
        </p>
      </footer>
    </div>
  );
}