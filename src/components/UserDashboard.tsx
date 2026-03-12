import { useAuth } from './AuthContext';
import Sidebar from './Sidebar';
import Header from './Header';
import { FileText, Clock, CheckCircle, AlertCircle } from 'lucide-react';

type Page = 
  | 'user-dashboard' 
  | 'form-pengaduan' 
  | 'detail-pengaduan'
  | 'riwayat-pengaduan'
  | 'profil-user';

interface UserDashboardProps {
  onNavigate: (page: Page, pengaduanId?: string) => void;
}

export default function UserDashboard({ onNavigate }: UserDashboardProps) {
  const { user, pengaduanList } = useAuth();

  const userPengaduan = pengaduanList.filter(p => p.userId === user?.id);
  const recentPengaduan = userPengaduan.slice(0, 5);

  const stats = {
    total: userPengaduan.length,
    diproses: userPengaduan.filter(p => p.status === 'diproses' || p.status === 'diverifikasi').length,
    selesai: userPengaduan.filter(p => p.status === 'selesai').length,
  };

  const getStatusBadge = (status: string) => {
    const styles = {
      baru: { bg: 'bg-blue-100', text: 'text-blue-800', label: 'Baru' },
      diverifikasi: { bg: 'bg-purple-100', text: 'text-purple-800', label: 'Diverifikasi' },
      diproses: { bg: 'bg-yellow-100', text: 'text-yellow-800', label: 'Diproses' },
      selesai: { bg: 'bg-green-100', text: 'text-green-800', label: 'Selesai' },
      ditolak: { bg: 'bg-red-100', text: 'text-red-800', label: 'Ditolak' }
    };
    const style = styles[status as keyof typeof styles] || styles.baru;
    return (
      <span className={`px-3 py-1 rounded-full ${style.bg} ${style.text}`}>
        {style.label}
      </span>
    );
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar role="masyarakat" currentPage="user-dashboard" onNavigate={onNavigate} />
      
      <div className="flex-1">
        <Header onNavigate={onNavigate} />
        
        <main className="p-6">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 mb-1">Total Pengaduan</p>
                  <p className="text-gray-900">{stats.total}</p>
                </div>
                <div className="bg-green-100 p-4 rounded-xl">
                  <FileText className="w-8 h-8 text-green-600" />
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

          {/* Recent Pengaduan Table */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <div className="flex justify-between items-center">
                <h2 className="text-gray-900">Pengaduan Terbaru</h2>
                <button
                  onClick={() => onNavigate('riwayat-pengaduan')}
                  className="text-green-600 hover:text-green-700"
                >
                  Lihat Semua
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-gray-700">Judul</th>
                    <th className="px-6 py-3 text-left text-gray-700">Tanggal</th>
                    <th className="px-6 py-3 text-left text-gray-700">Status</th>
                    <th className="px-6 py-3 text-left text-gray-700">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {recentPengaduan.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="px-6 py-12 text-center text-gray-500">
                        <AlertCircle className="w-12 h-12 mx-auto mb-3 text-gray-400" />
                        <p>Belum ada pengaduan.</p>
                        <button
                          onClick={() => onNavigate('form-pengaduan')}
                          className="mt-4 px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                        >
                          Buat Pengaduan Pertama
                        </button>
                      </td>
                    </tr>
                  ) : (
                    recentPengaduan.map((pengaduan) => (
                      <tr key={pengaduan.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4">
                          <div>
                            <p className="text-gray-900">{pengaduan.judul}</p>
                            <p className="text-gray-500 mt-1">{pengaduan.kategori}</p>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-gray-700">
                          {formatDate(pengaduan.tanggalDibuat)}
                        </td>
                        <td className="px-6 py-4">
                          {getStatusBadge(pengaduan.status)}
                        </td>
                        <td className="px-6 py-4">
                          <button
                            onClick={() => onNavigate('detail-pengaduan', pengaduan.id)}
                            className="text-green-600 hover:text-green-700"
                          >
                            Detail
                          </button>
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
