import { useState } from 'react';
import { Plus, Search, Edit2, X, CheckCircle2, Clock, PlayCircle, Upload, Calendar, Trash2 } from 'lucide-react';
import type { Complaint, UnitKerja } from '../App';

interface AdminComplaintsProps {
  complaints: Complaint[];
  units: UnitKerja[];
  onUpdateComplaint: (id: string, data: Partial<Complaint>) => void;
  onDeleteComplaint: (id: string) => void;
  onAddComplaint: (complaint: Omit<Complaint, 'id' | 'kode' | 'noUrut'>) => void;
  onNavigate: (page: any, dataId?: string) => void;
}

export default function AdminComplaints({
  complaints,
  units,
  onUpdateComplaint,
  onDeleteComplaint,
  onAddComplaint,
  onNavigate,
}: AdminComplaintsProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterDate, setFilterDate] = useState('');
  const [deleteId, setDeleteId] = useState<string | null>(null);

  // Dynamic Year Filter Logic
  const availableYears = Array.from(
    new Set(complaints.map(c => c.tanggalLapor.substring(0, 4)))
  ).sort().reverse();

  // Handle case where filterYear is set to a year not in availableYears
  const initialYear = availableYears.length > 0 ? availableYears[0] : new Date().getFullYear().toString();
  const [filterYear, setFilterYear] = useState(initialYear);

  const filteredComplaints = complaints.filter((complaint) => {
    const matchSearch = 
      complaint.kode.toLowerCase().includes(searchTerm.toLowerCase()) ||
      complaint.nama.toLowerCase().includes(searchTerm.toLowerCase()) ||
      complaint.namaItem.toLowerCase().includes(searchTerm.toLowerCase());
    const matchStatus = filterStatus === 'all' || complaint.status === filterStatus;
    const matchDate = !filterDate || complaint.tanggalLapor === filterDate;
    const matchYear = complaint.tanggalLapor.startsWith(filterYear);
    return matchSearch && matchStatus && matchDate && matchYear;
  });

  const handleEditClick = (complaint: Complaint) => {
    onNavigate('edit-complaint', complaint.id);
  };

  return (
    <div className="p-6 lg:p-8 max-w-[1400px] mx-auto">
      {/* Top Section */}
      <div className="mb-6 space-y-4">
        {/* Baris 1: Judul dan Tombol Tambah */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h2 className="text-2xl font-bold text-gray-900">Data Pengaduan</h2>
          <button
            onClick={() => onNavigate('add-complaint')}
            className="flex items-center justify-center gap-2 bg-[#1E3A8A] text-white px-5 py-2.5 rounded-xl hover:bg-blue-900 transition-colors shadow-sm font-medium"
          >
            <Plus className="w-5 h-5" />
            Tambah Pengaduan
          </button>
        </div>

        {/* Baris 2: Pencarian dan Filter */}
        <div className="flex flex-col sm:flex-row gap-3 items-stretch">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Cari data pengaduan..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-700 text-sm h-full"
            />
          </div>
          <div className="flex gap-3">
            <select
              value={filterYear}
              onChange={(e) => setFilterYear(e.target.value)}
              className="px-3 py-2.5 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-700 text-sm text-gray-700 h-full font-medium"
            >
              {availableYears.map(year => (
                <option key={year} value={year}>Tahun: {year}</option>
              ))}
            </select>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input
                type="date"
                value={filterDate}
                onChange={(e) => setFilterDate(e.target.value)}
                className="pl-9 pr-3 py-2.5 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-700 text-sm text-gray-700 h-full [&::-webkit-calendar-picker-indicator]:opacity-0 [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:w-full"
              />
            </div>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-3 py-2.5 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-700 text-sm text-gray-700 min-w-[160px] h-full"
            >
              <option value="all">Semua Status</option>
              <option value="belum-diproses">Belum Diproses</option>
              <option value="sedang-diproses">Sedang Diproses</option>
              <option value="selesai">Selesai</option>
            </select>
          </div>
        </div>
      </div>

      {/* Tabel Data Pengaduan */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto w-full">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-[#F3F4F6]">
                <th className="px-4 py-3.5 font-semibold text-gray-500 uppercase tracking-wide w-[36px] border-r border-gray-200/50 text-[12px]">No</th>
                <th className="px-4 py-3.5 font-semibold text-gray-500 uppercase tracking-wide w-[148px] border-r border-gray-200/50 text-[12px]">No Urut (JOR)</th>
                <th className="px-4 py-3.5 font-semibold text-gray-500 uppercase tracking-wide w-[60px] border-r border-gray-200/50 text-[12px]">Kode</th>
                <th className="px-4 py-3.5 font-semibold text-gray-500 uppercase tracking-wide border-r border-gray-200/50 min-w-[120px] text-[12px]">Nama Pemohon</th>
                <th className="px-4 py-3.5 font-semibold text-gray-500 uppercase tracking-wide w-[68px] border-r border-gray-200/50 text-[12px]">NPK</th>
                <th className="px-4 py-3.5 font-semibold text-gray-500 uppercase tracking-wide w-[96px] border-r border-gray-200/50 text-[12px]">Unit KERJA</th>
                <th className="px-4 py-3.5 font-semibold text-gray-500 uppercase tracking-wide border-r border-gray-200/50 w-[170px] text-[12px]">Nama Item & Jumlah </th>
                <th className="px-4 py-3.5 font-semibold text-gray-500 uppercase tracking-wide border-r border-gray-200/50 min-w-[200px] text-[12px]">Keterangan</th>
                <th className="px-4 py-3.5 font-semibold text-gray-500 uppercase tracking-wide border-r border-gray-200/50 text-[12px]">Log Timeline</th>
                <th className="px-4 py-3.5 font-semibold text-gray-500 uppercase tracking-wide text-center w-[72px] text-[12px]">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filteredComplaints.length === 0 ? (
                <tr>
                  <td colSpan={10} className="px-5 py-14 text-center text-gray-400 text-[13px]">
                    Tidak ada data pengaduan yang ditemukan.
                  </td>
                </tr>
              ) : (
                filteredComplaints.map((complaint, index) => {
                  return (
                    <tr key={complaint.id} className="border-b border-[#F3F4F6] hover:bg-blue-50/40 transition-colors group align-middle" style={{ height: '56px' }}>
                      <td className="px-4 py-3.5 text-gray-400 border-r border-gray-100/70 align-middle text-[12px]">{index + 1}</td>
                      <td className="px-4 py-3.5 border-r border-gray-100/70 align-middle"><span className="font-semibold text-[#1E3A8A] text-[13px] font-mono">{complaint.noUrut || '—'}</span></td>
                      <td className="px-4 py-3.5 text-gray-500 border-r border-gray-100/70 font-medium align-middle text-[12px]">{complaint.kode}</td>
                      <td className="px-4 py-3.5 border-r border-gray-100/70 align-middle">
                        <span className="font-medium text-gray-800 truncate block max-w-[140px] text-[13px]" title={complaint.nama}>{complaint.nama}</span>
                      </td>
                      <td className="px-4 py-3.5 text-gray-500 text-[12px] border-r border-gray-100/70 font-mono align-middle">{complaint.npk}</td>
                      <td className="px-4 py-3.5 text-gray-600 border-r border-gray-100/70 truncate max-w-[96px] align-middle text-[13px]" title={complaint.unitKerja}>{complaint.unitKerja}</td>
                      <td className="px-4 py-3.5 border-r border-gray-100/70 align-middle">
                        <span className="font-semibold text-gray-800 truncate block max-w-[170px] text-[13px]" title={complaint.namaItem}>{complaint.namaItem}</span>
                        <span className="text-[11px] text-gray-400">{complaint.jumlahUnit} unit</span>
                      </td>
                      <td className="px-4 py-3.5 border-r border-gray-100/70 align-middle max-w-[220px]">
                        <span
                          className="block text-[#4B5563] truncate leading-snug cursor-default text-[13px]"
                          title={complaint.deskripsi || '—'}
                        >
                          {complaint.deskripsi || <span className="text-gray-300 italic text-[12px]">—</span>}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 border-r border-gray-100/70 align-middle">
                        <div className="flex items-center gap-2 text-[11px] whitespace-nowrap">
                          <div className="flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-[#EF4444] shrink-0"></span>
                            <div className="flex flex-col">
                              <span className="font-semibold text-[#EF4444] text-[14px]">Lapor</span>
                              <span className="text-gray-500 text-[10px]">{complaint.tanggalLapor.split('-').reverse().join('/')} {complaint.jamLapor}</span>
                            </div>
                          </div>
                          <div className="w-px h-7 bg-gray-200 mx-0.5"></div>
                          <div className="flex items-center gap-1.5">
                            <span className={`w-2 h-2 rounded-full shrink-0 ${complaint.tanggalProses ? 'bg-[#F59E0B]' : 'bg-gray-200'}`}></span>
                            <div className="flex flex-col">
                              <span className={`font-semibold ${complaint.tanggalProses ? 'text-[#F59E0B]' : 'text-gray-300'} text-[14px]`}>Proses</span>
                              <span className={`text-[10px] ${complaint.tanggalProses ? 'text-gray-500' : 'text-gray-300'}`}>
                                {complaint.tanggalProses ? `${complaint.tanggalProses.split('-').reverse().join('/')} ${complaint.jamProses}` : '—'}
                              </span>
                            </div>
                          </div>
                          <div className="w-px h-7 bg-gray-200 mx-0.5"></div>
                          <div className="flex items-center gap-1.5">
                            <span className={`w-2 h-2 rounded-full shrink-0 ${complaint.tanggalSelesai ? 'bg-[#10B981]' : 'bg-gray-200'}`}></span>
                            <div className="flex flex-col">
                              <span className={`font-semibold ${complaint.tanggalSelesai ? 'text-[#10B981]' : 'text-gray-300'} text-[14px]`}>Selesai</span>
                              <span className={`text-[10px] ${complaint.tanggalSelesai ? 'text-gray-500' : 'text-gray-300'}`}>
                                {complaint.tanggalSelesai ? `${complaint.tanggalSelesai.split('-').reverse().join('/')} ${complaint.jamSelesai}` : '—'}
                              </span>
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-3 py-2 text-center bg-white group-hover:bg-blue-50/40 transition-colors align-middle">
                        <div className="flex items-center justify-center gap-1">
                          <button
                            onClick={() => handleEditClick(complaint)}
                            className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-100 rounded transition-colors"
                            title="Edit"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => setDeleteId(complaint.id)}
                            className="p-1.5 text-gray-400 hover:text-[#EF4444] hover:bg-red-50 rounded transition-colors"
                            title="Hapus"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {deleteId && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="p-6 text-center space-y-4">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <Trash2 className="w-8 h-8 text-[#EF4444]" />
              </div>
              <h3 className="text-xl font-bold text-gray-900">Hapus Data?</h3>
              <p className="text-sm text-gray-500">
                Apakah Anda yakin ingin menghapus data pengaduan ini? Tindakan ini tidak dapat dibatalkan.
              </p>
            </div>
            <div className="p-4 bg-gray-50 flex gap-3">
              <button
                onClick={() => setDeleteId(null)}
                className="flex-1 px-4 py-2.5 bg-white border border-gray-300 text-gray-700 font-semibold rounded-xl hover:bg-gray-50 transition-colors text-sm"
              >
                Batal
              </button>
              <button
                onClick={() => {
                  onDeleteComplaint(deleteId);
                  setDeleteId(null);
                }}
                className="flex-1 px-4 py-2.5 bg-[#EF4444] text-white font-semibold rounded-xl hover:bg-red-600 transition-colors text-sm shadow-sm"
              >
                Ya, Hapus
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}