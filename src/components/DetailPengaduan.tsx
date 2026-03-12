import { useAuth } from './AuthContext';
import Sidebar from './Sidebar';
import Header from './Header';
import { ArrowLeft, MapPin, Calendar, User, Tag } from 'lucide-react';

type Page = 'user-dashboard' | 'admin-dashboard' | 'petugas-dashboard' | 'profil-user';

interface DetailPengaduanProps {
  pengaduanId: string;
  onNavigate: (page: Page) => void;
}

export default function DetailPengaduan({ pengaduanId, onNavigate }: DetailPengaduanProps) {
  const { user, pengaduanList } = useAuth();

  const pengaduan = pengaduanList.find(p => p.id === pengaduanId);

  if (!pengaduan) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-gray-900 mb-4">Pengaduan tidak ditemukan</h2>
          <button
            onClick={() => onNavigate(
              user?.role === 'masyarakat' ? 'user-dashboard' : 
              user?.role === 'petugas' ? 'petugas-dashboard' : 'admin-dashboard'
            )}
            className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
          >
            Kembali ke Dashboard
          </button>
        </div>
      </div>
    );
  }

  const getStatusInfo = (status: string) => {
    const styles = {
      baru: { bg: 'bg-blue-100', text: 'text-blue-800', label: 'Baru', ring: 'ring-blue-400' },
      diverifikasi: { bg: 'bg-purple-100', text: 'text-purple-800', label: 'Diverifikasi', ring: 'ring-purple-400' },
      diproses: { bg: 'bg-yellow-100', text: 'text-yellow-800', label: 'Diproses', ring: 'ring-yellow-400' },
      selesai: { bg: 'bg-green-100', text: 'text-green-800', label: 'Selesai', ring: 'ring-green-400' },
      ditolak: { bg: 'bg-red-100', text: 'text-red-800', label: 'Ditolak', ring: 'ring-red-400' }
    };
    return styles[status as keyof typeof styles] || styles.baru;
  };

  const statusInfo = getStatusInfo(pengaduan.status);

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

  const getBackPage = (): Page => {
    if (user?.role === 'masyarakat') return 'user-dashboard';
    if (user?.role === 'petugas') return 'petugas-dashboard';
    return 'admin-dashboard';
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar role={user?.role || 'masyarakat'} currentPage="detail" onNavigate={onNavigate} />
      
      <div className="flex-1">
        <Header onNavigate={onNavigate} />
        
        <main className="p-6">
          <div className="max-w-5xl mx-auto">
            {/* Back Button */}
            <button
              onClick={() => onNavigate(getBackPage())}
              className="flex items-center gap-2 text-gray-700 hover:text-gray-900 mb-6"
            >
              <ArrowLeft className="w-5 h-5" />
              Kembali
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Main Content */}
              <div className="lg:col-span-2 space-y-6">
                {/* Pengaduan Info */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <div className="flex justify-between items-start mb-4">
                    <h2 className="text-gray-900 flex-1">{pengaduan.judul}</h2>
                    <span className={`px-4 py-2 rounded-full ${statusInfo.bg} ${statusInfo.text} whitespace-nowrap ml-4`}>
                      {statusInfo.label}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    <div className="flex items-start gap-3">
                      <User className="w-5 h-5 text-gray-400 mt-0.5" />
                      <div>
                        <p className="text-gray-500">Pelapor</p>
                        <p className="text-gray-900">{pengaduan.userName}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Calendar className="w-5 h-5 text-gray-400 mt-0.5" />
                      <div>
                        <p className="text-gray-500">Tanggal</p>
                        <p className="text-gray-900">{formatDate(pengaduan.tanggalDibuat)}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-gray-400 mt-0.5" />
                      <div>
                        <p className="text-gray-500">Lokasi</p>
                        <p className="text-gray-900">{pengaduan.lokasi}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Tag className="w-5 h-5 text-gray-400 mt-0.5" />
                      <div>
                        <p className="text-gray-500">Kategori</p>
                        <p className="text-gray-900">{pengaduan.kategori}</p>
                      </div>
                    </div>
                  </div>

                  {pengaduan.foto && (
                    <div className="mb-6">
                      <img
                        src={pengaduan.foto}
                        alt="Foto pengaduan"
                        className="w-full rounded-lg shadow-md"
                      />
                    </div>
                  )}

                  <div>
                    <h3 className="text-gray-900 mb-3">Isi Laporan</h3>
                    <p className="text-gray-700 whitespace-pre-wrap leading-relaxed">
                      {pengaduan.isi}
                    </p>
                  </div>
                </div>

                {/* Timeline */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <h3 className="text-gray-900 mb-6">Timeline / Riwayat Proses</h3>

                  {pengaduan.tanggapan.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">
                      <p>Belum ada riwayat proses</p>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      {pengaduan.tanggapan.map((tanggapan, index) => (
                        <div key={tanggapan.id} className="flex gap-4">
                          {/* Timeline Line */}
                          <div className="flex flex-col items-center">
                            <div className={`w-3 h-3 rounded-full ring-4 ${
                              tanggapan.type === 'admin' ? 'bg-purple-600 ring-purple-100' :
                              tanggapan.type === 'petugas' ? 'bg-green-600 ring-green-100' :
                              'bg-blue-600 ring-blue-100'
                            }`} />
                            {index < pengaduan.tanggapan.length - 1 && (
                              <div className="w-0.5 h-full bg-gray-200 flex-1 mt-2" />
                            )}
                          </div>

                          {/* Content */}
                          <div className="flex-1 pb-6">
                            <div className="flex items-center gap-2 mb-2">
                              <span className="text-gray-900">{tanggapan.userName}</span>
                              <span className={`px-2 py-1 rounded text-white ${
                                tanggapan.type === 'admin' ? 'bg-purple-600' :
                                tanggapan.type === 'petugas' ? 'bg-green-600' :
                                'bg-blue-600'
                              }`}>
                                {tanggapan.type === 'admin' ? 'Admin' :
                                 tanggapan.type === 'petugas' ? 'Petugas' : 'Sistem'}
                              </span>
                            </div>
                            <p className="text-gray-500 mb-2">{formatDate(tanggapan.tanggal)}</p>
                            <p className="text-gray-700">{tanggapan.pesan}</p>
                            {tanggapan.foto && (
                              <img
                                src={tanggapan.foto}
                                alt="Bukti penanganan"
                                className="mt-3 w-full max-w-md rounded-lg shadow-md"
                              />
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Status Info */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <h3 className="text-gray-900 mb-4">Status Laporan</h3>
                  <div className={`p-4 rounded-lg ${statusInfo.bg}`}>
                    <p className={`text-center ${statusInfo.text}`}>
                      {statusInfo.label}
                    </p>
                  </div>
                </div>

                {/* Info Card */}
                <div className="bg-green-50 rounded-xl border border-green-200 p-6">
                  <h3 className="text-green-900 mb-3">Informasi</h3>
                  <div className="space-y-2 text-green-800">
                    <p>• Status pengaduan akan diperbarui secara berkala</p>
                    <p>• Anda akan menerima notifikasi saat ada tanggapan baru</p>
                    <p>• Hubungi admin jika ada pertanyaan</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
