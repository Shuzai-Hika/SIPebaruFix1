import React, { useState } from 'react';
import { DatePicker } from '../components/DatePicker';
import { AlertCircle, CheckCircle2, Clock, PackageX, TrendingUp } from 'lucide-react';

export function Dashboard() {
  const [filterDate, setFilterDate] = useState<Date | null>(new Date());

  const stats = [
    { title: 'Total Pengaduan', value: '124', icon: PackageX, color: 'text-blue-600', bg: 'bg-blue-100', trend: '+12%' },
    { title: 'Selesai Diperbaiki', value: '86', icon: CheckCircle2, color: 'text-green-600', bg: 'bg-green-100', trend: '+8%' },
    { title: 'Dalam Proses', value: '25', icon: Clock, color: 'text-yellow-600', bg: 'bg-yellow-100', trend: '-2%' },
    { title: 'Menunggu Review', value: '13', icon: AlertCircle, color: 'text-red-600', bg: 'bg-red-100', trend: '-5%' },
  ];

  return (
    <div className="p-8 max-w-7xl mx-auto animate-in fade-in duration-300">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Dashboard Admin</h2>
          <p className="text-gray-500 text-sm mt-1">Ringkasan status pengaduan barang rusak bulan ini.</p>
        </div>
        <div className="flex items-center space-x-3 bg-white p-2 rounded-lg border border-gray-200 shadow-sm">
          <span className="text-sm font-medium text-gray-600 pl-2">Filter Tanggal:</span>
          <div className="w-48">
            <DatePicker value={filterDate} onChange={setFilterDate} placeholder="Pilih Tanggal" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          const isPositive = stat.trend.startsWith('+');
          return (
            <div key={i} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 flex flex-col relative overflow-hidden group hover:border-blue-200 hover:shadow-md transition-all">
              <div className="flex items-center space-x-4 mb-4">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center ${stat.bg} group-hover:scale-110 transition-transform`}>
                  <Icon size={24} className={stat.color} />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
              </div>
              <div className="flex items-center text-xs">
                <span className={`flex items-center font-medium ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
                  {isPositive ? <TrendingUp size={12} className="mr-1" /> : <TrendingUp size={12} className="mr-1 rotate-180" />}
                  {stat.trend}
                </span>
                <span className="text-gray-400 ml-2">dari bulan lalu</span>
              </div>
            </div>
          );
        })}
      </div>
      
      {/* Recent Activity & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-semibold text-gray-800">Aktivitas Terkini</h3>
            <button className="text-sm text-blue-600 hover:text-blue-800 font-medium">Lihat Semua</button>
          </div>
          <div className="space-y-6">
            {[
              { title: 'Monitor PC Berkedip', user: 'Sarah Wijaya', time: '2 jam yang lalu', status: 'Baru' },
              { title: 'AC Ruang Meeting Mati', user: 'Budi Santoso', time: '5 jam yang lalu', status: 'Proses' },
              { title: 'Printer Tinta Habis', user: 'Andi Kusuma', time: 'Kemarin, 14:30', status: 'Selesai' }
            ].map((item, i) => (
              <div key={i} className="flex items-start space-x-4 relative">
                {i !== 2 && <div className="absolute left-2.5 top-6 bottom-[-24px] w-px bg-gray-100"></div>}
                <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 z-10 ${
                  item.status === 'Baru' ? 'bg-blue-100 text-blue-600' :
                  item.status === 'Proses' ? 'bg-yellow-100 text-yellow-600' :
                  'bg-green-100 text-green-600'
                }`}>
                  <div className="w-2 h-2 rounded-full bg-current"></div>
                </div>
                <div className="flex-1 pb-1">
                  <p className="text-sm font-semibold text-gray-900">{item.title}</p>
                  <p className="text-xs text-gray-500 mt-1">Dilaporkan oleh <span className="font-medium text-gray-700">{item.user}</span> • {item.time}</p>
                </div>
                <span className="text-xs font-medium px-2 py-1 bg-gray-100 text-gray-600 rounded-md">{item.status}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-[#1E3A8A] rounded-xl shadow-sm p-6 text-white flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-700 rounded-full opacity-50 transform translate-x-10 -translate-y-10"></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-blue-800 rounded-full opacity-50 transform -translate-x-10 translate-y-10"></div>
          
          <div className="relative z-10">
            <h3 className="font-semibold text-xl mb-2">Sistem Stabil</h3>
            <p className="text-blue-200 text-sm leading-relaxed">Persentase penyelesaian laporan bulan ini mencapai 85%. Kinerja tim teknisi sangat baik.</p>
          </div>
          
          <div className="relative z-10 mt-8">
            <button className="w-full py-2.5 bg-white text-[#1E3A8A] font-semibold rounded-lg hover:bg-blue-50 transition-colors shadow-sm text-sm">
              Buat Laporan Rekap
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
