import { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { FileSpreadsheet, FileText, Search, Filter, X, RotateCcw, ChevronDown } from 'lucide-react';
import type { Complaint, UnitKerja } from '../App';
import DatePicker from './DatePicker';

interface AdminReportsProps {
  complaints: Complaint[];
  units: UnitKerja[];
}

// ── Searchable Unit Kerja Dropdown — Portal-based agar tidak terpotong ─────────
interface UnitComboboxProps {
  units: UnitKerja[];
  value: string;
  onChange: (val: string) => void;
}

function UnitCombobox({ units, value, onChange }: UnitComboboxProps) {
  const [open, setOpen]   = useState(false);
  const [query, setQuery] = useState('');
  const [dropPos, setDropPos] = useState({ top: 0, left: 0, width: 0, openUp: false });

  const btnRef   = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Hanya tampilkan unit yang statusnya aktif
  const activeUnits = units.filter(u => u.status === 'aktif');
  const filtered    = activeUnits.filter(u =>
    u.nama.toLowerCase().includes(query.toLowerCase())
  );

  const displayLabel =
    value === 'all'
      ? 'Semua Unit'
      : activeUnits.find(u => u.nama === value)?.nama ?? 'Semua Unit';

  // Hitung posisi dropdown setiap kali dibuka
  const openDropdown = () => {
    if (!btnRef.current) return;
    const rect = btnRef.current.getBoundingClientRect();
    const spaceBelow = window.innerHeight - rect.bottom;
    const dropH = 240; // estimasi tinggi dropdown
    const openUp = spaceBelow < dropH && rect.top > dropH;
    setDropPos({
      top: openUp ? rect.top - dropH - 4 : rect.bottom + 4,
      left: rect.left,
      width: rect.width,
      openUp,
    });
    setOpen(true);
  };

  // Update posisi saat scroll/resize supaya tidak melayang
  useEffect(() => {
    if (!open) return;
    const update = () => {
      if (!btnRef.current) return;
      const rect = btnRef.current.getBoundingClientRect();
      const spaceBelow = window.innerHeight - rect.bottom;
      const dropH = 240;
      const openUp = spaceBelow < dropH && rect.top > dropH;
      setDropPos({ top: openUp ? rect.top - dropH - 4 : rect.bottom + 4, left: rect.left, width: rect.width, openUp });
    };
    window.addEventListener('scroll', update, true);
    window.addEventListener('resize', update);
    return () => { window.removeEventListener('scroll', update, true); window.removeEventListener('resize', update); };
  }, [open]);

  // Tutup saat klik di luar
  useEffect(() => {
    if (!open) return;
    const fn = (e: MouseEvent) => {
      const target = e.target as Node;
      if (!btnRef.current?.contains(target) && !(document.getElementById('unit-combobox-portal')?.contains(target))) {
        setOpen(false);
        setQuery('');
      }
    };
    document.addEventListener('mousedown', fn);
    return () => document.removeEventListener('mousedown', fn);
  }, [open]);

  // Auto-focus search input
  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 30);
  }, [open]);

  const select = (val: string) => { onChange(val); setOpen(false); setQuery(''); };

  return (
    <>
      {/* Trigger button */}
      <button
        ref={btnRef}
        type="button"
        onClick={() => open ? (setOpen(false), setQuery('')) : openDropdown()}
        className="w-full flex items-center justify-between gap-2 px-3 py-[8.5px] text-[13px] border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/30 focus:border-[#1E3A8A] transition-colors"
      >
        <span className={value === 'all' ? 'text-gray-400 truncate' : 'text-gray-800 truncate'}>
          {displayLabel}
        </span>
        <ChevronDown className={`w-3.5 h-3.5 text-gray-400 shrink-0 transition-transform duration-150 ${open ? 'rotate-180' : ''}`} />
      </button>

      {/* Dropdown panel — rendered via Portal ke body agar tidak terpotong overflow */}
      {open && createPortal(
        <div
          id="unit-combobox-portal"
          style={{ position: 'fixed', top: dropPos.top, left: dropPos.left, width: dropPos.width, zIndex: 9999 }}
          className="bg-white border border-gray-200 rounded-lg shadow-2xl overflow-hidden"
        >
          {/* Search input */}
          <div className="flex items-center gap-2 px-2.5 py-2 border-b border-gray-100 bg-gray-50">
            <Search className="w-3.5 h-3.5 text-gray-400 shrink-0" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Cari unit..."
              className="w-full text-[12px] bg-transparent outline-none placeholder:text-gray-400"
            />
            {query && (
              <button type="button" onClick={() => setQuery('')} className="shrink-0 text-gray-400 hover:text-gray-600">
                <X className="w-3 h-3" />
              </button>
            )}
          </div>

          {/* Options */}
          <div className="max-h-52 overflow-y-auto overscroll-contain">
            <div
              onClick={() => select('all')}
              className={`px-3 py-2.5 text-[13px] cursor-pointer hover:bg-blue-50 transition-colors ${value === 'all' ? 'text-[#1E3A8A] font-semibold bg-blue-50/60' : 'text-gray-600'}`}
            >
              Semua Unit
            </div>
            {filtered.length > 0 ? filtered.map(u => (
              <div
                key={u.id}
                onClick={() => select(u.nama)}
                className={`px-3 py-2.5 text-[13px] cursor-pointer hover:bg-blue-50 transition-colors truncate ${value === u.nama ? 'text-[#1E3A8A] font-semibold bg-blue-50/60' : 'text-gray-700'}`}
              >
                {u.nama}
              </div>
            )) : (
              <p className="px-3 py-4 text-[12px] text-gray-400 text-center">Unit tidak ditemukan</p>
            )}
          </div>
        </div>,
        document.body
      )}
    </>
  );
}

