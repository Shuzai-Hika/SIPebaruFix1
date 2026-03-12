import { Building2, LogOut, ArrowLeft, Calendar, MapPin, User as UserIcon, FileText } from 'lucide-react';
import type { User, Complaint } from '../App';

interface ComplaintDetailProps {
  user: User;
  complaint: Complaint;
  onBack: () => void;
  onLogout: () => void;
}

export default function ComplaintDetail({ user, complaint, onBack, onLogout }: ComplaintDetailProps) {
  const getStatusBadge = (status: string) => {
    const styles = {
      diproses: { bg: 'bg-yellow-100', text: 'text-yellow-800', label: 'Diproses' },
      selesai: { bg: 'bg-green-100', text: 'text-green-800', label: 'Selesai' },
      ditolak: { bg: 'bg-red-100', text: 'text-red-800', label: 'Ditolak' },
    };
    const style = styles[status as keyof typeof styles];
    return (
      <span className={`px-4 py-2 rounded-full ${style.bg} ${style.text}`}>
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
      <main className="max-w-5xl mx-auto px-6 py-12">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Kembali ke Daftar Pengaduan</span>
        </button>

        <div className="bg-white rounded-2xl shadow-lg border border-gray-200">
          {/* Header Section */}
          <div className="p-8 border-b border-gray-200">
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-gray-500">ID: {complaint.id}</span>
                  {getStatusBadge(complaint.status)}
                </div>
                <h2 className="text-gray-900 mb-2">{complaint.judul}</h2>
              </div>
            </div>
            
            <div className="grid md:grid-cols-3 gap-4 mt-6">
              <div className="flex items-center gap-3">
                <div className="bg-blue-100 p-3 rounded-lg">
                  <UserIcon className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-gray-500">Pelapor</p>
                  <p className="text-gray-900">{complaint.namaPelapor}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="bg-blue-100 p-3 rounded-lg">
                  <Calendar className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-gray-500">Tanggal</p>
                  <p className="text-gray-900">{formatDate(complaint.tanggal)}</p>
                </div>
              </div>
              
              {complaint.lokasi && (
                <div className="flex items-center gap-3">
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <MapPin className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-gray-500">Lokasi</p>
                    <p className="text-gray-900">{complaint.lokasi}</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Detail Section */}
          <div className="p-8 space-y-8">
            {/* Description */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <FileText className="w-5 h-5 text-gray-600" />
                <h3 className="text-gray-900">Deskripsi Pengaduan</h3>
              </div>
              <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                <p className="text-gray-700 whitespace-pre-wrap">{complaint.deskripsi}</p>
              </div>
            </div>

            {/* Photo */}
            {complaint.foto && (
              <div>
                <h3 className="text-gray-900 mb-4">Foto Barang Rusak</h3>
                <img
                  src={complaint.foto}
                  alt="Foto barang rusak"
                  className="w-full max-w-2xl h-auto rounded-lg border border-gray-300 shadow-sm"
                />
              </div>
            )}

            {/* Response */}
            {complaint.tanggapan && (
              <div>
                <h3 className="text-gray-900 mb-4">Tanggapan</h3>
                <div className="bg-green-50 rounded-lg p-6 border border-green-200">
                  <p className="text-green-900">{complaint.tanggapan}</p>
                </div>
              </div>
            )}

            {complaint.status === 'diproses' && (
              <div className="bg-yellow-50 rounded-lg p-6 border border-yellow-200">
                <p className="text-yellow-900">
                  ⏳ Pengaduan Anda sedang dalam proses penanganan. Mohon ditunggu untuk update selanjutnya.
                </p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}