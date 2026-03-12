import { useState } from 'react';
import { ArrowLeft, Eye, X, User as UserIcon, LogOut, FileEdit, CheckCircle2, Clock, PlayCircle } from 'lucide-react';
import type { User, Complaint } from '../App';

type Page = 'user-home' | 'user-status';

interface UserComplaintStatusProps {
  user: User;
  complaints: Complaint[];
  onNavigate: (page: Page) => void;
  onLogout: () => void;
}

export default function UserComplaintStatus({ user, complaints, onNavigate, onLogout }: UserComplaintStatusProps) {
  const [selectedComplaint, setSelectedComplaint] = useState<Complaint | null>(null);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'belum-diproses':
        return (
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-red-100/80 text-red-800 text-sm font-medium">
            Belum Diproses
          </span>
        );
      case 'sedang-diproses':
        return (
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-yellow-100/80 text-yellow-800 text-sm font-medium">
            Sedang Diproses
          </span>
        );
      case 'selesai':
        return (
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-green-100/80 text-green-800 text-sm font-medium">
            Selesai
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] flex flex-col">
      {/* Header Topbar */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-blue-700 to-blue-900 p-2 rounded-xl">
              <FileEdit className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">SIPebaru</span>
          </div>
          <div className="flex items-center gap-6">
            <p className="text-gray-700 hidden sm:block">Halo, <span className="font-semibold text-gray-900">{user.nama}</span></p>
            <div className="flex items-center gap-3">
              <div className="bg-blue-100 p-2 rounded-full hidden sm:block">
                <UserIcon className="w-5 h-5 text-blue-700" />
              </div>
              <button onClick={onLogout} className="text-gray-600 hover:text-red-600 hover:bg-red-50 transition-colors p-2 rounded-xl flex items-center gap-2 font-medium">
                <LogOut className="w-5 h-5" />
                <span className="hidden sm:block">Keluar</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-8 py-6 sm:py-10">
        {selectedComplaint ? (
          <div className="w-full max-w-4xl mx-auto space-y-6">
            {/* Dedicated Detail View */}
            <div className="flex items-center justify-between mb-6">
              <button
                onClick={() => setSelectedComplaint(null)}
                className="flex items-center gap-2 text-blue-700 hover:text-blue-800 transition-colors font-medium bg-blue-50 px-4 py-2 rounded-xl hover:bg-blue-100"
              >
                <ArrowLeft className="w-5 h-5" />
                <span>Kembali ke Daftar</span>
              </button>
              {getStatusBadge(selectedComplaint.status)}
            </div>

            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="bg-[#1E3A8A] px-6 sm:px-8 py-6 text-white">
                <p className="text-blue-200 text-sm font-medium tracking-widest uppercase mb-1">Detail Pengaduan</p>
                <h2 className="text-2xl sm:text-3xl font-bold">{selectedComplaint.namaItem}</h2>
              </div>

              <div className="p-6 sm:p-8 space-y-8">
                {/* Info Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                  <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                    <p className="text-gray-500 text-xs mb-1 uppercase tracking-wider font-bold">Nomor Urut</p>
                    <p className="text-gray-900 font-semibold">{selectedComplaint.noUrut}</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                    <p className="text-gray-500 text-xs mb-1 uppercase tracking-wider font-bold">Kode Laporan</p>
                    <p className="text-gray-900 font-semibold">{selectedComplaint.kode}</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                    <p className="text-gray-500 text-xs mb-1 uppercase tracking-wider font-bold">Jumlah Unit</p>
                    <p className="text-gray-900 font-semibold">{selectedComplaint.jumlahUnit} Unit</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                    <p className="text-gray-500 text-xs mb-1 uppercase tracking-wider font-bold">Lokasi</p>
                    <p className="text-gray-900 font-semibold">{selectedComplaint.lokasi || '-'}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {/* Left Column: Descriptions and Photos */}
                  <div className="lg:col-span-2 space-y-8">
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8">
                      <h4 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                        <FileEdit className="w-5 h-5 text-blue-600" />
                        Deskripsi Kerusakan
                      </h4>
                      <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                        {selectedComplaint.deskripsi}
                      </p>
                    </div>

                    {selectedComplaint.catatan && (
                      <div className="bg-blue-50/50 rounded-2xl border border-blue-100 p-6 sm:p-8">
                        <h4 className="text-lg font-bold text-blue-900 mb-4 flex items-center gap-2">
                          <UserIcon className="w-5 h-5 text-blue-600" />
                          Catatan Admin
                        </h4>
                        <p className="text-blue-800 leading-relaxed whitespace-pre-wrap">
                          {selectedComplaint.catatan}
                        </p>
                      </div>
                    )}

                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8">
                      <h4 className="text-lg font-bold text-gray-900 mb-4">Dokumentasi Foto</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {/* Before */}
                        <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100 flex flex-col">
                          <span className="inline-flex items-center gap-1.5 bg-blue-100 text-[#1E3A8A] text-xs font-bold px-3 py-1 rounded-full mb-3 self-start">
                            📷 Bukti Kerusakan
                          </span>
                          {(selectedComplaint.fotoBefore || selectedComplaint.foto) ? (
                            <img
                              src={selectedComplaint.fotoBefore || selectedComplaint.foto}
                              alt="Bukti Kerusakan"
                              className="w-full h-auto object-cover rounded-xl border border-gray-200 shadow-sm"
                            />
                          ) : (
                            <div className="flex-1 flex items-center justify-center min-h-[120px]">
                              <p className="text-gray-400 text-sm">Tidak ada foto</p>
                            </div>
                          )}
                        </div>
                        {/* After */}
                        <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100 flex flex-col">
                          <span className="inline-flex items-center gap-1.5 bg-green-100 text-green-700 text-xs font-bold px-3 py-1 rounded-full mb-3 self-start">
                            🔧 Bukti Penyelesaian
                          </span>
                          {selectedComplaint.fotoAfter ? (
                            <img
                              src={selectedComplaint.fotoAfter}
                              alt="Bukti Penyelesaian"
                              className="w-full h-auto object-cover rounded-xl border border-gray-200 shadow-sm"
                            />
                          ) : (
                            <div className="flex-1 flex items-center justify-center min-h-[120px] text-center px-2">
                              <p className="text-gray-400 text-sm">
                                {selectedComplaint.status === 'selesai'
                                  ? 'Foto penyelesaian belum diunggah'
                                  : 'Tersedia setelah perbaikan selesai'}
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Timeline */}
                  <div className="lg:col-span-1">
                    <div className="bg-gray-50 rounded-2xl p-6 sm:p-8 border border-gray-100 sticky top-8">
                      <h4 className="text-lg font-bold text-gray-900 mb-6">Timeline Progress</h4>
                      <div className="relative pl-6 space-y-8">
                        {/* Vertical Line */}
                        <div className="absolute left-8 top-2 bottom-2 w-0.5 bg-gray-200"></div>

                        {/* Step 1: Belum Diproses */}
                        <div className="relative flex flex-col gap-1">
                          <div className="absolute -left-[35px] top-0 bg-white rounded-full z-10 p-1 border-2 border-red-500 shadow-sm">
                            <Clock className="w-5 h-5 text-red-500" />
                          </div>
                          <p className="font-bold text-gray-900">Dilaporkan</p>
                          <p className="text-sm text-gray-500">{selectedComplaint.tanggalLapor}</p>
                          <p className="text-sm text-gray-500">{selectedComplaint.jamLapor}</p>
                        </div>

                        {/* Step 2: Sedang Diproses */}
                        <div className="relative flex flex-col gap-1">
                          <div className={`absolute -left-[35px] top-0 bg-white rounded-full z-10 p-1 border-2 shadow-sm ${selectedComplaint.status === 'sedang-diproses' || selectedComplaint.status === 'selesai' ? 'border-yellow-500' : 'border-gray-200'}`}>
                            <PlayCircle className={`w-5 h-5 ${selectedComplaint.status === 'sedang-diproses' || selectedComplaint.status === 'selesai' ? 'text-yellow-500' : 'text-gray-300'}`} />
                          </div>
                          <p className={`font-bold ${selectedComplaint.status === 'sedang-diproses' || selectedComplaint.status === 'selesai' ? 'text-gray-900' : 'text-gray-400'}`}>Diproses</p>
                          {selectedComplaint.tanggalProses ? (
                            <>
                              <p className="text-sm text-gray-500">{selectedComplaint.tanggalProses}</p>
                              <p className="text-sm text-gray-500">{selectedComplaint.jamProses}</p>
                            </>
                          ) : (
                            <p className="text-sm text-gray-400">Menunggu</p>
                          )}
                        </div>

                        {/* Step 3: Selesai */}
                        <div className="relative flex flex-col gap-1">
                          <div className={`absolute -left-[35px] top-0 bg-white rounded-full z-10 p-1 border-2 shadow-sm ${selectedComplaint.status === 'selesai' ? 'border-green-500' : 'border-gray-200'}`}>
                            <CheckCircle2 className={`w-5 h-5 ${selectedComplaint.status === 'selesai' ? 'text-green-500' : 'text-gray-300'}`} />
                          </div>
                          <p className={`font-bold ${selectedComplaint.status === 'selesai' ? 'text-gray-900' : 'text-gray-400'}`}>Selesai</p>
                          {selectedComplaint.tanggalSelesai ? (
                            <>
                              <p className="text-sm text-gray-500">{selectedComplaint.tanggalSelesai}</p>
                              <p className="text-sm text-gray-500">{selectedComplaint.jamSelesai}</p>
                            </>
                          ) : (
                            <p className="text-sm text-gray-400">Belum selesai</p>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <>
            <button
              onClick={() => onNavigate('user-home')}
              className="flex items-center gap-2 text-blue-700 hover:text-blue-800 mb-6 transition-colors font-medium bg-white px-4 py-2 rounded-xl shadow-sm border border-gray-100 hover:shadow-md max-w-fit"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Kembali ke Dashboard</span>
            </button>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="p-6 border-b border-gray-100 bg-white">
                <h2 className="text-xl font-bold text-gray-900">Status Pengaduan Anda</h2>
                <p className="text-gray-500 mt-1 text-sm">Total {complaints.length} laporan pengaduan</p>
              </div>

              <div className="overflow-x-auto w-full">
                <table className="w-full text-left border-collapse min-w-[600px]">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-200">
                      <th className="px-6 py-4 font-semibold text-gray-700 text-sm">No</th>
                      <th className="px-6 py-4 font-semibold text-gray-700 text-sm">Kode</th>
                      <th className="px-6 py-4 font-semibold text-gray-700 text-sm hidden sm:table-cell">No Urut</th>
                      <th className="px-6 py-4 font-semibold text-gray-700 text-sm">Nama Item</th>
                      <th className="px-6 py-4 font-semibold text-gray-700 text-sm">Status</th>
                      <th className="px-6 py-4 font-semibold text-gray-700 text-sm text-center">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {complaints.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="px-6 py-12 text-center text-gray-500">
                          Belum ada pengaduan yang diajukan.
                        </td>
                      </tr>
                    ) : (
                      complaints.map((complaint, index) => (
                        <tr key={complaint.id} className="hover:bg-blue-50/50 transition-colors">
                          <td className="px-6 py-4 text-gray-600 text-sm">{index + 1}</td>
                          <td className="px-6 py-4 font-medium text-gray-900 text-sm">{complaint.kode}</td>
                          <td className="px-6 py-4 text-gray-600 text-sm hidden sm:table-cell">{complaint.noUrut}</td>
                          <td className="px-6 py-4 text-gray-900 text-sm font-bold">{complaint.namaItem}</td>
                          <td className="px-6 py-4">
                            {getStatusBadge(complaint.status)}
                          </td>
                          <td className="px-6 py-4 text-center">
                            <button
                              onClick={() => setSelectedComplaint(complaint)}
                              className="inline-flex items-center gap-2 px-4 py-2 bg-[#1E3A8A] text-white hover:bg-blue-800 rounded-xl text-sm font-semibold transition-all shadow-sm"
                            >
                              <Eye className="w-4 h-4" />
                              <span className="hidden sm:inline">Lihat Detail</span>
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white py-6 border-t border-gray-200 mt-auto">
        <div className="max-w-7xl mx-auto px-8 flex items-center justify-center gap-2">
          <FileEdit className="w-4 h-4 text-gray-400" />
          <p className="text-gray-500 text-sm">
            © 2026 SIPebaru - Sistem Informasi Pengaduan Barang Rusak. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}