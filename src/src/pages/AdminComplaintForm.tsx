import React, { useState, useEffect, useRef } from 'react';
import { useForm } from 'react-hook-form@7.55.0';
import { useNavigate, useParams } from 'react-router';
import { toast } from 'sonner@2.0.3';
import { UploadCloud, ChevronDown, Search, ArrowLeft, CheckCircle2, Clock } from 'lucide-react';
import { useAppContext, TimelineEvent } from '../context/AppContext';

const generateId = () => Math.random().toString(36).substr(2, 9);
const getCurrentDate = () => {
  const now = new Date();
  return `${now.getFullYear()}-${(now.getMonth()+1).toString().padStart(2,'0')}-${now.getDate().toString().padStart(2,'0')}`;
};
const getCurrentTime = () => {
  const now = new Date();
  return `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
};

const getMonthRoman = (dateStr: string) => {
  const date = new Date(dateStr);
  const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
  return months[date.getMonth()] || 'JAN';
};
const getYear = (dateStr: string) => new Date(dateStr).getFullYear() || new Date().getFullYear();

const UNIT_KERJA_OPTIONS = [
  'Produksi', 'IT Support', 'HRD', 'Finance', 'Operations', 'Maintenance', 'Logistics', 'Marketing', 'Sales', 'Engineering'
];

export const AdminComplaintForm = () => {
  const { id } = useParams();
  const isEditMode = !!id;
  const { complaints, addComplaint, updateComplaint, deleteComplaint } = useAppContext();
  const navigate = useNavigate();
  
  const [isUnitOpen, setIsUnitOpen] = useState(false);
  const [unitSearch, setUnitSearch] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);

  const existingData = isEditMode ? complaints.find(c => c.id === id) : null;

  // Extract existing timeline data if in edit mode
  const getTimelineDate = (status: string) => {
    if (!existingData) return '';
    const log = existingData.timeline.find(t => t.status === status);
    return log ? log.timestamp.split(' ')[0] : '';
  };
  const getTimelineTime = (status: string) => {
    if (!existingData) return '';
    const log = existingData.timeline.find(t => t.status === status);
    return log ? log.timestamp.split(' ')[1] : '';
  };

  const { register, handleSubmit, setValue, watch, formState: { errors }, reset } = useForm({
    defaultValues: {
      tanggalLapor: getCurrentDate(),
      jamLapor: getCurrentTime(),
      nama: '',
      npk: '',
      unitKerja: '',
      namaItem: '',
      jumlah: 1,
      deskripsi: '',
      status: 'Lapor' as const,
      catatanAdmin: '',
      tanggalProses: '',
      jamProses: '',
      tanggalSelesai: '',
      jamSelesai: '',
    }
  });

  const watchDate = watch('tanggalLapor');
  const watchUnitKerja = watch('unitKerja');
  const watchStatus = watch('status');

  useEffect(() => {
    if (isEditMode && existingData) {
      reset({
        tanggalLapor: existingData.tanggalLapor,
        jamLapor: existingData.jamLapor,
        nama: existingData.nama,
        npk: existingData.npk,
        unitKerja: existingData.unitKerja,
        namaItem: existingData.namaItem,
        jumlah: existingData.jumlah,
        deskripsi: existingData.deskripsi,
        status: existingData.status,
        catatanAdmin: existingData.catatanAdmin || '',
        tanggalProses: getTimelineDate('Proses'),
        jamProses: getTimelineTime('Proses'),
        tanggalSelesai: getTimelineDate('Selesai'),
        jamSelesai: getTimelineTime('Selesai'),
      });
    }
  }, [isEditMode, existingData, reset]);

  // Auto-fill timeline dates when status changes manually
  useEffect(() => {
    if (watchStatus === 'Proses' && !watch('tanggalProses')) {
      setValue('tanggalProses', getCurrentDate());
      setValue('jamProses', getCurrentTime());
    }
    if (watchStatus === 'Selesai' && !watch('tanggalSelesai')) {
      if (!watch('tanggalProses')) {
        setValue('tanggalProses', getCurrentDate());
        setValue('jamProses', getCurrentTime());
      }
      setValue('tanggalSelesai', getCurrentDate());
      setValue('jamSelesai', getCurrentTime());
    }
  }, [watchStatus, setValue, watch]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsUnitOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const sequence = isEditMode && existingData ? existingData.noJor.split('/')[0] : '001'; 
  const dynamicJor = `${sequence}/JOR-ADKOR/${getMonthRoman(watchDate || getCurrentDate())}/${getYear(watchDate || getCurrentDate())}`;

  const onSubmit = (data: any) => {
    const generatedJor = `${sequence}/JOR-ADKOR/${getMonthRoman(data.tanggalLapor)}/${getYear(data.tanggalLapor)}`;

    // Build timeline array based on form inputs
    const newTimeline: TimelineEvent[] = [];
    if (data.tanggalLapor && data.jamLapor) {
      newTimeline.push({ status: 'Lapor', timestamp: `${data.tanggalLapor} ${data.jamLapor}` });
    }
    if (['Proses', 'Selesai'].includes(data.status) && data.tanggalProses && data.jamProses) {
      newTimeline.push({ status: 'Proses', timestamp: `${data.tanggalProses} ${data.jamProses}` });
    }
    if (data.status === 'Selesai' && data.tanggalSelesai && data.jamSelesai) {
      newTimeline.push({ status: 'Selesai', timestamp: `${data.tanggalSelesai} ${data.jamSelesai}` });
    }

    if (isEditMode && existingData) {
      updateComplaint(existingData.id, {
        noJor: generatedJor,
        tanggalLapor: data.tanggalLapor,
        jamLapor: data.jamLapor,
        nama: data.nama,
        npk: data.npk,
        unitKerja: data.unitKerja,
        namaItem: data.namaItem,
        jumlah: Number(data.jumlah),
        deskripsi: data.deskripsi,
        status: data.status,
        catatanAdmin: data.catatanAdmin,
        timeline: newTimeline,
      });
      toast.success('Perubahan Data Berhasil Disimpan!');
    } else {
      const newComplaint: Complaint = {
        id: generateId(),
        noJor: generatedJor,
        tanggalLapor: data.tanggalLapor,
        jamLapor: data.jamLapor,
        nama: data.nama,
        npk: data.npk,
        unitKerja: data.unitKerja,
        namaItem: data.namaItem,
        jumlah: Number(data.jumlah),
        deskripsi: data.deskripsi,
        status: data.status,
        catatanAdmin: data.catatanAdmin,
        timeline: newTimeline,
      };
      addComplaint(newComplaint);
      toast.success('Data Pengaduan Berhasil Ditambahkan!');
    }
    navigate('/admin');
  };

  const handleDelete = () => {
    if (isEditMode && existingData) {
      deleteComplaint(existingData.id);
      toast.success('Data Pengaduan Telah Dihapus!');
      navigate('/admin');
    }
  };

  const filteredUnits = UNIT_KERJA_OPTIONS.filter(u => u.toLowerCase().includes(unitSearch.toLowerCase()));

  return (
    <div className="bg-slate-50 min-h-screen pb-20 font-sans text-slate-800">
      <div className="max-w-6xl mx-auto p-4 lg:p-6">
        
        {/* Header */}
        <div className="flex items-center gap-3 mb-5">
          <button 
            onClick={() => navigate('/admin')} 
            className="p-1.5 text-slate-400 hover:text-slate-800 hover:bg-slate-200 rounded-md transition-colors"
            title="Kembali"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h2 className="text-[18px] font-bold text-slate-800">
            {isEditMode ? `Detail Pengaduan: ${existingData?.namaItem}` : 'Tambah Pengaduan Baru'}
          </h2>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          
          {/* Top Row (Info Bar) - 4 Columns */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 bg-white p-4 rounded-md border border-slate-200 shadow-sm">
            {/* Col 1: JOR */}
            <div>
              <label className="block text-[11px] font-medium text-slate-500 mb-1 uppercase tracking-wide">Nomor Urut (JOR)</label>
              <div className="text-[13px] font-bold text-[#1E3A8A] bg-blue-50 px-2.5 py-1.5 rounded border border-blue-100 truncate" title={dynamicJor}>
                {dynamicJor}
              </div>
            </div>
            {/* Col 2: Pelapor (Kode Laporan/NPK) */}
            <div>
              <label className="block text-[11px] font-medium text-slate-500 mb-1 uppercase tracking-wide">
                Kode Laporan (NPK) <span className="text-red-500">*</span>
              </label>
              <div className="flex gap-2">
                <input 
                  type="text" 
                  placeholder="NPK (Misal: 12345)"
                  {...register('npk', { required: true })}
                  className={`w-1/3 px-2 py-1.5 text-[12px] rounded border outline-none transition-all ${errors.npk ? 'border-red-500' : 'border-slate-300 focus:border-[#1E3A8A] focus:ring-1 focus:ring-[#1E3A8A]'}`}
                />
                <input 
                  type="text" 
                  placeholder="Nama Pemohon"
                  {...register('nama', { required: true })}
                  className={`w-2/3 px-2 py-1.5 text-[12px] rounded border outline-none transition-all ${errors.nama ? 'border-red-500' : 'border-slate-300 focus:border-[#1E3A8A] focus:ring-1 focus:ring-[#1E3A8A]'}`}
                />
              </div>
            </div>
            {/* Col 3: Barang & Jumlah */}
            <div>
              <label className="block text-[11px] font-medium text-slate-500 mb-1 uppercase tracking-wide">
                Nama Barang & Unit <span className="text-red-500">*</span>
              </label>
              <div className="flex gap-2">
                <input 
                  type="text" 
                  placeholder="Nama Item"
                  {...register('namaItem', { required: true })}
                  className={`w-3/4 px-2 py-1.5 text-[12px] rounded border outline-none transition-all ${errors.namaItem ? 'border-red-500' : 'border-slate-300 focus:border-[#1E3A8A] focus:ring-1 focus:ring-[#1E3A8A]'}`}
                />
                <input 
                  type="number" 
                  min="1"
                  {...register('jumlah', { required: true, min: 1 })}
                  className="w-1/4 px-2 py-1.5 text-[12px] rounded border border-slate-300 focus:border-[#1E3A8A] focus:ring-1 focus:ring-[#1E3A8A] outline-none"
                />
              </div>
            </div>
            {/* Col 4: Lokasi */}
            <div className="relative" ref={dropdownRef}>
              <label className="block text-[11px] font-medium text-slate-500 mb-1 uppercase tracking-wide">
                Lokasi (Unit Kerja) <span className="text-red-500">*</span>
              </label>
              <div 
                className={`flex items-center justify-between w-full px-2 py-1.5 text-[12px] rounded border bg-white cursor-pointer ${errors.unitKerja ? 'border-red-500' : 'border-slate-300 hover:border-slate-400'}`}
                onClick={() => setIsUnitOpen(!isUnitOpen)}
              >
                <span className={watchUnitKerja ? 'text-slate-800 truncate' : 'text-slate-400 truncate'}>
                  {watchUnitKerja || 'Pilih Lokasi...'}
                </span>
                <ChevronDown className={`w-3.5 h-3.5 text-slate-400 shrink-0 transition-transform ${isUnitOpen ? 'rotate-180' : ''}`} />
              </div>
              
              {isUnitOpen && (
                <div className="absolute z-20 w-full mt-1 bg-white border border-slate-200 rounded shadow-lg overflow-hidden">
                  <div className="p-1.5 border-b border-slate-100 flex items-center gap-1.5 bg-slate-50">
                    <Search className="w-3.5 h-3.5 text-slate-400" />
                    <input 
                      type="text"
                      className="w-full text-[12px] bg-transparent outline-none placeholder:text-slate-400"
                      placeholder="Cari..."
                      value={unitSearch}
                      onChange={(e) => setUnitSearch(e.target.value)}
                      onClick={(e) => e.stopPropagation()}
                      autoFocus
                    />
                  </div>
                  <div className="max-h-40 overflow-y-auto">
                    {filteredUnits.length > 0 ? filteredUnits.map(unit => (
                      <div 
                        key={unit} 
                        className="px-2.5 py-1.5 text-[12px] hover:bg-blue-50 cursor-pointer text-slate-700"
                        onClick={() => {
                          setValue('unitKerja', unit, { shouldValidate: true });
                          setIsUnitOpen(false);
                          setUnitSearch('');
                        }}
                      >
                        {unit}
                      </div>
                    )) : (
                      <div className="px-2.5 py-2 text-[12px] text-slate-500 text-center">Tidak ditemukan</div>
                    )}
                  </div>
                </div>
              )}
              <input type="hidden" {...register('unitKerja', { required: true })} />
            </div>
          </div>

          {/* Main Body Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            
            {/* Left Column (Main Body) */}
            <div className="lg:col-span-8 space-y-4">
              <div className="bg-white p-4 rounded-md border border-slate-200 shadow-sm flex flex-col h-full">
                
                <div className="mb-4">
                  <label className="block text-[12px] font-semibold text-slate-700 mb-1.5">
                    Deskripsi Kerusakan <span className="text-red-500">*</span>
                  </label>
                  <textarea 
                    rows={3}
                    placeholder="Jelaskan secara detail kerusakan yang terjadi..."
                    {...register('deskripsi', { required: true })}
                    className={`w-full px-2.5 py-2 text-[12px] rounded border outline-none resize-none transition-all ${errors.deskripsi ? 'border-red-500' : 'border-slate-300 focus:border-[#1E3A8A] focus:ring-1 focus:ring-[#1E3A8A]'}`}
                  ></textarea>
                </div>

                <div className="mb-4">
                  <label className="block text-[12px] font-semibold text-slate-700 mb-1.5">
                    Catatan Admin <span className="text-[10px] text-[#1E3A8A] font-normal italic">(Terlihat di halaman user)</span>
                  </label>
                  <textarea 
                    rows={3}
                    placeholder="Feedback, instruksi, atau progres perbaikan untuk user..."
                    {...register('catatanAdmin')}
                    className="w-full px-2.5 py-2 text-[12px] rounded border border-slate-300 focus:border-[#1E3A8A] focus:ring-1 focus:ring-[#1E3A8A] outline-none resize-none bg-blue-50/20"
                  ></textarea>
                </div>

                <div className="flex-1">
                  <label className="block text-[12px] font-semibold text-slate-700 mb-1.5">Bukti Kerusakan (Upload Foto)</label>
                  <div className="grid grid-cols-2 gap-4">
                    {/* Upload Pelapor */}
                    <div className="flex flex-col items-center justify-center px-4 py-5 border border-slate-300 border-dashed rounded hover:bg-slate-50 cursor-pointer bg-slate-50/50">
                      <UploadCloud className="h-6 w-6 text-slate-400 mb-1" />
                      <span className="text-[11px] font-medium text-[#1E3A8A]">Foto Pelapor</span>
                      <p className="text-[9px] text-slate-500 mt-0.5">Min 5MB (JPG/PNG)</p>
                    </div>
                    {/* Upload Perbaikan */}
                    <div className="flex flex-col items-center justify-center px-4 py-5 border border-slate-300 border-dashed rounded hover:bg-slate-50 cursor-pointer bg-slate-50/50">
                      <UploadCloud className="h-6 w-6 text-slate-400 mb-1" />
                      <span className="text-[11px] font-medium text-[#1E3A8A]">Foto Hasil Perbaikan</span>
                      <p className="text-[9px] text-slate-500 mt-0.5">Min 5MB (JPG/PNG)</p>
                    </div>
                  </div>
                </div>

              </div>
            </div>

            {/* Right Column (Side Bar - Timeline) */}
            <div className="lg:col-span-4">
              <div className="bg-white p-4 rounded-md border border-slate-200 shadow-sm h-full">
                <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
                  <h3 className="text-[13px] font-bold text-slate-800">Timeline Progress</h3>
                  <select 
                    {...register('status')}
                    className="px-2 py-1 text-[11px] font-bold uppercase rounded border border-slate-300 focus:border-[#1E3A8A] focus:ring-1 focus:ring-[#1E3A8A] outline-none bg-white text-[#1E3A8A]"
                  >
                    <option value="Lapor">Lapor</option>
                    <option value="Proses">Proses</option>
                    <option value="Selesai">Selesai</option>
                  </select>
                </div>

                <div className="relative border-l border-slate-200 ml-2 space-y-5 pb-2">
                  
                  {/* Step 1: Lapor */}
                  <div className="relative pl-5">
                    <div className="absolute -left-[9px] top-0.5 w-4 h-4 rounded-full bg-[#1E3A8A] flex items-center justify-center border-2 border-white ring-1 ring-slate-200">
                      <CheckCircle2 className="w-2.5 h-2.5 text-white" />
                    </div>
                    <h4 className="text-[12px] font-bold text-slate-800 uppercase tracking-wide mb-1.5">Lapor</h4>
                    <div className="flex gap-2">
                      <input 
                        type="date" 
                        {...register('tanggalLapor', { required: true })}
                        className="w-[60%] px-2 py-1 text-[11px] rounded border border-slate-300 outline-none focus:border-[#1E3A8A]"
                      />
                      <div className="w-[40%] relative">
                        <Clock className="absolute left-1.5 top-1.5 w-3 h-3 text-slate-400" />
                        <input 
                          type="time" 
                          {...register('jamLapor', { required: true })}
                          className="w-full pl-6 pr-1 py-1 text-[11px] rounded border border-slate-300 outline-none focus:border-[#1E3A8A]"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Step 2: Proses */}
                  <div className={`relative pl-5 transition-opacity ${['Proses', 'Selesai'].includes(watchStatus) ? 'opacity-100' : 'opacity-40'}`}>
                    <div className={`absolute -left-[9px] top-0.5 w-4 h-4 rounded-full flex items-center justify-center border-2 border-white ring-1 ring-slate-200 ${['Proses', 'Selesai'].includes(watchStatus) ? 'bg-[#1E3A8A]' : 'bg-slate-200'}`}>
                      {['Proses', 'Selesai'].includes(watchStatus) && <CheckCircle2 className="w-2.5 h-2.5 text-white" />}
                    </div>
                    <h4 className={`text-[12px] font-bold uppercase tracking-wide mb-1.5 ${['Proses', 'Selesai'].includes(watchStatus) ? 'text-slate-800' : 'text-slate-500'}`}>Proses</h4>
                    <div className="flex gap-2">
                      <input 
                        type="date" 
                        {...register('tanggalProses')}
                        disabled={!['Proses', 'Selesai'].includes(watchStatus)}
                        className="w-[60%] px-2 py-1 text-[11px] rounded border border-slate-300 outline-none focus:border-[#1E3A8A] disabled:bg-slate-50 disabled:cursor-not-allowed"
                      />
                      <div className="w-[40%] relative">
                        <Clock className="absolute left-1.5 top-1.5 w-3 h-3 text-slate-400" />
                        <input 
                          type="time" 
                          {...register('jamProses')}
                          disabled={!['Proses', 'Selesai'].includes(watchStatus)}
                          className="w-full pl-6 pr-1 py-1 text-[11px] rounded border border-slate-300 outline-none focus:border-[#1E3A8A] disabled:bg-slate-50 disabled:cursor-not-allowed"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Step 3: Selesai */}
                  <div className={`relative pl-5 transition-opacity ${watchStatus === 'Selesai' ? 'opacity-100' : 'opacity-40'}`}>
                    <div className={`absolute -left-[9px] top-0.5 w-4 h-4 rounded-full flex items-center justify-center border-2 border-white ring-1 ring-slate-200 ${watchStatus === 'Selesai' ? 'bg-[#1E3A8A]' : 'bg-slate-200'}`}>
                      {watchStatus === 'Selesai' && <CheckCircle2 className="w-2.5 h-2.5 text-white" />}
                    </div>
                    <h4 className={`text-[12px] font-bold uppercase tracking-wide mb-1.5 ${watchStatus === 'Selesai' ? 'text-slate-800' : 'text-slate-500'}`}>Selesai</h4>
                    <div className="flex gap-2">
                      <input 
                        type="date" 
                        {...register('tanggalSelesai')}
                        disabled={watchStatus !== 'Selesai'}
                        className="w-[60%] px-2 py-1 text-[11px] rounded border border-slate-300 outline-none focus:border-[#1E3A8A] disabled:bg-slate-50 disabled:cursor-not-allowed"
                      />
                      <div className="w-[40%] relative">
                        <Clock className="absolute left-1.5 top-1.5 w-3 h-3 text-slate-400" />
                        <input 
                          type="time" 
                          {...register('jamSelesai')}
                          disabled={watchStatus !== 'Selesai'}
                          className="w-full pl-6 pr-1 py-1 text-[11px] rounded border border-slate-300 outline-none focus:border-[#1E3A8A] disabled:bg-slate-50 disabled:cursor-not-allowed"
                        />
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            </div>
          </div>

          {/* Sticky Footer */}
          <div className="fixed bottom-0 left-0 lg:left-64 right-0 p-3 bg-white/95 backdrop-blur-sm border-t border-slate-200 shadow-[0_-4px_10px_-3px_rgba(0,0,0,0.05)] flex justify-between items-center z-40 px-4 lg:px-6">
            <div>
              {isEditMode && (
                <button 
                  type="button" 
                  onClick={() => {
                    if(window.confirm('Hapus data pengaduan ini secara permanen?')) handleDelete();
                  }}
                  className="px-4 py-1.5 rounded text-[12px] font-medium text-red-600 hover:bg-red-50 transition-colors"
                >
                  Hapus Data
                </button>
              )}
            </div>
            <div className="flex gap-2">
              <button 
                type="button" 
                onClick={() => navigate('/admin')}
                className="px-4 py-1.5 rounded text-[12px] font-medium text-slate-600 hover:bg-slate-100 transition-colors border border-slate-200"
              >
                Batal
              </button>
              <button 
                type="submit" 
                className="px-5 py-1.5 rounded text-[12px] font-medium text-white bg-[#1E3A8A] hover:bg-blue-800 shadow-sm transition-all focus:ring-2 focus:ring-offset-2 focus:ring-[#1E3A8A]"
              >
                {isEditMode ? 'Simpan Perubahan' : 'Simpan Pengaduan'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};