// ── Main Component ────────────────────────────────────────────────────────────
export default function AdminReports({ complaints, units }: AdminReportsProps) {
  // Pending filter values (not yet applied)
  const [pendingStart, setPendingStart] = useState('');
  const [pendingEnd, setPendingEnd] = useState('');
  const [pendingUnit, setPendingUnit] = useState('all');
  const [pendingStatus, setPendingStatus] = useState('all');

  // Applied filter values (used to filter data)
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [selectedUnit, setSelectedUnit] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');

  // Track whether any filter is active
  const hasActiveFilter =
    startDate !== '' || endDate !== '' || selectedUnit !== 'all' || selectedStatus !== 'all';

  const handleSearch = () => {
    setStartDate(pendingStart);
    setEndDate(pendingEnd);
    setSelectedUnit(pendingUnit);
    setSelectedStatus(pendingStatus);
  };

  const handleReset = () => {
    setPendingStart('');
    setPendingEnd('');
    setPendingUnit('all');
    setPendingStatus('all');
    setStartDate('');
    setEndDate('');
    setSelectedUnit('all');
    setSelectedStatus('all');
  };

  const filteredComplaints = complaints.filter(c => {
    const matchUnit   = selectedUnit   === 'all' || c.unitKerja === selectedUnit;
    const matchStatus = selectedStatus === 'all' || c.status    === selectedStatus;
    let matchDate = true;
    if (startDate && endDate)  matchDate = c.tanggalLapor >= startDate && c.tanggalLapor <= endDate;
    else if (startDate)        matchDate = c.tanggalLapor >= startDate;
    else if (endDate)          matchDate = c.tanggalLapor <= endDate;
    return matchUnit && matchStatus && matchDate;
  });

  // Build export filename based on active filters
  const buildExportLabel = (ext: string) => {
    const parts: string[] = ['Laporan'];
    if (selectedUnit !== 'all') parts.push(selectedUnit.replace(/\s/g, '_'));
    if (startDate) parts.push(startDate);
    if (endDate && endDate !== startDate) parts.push(`sd_${endDate}`);
    if (!startDate && !endDate) {
      const year = new Date().getFullYear();
      parts.push(String(year));
    }
    return `${parts.join('_')}.${ext}`;
  };

  const handleExportExcel = () => {
    alert(`Mengekspor ${filteredComplaints.length} data ke: ${buildExportLabel('xlsx')}`);
  };

  const handleExportPDF = () => {
    alert(`Mengekspor ${filteredComplaints.length} data ke: ${buildExportLabel('pdf')}`);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'belum-diproses':
        return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-red-100 text-red-700 text-[11px] font-semibold whitespace-nowrap">Belum Diproses</span>;
      case 'sedang-diproses':
        return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-yellow-100 text-yellow-800 text-[11px] font-semibold whitespace-nowrap">Sedang Diproses</span>;
      case 'selesai':
        return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-green-100 text-green-700 text-[11px] font-semibold whitespace-nowrap">Selesai</span>;
      default: return null;
    }
  };

  return (
    <div className="p-6 lg:p-8 max-w-[1400px] mx-auto">

      {/* Page Title */}
      <div className="mb-6">
        <h2 className="text-[22px] font-bold text-gray-900">Laporan Pengaduan</h2>
        <p className="text-gray-500 text-sm mt-0.5">Cetak dan unduh data pengaduan sesuai filter yang dibutuhkan.</p>
      </div>

      {/* ── Filter Card ──────────────────────────────────────────────── */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm mb-5 overflow-hidden">

        {/* Filter header */}
        <div className="px-5 py-3.5 border-b border-gray-100 bg-gray-50 flex items-center gap-2">
          <Filter className="w-4 h-4 text-gray-400" />
          <h3 className="text-[13px] font-semibold text-gray-700">Filter Pencarian</h3>
          {hasActiveFilter && (
            <span className="ml-auto text-[11px] text-[#1E3A8A] bg-blue-50 border border-blue-100 px-2 py-0.5 rounded-full font-medium">
              Filter aktif
            </span>
          )}
        </div>

        {/* Filter fields + buttons in one row */}
        <div className="p-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_1fr_auto] gap-3 items-end">

            {/* Dari Tanggal */}
            <div>
              <DatePicker
                label="Dari Tanggal"
                value={pendingStart}
                onChange={v => setPendingStart(v)}
                placeholder="Pilih tanggal awal"
                clearable
                maxDate={pendingEnd || undefined}
              />
            </div>

            {/* Sampai Tanggal */}
            <div>
              <DatePicker
                label="Sampai Tanggal"
                value={pendingEnd}
                onChange={v => setPendingEnd(v)}
                placeholder="Pilih tanggal akhir"
                clearable
                minDate={pendingStart || undefined}
                rangeStart={pendingStart}
                rangeEnd={pendingEnd}
              />
            </div>

            {/* Unit Kerja — searchable combobox, hanya unit Aktif */}
            <div>
              <label className="block text-[11px] font-medium text-gray-500 mb-1.5 uppercase tracking-wide">Unit Kerja</label>
              <UnitCombobox
                units={units}
                value={pendingUnit}
                onChange={setPendingUnit}
              />
            </div>

            {/* Status */}
            <div>
              <label className="block text-[11px] font-medium text-gray-500 mb-1.5 uppercase tracking-wide">Status</label>
              <select value={pendingStatus} onChange={e => setPendingStatus(e.target.value)}
                className="w-full px-3 py-2 text-[13px] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/30 focus:border-[#1E3A8A] bg-white">
                <option value="all">Semua Status</option>
                <option value="belum-diproses">Belum Diproses</option>
                <option value="sedang-diproses">Sedang Diproses</option>
                <option value="selesai">Selesai</option>
              </select>
            </div>

            {/* Cari + Reset buttons */}
            <div className="flex gap-2">
              <button onClick={handleSearch}
                className="flex items-center gap-1.5 px-4 py-2 bg-[#1E3A8A] text-white text-[13px] font-semibold rounded-lg hover:bg-blue-900 transition-colors whitespace-nowrap">
                <Search className="w-3.5 h-3.5" />
                Cari
              </button>
              <button onClick={handleReset}
                className="flex items-center gap-1.5 px-4 py-2 bg-white border border-gray-300 text-gray-600 text-[13px] font-medium rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap">
                <RotateCcw className="w-3.5 h-3.5" />
                Reset
              </button>
            </div>
          </div>
        </div>

        {/* Export Row */}
        <div className="px-5 py-3.5 border-t border-gray-100 bg-gray-50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="text-[13px] text-gray-600">
              Menampilkan{' '}
              <span className="font-bold text-[#1E3A8A]">{filteredComplaints.length}</span>
              {' '}dari <span className="font-medium">{complaints.length}</span> data
            </div>
            {hasActiveFilter && (
              <span className="text-[11px] text-gray-400">
                · filter aktif diterapkan
              </span>
            )}
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
            {/* Export hint */}
            <p className="text-[11px] text-gray-400 italic hidden sm:block">
              File yang diekspor sesuai filter aktif saat ini
              {hasActiveFilter ? `: "${buildExportLabel('*')}"` : ''}
            </p>
            <div className="flex gap-2">
              <button onClick={handleExportExcel}
                className="flex items-center gap-1.5 px-4 py-2 bg-emerald-600 text-white text-[12px] font-semibold rounded-lg hover:bg-emerald-700 transition-colors shadow-sm">
                <FileSpreadsheet className="w-3.5 h-3.5" />
                Export Excel
              </button>
              <button onClick={handleExportPDF}
                className="flex items-center gap-1.5 px-4 py-2 bg-red-600 text-white text-[12px] font-semibold rounded-lg hover:bg-red-700 transition-colors shadow-sm">
                <FileText className="w-3.5 h-3.5" />
                Export PDF
              </button>
            </div>
          </div>
        </div>

        {/* Dynamic export filename indicator (when filter is active) */}
        {hasActiveFilter && (
          <div className="px-5 py-2.5 border-t border-blue-100 bg-blue-50 flex items-center gap-2">
            <FileText className="w-3.5 h-3.5 text-[#1E3A8A] shrink-0" />
            <p className="text-[11px] text-[#1E3A8A]">
              File ekspor: <span className="font-bold font-mono">{buildExportLabel('pdf')}</span> dan{' '}
              <span className="font-bold font-mono">{buildExportLabel('xlsx')}</span>
            </p>
            <button onClick={handleReset} className="ml-auto p-0.5 text-[#1E3A8A]/60 hover:text-[#1E3A8A]">
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>

      {/* ── Data Table ───────────────────────────────────────────────── */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-[#F3F4F6]">
                <th className="px-5 py-3.5 text-[11px] font-semibold text-gray-500 uppercase tracking-wide w-[44px]">No</th>
                <th className="px-5 py-3.5 text-[11px] font-semibold text-gray-500 uppercase tracking-wide min-w-[160px]">No Urut (JOR)</th>
                <th className="px-5 py-3.5 text-[11px] font-semibold text-gray-500 uppercase tracking-wide w-[110px]">Tanggal</th>
                <th className="px-5 py-3.5 text-[11px] font-semibold text-gray-500 uppercase tracking-wide w-[110px]">Unit Kerja</th>
                <th className="px-5 py-3.5 text-[11px] font-semibold text-gray-500 uppercase tracking-wide min-w-[150px]">Nama Item</th>
                <th className="px-5 py-3.5 text-[11px] font-semibold text-gray-500 uppercase tracking-wide min-w-[220px]">Keterangan</th>
                <th className="px-5 py-3.5 text-[11px] font-semibold text-gray-500 uppercase tracking-wide min-w-[120px]">Pelapor</th>
                <th className="px-5 py-3.5 text-[11px] font-semibold text-gray-500 uppercase tracking-wide w-[140px]">Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredComplaints.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-5 py-16 text-center">
                    <div className="flex flex-col items-center gap-2 text-gray-400">
                      <Search className="w-8 h-8 text-gray-300" />
                      <p className="text-[13px]">Tidak ada data yang sesuai dengan filter.</p>
                      {hasActiveFilter && (
                        <button onClick={handleReset} className="text-[12px] text-[#1E3A8A] hover:underline mt-1">
                          Reset filter
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ) : (
                filteredComplaints.map((complaint, index) => (
                  <tr
                    key={complaint.id}
                    className="border-b border-[#F3F4F6] hover:bg-blue-50/40 transition-colors align-middle"
                    style={{ height: '56px' }}
                  >
                    <td className="px-5 py-3.5 text-[13px] text-gray-400">{index + 1}</td>
                    <td className="px-5 py-3.5">
                      <span className="text-[13px] font-semibold text-[#1E3A8A] font-mono">{complaint.noUrut || '—'}</span>
                    </td>
                    <td className="px-5 py-3.5 text-[13px] text-gray-600 whitespace-nowrap">
                      {complaint.tanggalLapor.split('-').reverse().join('/')}
                    </td>
                    <td className="px-5 py-3.5 text-[13px] text-gray-700 truncate max-w-[110px]" title={complaint.unitKerja}>
                      {complaint.unitKerja}
                    </td>
                    <td className="px-5 py-3.5">
                      <span className="text-[13px] font-semibold text-gray-800 truncate block max-w-[180px]" title={complaint.namaItem}>
                        {complaint.namaItem}
                      </span>
                      <span className="text-[11px] text-gray-400">{complaint.jumlahUnit} unit · {complaint.lokasi || '—'}</span>
                    </td>
                    <td className="px-5 py-3.5 max-w-[240px]">
                      <span
                        className="block text-[13px] text-gray-600 truncate leading-snug cursor-default"
                        title={complaint.deskripsi || '—'}
                      >
                        {complaint.deskripsi || <span className="text-gray-300 italic">—</span>}
                      </span>
                    </td>
                    <td className="px-5 py-3.5">
                      <span className="text-[13px] text-gray-700 block">{complaint.nama}</span>
                      <span className="text-[11px] text-gray-400 font-mono">{complaint.npk}</span>
                    </td>
                    <td className="px-5 py-3.5">
                      {getStatusBadge(complaint.status)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {filteredComplaints.length > 0 && (
          <div className="px-5 py-3 border-t border-[#F3F4F6] bg-gray-50 flex items-center justify-between">
            <p className="text-[12px] text-gray-400">
              {filteredComplaints.length} baris data ditampilkan
            </p>
            {hasActiveFilter && (
              <p className="text-[11px] text-[#1E3A8A] italic">
                ✦ Data sesuai filter aktif
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}