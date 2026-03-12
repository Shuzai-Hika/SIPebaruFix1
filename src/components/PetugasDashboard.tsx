import { useAuth } from './AuthContext';
import Sidebar from './Sidebar';
import Header from './Header';
import { Clock, CheckCircle, AlertCircle } from 'lucide-react';

type Page = 
  | 'petugas-dashboard' 
  | 'data-pengaduan'
  | 'tanggapan-petugas'
  | 'detail-pengaduan'
  | 'profil-user';

interface PetugasDashboardProps {
  onNavigate: (page: Page, pengaduanId?: string) => void;
}

export default function PetugasDashboard({ onNavigate }: PetugasDashboardProps) {
  const { pengaduanList } = useAuth();

  // Filter pengaduan yang perlu ditangani
  const penugasan = pengaduanList.filter(
    p => p.status === 'diverifikasi' || p.status === 'diproses'
  );

  const stats = {
    ditugaskan: penugasan.length,
    diproses: pengaduanList.filter(p => p.status === 'diproses').length,
    selesai: pengaduanList.filter(p => p.status === 'selesai').length,
  };

  const getStatusBadge = (status: string) => {
    const styles = {
      diverifikasi: 'bg-purple-100 text-purple-800',
      diproses: 'bg-yellow-100 text-yellow-800',
    };
    return (
      <span className={`px-3 py-1 rounded-full ${styles[status as keyof typeof styles]}`}>
        {status === 'diverifikasi' ? 'Ditugaskan' : 'Diproses'}
      </span>
    );
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar role="petugas" currentPage="petugas-dashboard" onNavigate={onNavigate} />
      
      <div className="flex-1">
        <Header onNavigate={onNavigate} />
        
        <main className="p-6">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 mb-1">Ditugaskan</p>
                  <p className="text-gray-900">{stats.ditugaskan}</p>
                </div>
                <div className="bg-purple-100 p-4 rounded-xl">
                  <AlertCircle className="w-8 h-8 text-purple-600" />
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 mb-1">Sedang Diproses</p>
                  <p className="text-gray-900">{stats.diproses}</p>
                </div>
                <div className="bg-yellow-100 p-4 rounded-xl">
                  <Clock className="w-8 h-8 text-yellow-600" />
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 mb-1">Selesai</p>
                  <p className="text-gray-900">{stats.selesai}</p>
                </div>
                <div className="bg-green-100 p-4 rounded-xl">
                  <CheckCircle className="w-8 h-8 text-green-600" />
                </div>
              </div>
            </div>
          </div>

          {/* List Penugasan */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-gray-900">List Laporan yang Perlu Ditangani</h2>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-gray-700">Judul</th>
                    <th className="px-6 py-3 text-left text-gray-700">Pelapor</th>
                    <th className="px-6 py-3 text-left text-gray-700">Kategori</th>
                    <th className="px-6 py-3 text-left text-gray-700">Tanggal</th>
                    <th className="px-6 py-3 text-left text-gray-700">Status</th>
                    <th className="px-6 py-3 text-left text-gray-700">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {penugasan.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="px-6 py-12 text-center text-gray-500">
                        <CheckCircle className="w-12 h-12 mx-auto mb-3 text-gray-400" />
                        <p>Tidak ada laporan yang perlu ditangani saat ini</p>
                      </td>
                    </tr>
                  ) : (
                    penugasan.map((pengaduan) => (
                      <tr key={pengaduan.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4">
                          <div>
                            <p className="text-gray-900">{pengaduan.judul}</p>
                            <p className="text-gray-500 mt-1">{pengaduan.lokasi}</p>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-gray-700">{pengaduan.userName}</td>
                        <td className="px-6 py-4">
                          <span className="px-2 py-1 bg-gray-100 rounded text-gray-700">
                            {pengaduan.kategori}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-gray-700">
                          {formatDate(pengaduan.tanggalDibuat)}
                        </td>
                        <td className="px-6 py-4">{getStatusBadge(pengaduan.status)}</td>
                        <td className="px-6 py-4">
                          <div className="flex gap-2">
                            <button
                              onClick={() => onNavigate('tanggapan-petugas', pengaduan.id)}
                              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                            >
                              {pengaduan.status === 'diverifikasi' ? 'Proses' : 'Lanjutkan'}
                            </button>
                            <button
                              onClick={() => onNavigate('detail-pengaduan', pengaduan.id)}
                              className="px-4 py-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                            >
                              Detail
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
