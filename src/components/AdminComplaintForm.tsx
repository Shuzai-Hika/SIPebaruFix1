import { useState, useRef, useEffect } from 'react';
import {
  ChevronLeft, Search, ChevronDown, CheckCircle2, AlertCircle,
  Camera, Wrench, X, ImagePlus
} from 'lucide-react';
import type { Complaint, UnitKerja, User } from '../App';
import { toast } from 'sonner@2.0.3';
import DatePicker from './DatePicker';

interface AdminComplaintFormProps {
  complaint?: Complaint;
  units: UnitKerja[];
  users?: User[];
  complaints?: Complaint[];
  onSave: (data: any) => void;
  onCancel: () => void;
}

const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MEI', 'JUN', 'JUL', 'AGU', 'SEP', 'OKT', 'NOV', 'DES'];

function buildNoUrut(tanggal: string, complaints: Complaint[], editComplaint?: Complaint) {
  const d = new Date(tanggal || new Date());
  const m = MONTHS[d.getMonth()];
  const y = d.getFullYear();
  if (editComplaint) {
    const seq = editComplaint.noUrut?.match(/^(\d{4})/)?.[1] ?? String(editComplaint.id).padStart(4, '0');
    return `${seq}/JOR-ADKOR/${m}/${y}`;
  }
  const next = complaints.length > 0 ? Math.max(...complaints.map(c => Number(c.id))) + 1 : 1;
  return `${String(next).padStart(4, '0')}/JOR-ADKOR/${m}/${y}`;
}

function todayStr() {
  const n = new Date();
  return `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, '0')}-${String(n.getDate()).padStart(2, '0')}`;
}
function nowTime() {
  const n = new Date();
  return `${String(n.getHours()).padStart(2, '0')}:${String(n.getMinutes()).padStart(2, '0')}`;
}
function fmtDateTime(date: string, time: string) {
  if (!date || !time) return '';
  const d = new Date(date);
  return `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()} ${time}`;
}

const LBL = 'block text-[11px] font-medium text-slate-500 mb-1';
const INP = 'w-full px-2.5 py-[7px] text-[13px] rounded border border-slate-300 outline-none focus:border-[#1E3A8A] focus:ring-1 focus:ring-[#1E3A8A] bg-white placeholder:text-slate-400 transition-colors';
const INP_ERR = 'w-full px-2.5 py-[7px] text-[13px] rounded border border-red-400 outline-none focus:border-red-400 bg-red-50 placeholder:text-slate-400 transition-colors';

// ── Reusable Photo Upload Slot ──────────────────────────────────────────────
interface PhotoSlotProps {
  label: string;
  sublabel: string;
  icon: React.ReactNode;
  value: string;
  onChange: (dataUrl: string) => void;
  onClear: () => void;
  accentColor?: string; // tailwind class like 'text-[#1E3A8A]'
}

