import { useState } from 'react';
import { useAuth } from './AuthContext';
import Sidebar from './Sidebar';
import Header from './Header';
import { ArrowLeft, CheckCircle, XCircle, AlertCircle } from 'lucide-react';

type Page = 'data-pengaduan' | 'profil-user';

interface VerifikasiPengaduanProps {
  pengaduanId: string;
  onNavigate: (page: Page) => void;
}

export default function VerifikasiPengaduan({ pengaduanId, onNavigate }: VerifikasiPengaduanProps) {
  const { pengaduanList, verifyPengaduan } = useAuth();
  const [catatan, setCatatan] = useState('');
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const pengaduan = pengaduanList.find(p => p.id === pengaduanId);

  if (!pengaduan) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-gray-900 mb-4">Pengaduan tidak ditemukan</h2>
          <button
            onClick={() => onNavigate('data-pengaduan')}
            className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
          >
            Kembali
          </button>
        </div>
      </div>
    );
  }

  const handleVerify = (approved: boolean) => {
    if (!approved && !catatan) {
      setError('Catatan penolakan harus diisi');
      return;
    }

    verifyPengaduan(pengaduanId, catatan, approved);
    setSuccess(true);
    setTimeout(() => {
      onNavigate('data-pengaduan');
    }, 2000);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar role="admin" currentPage="data-pengaduan" onNavigate={onNavigate} />
      
      <div className="flex-1">
        <Header onNavigate={onNavigate} />
        
        <main className="p-6">
          <div className="max-w-4xl mx-auto">
            <button
              onClick={() => onNavigate('data-pengaduan')}
              className="flex items-center gap-2 text-gray-700 hover:text-gray-900 mb-6"
            >
              <ArrowLeft className="w-5 h-5" />
              Kembali
            </button>

            {success && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6 flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <p className="text-green-800">
                  Verifikasi berhasil! Mengalihkan ke data pengaduan...
                </p>
              </div>
            )}

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6 flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                <p className="text-red-800">{error}</p>
              </div>
            )}

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
              <h2 className="text-gray-900 mb-6">Verifikasi Pengaduan</h2>

              {/* Informasi Laporan */}
              <div className="bg-gray-50 rounded-lg p-6 mb-6">
                <h3 className="text-gray-900 mb-4">Informasi Laporan</h3>
                
                <div className="space-y-3">
                  <div className="grid grid-cols-3 gap-4">
                    <span className="text-gray-600">Judul:</span>
                    <span className="col-span-2 text-gray-900">{pengaduan.judul}</span>
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <span className="text-gray-600">Pelapor:</span>
                    <span className="col-span-2 text-gray-900">{pengaduan.userName}</span>
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <span className="text-gray-600">Kategori:</span>
                    <span className="col-span-2 text-gray-900">{pengaduan.kategori}</span>
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <span className="text-gray-600">Lokasi:</span>
                    <span className="col-span-2 text-gray-900">{pengaduan.lokasi}</span>
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <span className="text-gray-600">Tanggal:</span>
                    <span className="col-span-2 text-gray-900">{formatDate(pengaduan.tanggalDibuat)}</span>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-gray-200">
                  <p className="text-gray-600 mb-2">Isi Laporan:</p>
                  <p className="text-gray-900 whitespace-pre-wrap">{pengaduan.isi}</p>
                </div>

                {pengaduan.foto && (
                  <div className="mt-4">
                    <p className="text-gray-600 mb-2">Foto:</p>
                    <img
                      src={pengaduan.foto}
                      alt="Foto pengaduan"
                      className="w-full max-w-md rounded-lg shadow-md"
                    />
                  </div>
                )}
              </div>

              {/* Tindakan Admin */}
              <div>
                <h3 className="text-gray-900 mb-4">Tindakan Admin</h3>
                
                <div className="mb-6">
                  <label htmlFor="catatan" className="block text-gray-700 mb-2">
                    Catatan Admin <span className="text-gray-500">(Opsional untuk verifikasi, wajib untuk penolakan)</span>
                  </label>
                  <textarea
                    id="catatan"
                    value={catatan}
                    onChange={(e) => setCatatan(e.target.value)}
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder="Masukkan catatan atau alasan penolakan..."
                  />
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={() => handleVerify(true)}
                    className="flex-1 flex items-center justify-center gap-2 bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition-colors"
                  >
                    <CheckCircle className="w-5 h-5" />
                    Verifikasi & Teruskan ke Petugas
                  </button>
                  <button
                    onClick={() => handleVerify(false)}
                    className="flex-1 flex items-center justify-center gap-2 bg-red-600 text-white py-3 rounded-lg hover:bg-red-700 transition-colors"
                  >
                    <XCircle className="w-5 h-5" />
                    Tolak Laporan
                  </button>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
