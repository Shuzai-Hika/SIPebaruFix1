import { useState } from 'react';
import { useAuth } from './AuthContext';
import Sidebar from './Sidebar';
import Header from './Header';
import { FileDown } from 'lucide-react';

type Page = 
  | 'user-dashboard' 
  | 'detail-pengaduan'
  | 'profil-user';

interface RiwayatPengaduanProps {
  onNavigate: (page: Page, pengaduanId?: string) => void;
}

export default function RiwayatPengaduan({ onNavigate }: RiwayatPengaduanProps) {
  const { user, pengaduanList } = useAuth();
  const [filterStatus, setFilterStatus] = useState<string>('semua');

  // Filter based on user role
  const allPengaduan = user?.role === 'masyarakat' 
    ? pengaduanList.filter(p => p.userId === user.id)
    : pengaduanList;

  const filteredPengaduan = allPengaduan.filter(p => {
    if (filterStatus !== 'semua' && p.status !== filterStatus) return false;
    return true;
  });

  const getStatusBadge = (status: string) => {
    const styles = {
      baru: 'bg-blue-100 text-blue-800',
      diverifikasi: 'bg-purple-100 text-purple-800',
      diproses: 'bg-yellow-100 text-yellow-800',
      selesai: 'bg-green-100 text-green-800',
      ditolak: 'bg-red-100 text-red-800'
    };
    const labels = {
      baru: 'Baru',
      diverifikasi: 'Diverifikasi',
      diproses: 'Diproses',
      selesai: 'Selesai',
      ditolak: 'Ditolak'
    };
    return (
      <span className={`px-3 py-1 rounded-full ${styles[status as keyof typeof styles]}`}>
        {labels[status as keyof typeof labels]}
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

  const handleCetakPDF = (pengaduanId: string) => {
    alert('Fitur cetak PDF akan segera tersedia');
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar 
        role={user?.role || 'masyarakat'} 
        currentPage="riwayat-pengaduan" 
        onNavigate={onNavigate} 
      />
      
      <div className="flex-1">
        <Header onNavigate={onNavigate} />
        
        <main className="p-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-gray-900">Riwayat Pengaduan</h2>
              </div>
              
              {/* Filter */}
              <div className="flex items-center gap-4">
                <span className="text-gray-700">Filter:</span>
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                >
                  <option value="semua">Semua Status</option>
                  <option value="baru">Baru</option>
                  <option value="diverifikasi">Diverifikasi</option>
                  <option value="diproses">Diproses</option>
                  <option value="selesai">Selesai</option>
                  <option value="ditolak">Ditolak</option>
                </select>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-gray-700">Judul</th>
                    {user?.role !== 'masyarakat' && (
                      <th className="px-6 py-3 text-left text-gray-700">Pelapor</th>
                    )}
                    <th className="px-6 py-3 text-left text-gray-700">Kategori</th>
                    <th className="px-6 py-3 text-left text-gray-700">Tanggal</th>
                    <th className="px-6 py-3 text-left text-gray-700">Status</th>
                    <th className="px-6 py-3 text-left text-gray-700">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredPengaduan.length === 0 ? (
                    <tr>
                      <td colSpan={user?.role !== 'masyarakat' ? 6 : 5} className="px-6 py-12 text-center text-gray-500">
                        Tidak ada riwayat pengaduan
                      </td>
                    </tr>
                  ) : (
                    filteredPengaduan.map((pengaduan) => (
                      <tr key={pengaduan.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4">
                          <div>
                            <p className="text-gray-900">{pengaduan.judul}</p>
                            <p className="text-gray-500 mt-1">{pengaduan.lokasi}</p>
                          </div>
                        </td>
                        {user?.role !== 'masyarakat' && (
                          <td className="px-6 py-4 text-gray-700">{pengaduan.userName}</td>
                        )}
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
                              onClick={() => onNavigate('detail-pengaduan', pengaduan.id)}
                              className="text-green-600 hover:text-green-700"
                            >
                              Detail
                            </button>
                            <span className="text-gray-300">|</span>
                            <button
                              onClick={() => handleCetakPDF(pengaduan.id)}
                              className="flex items-center gap-1 text-green-600 hover:text-green-700"
                            >
                              <FileDown className="w-4 h-4" />
                              PDF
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
