import { useState } from 'react';
import { useAuth } from './AuthContext';
import Sidebar from './Sidebar';
import Header from './Header';
import { FileDown, Filter, BarChart3 } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';

type Page = 'admin-dashboard' | 'profil-user';

interface LaporanAdminProps {
  onNavigate: (page: Page) => void;
}

export default function LaporanAdmin({ onNavigate }: LaporanAdminProps) {
  const { pengaduanList } = useAuth();
  const [filterMonth, setFilterMonth] = useState('semua');
  const [filterYear, setFilterYear] = useState(new Date().getFullYear().toString());

  // Get available years
  const years = Array.from(
    new Set(
      pengaduanList.map(p => new Date(p.tanggalDibuat).getFullYear().toString())
    )
  ).sort((a, b) => parseInt(b) - parseInt(a));

  // Filter data
  const filteredData = pengaduanList.filter(p => {
    const date = new Date(p.tanggalDibuat);
    const year = date.getFullYear().toString();
    const month = (date.getMonth() + 1).toString();

    if (filterYear !== 'semua' && year !== filterYear) return false;
    if (filterMonth !== 'semua' && month !== filterMonth) return false;
    return true;
  });

  // Data per kategori
  const categories = ['Infrastruktur', 'Kebersihan', 'Keamanan', 'Air Bersih', 'Listrik', 'Lainnya'];
  const categoryData = categories.map(cat => ({
    name: cat,
    jumlah: filteredData.filter(p => p.kategori === cat).length
  }));

  // Data per status (for pie chart)
  const statusData = [
    { name: 'Baru', value: filteredData.filter(p => p.status === 'baru').length, color: '#3b82f6' },
    { name: 'Diverifikasi', value: filteredData.filter(p => p.status === 'diverifikasi').length, color: '#a855f7' },
    { name: 'Diproses', value: filteredData.filter(p => p.status === 'diproses').length, color: '#eab308' },
    { name: 'Selesai', value: filteredData.filter(p => p.status === 'selesai').length, color: '#16a34a' },
    { name: 'Ditolak', value: filteredData.filter(p => p.status === 'ditolak').length, color: '#dc2626' },
  ];

  const handleExportPDF = () => {
    alert('Fitur export PDF akan segera tersedia');
  };

  const handleExportExcel = () => {
    alert('Fitur export Excel akan segera tersedia');
  };

  const months = [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
  ];

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar role="admin" currentPage="laporan-admin" onNavigate={onNavigate} />
      
      <div className="flex-1">
        <Header onNavigate={onNavigate} />
        
        <main className="p-6">
          {/* Header with Export Buttons */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <h2 className="text-gray-900 mb-2">Laporan Pengaduan Masyarakat</h2>
                <p className="text-gray-600">Rekap dan analisis data pengaduan</p>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={handleExportPDF}
                  className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                >
                  <FileDown className="w-5 h-5" />
                  Export PDF
                </button>
                <button
                  onClick={handleExportExcel}
                  className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                >
                  <FileDown className="w-5 h-5" />
                  Export Excel
                </button>
              </div>
            </div>
          </div>

          {/* Filters */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
            <div className="flex items-center gap-4 flex-wrap">
              <div className="flex items-center gap-2">
                <Filter className="w-5 h-5 text-gray-600" />
                <span className="text-gray-700">Filter:</span>
              </div>

              <select
                value={filterYear}
                onChange={(e) => setFilterYear(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                <option value="semua">Semua Tahun</option>
                {years.map(year => (
                  <option key={year} value={year}>{year}</option>
                ))}
              </select>

              <select
                value={filterMonth}
                onChange={(e) => setFilterMonth(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                <option value="semua">Semua Bulan</option>
                {months.map((month, index) => (
                  <option key={index} value={(index + 1).toString()}>{month}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Summary Stats */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <p className="text-gray-600 mb-1">Total</p>
              <p className="text-gray-900">{filteredData.length}</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-blue-200 border-2">
              <p className="text-gray-600 mb-1">Baru</p>
              <p className="text-blue-800">{filteredData.filter(p => p.status === 'baru').length}</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-purple-200 border-2">
              <p className="text-gray-600 mb-1">Diverifikasi</p>
              <p className="text-purple-800">{filteredData.filter(p => p.status === 'diverifikasi').length}</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-yellow-200 border-2">
              <p className="text-gray-600 mb-1">Diproses</p>
              <p className="text-yellow-800">{filteredData.filter(p => p.status === 'diproses').length}</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-green-200 border-2">
              <p className="text-gray-600 mb-1">Selesai</p>
              <p className="text-green-800">{filteredData.filter(p => p.status === 'selesai').length}</p>
            </div>
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            {/* Category Bar Chart */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <h3 className="text-gray-900 mb-6 flex items-center gap-2">
                <BarChart3 className="w-5 h-5" />
                Grafik Laporan per Kategori
              </h3>
              <div className="w-full min-h-[350px]">
                {categoryData.every(d => d.jumlah === 0) ? (
                  <div className="w-full h-[350px] flex items-center justify-center text-gray-500">
                    Belum ada data
                  </div>
                ) : (
                  <ResponsiveContainer width="100%" height={350} minWidth={0} minHeight={0}>
                    <BarChart data={categoryData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis 
                        dataKey="name" 
                        tick={{ fontSize: 12 }} 
                        angle={-45} 
                        textAnchor="end" 
                        height={100} 
                      />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="jumlah" fill="#16a34a" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                )}
              </div>
            </div>

            {/* Status Pie Chart */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <h3 className="text-gray-900 mb-6 flex items-center gap-2">
                <BarChart3 className="w-5 h-5" />
                Distribusi Status Pengaduan
              </h3>
              <div className="w-full min-h-[350px]">
                {statusData.every(d => d.value === 0) ? (
                  <div className="w-full h-[350px] flex items-center justify-center text-gray-500">
                    Belum ada data
                  </div>
                ) : (
                  <ResponsiveContainer width="100%" height={350} minWidth={0} minHeight={0}>
                    <PieChart>
                      <Pie
                        data={statusData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={(entry) => `${entry.name}: ${entry.value}`}
                        outerRadius={100}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {statusData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                )}
              </div>
            </div>
          </div>

          {/* Detailed Table */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-gray-900">Rekap Detail Pengaduan</h3>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-gray-700">No</th>
                    <th className="px-6 py-3 text-left text-gray-700">Kategori</th>
                    <th className="px-6 py-3 text-left text-gray-700">Jumlah Total</th>
                    <th className="px-6 py-3 text-left text-gray-700">Baru</th>
                    <th className="px-6 py-3 text-left text-gray-700">Diproses</th>
                    <th className="px-6 py-3 text-left text-gray-700">Selesai</th>
                    <th className="px-6 py-3 text-left text-gray-700">Ditolak</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {categories.map((cat, index) => {
                    const catData = filteredData.filter(p => p.kategori === cat);
                    return (
                      <tr key={cat} className="hover:bg-gray-50">
                        <td className="px-6 py-4 text-gray-700">{index + 1}</td>
                        <td className="px-6 py-4 text-gray-900">{cat}</td>
                        <td className="px-6 py-4 text-gray-900">{catData.length}</td>
                        <td className="px-6 py-4 text-gray-700">
                          {catData.filter(p => p.status === 'baru').length}
                        </td>
                        <td className="px-6 py-4 text-gray-700">
                          {catData.filter(p => p.status === 'diproses').length}
                        </td>
                        <td className="px-6 py-4 text-gray-700">
                          {catData.filter(p => p.status === 'selesai').length}
                        </td>
                        <td className="px-6 py-4 text-gray-700">
                          {catData.filter(p => p.status === 'ditolak').length}
                        </td>
                      </tr>
                    );
                  })}
                  <tr className="bg-gray-50">
                    <td colSpan={2} className="px-6 py-4 text-gray-900">Total</td>
                    <td className="px-6 py-4 text-gray-900">{filteredData.length}</td>
                    <td className="px-6 py-4 text-gray-900">
                      {filteredData.filter(p => p.status === 'baru').length}
                    </td>
                    <td className="px-6 py-4 text-gray-900">
                      {filteredData.filter(p => p.status === 'diproses').length}
                    </td>
                    <td className="px-6 py-4 text-gray-900">
                      {filteredData.filter(p => p.status === 'selesai').length}
                    </td>
                    <td className="px-6 py-4 text-gray-900">
                      {filteredData.filter(p => p.status === 'ditolak').length}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
