import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { Trash2, Edit, Calendar, Plus } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import { useNavigate } from 'react-router';

export const AdminDashboard = () => {
  const { complaints, deleteComplaint } = useAppContext();
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const navigate = useNavigate();
  
  const currentYear = new Date().getFullYear();
  const [yearFilter, setYearFilter] = useState(currentYear.toString());

  const filteredComplaints = complaints.filter(c => c.tanggalLapor.startsWith(yearFilter));

  const handleDelete = () => {
    if (deleteId) {
      deleteComplaint(deleteId);
      setDeleteId(null);
      toast.success('Data Pengaduan Telah Dihapus!');
    }
  };

  return (
    <div className="p-8 pb-24">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-[18px] font-bold text-slate-800">Data Pengaduan</h2>
          <p className="text-xs text-slate-500 mt-1">Kelola dan pantau status barang rusak.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 border border-slate-200 rounded-md px-3 py-1.5 bg-white">
            <Calendar className="w-4 h-4 text-slate-400" />
            <select 
              value={yearFilter}
              onChange={(e) => setYearFilter(e.target.value)}
              className="text-xs text-slate-700 bg-transparent focus:outline-none cursor-pointer"
            >
              {[...Array(5)].map((_, i) => (
                <option key={i} value={(currentYear - i).toString()}>Tahun {currentYear - i}</option>
              ))}
            </select>
          </div>
          <button 
            onClick={() => navigate('/admin/complaint/new')}
            className="flex items-center gap-2 bg-[#1E3A8A] text-white px-4 py-1.5 rounded-md text-xs font-medium hover:bg-blue-800 transition-colors"
          >
            <Plus className="w-4 h-4" /> Tambah Baru
          </button>
        </div>
      </div>

      <div className="bg-white rounded-md shadow-sm border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs whitespace-nowrap">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-medium">
              <tr>
                <th className="px-5 py-3 font-medium">No JOR / Waktu</th>
                <th className="px-5 py-3 font-medium">Pelapor</th>
                <th className="px-5 py-3 font-medium">Detail Barang</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3 font-medium text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredComplaints.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-5 py-10 text-center text-slate-500 text-xs">
                    Belum ada data pengaduan untuk tahun {yearFilter}.
                  </td>
                </tr>
              ) : filteredComplaints.map(c => (
                <tr key={c.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-5 py-3">
                    <div className="font-semibold text-[#1E3A8A]">{c.noJor}</div>
                    <div className="text-[11px] text-slate-500 mt-0.5">{c.tanggalLapor} • {c.jamLapor}</div>
                  </td>
                  <td className="px-5 py-3">
                    <div className="font-medium text-slate-800">{c.nama}</div>
                    <div className="text-[11px] text-slate-500 mt-0.5">NPK: {c.npk} • {c.unitKerja}</div>
                  </td>
                  <td className="px-5 py-3 max-w-[200px]">
                    <div className="font-medium text-slate-800 truncate">{c.namaItem} (x{c.jumlah})</div>
                    <div className="text-[11px] text-slate-500 mt-0.5 truncate" title={c.deskripsi}>{c.deskripsi}</div>
                  </td>
                  <td className="px-5 py-3">
                    <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wide ${
                      c.status === 'Selesai' ? 'bg-green-100 text-green-700' :
                      c.status === 'Proses' ? 'bg-orange-100 text-orange-700' :
                      'bg-blue-100 text-blue-700'
                    }`}>
                      {c.status}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button 
                        onClick={() => navigate(`/admin/complaint/edit/${c.id}`)}
                        className="p-1.5 text-slate-400 hover:text-[#1E3A8A] transition-colors rounded hover:bg-blue-50"
                        title="Edit Data"
                      >
                        <Edit className="w-3.5 h-3.5" />
                      </button>
                      <button 
                        onClick={() => setDeleteId(c.id)} 
                        className="p-1.5 text-slate-400 hover:text-red-600 transition-colors rounded hover:bg-red-50"
                        title="Hapus Data"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {deleteId && (
        <div className="fixed inset-0 bg-slate-900/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-md shadow-xl p-5 max-w-[320px] w-full animate-in fade-in zoom-in-95 duration-200">
            <h3 className="text-sm font-bold text-slate-800 mb-1.5">Hapus Pengaduan?</h3>
            <p className="text-xs text-slate-600 mb-5">Tindakan ini tidak dapat dibatalkan. Data akan dihapus secara permanen.</p>
            <div className="flex justify-end gap-2">
              <button onClick={() => setDeleteId(null)} className="px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100 rounded transition-colors">
                Batal
              </button>
              <button onClick={handleDelete} className="px-3 py-1.5 text-xs font-medium text-white bg-red-600 hover:bg-red-700 rounded transition-colors">
                Hapus Data
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};