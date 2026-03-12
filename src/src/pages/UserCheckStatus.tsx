import React, { useState } from 'react';
import { Search, Package, Activity, CheckCircle2, Clock, UploadCloud } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

export const UserCheckStatus = () => {
  const { complaints } = useAppContext();
  const [searchNpk, setSearchNpk] = useState('');
  const [hasSearched, setHasSearched] = useState(false);
  
  const userComplaints = complaints.filter(c => c.npk === searchNpk);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchNpk.trim()) setHasSearched(true);
  };

  return (
    <div className="max-w-6xl mx-auto p-4 lg:p-6 font-sans">
      <div className="text-center mb-8 max-w-xl mx-auto">
        <h2 className="text-[20px] font-bold text-[#1E3A8A] mb-1.5">Cek Status Pengaduan</h2>
        <p className="text-[12px] text-slate-600">Masukkan NPK Anda untuk melacak riwayat dan status perbaikan barang secara real-time.</p>
        
        <form onSubmit={handleSearch} className="mt-5 relative">
          <div className="flex shadow-sm rounded-md overflow-hidden border border-slate-200 focus-within:ring-1 focus-within:ring-[#1E3A8A] focus-within:border-[#1E3A8A] transition-all bg-white">
            <div className="pl-3 flex items-center justify-center">
              <Search className="w-4 h-4 text-slate-400" />
            </div>
            <input 
              type="text" 
              placeholder="Masukkan NPK Anda (Misal: 12345)"
              value={searchNpk}
              onChange={(e) => {
                setSearchNpk(e.target.value);
                setHasSearched(false);
              }}
              className="w-full px-2 py-2.5 outline-none text-[12px] text-slate-700 font-medium bg-transparent"
            />
            <button type="submit" className="bg-[#1E3A8A] hover:bg-blue-800 text-white px-5 text-[12px] font-medium transition-colors">
              Cari
            </button>
          </div>
        </form>
      </div>

      {hasSearched && (
        <div className="space-y-6">
          <div className="flex items-center gap-2 mb-2">
            <Activity className="w-4 h-4 text-slate-500" />
            <h3 className="text-[13px] font-semibold text-slate-700">Hasil untuk NPK: <span className="text-[#1E3A8A]">{searchNpk}</span></h3>
          </div>

          {userComplaints.length === 0 ? (
            <div className="bg-white rounded-md border border-slate-200 p-8 text-center shadow-sm">
              <Package className="w-8 h-8 text-slate-300 mx-auto mb-2" />
              <h4 className="text-[13px] font-medium text-slate-700">Data tidak ditemukan</h4>
              <p className="text-[11px] text-slate-500 mt-1">Kami tidak menemukan catatan pengaduan untuk NPK tersebut.</p>
            </div>
          ) : (
            userComplaints.map(complaint => (
              <div key={complaint.id} className="bg-white border border-slate-200 rounded-md shadow-sm overflow-hidden mb-6">
                
                {/* Mirroring Admin Top Info Bar */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 p-4 bg-slate-50 border-b border-slate-100">
                  <div>
                    <span className="block text-[10px] font-medium text-slate-500 uppercase tracking-wide mb-0.5">Nomor Urut (JOR)</span>
                    <span className="text-[12px] font-bold text-[#1E3A8A]">{complaint.noJor}</span>
                  </div>
                  <div>
                    <span className="block text-[10px] font-medium text-slate-500 uppercase tracking-wide mb-0.5">Pelapor</span>
                    <span className="text-[12px] font-medium text-slate-800">{complaint.nama} <span className="text-slate-500">({complaint.npk})</span></span>
                  </div>
                  <div>
                    <span className="block text-[10px] font-medium text-slate-500 uppercase tracking-wide mb-0.5">Barang & Unit</span>
                    <span className="text-[12px] font-medium text-slate-800">{complaint.namaItem} <span className="text-slate-500">(x{complaint.jumlah})</span></span>
                  </div>
                  <div>
                    <span className="block text-[10px] font-medium text-slate-500 uppercase tracking-wide mb-0.5">Lokasi</span>
                    <span className="text-[12px] font-medium text-slate-800">{complaint.unitKerja}</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
                  {/* Left Main Content */}
                  <div className="lg:col-span-8 p-4 lg:border-r border-slate-100">
                    <div className="mb-4">
                      <h4 className="text-[11px] font-semibold text-slate-700 mb-1">Deskripsi Kerusakan</h4>
                      <p className="text-[12px] text-slate-600 bg-slate-50 p-2.5 rounded border border-slate-100 leading-relaxed min-h-[60px]">
                        {complaint.deskripsi}
                      </p>
                    </div>

                    <div className="mb-4">
                      <h4 className="text-[11px] font-semibold text-[#1E3A8A] mb-1">Catatan Admin</h4>
                      <div className="text-[12px] text-slate-700 bg-blue-50/50 p-2.5 rounded border border-blue-100 leading-relaxed min-h-[60px]">
                        {complaint.catatanAdmin ? complaint.catatanAdmin : <span className="text-slate-400 italic">Belum ada catatan dari admin.</span>}
                      </div>
                    </div>

                    <div>
                      <h4 className="text-[11px] font-semibold text-slate-700 mb-1.5">Bukti Foto</h4>
                      <div className="grid grid-cols-2 gap-3">
                        <div className="flex flex-col items-center justify-center px-4 py-4 border border-slate-200 rounded bg-slate-50">
                          <UploadCloud className="h-5 w-5 text-slate-300 mb-1" />
                          <span className="text-[10px] font-medium text-slate-500">Foto Pelapor (Terlampir)</span>
                        </div>
                        <div className="flex flex-col items-center justify-center px-4 py-4 border border-slate-200 rounded bg-slate-50">
                          <UploadCloud className="h-5 w-5 text-slate-300 mb-1" />
                          <span className="text-[10px] font-medium text-slate-500">Foto Perbaikan ({complaint.status === 'Selesai' ? 'Terlampir' : 'Menunggu'})</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right Sidebar - Vertical Timeline */}
                  <div className="lg:col-span-4 p-4 bg-white">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-[12px] font-bold text-slate-800">Status Saat Ini</h3>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                        complaint.status === 'Selesai' ? 'bg-green-100 text-green-700' : 
                        complaint.status === 'Proses' ? 'bg-orange-100 text-orange-700' : 
                        'bg-blue-100 text-blue-700'
                      }`}>
                        {complaint.status}
                      </span>
                    </div>

                    <div className="relative border-l border-slate-200 ml-2 space-y-5">
                      {['Lapor', 'Proses', 'Selesai'].map((step) => {
                        const eventLog = complaint.timeline.find(t => t.status === step);
                        const isPastOrCurrent = !!eventLog;
                        
                        return (
                          <div key={step} className={`relative pl-4 transition-opacity ${isPastOrCurrent ? 'opacity-100' : 'opacity-40'}`}>
                            <div className={`absolute -left-[9px] top-0 w-4 h-4 rounded-full flex items-center justify-center border-2 border-white ring-1 ring-slate-200 ${isPastOrCurrent ? 'bg-[#1E3A8A]' : 'bg-slate-200'}`}>
                              {isPastOrCurrent && <CheckCircle2 className="w-2.5 h-2.5 text-white" />}
                            </div>
                            <h4 className={`text-[11px] font-bold uppercase tracking-wide ${isPastOrCurrent ? 'text-slate-800' : 'text-slate-500'}`}>
                              {step}
                            </h4>
                            {eventLog ? (
                              <div className="text-[10px] text-slate-500 mt-0.5 flex items-center gap-1">
                                <Clock className="w-3 h-3" /> {eventLog.timestamp}
                              </div>
                            ) : (
                              <div className="text-[10px] text-slate-400 mt-0.5">Menunggu...</div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};