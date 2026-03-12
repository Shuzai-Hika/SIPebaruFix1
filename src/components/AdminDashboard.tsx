import { useState } from 'react';
import { FileEdit, AlertCircle, Clock, CheckCircle2, Activity } from 'lucide-react';
import { PieChart, Pie, ResponsiveContainer, Tooltip as RechartsTooltip, Cell } from 'recharts';
import type { Complaint, UnitKerja, ActivityLog } from '../App';

interface AdminDashboardProps {
  complaints: Complaint[];
  units: UnitKerja[];
  activityLogs: ActivityLog[];
}

export default function AdminDashboard({ complaints, units, activityLogs }: AdminDashboardProps) {
  // Dynamic Year Filter
  const availableYears = Array.from(
    new Set(complaints.map(c => c.tanggalLapor.substring(0, 4)))
  ).sort().reverse();
  const initialYear = availableYears.length > 0 ? availableYears[0] : new Date().getFullYear().toString();
  const [filterYear, setFilterYear] = useState(initialYear);

  // Filter based on year
  const filteredComplaints = complaints.filter(c => c.tanggalLapor.startsWith(filterYear));

  // Summary logic
  const total = filteredComplaints.length;
  const belumDiproses = filteredComplaints.filter(c => c.status === 'belum-diproses').length;
  const sedangDiproses = filteredComplaints.filter(c => c.status === 'sedang-diproses').length;
  const selesai = filteredComplaints.filter(c => c.status === 'selesai').length;

  const totalStatus = belumDiproses + sedangDiproses + selesai;
  const pBelum = totalStatus ? Math.round((belumDiproses / totalStatus) * 100) : 0;
  const pSedang = totalStatus ? Math.round((sedangDiproses / totalStatus) * 100) : 0;
  const pSelesai = totalStatus ? 100 - pBelum - pSedang : 0;

  const pieData = [
    { name: 'Belum Diproses', value: belumDiproses, percent: pBelum, fill: '#EF4444' }, // red-500
    { name: 'Sedang Diproses', value: sedangDiproses, percent: pSedang, fill: '#EAB308' }, // yellow-500
    { name: 'Selesai', value: selesai, percent: pSelesai, fill: '#22C55E' }, // green-500
  ].filter(data => data.value > 0);

  const months = [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
  ];

  const monthlyStats = months.map((month, index) => {
    const monthNumStr = String(index + 1).padStart(2, '0');
    const monthComplaints = filteredComplaints.filter(c => {
      if (!c.tanggalLapor) return false;
      const cMonth = c.tanggalLapor.split('-')[1];
      return cMonth === monthNumStr;
    });
    return {
      month: month.substring(0, 3),
      belum: monthComplaints.filter(c => c.status === 'belum-diproses').length,
      proses: monthComplaints.filter(c => c.status === 'sedang-diproses').length,
      selesai: monthComplaints.filter(c => c.status === 'selesai').length,
      total: monthComplaints.length
    };
  });

  return (
    <div className="p-6 lg:p-8 max-w-[1400px] mx-auto space-y-8 bg-[#F8F9FA] min-h-screen">
      {/* Top Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Selamat Datang, Admin!</h1>
          <p className="text-gray-500 mt-1">Berikut adalah ringkasan data pengaduan barang rusak.</p>
        </div>
        <div className="bg-white px-4 py-2 border border-gray-200 rounded-xl shadow-sm flex items-center gap-3">
          <span className="text-sm font-medium text-gray-600">Filter Tahun:</span>
          <select 
            value={filterYear}
            onChange={(e) => setFilterYear(e.target.value)}
            className="bg-transparent text-gray-900 font-bold focus:outline-none cursor-pointer"
          >
            {availableYears.map(year => (
              <option key={year} value={year}>{year}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Baris 1: Unified Header Panel */}
      <div className="bg-white rounded-xl shadow-[0_2px_10px_rgba(0,0,0,0.04)] border-0 p-4 md:p-6 flex flex-col xl:flex-row items-center justify-between gap-8">
        
        {/* Horizontal KPI Indicators */}
        <div className="flex flex-col sm:flex-row items-center divide-y sm:divide-y-0 sm:divide-x divide-gray-100 flex-1 w-full">
          <div className="flex items-center gap-4 px-2 sm:px-6 py-3 sm:py-0 w-full justify-center sm:justify-start">
            <div className="bg-blue-50 p-2.5 rounded-lg shrink-0">
              <FileEdit className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="text-gray-500 font-medium text-xs uppercase tracking-wider mb-0.5">Total</p>
              <h3 className="text-2xl font-bold text-gray-900 leading-none">{total}</h3>
            </div>
          </div>
          
          <div className="flex items-center gap-4 px-2 sm:px-6 py-3 sm:py-0 w-full justify-center sm:justify-start">
            <div className="bg-red-50 p-2.5 rounded-lg shrink-0">
              <AlertCircle className="w-5 h-5 text-[#EF4444]" />
            </div>
            <div>
              <p className="text-gray-500 font-medium text-xs uppercase tracking-wider mb-0.5">Belum</p>
              <h3 className="text-2xl font-bold text-gray-900 leading-none">{belumDiproses}</h3>
            </div>
          </div>

          <div className="flex items-center gap-4 px-2 sm:px-6 py-3 sm:py-0 w-full justify-center sm:justify-start">
            <div className="bg-yellow-50 p-2.5 rounded-lg shrink-0">
              <Clock className="w-5 h-5 text-[#EAB308]" />
            </div>
            <div>
              <p className="text-gray-500 font-medium text-xs uppercase tracking-wider mb-0.5">Proses</p>
              <h3 className="text-2xl font-bold text-gray-900 leading-none">{sedangDiproses}</h3>
            </div>
          </div>

          <div className="flex items-center gap-4 px-2 sm:px-6 py-3 sm:py-0 w-full justify-center sm:justify-start">
            <div className="bg-green-50 p-2.5 rounded-lg shrink-0">
              <CheckCircle2 className="w-5 h-5 text-[#22C55E]" />
            </div>
            <div>
              <p className="text-gray-500 font-medium text-xs uppercase tracking-wider mb-0.5">Selesai</p>
              <h3 className="text-2xl font-bold text-gray-900 leading-none">{selesai}</h3>
            </div>
          </div>
        </div>

        {/* Pie Chart & Legend */}
        <div className="flex flex-col sm:flex-row items-center gap-6 w-full xl:w-auto xl:min-w-[420px] xl:justify-end xl:border-l border-gray-100 xl:pl-8">
          <div className="w-[140px] h-[140px] relative shrink-0">
            {pieData.every(d => d.value === 0) ? (
              <div className="absolute inset-0 flex items-center justify-center">
                <p className="text-gray-400 text-xs text-center">Belum ada data</p>
              </div>
            ) : (
              <div className="w-full h-full min-w-[140px] min-h-[140px]">
                <ResponsiveContainer width="100%" height={140} minWidth={0} minHeight={0}>
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      outerRadius="100%"
                      dataKey="value"
                      stroke="none"
                      labelLine={false}
                      label={({ cx, cy, midAngle, innerRadius, outerRadius, payload }) => {
                        const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
                        const x = cx + radius * Math.cos(-midAngle * Math.PI / 180);
                        const y = cy + radius * Math.sin(-midAngle * Math.PI / 180);
                        return payload.percent > 5 ? (
                          <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central" className="text-xs font-bold">
                            {`${payload.percent}%`}
                          </text>
                        ) : null;
                      }}
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.fill} />
                      ))}
                    </Pie>
                    <RechartsTooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>
          
          <div className="flex flex-col gap-2.5 text-sm">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444] shrink-0"></span>
              <span className="text-gray-600 font-medium">Belum: <span className="text-gray-900 font-bold ml-1">{belumDiproses}</span> {pBelum > 0 && <span className="text-gray-400">({pBelum}%)</span>}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#EAB308] shrink-0"></span>
              <span className="text-gray-600 font-medium">Proses: <span className="text-gray-900 font-bold ml-1">{sedangDiproses}</span> {pSedang > 0 && <span className="text-gray-400">({pSedang}%)</span>}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#22C55E] shrink-0"></span>
              <span className="text-gray-600 font-medium">Selesai: <span className="text-gray-900 font-bold ml-1">{selesai}</span> {pSelesai > 0 && <span className="text-gray-400">({pSelesai}%)</span>}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Baris 2: Statistik Bulanan (Horizontal) */}
      <div className="bg-white rounded-xl shadow-[0_2px_10px_rgba(0,0,0,0.04)] border-0 overflow-hidden w-full">
        <div className="p-4 md:p-5 border-b border-gray-50 bg-white">
          <h3 className="font-bold text-gray-900">Statistik Bulanan</h3>
        </div>
        <div className="w-full overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-gray-50/50 text-gray-500 font-medium">
              <tr>
                <th className="px-5 py-3.5 sticky left-0 bg-gray-50 z-10 border-r border-gray-50 shadow-[2px_0_5px_-2px_rgba(0,0,0,0.05)]">Status</th>
                {monthlyStats.map(m => (
                  <th key={m.month} className="px-4 py-3.5 text-center w-[60px]">{m.month}</th>
                ))}
                <th className="px-5 py-3.5 text-center font-bold text-gray-700 bg-gray-100/50 border-l border-gray-100 w-[80px]">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              <tr className="hover:bg-gray-50/50 transition-colors">
                <td className="px-5 py-3.5 font-medium text-gray-700 sticky left-0 bg-white z-10 border-r border-gray-50 shadow-[2px_0_5px_-2px_rgba(0,0,0,0.05)] flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#EF4444]"></span> Belum
                </td>
                {monthlyStats.map(m => (
                  <td key={m.month} className={`px-4 py-3.5 text-center ${m.belum > 0 ? 'font-semibold text-gray-900' : 'text-gray-300'}`}>{m.belum}</td>
                ))}
                <td className="px-5 py-3.5 text-center font-bold text-gray-900 bg-gray-50/50 border-l border-gray-50">{belumDiproses}</td>
              </tr>
              <tr className="hover:bg-gray-50/50 transition-colors">
                <td className="px-5 py-3.5 font-medium text-gray-700 sticky left-0 bg-white z-10 border-r border-gray-50 shadow-[2px_0_5px_-2px_rgba(0,0,0,0.05)] flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#EAB308]"></span> Proses
                </td>
                {monthlyStats.map(m => (
                  <td key={m.month} className={`px-4 py-3.5 text-center ${m.proses > 0 ? 'font-semibold text-gray-900' : 'text-gray-300'}`}>{m.proses}</td>
                ))}
                <td className="px-5 py-3.5 text-center font-bold text-gray-900 bg-gray-50/50 border-l border-gray-50">{sedangDiproses}</td>
              </tr>
              <tr className="hover:bg-gray-50/50 transition-colors">
                <td className="px-5 py-3.5 font-medium text-gray-700 sticky left-0 bg-white z-10 border-r border-gray-50 shadow-[2px_0_5px_-2px_rgba(0,0,0,0.05)] flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#22C55E]"></span> Selesai
                </td>
                {monthlyStats.map(m => (
                  <td key={m.month} className={`px-4 py-3.5 text-center ${m.selesai > 0 ? 'font-semibold text-gray-900' : 'text-gray-300'}`}>{m.selesai}</td>
                ))}
                <td className="px-5 py-3.5 text-center font-bold text-gray-900 bg-gray-50/50 border-l border-gray-50">{selesai}</td>
              </tr>
              <tr className="bg-blue-50/30">
                <td className="px-5 py-4 font-bold text-blue-900 sticky left-0 bg-blue-50/80 z-10 border-r border-blue-100/50 shadow-[2px_0_5px_-2px_rgba(0,0,0,0.05)]">Total</td>
                {monthlyStats.map(m => (
                  <td key={m.month} className={`px-4 py-4 text-center font-bold ${m.total > 0 ? 'text-blue-900' : 'text-blue-200'}`}>{m.total}</td>
                ))}
                <td className="px-5 py-4 text-center font-black text-blue-900 bg-blue-100/30 border-l border-blue-100/50 text-base">{total}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Baris 3: Tabel Statistik Unit Kerja (Full Width) */}
      <div className="bg-white rounded-xl shadow-[0_2px_10px_rgba(0,0,0,0.04)] border-0 overflow-hidden flex flex-col w-full">
        <div className="p-4 md:p-5 border-b border-gray-50 bg-white">
          <h3 className="font-bold text-gray-900">Statistik Unit Kerja</h3>
        </div>
        <div className="w-full overflow-x-auto max-h-[400px]">
          <table className="w-full text-left text-sm whitespace-nowrap min-w-[600px]">
            <thead className="bg-gray-50/50 text-gray-500 font-medium sticky top-0 z-10">
              <tr>
                <th className="px-5 py-3.5 w-1/2 shadow-[0_1px_0_#f9fafb]">Unit Kerja</th>
                <th className="px-4 py-3.5 text-center w-[12%] shadow-[0_1px_0_#f9fafb]">Belum</th>
                <th className="px-4 py-3.5 text-center w-[12%] shadow-[0_1px_0_#f9fafb]">Proses</th>
                <th className="px-4 py-3.5 text-center w-[12%] shadow-[0_1px_0_#f9fafb]">Selesai</th>
                <th className="px-5 py-3.5 text-center font-bold text-blue-900 bg-blue-50/30 w-[14%] border-l border-gray-50 shadow-[0_1px_0_#eff6ff]">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {units.map((unit) => {
                const unitComplaints = filteredComplaints.filter(c => c.unitKerja === unit.nama);
                if (unitComplaints.length === 0) return null;
                
                const uBelum = unitComplaints.filter(c => c.status === 'belum-diproses').length;
                const uProses = unitComplaints.filter(c => c.status === 'sedang-diproses').length;
                const uSelesai = unitComplaints.filter(c => c.status === 'selesai').length;
                return (
                  <tr key={unit.id} className="even:bg-gray-50/30 hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-3 font-medium text-gray-700 truncate max-w-[250px]" title={unit.nama}>{unit.nama}</td>
                    <td className="px-4 py-3 text-center">
                      {uBelum > 0 ? <span className="inline-flex px-2 py-0.5 rounded text-xs font-bold bg-red-50 text-red-600 min-w-[1.5rem] justify-center">{uBelum}</span> : <span className="text-gray-300 font-medium">0</span>}
                    </td>
                    <td className="px-4 py-3 text-center">
                      {uProses > 0 ? <span className="inline-flex px-2 py-0.5 rounded text-xs font-bold bg-yellow-50 text-yellow-600 min-w-[1.5rem] justify-center">{uProses}</span> : <span className="text-gray-300 font-medium">0</span>}
                    </td>
                    <td className="px-4 py-3 text-center">
                      {uSelesai > 0 ? <span className="inline-flex px-2 py-0.5 rounded text-xs font-bold bg-green-50 text-green-600 min-w-[1.5rem] justify-center">{uSelesai}</span> : <span className="text-gray-300 font-medium">0</span>}
                    </td>
                    <td className="px-5 py-3 text-center font-bold text-blue-900 bg-blue-50/20 border-l border-gray-50">{unitComplaints.length}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Baris 4: Log Aktivitas FULL WIDTH */}
      <div className="bg-white rounded-xl shadow-[0_2px_10px_rgba(0,0,0,0.04)] border-0 overflow-hidden w-full">
        <div className="p-4 md:p-5 border-b border-gray-50 bg-white flex items-center gap-3">
          <Activity className="w-5 h-5 text-blue-600" />
          <h3 className="font-bold text-gray-900">Log Aktivitas Terbaru</h3>
        </div>
        <div className="p-5 max-h-[300px] overflow-y-auto">
          {activityLogs.length === 0 ? (
            <p className="text-gray-500 text-sm text-center py-6">Belum ada aktivitas terekam.</p>
          ) : (
            <div className="space-y-4">
              {activityLogs.map((log) => (
                <div key={log.id} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="w-2.5 h-2.5 rounded-full bg-blue-500 mt-1.5"></div>
                    <div className="w-0.5 h-full bg-blue-100 my-1"></div>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-4 flex-1 border border-gray-100 hover:border-blue-200 transition-colors">
                    <p className="text-sm text-gray-900 font-medium">{log.aksi}</p>
                    <p className="text-xs text-gray-500 mt-1">{log.tanggal} - {log.jam}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}