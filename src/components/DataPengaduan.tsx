import { useState } from 'react';
import { useAuth } from './AuthContext';
import Sidebar from './Sidebar';
import Header from './Header';
import { Filter, Eye } from 'lucide-react';

type Page = 
  | 'admin-dashboard' 
  | 'petugas-dashboard'
  | 'detail-pengaduan'
  | 'verifikasi-pengaduan'
  | 'tanggapan-petugas'
  | 'profil-user';

interface DataPengaduanProps {
  onNavigate: (page: Page, pengaduanId?: string) => void;
}

export default function DataPengaduan({ onNavigate }: DataPengaduanProps) {
  const { user, pengaduanList } = useAuth();
  const [filterStatus, setFilterStatus] = useState<string>('semua');
  const [filterKategori, setFilterKategori] = useState<string>('semua');

  const isAdmin = user?.role === 'admin';
  const categories = Array.from(new Set(pengaduanList.map(p => p.kategori)));

  const filteredPengaduan = pengaduanList.filter(p => {
    if (filterStatus !== 'semua' && p.status !== filterStatus) return false;
    if (filterKategori !== 'semua' && p.kategori !== filterKategori) return false;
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
      year: 'numeric'
    });
  };

  const handleActionClick = (pengaduanId: string, status: string, verified: boolean) => {
    if (isAdmin && !verified && status === 'baru') {
      onNavigate('verifikasi-pengaduan', pengaduanId);
    } else if (status === 'diverifikasi' || status === 'diproses') {
      onNavigate('tanggapan-petugas', pengaduanId);
    } else {
      onNavigate('detail-pengaduan', pengaduanId);
    }
  };

  const getActionLabel = (status: string, verified: boolean) => {
    if (isAdmin && !verified && status === 'baru') {
      return 'Verifikasi';
    } else if (status === 'diverifikasi' || status === 'diproses') {
      return 'Tanggapi';
    }
    return 'Detail';
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar 
        role={user?.role || 'admin'} 
        currentPage="data-pengaduan" 
        onNavigate={onNavigate} 
      />
      
      <div className="flex-1">
        <Header onNavigate={onNavigate} />
        
        <main className="p-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200">
            {/* Header */}
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-gray-900 mb-4">Pengelolaan Data Pengaduan</h2>
              
              {/* Filters */}
              <div className="flex items-center gap-4 flex-wrap">
                <div className="flex items-center gap-2">
                  <Filter className="w-5 h-5 text-gray-600" />
                  <span className="text-gray-700">Filter:</span>
                </div>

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

                <select
                  value={filterKategori}
                  onChange={(e) => setFilterKategori(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                >
                  <option value="semua">Semua Kategori</option>
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-gray-700">ID</th>
                    <th className="px-6 py-3 text-left text-gray-700">Judul</th>
                    <th className="px-6 py-3 text-left text-gray-700">Nama Pelapor</th>
                    <th className="px-6 py-3 text-left text-gray-700">Kategori</th>
                    <th className="px-6 py-3 text-left text-gray-700">Tanggal</th>
                    <th className="px-6 py-3 text-left text-gray-700">Status</th>
                    <th className="px-6 py-3 text-left text-gray-700">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredPengaduan.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="px-6 py-12 text-center text-gray-500">
                        Tidak ada data pengaduan yang sesuai filter
                      </td>
                    </tr>
                  ) : (
                    filteredPengaduan.map((pengaduan) => (
                      <tr key={pengaduan.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 text-gray-700">#{pengaduan.id.slice(-6)}</td>
                        <td className="px-6 py-4">
                          <div>
                            <p className="text-gray-900">{pengaduan.judul}</p>
                            <p className="text-gray-500">{pengaduan.lokasi}</p>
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
                              onClick={() => handleActionClick(pengaduan.id, pengaduan.status, pengaduan.verified)}
                              className={`px-4 py-2 rounded-lg transition-colors ${
                                isAdmin && !pengaduan.verified && pengaduan.status === 'baru'
                                  ? 'bg-green-600 text-white hover:bg-green-700'
                                  : 'text-green-600 hover:bg-green-50'
                              }`}
                            >
                              {getActionLabel(pengaduan.status, pengaduan.verified)}
                            </button>
                            <button
                              onClick={() => onNavigate('detail-pengaduan', pengaduan.id)}
                              className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg"
                            >
                              <Eye className="w-5 h-5" />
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
