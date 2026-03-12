import { Building2, LogOut, ArrowLeft, Eye, AlertCircle } from 'lucide-react';
import type { User, Complaint } from '../App';

type Page = 'dashboard' | 'detail';

interface ComplaintListProps {
  user: User;
  complaints: Complaint[];
  onNavigate: (page: Page, complaintId?: string) => void;
  onLogout: () => void;
}

export default function ComplaintList({ user, complaints, onNavigate, onLogout }: ComplaintListProps) {
  const getStatusBadge = (status: string) => {
    const styles = {
      diproses: { bg: 'bg-yellow-100', text: 'text-yellow-800', label: 'Diproses' },
      selesai: { bg: 'bg-green-100', text: 'text-green-800', label: 'Selesai' },
      ditolak: { bg: 'bg-red-100', text: 'text-red-800', label: 'Ditolak' },
    };
    const style = styles[status as keyof typeof styles];
    return (
      <span className={`px-3 py-1 rounded-full text-sm ${style.bg} ${style.text}`}>
        {style.label}
      </span>
    );
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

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
        <button
          onClick={() => onNavigate('dashboard')}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Kembali ke Dashboard</span>
        </button>

        <div className="bg-white rounded-2xl shadow-lg border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-gray-900">Daftar Pengaduan Saya</h2>
            <p className="text-gray-600 mt-1">
              Total {complaints.length} pengaduan
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-gray-700">ID Pengaduan</th>
                  <th className="px-6 py-4 text-left text-gray-700">Judul Pengaduan</th>
                  <th className="px-6 py-4 text-left text-gray-700">Tanggal</th>
                  <th className="px-6 py-4 text-left text-gray-700">Status</th>
                  <th className="px-6 py-4 text-left text-gray-700">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {complaints.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-6 py-12 text-center text-gray-500">
                      <AlertCircle className="w-12 h-12 mx-auto mb-3 text-gray-400" />
                      <p className="text-gray-600 mb-2">Belum ada pengaduan</p>
                      <p className="text-gray-500">
                        Klik tombol "Ajukan Pengaduan" untuk membuat pengaduan baru
                      </p>
                    </td>
                  </tr>
                ) : (
                  complaints.map((complaint) => (
                    <tr key={complaint.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4">
                        <span className="text-gray-900">{complaint.id}</span>
                      </td>
                      <td className="px-6 py-4">
                        <div>
                          <p className="text-gray-900">{complaint.judul}</p>
                          {complaint.lokasi && (
                            <p className="text-gray-500 mt-1">{complaint.lokasi}</p>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-gray-700">
                        {formatDate(complaint.tanggal)}
                      </td>
                      <td className="px-6 py-4">
                        {getStatusBadge(complaint.status)}
                      </td>
                      <td className="px-6 py-4">
                        <button
                          onClick={() => onNavigate('detail', complaint.id)}
                          className="flex items-center gap-2 text-blue-600 hover:text-blue-700 transition-colors"
                        >
                          <Eye className="w-4 h-4" />
                          Lihat Detail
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
  );
}