function PhotoSlot({ label, sublabel, icon, value, onChange, onClear, accentColor = 'text-[#1E3A8A]' }: PhotoSlotProps) {
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const processFile = (file: File) => {
    if (file.size > 5 * 1024 * 1024) { toast.error('File maksimal 5MB'); return; }
    if (!file.type.startsWith('image/')) { toast.error('Hanya file gambar yang diperbolehkan'); return; }
    const r = new FileReader();
    r.onload = ev => onChange(ev.target?.result as string);
    r.readAsDataURL(file);
  };

  return (
    <div className="flex-1 min-w-0">
      <div className="flex items-baseline justify-between mb-1.5">
        <label className={`text-[11px] font-semibold ${accentColor}`}>{label}</label>
        <span className="text-[10px] text-slate-400 italic">Opsional · maks 5MB</span>
      </div>
      <p className="text-[10px] text-slate-400 mb-2 leading-relaxed">{sublabel}</p>

      {value ? (
        /* Preview */
        <div className="relative group border border-slate-200 rounded-md overflow-hidden bg-slate-50 flex items-center justify-center" style={{ minHeight: 140 }}>
          <img src={value} alt="preview" className="max-h-40 w-full object-contain" />
          <button
            type="button"
            onClick={onClear}
            className="absolute top-1.5 right-1.5 p-1 bg-white border border-slate-200 rounded-full text-slate-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity shadow-sm"
          >
            <X className="w-3.5 h-3.5" />
          </button>
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/30 to-transparent px-2 py-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="text-[10px] text-white underline"
            >
              Ganti foto
            </button>
          </div>
        </div>
      ) : (
        /* Drop Zone */
        <div
          onDragOver={e => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onDrop={e => { e.preventDefault(); setDragging(false); const f = e.dataTransfer.files[0]; if (f) processFile(f); }}
          onClick={() => inputRef.current?.click()}
          className={`flex flex-col items-center justify-center gap-2 border-2 border-dashed rounded-md cursor-pointer transition-colors select-none`
            + ` ${dragging ? 'border-[#1E3A8A] bg-blue-50/60' : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'}`}
          style={{ minHeight: 140 }}
        >
          <div className={`w-9 h-9 rounded-full flex items-center justify-center bg-slate-100 ${accentColor}`}>
            {icon}
          </div>
          <div className="text-center px-3">
            <p className="text-[11px] text-slate-500">
              Drag & drop atau <span className={`${accentColor} font-medium`}>klik untuk pilih</span>
            </p>
          </div>
        </div>
      )}
      <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={e => { const f = e.target.files?.[0]; if (f) processFile(f); }} />
    </div>
  );
}

// ── Main Form ────────────────────────────────────────────────────────────────
export default function AdminComplaintForm({
  complaint,
  units,
  users = [],
  complaints = [],
  onSave,
  onCancel,
}: AdminComplaintFormProps) {
  const activeUnits = units.filter(u => u.status === 'aktif');
  const isEdit = !!complaint;

  const [form, setForm] = useState({
    npk:            complaint?.npk            || '',
    nama:           complaint?.nama           || '',
    unitKerja:      complaint?.unitKerja      || '',
    tanggalLapor:   complaint?.tanggalLapor   || todayStr(),
    jamLapor:       complaint?.jamLapor       || nowTime(),
    namaItem:       complaint?.namaItem       || '',
    jumlahUnit:     complaint?.jumlahUnit     || 1,
    lokasi:         complaint?.lokasi         || '',
    deskripsi:      complaint?.deskripsi      || '',
    status:         (complaint?.status        || 'belum-diproses') as Complaint['status'],
    catatan:        complaint?.catatan        || '',
    // Dual photos — map legacy 'foto' → fotoBefore for backward compat
    fotoBefore:     complaint?.fotoBefore     || complaint?.foto || '',
    fotoAfter:      complaint?.fotoAfter      || '',
    tanggalProses:  complaint?.tanggalProses  || '',
    jamProses:      complaint?.jamProses      || '',
    tanggalSelesai: complaint?.tanggalSelesai || '',
    jamSelesai:     complaint?.jamSelesai     || '',
  });

  const [errs, setErrs] = useState<Record<string, boolean>>({});
  const [unitOpen, setUnitOpen] = useState(false);
  const [unitQ, setUnitQ] = useState('');
  const [npkState, setNpkState] = useState<'idle' | 'ok' | 'miss'>('idle');
  const unitRef = useRef<HTMLDivElement>(null);

  const noUrut = buildNoUrut(form.tanggalLapor, complaints, complaint);

  useEffect(() => {
    const fn = (e: MouseEvent) => {
      if (unitRef.current && !unitRef.current.contains(e.target as Node)) setUnitOpen(false);
    };
    document.addEventListener('mousedown', fn);
    return () => document.removeEventListener('mousedown', fn);
  }, []);

  // Realtime jam update for new entries
  useEffect(() => {
    if (isEdit) return;
    const id = setInterval(() => setForm(p => ({ ...p, jamLapor: nowTime() })), 30000);
    return () => clearInterval(id);
  }, [isEdit]);

  const set = (key: keyof typeof form, val: any) => setForm(p => ({ ...p, [key]: val }));

  const handleNpk = (npk: string) => {
    set('npk', npk);
    if (npk.length >= 4) {
      const found = users.find(u => u.npk === npk);
      if (found) {
        setForm(p => ({ ...p, npk, nama: found.nama, unitKerja: found.unitKerja }));
        setNpkState('ok');
      } else {
        setNpkState('miss');
      }
    } else {
      setNpkState('idle');
    }
  };

  const handleStatus = (s: Complaint['status']) => {
    const upd: Partial<typeof form> = { status: s };
    if ((s === 'sedang-diproses' || s === 'selesai') && !form.tanggalProses) {
      upd.tanggalProses = todayStr();
      upd.jamProses = nowTime();
    }
    if (s === 'selesai' && !form.tanggalSelesai) {
      upd.tanggalSelesai = todayStr();
      upd.jamSelesai = nowTime();
    }
    setForm(p => ({ ...p, ...upd }));
  };

  const validate = () => {
    const e: Record<string, boolean> = {};
    if (!form.npk.trim())      e.npk = true;
    if (!form.nama.trim())     e.nama = true;
    if (!form.unitKerja)       e.unitKerja = true;
    if (!form.namaItem.trim()) e.namaItem = true;
    if (!form.lokasi.trim())   e.lokasi = true;
    if (!form.deskripsi.trim()) e.deskripsi = true;
    setErrs(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) { toast.error('Lengkapi field yang wajib diisi'); return; }
    // Expose both photos under clear keys for NPK-linkage
    onSave({
      ...form,
      photo_before_url: form.fotoBefore,
      photo_after_url:  form.fotoAfter,
    });
  };

  const filteredUnits = activeUnits.filter(u => u.nama.toLowerCase().includes(unitQ.toLowerCase()));
  const isProses  = form.status === 'sedang-diproses' || form.status === 'selesai';
  const isSelesai = form.status === 'selesai';

  const statusBadge = {
    'belum-diproses': 'bg-amber-50 border-amber-300 text-amber-700',
    'sedang-diproses': 'bg-blue-50 border-blue-300 text-[#1E3A8A]',
    'selesai': 'bg-green-50 border-green-300 text-green-700',
  }[form.status];

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      {/* pb-20 leaves room for the sticky footer */}
      <div className="max-w-[1100px] mx-auto px-4 sm:px-6 pt-5 pb-28">

        {/* ── Page Header ─────────────────────────────────────────────── */}
        <div className="flex items-center gap-2 mb-5">
          <button type="button" onClick={onCancel} className="p-1 text-slate-400 hover:text-slate-600 rounded transition-colors shrink-0">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div className="min-w-0">
            <h1 className="text-[15px] font-semibold text-slate-800 truncate">
              {isEdit ? 'Edit Pengaduan' : 'Tambah Pengaduan Baru'}
            </h1>
            {isEdit && complaint && (
              <p className="text-[11px] text-slate-400 font-mono truncate">{complaint.kode} · {complaint.noUrut}</p>
            )}
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate>

          {/* ── TOP ROW — responsive grid ──────────────────────────────── */}
          <div className="flex flex-wrap gap-3 mb-5 px-3 py-3.5 bg-slate-50 border border-slate-200 rounded-lg">

            {/* No. Urut */}
            <div className="w-full sm:w-auto sm:flex-1 sm:min-w-[130px] sm:max-w-[160px]">
              <label className={LBL}>No. Urut</label>
              <input readOnly value={noUrut}
                className="w-full px-2.5 py-[7px] text-[12px] rounded border border-slate-200 bg-blue-50 text-[#1E3A8A] font-mono font-semibold outline-none cursor-default select-all truncate"
                title={noUrut} />
            </div>

            {/* NPK */}
            <div className="w-full sm:w-[96px] sm:shrink-0">
              <label className={LBL}>NPK <span className="text-red-500">*</span></label>
              <div className="relative">
                <input type="text" placeholder="NPK" value={form.npk}
                  onChange={e => handleNpk(e.target.value)}
                  className={errs.npk ? INP_ERR : INP} />
                {npkState === 'ok'   && <CheckCircle2 className="absolute right-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-green-500 pointer-events-none" />}
                {npkState === 'miss' && <AlertCircle  className="absolute right-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-amber-400 pointer-events-none" />}
              </div>
              {npkState === 'ok'   && <p className="text-[10px] text-green-600 mt-0.5">✓ Data ditemukan</p>}
              {npkState === 'miss' && <p className="text-[10px] text-amber-500 mt-0.5">NPK tidak ada</p>}
            </div>

            {/* Nama */}
            <div className="w-full sm:flex-1 sm:min-w-[140px]">
              <label className={LBL}>Nama Pemohon <span className="text-red-500">*</span></label>
              <input type="text" placeholder="Nama lengkap" value={form.nama}
                onChange={e => set('nama', e.target.value)}
                className={errs.nama ? INP_ERR : INP} />
            </div>

            {/* Nama Barang */}
            <div className="w-full sm:flex-1 sm:min-w-[140px]">
              <label className={LBL}>Nama Barang <span className="text-red-500">*</span></label>
              <input type="text" placeholder="Item / barang" value={form.namaItem}
                onChange={e => set('namaItem', e.target.value)}
                className={errs.namaItem ? INP_ERR : INP} />
            </div>

            {/* Jumlah */}
            <div className="w-full sm:w-[60px] sm:shrink-0">
              <label className={LBL}>Jml</label>
              <input type="number" min="1" value={form.jumlahUnit}
                onChange={e => set('jumlahUnit', parseInt(e.target.value) || 1)}
                className={INP + ' text-center'} />
            </div>

            {/* Unit Kerja — searchable dropdown */}
            <div className="w-full sm:w-auto sm:min-w-[150px] sm:max-w-[200px] relative" ref={unitRef}>
              <label className={LBL}>Unit Kerja <span className="text-red-500">*</span></label>
              <button type="button" onClick={() => setUnitOpen(o => !o)}
                className={`w-full flex items-center justify-between px-2.5 py-[7px] text-[13px] rounded border bg-white transition-colors
                  ${errs.unitKerja ? 'border-red-400' : 'border-slate-300 hover:border-slate-400'}`}>
                <span className={form.unitKerja ? 'text-slate-800 truncate' : 'text-slate-400'}>
                  {form.unitKerja || 'Pilih...'}
                </span>
                <ChevronDown className={`w-3.5 h-3.5 text-slate-400 shrink-0 transition-transform ${unitOpen ? 'rotate-180' : ''}`} />
              </button>
              {unitOpen && (
                <div className="absolute z-40 left-0 right-0 sm:left-auto sm:right-0 sm:w-52 mt-1 bg-white border border-slate-200 rounded-md shadow-lg overflow-hidden">
                  <div className="flex items-center gap-1.5 p-1.5 border-b border-slate-100 bg-slate-50">
                    <Search className="w-3 h-3 text-slate-400 shrink-0" />
                    <input autoFocus type="text" value={unitQ} onChange={e => setUnitQ(e.target.value)}
                      onClick={e => e.stopPropagation()}
                      className="w-full text-[12px] bg-transparent outline-none placeholder:text-slate-400"
                      placeholder="Cari unit..." />
                  </div>
                  <div className="max-h-48 overflow-y-auto">
                    {filteredUnits.length > 0 ? filteredUnits.map(u => (
                      <div key={u.id} onClick={() => { set('unitKerja', u.nama); setErrs(p => ({ ...p, unitKerja: false })); setUnitOpen(false); setUnitQ(''); }}
                        className={`px-3 py-1.5 text-[12px] cursor-pointer hover:bg-blue-50 ${form.unitKerja === u.nama ? 'text-[#1E3A8A] font-semibold bg-blue-50/60' : 'text-slate-700'}`}>
                        {u.nama}
                      </div>
                    )) : (
                      <p className="px-3 py-2 text-[12px] text-slate-400 text-center">Tidak ditemukan</p>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* ── MAIN BODY — left form + right timeline ────────────────── */}
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_216px] gap-5">

            {/* Left: Form fields */}
            <div className="space-y-4">

              {/* Tanggal & Jam */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <DatePicker
                    label="Tanggal Lapor"
                    value={form.tanggalLapor}
                    onChange={v => set('tanggalLapor', v || form.tanggalLapor)}
                    clearable={false}
                    placeholder="Pilih tanggal lapor"
                  />
                </div>
                <div>
                  <label className={LBL}>
                    Jam Lapor <span className="text-[10px] text-slate-400 font-normal">(otomatis)</span>
                  </label>
                  <input type="time" value={form.jamLapor}
                    onChange={e => set('jamLapor', e.target.value)} className={INP} />
                </div>
              </div>

              {/* Lokasi */}
              <div>
                <label className={LBL}>Lokasi Barang <span className="text-red-500">*</span></label>
                <input type="text" placeholder="Contoh: Lantai 2, Ruang Produksi A"
                  value={form.lokasi} onChange={e => set('lokasi', e.target.value)}
                  className={errs.lokasi ? INP_ERR : INP} />
              </div>

              {/* Deskripsi */}
              <div>
                <label className={LBL}>Deskripsi Kerusakan <span className="text-red-500">*</span></label>
                <textarea rows={4} placeholder="Jelaskan secara detail kerusakan yang terjadi..."
                  value={form.deskripsi} onChange={e => set('deskripsi', e.target.value)}
                  className={(errs.deskripsi ? INP_ERR : INP) + ' resize-none'} />
              </div>

              {/* Catatan Admin */}
              <div>
                <label className={LBL}>
                  Catatan Admin
                  <span className="ml-1.5 text-[10px] text-[#1E3A8A] font-normal">(Muncul di dashboard user)</span>
                </label>
                <textarea rows={3} placeholder="Tulis feedback atau update perbaikan untuk user..."
                  value={form.catatan} onChange={e => set('catatan', e.target.value)}
                  className={INP + ' resize-none'} />
              </div>

              {/* ── DUAL PHOTO SECTION ───────────────────��─────────────── */}
              <div className="pt-1">
                <div className="flex items-center gap-2 mb-3">
                  <ImagePlus className="w-4 h-4 text-slate-400" />
                  <span className="text-[12px] font-semibold text-slate-600">Dokumentasi Foto</span>
                  <div className="flex-1 h-px bg-slate-100" />
                </div>

                {/* Responsive: 1 column on mobile, 2 on sm+ */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Slot 1 — Before (Bukti Kerusakan) */}
                  <PhotoSlot
                    label="Foto Bukti Kerusakan"
                    sublabel="Gunakan foto dari user atau ambil foto baru saat barang diterima."
                    icon={<Camera className="w-5 h-5" />}
                    value={form.fotoBefore}
                    onChange={v => set('fotoBefore', v)}
                    onClear={() => set('fotoBefore', '')}
                    accentColor="text-[#1E3A8A]"
                  />

                  {/* Slot 2 — After (Bukti Penyelesaian) */}
                  <PhotoSlot
                    label={
                      <span className="flex items-center gap-1.5">
                        Foto Bukti Penyelesaian
                        {isSelesai ? (
                          <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-green-100 text-green-700 uppercase tracking-wide">Selesai</span>
                        ) : (
                          <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-slate-100 text-slate-400 uppercase tracking-wide">Opsional</span>
                        )}
                      </span> as any
                    }
                    sublabel="Unggah foto barang setelah berhasil diperbaiki / diselesaikan."
                    icon={<Wrench className="w-5 h-5" />}
                    value={form.fotoAfter}
                    onChange={v => set('fotoAfter', v)}
                    onClear={() => set('fotoAfter', '')}
                    accentColor={isSelesai ? 'text-green-600' : 'text-slate-400'}
                  />
                </div>

                {/* Before / After visual hint */}
                {(form.fotoBefore || form.fotoAfter) && (
                  <p className="mt-2 text-[10px] text-slate-400 text-center">
                    Kedua foto ini akan ditampilkan berdampingan di halaman cek status user (berdasarkan NPK).
                  </p>
                )}
              </div>
            </div>

            {/* Right: Timeline */}
            <div className="border border-slate-200 rounded-lg p-4 bg-slate-50/40 h-fit lg:sticky lg:top-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-[12px] font-semibold text-slate-700">Status & Timeline</h3>
                <select value={form.status} onChange={e => handleStatus(e.target.value as Complaint['status'])}
                  className={`text-[11px] font-semibold px-2 py-1 rounded border outline-none cursor-pointer ${statusBadge}`}>
                  <option value="belum-diproses">Belum Diproses</option>
                  <option value="sedang-diproses">Sedang Diproses</option>
                  <option value="selesai">Selesai</option>
                </select>
              </div>

              {/* Vertical timeline */}
              <div className="relative">
                <div className="absolute left-[7px] top-2 bottom-2 w-px bg-slate-200" />

                {/* Lapor */}
                <TimelineRow
                  label="Lapor"
                  active={true}
                  color="bg-[#1E3A8A]"
                  labelColor="text-[#1E3A8A]"
                  timestamp={fmtDateTime(form.tanggalLapor, form.jamLapor)}
                  date={form.tanggalLapor}
                  time={form.jamLapor}
                  onDateChange={v => set('tanggalLapor', v)}
                  onTimeChange={v => set('jamLapor', v)}
                />

                {/* Proses */}
                <TimelineRow
                  label="Proses"
                  active={isProses}
                  color="bg-[#1E3A8A]"
                  labelColor="text-[#1E3A8A]"
                  timestamp={isProses ? fmtDateTime(form.tanggalProses, form.jamProses) : ''}
                  date={form.tanggalProses}
                  time={form.jamProses}
                  onDateChange={v => set('tanggalProses', v)}
                  onTimeChange={v => set('jamProses', v)}
                  disabled={!isProses}
                />

                {/* Selesai */}
                <TimelineRow
                  label="Selesai"
                  active={isSelesai}
                  color="bg-green-500"
                  labelColor="text-green-600"
                  timestamp={isSelesai ? fmtDateTime(form.tanggalSelesai, form.jamSelesai) : ''}
                  date={form.tanggalSelesai}
                  time={form.jamSelesai}
                  onDateChange={v => set('tanggalSelesai', v)}
                  onTimeChange={v => set('jamSelesai', v)}
                  disabled={!isSelesai}
                  isLast
                />
              </div>
            </div>
          </div>

          {/* ── STICKY FOOTER ────────────────────────────────────────── */}
          <div className="fixed bottom-0 left-0 lg:left-64 right-0 z-50 bg-white border-t border-slate-200 px-4 sm:px-6 py-3">
            <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-2">
              <p className="text-[11px] text-slate-400 hidden sm:block truncate">
                {isEdit ? `Mengedit: ${complaint?.noUrut}` : `Preview No. Urut: ${noUrut}`}
              </p>
              <div className="flex gap-2 w-full sm:w-auto">
                <button type="button" onClick={onCancel}
                  className="flex-1 sm:flex-none px-5 py-2 text-[13px] font-medium text-slate-600 border border-slate-300 rounded hover:bg-slate-50 transition-colors">
                  Batal
                </button>
                <button type="submit"
                  className="flex-1 sm:flex-none px-6 py-2 text-[13px] font-semibold text-white bg-[#1E3A8A] rounded hover:bg-blue-900 transition-colors">
                  {isEdit ? 'Simpan Perubahan' : 'Simpan Pengaduan'}
                </button>
              </div>
            </div>
          </div>

        </form>
      </div>
    </div>
  );
}

// ── Timeline Row sub-component ───────────────────────────────────────────────
interface TimelineRowProps {
  label: string;
  active: boolean;
  color: string;
  labelColor: string;
  timestamp: string;
  date: string;
  time: string;
  onDateChange: (v: string) => void;
  onTimeChange: (v: string) => void;
  disabled?: boolean;
  isLast?: boolean;
}

function TimelineRow({ label, active, color, labelColor, timestamp, date, time, onDateChange, onTimeChange, disabled, isLast }: TimelineRowProps) {
  return (
    <div className={`relative flex gap-3 ${isLast ? '' : 'mb-5'} transition-opacity ${active ? 'opacity-100' : 'opacity-35'}`}>
      <div className={`relative z-10 mt-0.5 w-3.5 h-3.5 rounded-full shrink-0 flex items-center justify-center ring-2 ring-white transition-colors ${active ? color : 'bg-slate-200'}`}>
        {active && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
      </div>
      <div className="flex-1 min-w-0">
        <p className={`text-[11px] font-semibold uppercase tracking-wide ${active ? labelColor : 'text-slate-400'}`}>{label}</p>
        {timestamp && <p className="text-[10px] text-slate-500 mt-0.5">{timestamp}</p>}
        {active && (
          <div className="mt-1.5 space-y-1">
            <input type="date" value={date} onChange={e => onDateChange(e.target.value)} disabled={disabled}
              className="w-full px-2 py-1 text-[11px] rounded border border-slate-300 outline-none focus:border-[#1E3A8A] bg-white disabled:bg-slate-50 disabled:cursor-not-allowed" />
            <input type="time" value={time} onChange={e => onTimeChange(e.target.value)} disabled={disabled}
              className="w-full px-2 py-1 text-[11px] rounded border border-slate-300 outline-none focus:border-[#1E3A8A] bg-white disabled:bg-slate-50 disabled:cursor-not-allowed" />
          </div>
        )}
      </div>
    </div>
  );
}