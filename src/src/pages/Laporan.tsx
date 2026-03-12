import React, { useState } from 'react';
import { DatePicker } from '../components/DatePicker';
import { Download, Printer, BarChart2, PieChart, FileText } from 'lucide-react';

export function Laporan() {
  const [startDate, setStartDate] = useState<Date | null>(new Date(2026, 2, 1));
  const [endDate, setEndDate] = useState<Date | null>(new Date(2026, 2, 31));

  return (
    <div className="p-8 max-w-7xl mx-auto animate-in fade-in duration-300">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Laporan Rekapitulasi</h2>
          <p className="text-gray-500 text-sm mt-1">Ekspor dan cetak laporan kerusakan barang berdasarkan periode.</p>
        </div>
        <div className="flex space-x-3">
          <button className="flex items-center space-x-2 bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 px-4 py-2 rounded-lg transition-colors font-medium text-sm shadow-sm">
            <Printer size={18} />
            <span>Cetak Rekap</span>
          </button>
          <button className="flex items-center space-x-2 bg-[#1E3A8A] hover:bg-blue-800 text-white px-4 py-2 rounded-lg transition-colors font-medium text-sm shadow-sm">
            <Download size={18} />
            <span>Export PDF / Excel</span>
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50 rounded-full opacity-50 transform translate-x-32 -translate-y-32"></div>
        <h3 className="text-sm font-bold text-gray-800 mb-5 flex items-center">
          <FileText size={18} className="mr-2 text-[#1E3A8A]" />
          PARAMETER LAPORAN
        </h3>
        <div className="flex flex-wrap items-end gap-6 relative z-10">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Periode Awal</label>
            <div className="w-56">
              <DatePicker value={startDate} onChange={setStartDate} />
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Periode Akhir</label>
            <div className="w-56">
              <DatePicker value={endDate} onChange={setEndDate} />
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Status Penyelesaian</label>
            <select className="w-56 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 text-sm h-[40px] bg-white shadow-sm">
              <option>Semua Status</option>
              <option>Selesai</option>
              <option>Dalam Proses</option>
              <option>Menunggu Review</option>
            </select>
          </div>
          <button className="bg-blue-50 text-[#1E3A8A] px-5 py-2 rounded-md font-bold text-sm hover:bg-blue-100 transition-colors h-[40px] border border-blue-200 shadow-sm">
            Terapkan Filter
          </button>
        </div>
      </div>

      {/* Visualizations Placeholder */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex flex-col items-center justify-center h-80 hover:border-blue-300 transition-colors group cursor-pointer">
          <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
            <BarChart2 size={40} className="text-[#1E3A8A]" />
          </div>
          <p className="text-gray-800 font-semibold text-lg">Grafik Tren Pengaduan</p>
          <p className="text-sm text-gray-500 mt-2 text-center max-w-xs">Visualisasi data pengaduan harian dalam periode yang dipilih.</p>
          <button className="mt-6 text-sm font-medium text-blue-600 bg-blue-50 px-4 py-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
            Lihat Detail
          </button>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex flex-col items-center justify-center h-80 hover:border-blue-300 transition-colors group cursor-pointer">
          <div className="w-20 h-20 bg-amber-50 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
            <PieChart size={40} className="text-amber-600" />
          </div>
          <p className="text-gray-800 font-semibold text-lg">Sebaran Status Laporan</p>
          <p className="text-sm text-gray-500 mt-2 text-center max-w-xs">Proporsi laporan yang telah selesai, diproses, maupun menunggu.</p>
          <button className="mt-6 text-sm font-medium text-amber-600 bg-amber-50 px-4 py-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
            Lihat Detail
          </button>
        </div>
      </div>
    </div>
  );
}
