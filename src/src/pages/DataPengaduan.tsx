import React, { useState } from 'react';
import { DatePicker } from '../components/DatePicker';
import { Plus, Upload, X, Search, Filter, Edit, Trash2, Eye, Download } from 'lucide-react';

const mockData = [
  { id: 'COMP-001', item: 'Laptop Dell XPS 15', date: new Date(2026, 2, 10), status: 'Selesai', priority: 'Tinggi', reporter: 'Budi Santoso' },
  { id: 'COMP-002', item: 'Proyektor Ruang Meeting A', date: new Date(2026, 2, 12), status: 'Proses', priority: 'Sedang', reporter: 'Siti Aminah' },
  { id: 'COMP-003', item: 'AC Split Panasonic', date: new Date(2026, 2, 14), status: 'Menunggu', priority: 'Rendah', reporter: 'Andi Wijaya' },
  { id: 'COMP-004', item: 'Printer Epson L3110', date: new Date(2026, 2, 15), status: 'Menunggu', priority: 'Sedang', reporter: 'Diana Putri' },
];

export function DataPengaduan() {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [filterDate, setFilterDate] = useState<Date | null>(null);
  
  // Form State
  const [formData, setFormData] = useState({
    date: new Date(),
    item: '',
    description: '',
    reporter: '',
  });

  return (
    <div className="p-8 max-w-7xl mx-auto animate-in fade-in duration-300">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Data Pengaduan</h2>
          <p className="text-gray-500 text-sm mt-1">Kelola dan pantau semua laporan kerusakan barang.</p>
        </div>
        {!isFormOpen && (
          <button 
            onClick={() => setIsFormOpen(true)}
            className="flex items-center space-x-2 bg-[#1E3A8A] hover:bg-blue-800 text-white px-4 py-2 rounded-lg transition-colors font-medium text-sm shadow-sm"
          >
            <Plus size={18} />
            <span>Tambah Pengaduan</span>
          </button>
        )}
      </div>

      {isFormOpen && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden mb-8 animate-in slide-in-from-top-4 duration-300">
          <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center bg-gray-50/50">
            <h3 className="font-semibold text-gray-800">Form Tambah / Edit Pengaduan</h3>
            <button onClick={() => setIsFormOpen(false)} className="text-gray-400 hover:text-gray-600 p-1.5 rounded-md hover:bg-gray-200 transition-colors">
              <X size={20} />
            </button>
          </div>
          
          <div className="p-6">
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-5">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Tanggal Pengaduan</label>
                    <DatePicker 
                      value={formData.date} 
                      onChange={(d) => d && setFormData({...formData, date: d})} 
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Nama Barang / Aset</label>
                    <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 text-sm transition-all shadow-sm" placeholder="Contoh: Laptop Dell XPS 15" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Nama Pelapor</label>
                    <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 text-sm transition-all shadow-sm" placeholder="Masukkan nama pelapor" />
                  </div>
                </div>
                
                <div className="space-y-5">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Deskripsi Kerusakan</label>
                    <textarea 
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 text-sm transition-all shadow-sm h-40 resize-none" 
                      placeholder="Jelaskan secara detail kerusakan yang terjadi, kondisi saat ini, dan kronologi kejadian..."
                    ></textarea>
                  </div>
                </div>
              </div>

              {/* Upload Slots - 2 Column Layout as requested */}
              <div className="pt-6 border-t border-gray-100">
                <h4 className="text-sm font-semibold text-gray-800 mb-4">Dokumentasi (Before - After)</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Slot 1: Bukti Kerusakan */}
                  <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 flex flex-col items-center justify-center bg-gray-50 hover:bg-blue-50 hover:border-blue-300 transition-colors cursor-pointer group relative">
                    <div className="w-14 h-14 bg-white shadow-sm text-red-500 rounded-full flex items-center justify-center mb-3 group-hover:scale-110 group-hover:bg-red-50 transition-all">
                      <Upload size={24} />
                    </div>
                    <p className="text-sm font-semibold text-gray-700 group-hover:text-blue-700">Upload Bukti Kerusakan</p>
                    <p className="text-xs text-gray-500 mt-1.5 text-center px-4">Wajib diisi. Format PNG/JPG maks 5MB.</p>
                  </div>

                  {/* Slot 2: Bukti Penyelesaian */}
                  <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 flex flex-col items-center justify-center bg-gray-50 hover:bg-blue-50 hover:border-blue-300 transition-colors cursor-pointer group relative">
                    <div className="w-14 h-14 bg-white shadow-sm text-green-500 rounded-full flex items-center justify-center mb-3 group-hover:scale-110 group-hover:bg-green-50 transition-all">
                      <Upload size={24} />
                    </div>
                    <p className="text-sm font-semibold text-gray-700 group-hover:text-blue-700">Upload Bukti Penyelesaian</p>
                    <p className="text-xs text-gray-500 mt-1.5 text-center px-4">Opsional saat lapor. Diisi setelah selesai diperbaiki.</p>
                  </div>
                </div>
              </div>

              <div className="flex justify-end space-x-3 pt-6 border-t border-gray-100">
                <button 
                  type="button" 
                  onClick={() => setIsFormOpen(false)}
                  className="px-5 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 text-sm font-medium transition-colors"
                >
                  Batal
                </button>
                <button 
                  type="button"
                  className="px-5 py-2.5 bg-[#1E3A8A] text-white rounded-lg hover:bg-blue-800 text-sm font-medium transition-colors shadow-sm"
                >
                  Simpan Pengaduan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        {/* Table Filters */}
        <div className="p-4 border-b border-gray-200 flex flex-wrap gap-4 items-center justify-between bg-white">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input 
                type="text" 
                placeholder="Cari ID, Barang, Pelapor..." 
                className="pl-9 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 w-64 transition-all"
              />
            </div>
            <div className="h-6 w-px bg-gray-200"></div>
            <div className="flex items-center space-x-3">
              <span className="text-sm text-gray-600 font-medium">Filter Tanggal:</span>
              <div className="w-48">
                <DatePicker 
                  value={filterDate} 
                  onChange={setFilterDate} 
                  placeholder="Semua Tanggal" 
                />
              </div>
            </div>
          </div>
          <div className="flex space-x-2">
            <button className="flex items-center space-x-2 px-3 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors">
              <Filter size={16} />
              <span>Filter</span>
            </button>
            <button className="flex items-center space-x-2 px-3 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors">
              <Download size={16} />
              <span>Ekspor</span>
            </button>
          </div>
        </div>

        {/* Optimized Table - No horizontal scroll for standard screens */}
        <div className="w-full overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50/80 border-b border-gray-200 text-xs uppercase tracking-wider text-gray-500 font-semibold">
                <th className="px-6 py-4 w-[15%]">ID / Tanggal</th>
                <th className="px-6 py-4 w-[35%]">Detail Barang & Pelapor</th>
                <th className="px-6 py-4 w-[15%]">Prioritas</th>
                <th className="px-6 py-4 w-[15%]">Status</th>
                <th className="px-6 py-4 w-[20%] text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {mockData.map((row) => (
                <tr key={row.id} className="hover:bg-blue-50/40 transition-colors group">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-bold text-[#1E3A8A]">{row.id}</div>
                    <div className="text-xs text-gray-500 mt-0.5">{row.date.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-semibold text-gray-900">{row.item}</div>
                    <div className="text-xs text-gray-500 mt-0.5 flex items-center">
                      <span className="w-1.5 h-1.5 rounded-full bg-gray-300 mr-1.5"></span>
                      Oleh: {row.reporter}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-bold tracking-wide uppercase
                      ${row.priority === 'Tinggi' ? 'bg-red-50 text-red-700 border border-red-100' : 
                        row.priority === 'Sedang' ? 'bg-orange-50 text-orange-700 border border-orange-100' : 
                        'bg-blue-50 text-blue-700 border border-blue-100'}`}>
                      {row.priority}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className={`w-2 h-2 rounded-full mr-2
                        ${row.status === 'Selesai' ? 'bg-green-500' : 
                          row.status === 'Proses' ? 'bg-yellow-500' : 
                          'bg-gray-400'}`}>
                      </div>
                      <span className="text-sm font-medium text-gray-700">{row.status}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right">
                    <div className="flex items-center justify-end space-x-1 opacity-60 group-hover:opacity-100 transition-opacity">
                      <button className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition-colors" title="Lihat Detail">
                        <Eye size={16} />
                      </button>
                      <button className="p-2 text-amber-600 hover:bg-amber-100 rounded-lg transition-colors" title="Edit Data">
                        <Edit size={16} />
                      </button>
                      <button className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-colors" title="Hapus Data">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {/* Pagination Footer */}
        <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between bg-white">
          <span className="text-sm text-gray-500 font-medium">Menampilkan 1 hingga 4 dari 12 pengaduan</span>
          <div className="flex space-x-1">
            <button className="px-3 py-1.5 border border-gray-200 rounded-md text-sm text-gray-400 disabled:opacity-50" disabled>Prev</button>
            <button className="px-3 py-1.5 border border-blue-500 bg-blue-50 rounded-md text-sm text-blue-700 font-bold">1</button>
            <button className="px-3 py-1.5 border border-gray-200 rounded-md text-sm text-gray-600 hover:bg-gray-50 font-medium">2</button>
            <button className="px-3 py-1.5 border border-gray-200 rounded-md text-sm text-gray-600 hover:bg-gray-50 font-medium">3</button>
            <button className="px-3 py-1.5 border border-gray-200 rounded-md text-sm text-gray-600 hover:bg-gray-50 font-medium">Next</button>
          </div>
        </div>
      </div>
    </div>
  );
}
