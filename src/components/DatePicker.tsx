import { useState, useRef, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, CalendarDays, X, ChevronDown } from 'lucide-react';

// ── constants ─────────────────────────────────────────────────────────────────
const DAYS_SHORT   = ['Min','Sen','Sel','Rab','Kam','Jum','Sab'];
const MONTHS_LONG  = ['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
const MONTHS_SHORT = ['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'];

const AZURE   = '#4A9EFF';
const CHARCOAL = '#2D2D2D';
const DIM     = '#8A8A8A';
const DIVIDER = 'rgba(255,255,255,0.08)';

// ── helpers ───────────────────────────────────────────────────────────────────
function parseYMD(val: string): Date | null {
  if (!val || !/^\d{4}-\d{2}-\d{2}$/.test(val)) return null;
  const [y, m, d] = val.split('-').map(Number);
  return new Date(y, m - 1, d);
}
function toYMD(d: Date) {
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
}
function displayDate(val: string) {
  const d = parseYMD(val);
  if (!d) return '';
  return `${String(d.getDate()).padStart(2,'0')} ${MONTHS_LONG[d.getMonth()]} ${d.getFullYear()}`;
}
function buildGrid(year: number, month: number) {
  const first = new Date(year, month, 1).getDay();
  const total = new Date(year, month + 1, 0).getDate();
  const cells: (number | null)[] = Array(first).fill(null);
  for (let i = 1; i <= total; i++) cells.push(i);
  while (cells.length % 7) cells.push(null);
  return cells;
}
/** Generate a range of years centred around `center`, total `count` */
function buildYearList(center: number, count = 15): number[] {
  const half = Math.floor(count / 2);
  const start = center - half;
  return Array.from({ length: count }, (_, i) => start + i);
}

// ── types ─────────────────────────────────────────────────────────────────────
type View = 'day' | 'quick'; // quick = month+year side-by-side picker
interface PopupPos { top: number; left: number; width: number; }

interface DatePickerProps {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  label?: string;
  clearable?: boolean;
  minDate?: string;
  maxDate?: string;
  rangeStart?: string;
  rangeEnd?: string;
  className?: string;
}

// ── component ─────────────────────────────────────────────────────────────────
export default function DatePicker({
  value, onChange, placeholder = 'Pilih tanggal', label,
  clearable = true, minDate, maxDate, rangeStart, rangeEnd, className = '',
}: DatePickerProps) {
  const today   = new Date();
  const initial = parseYMD(value) ?? today;

  const [open, setOpen]   = useState(false);
  const [view, setView]   = useState<View>('day');
  const [cur,  setCur]    = useState({ year: initial.getFullYear(), month: initial.getMonth() });
  // quick-picker draft state – only committed when a month cell is clicked
  const [qYear, setQYear] = useState(cur.year);
  const [pos,   setPos]   = useState<PopupPos>({ top: 0, left: 0, width: 300 });

  const triggerRef = useRef<HTMLDivElement>(null);
  const popupRef   = useRef<HTMLDivElement>(null);
  const yearListRef = useRef<HTMLDivElement>(null);

  // ── position ────────────────────────────────────────────────────────────────
  const computePos = useCallback(() => {
    if (!triggerRef.current) return;
    const rect  = triggerRef.current.getBoundingClientRect();
    const vw    = window.innerWidth;
    const pw    = Math.min(308, vw - 16);
    const ph    = 400;

    let left = rect.left + window.scrollX;
    if (left + pw > vw + window.scrollX - 8) left = vw + window.scrollX - pw - 8;
    if (left < 8) left = 8;
    if (vw < 480) left = (vw - pw) / 2 + window.scrollX;

    const spaceBelow = window.innerHeight - rect.bottom;
    const top = spaceBelow < ph + 8 && rect.top > ph + 8
      ? rect.top  + window.scrollY - ph - 6
      : rect.bottom + window.scrollY + 6;

    setPos({ top, left, width: pw });
  }, []);

  const handleOpen = () => {
    const d = parseYMD(value);
    if (d) { setCur({ year: d.getFullYear(), month: d.getMonth() }); setQYear(d.getFullYear()); }
    else    { setQYear(cur.year); }
    setView('day');
    computePos();
    setOpen(true);
  };

  // scroll selected year into centre of year list when quick view opens
  useEffect(() => {
    if (view === 'quick' && yearListRef.current) {
      const el = yearListRef.current.querySelector('[data-selected="true"]') as HTMLElement | null;
      if (el) el.scrollIntoView({ block: 'center', behavior: 'smooth' });
    }
  }, [view]);

  useEffect(() => {
    if (!open) return;
    const fn = () => computePos();
    window.addEventListener('resize', fn);
    window.addEventListener('scroll', fn, true);
    return () => { window.removeEventListener('resize', fn); window.removeEventListener('scroll', fn, true); };
  }, [open, computePos]);

  useEffect(() => {
    if (!open) return;
    const fn = (e: MouseEvent) => {
      if (
        triggerRef.current && !triggerRef.current.contains(e.target as Node) &&
        popupRef.current   && !popupRef.current.contains(e.target as Node)
      ) setOpen(false);
    };
    document.addEventListener('mousedown', fn);
    return () => document.removeEventListener('mousedown', fn);
  }, [open]);

  useEffect(() => {
    const d = parseYMD(value);
    if (d) { setCur({ year: d.getFullYear(), month: d.getMonth() }); setQYear(d.getFullYear()); }
  }, [value]);

  // ── day-grid helpers ─────────────────────────────────────────────────────────
  const grid  = buildGrid(cur.year, cur.month);
  const selD  = parseYMD(value);
  const rsD   = parseYMD(rangeStart ?? '');
  const reD   = parseYMD(rangeEnd   ?? '');
  const minD  = parseYMD(minDate    ?? '');
  const maxD  = parseYMD(maxDate    ?? '');

  const isDisabled  = (d: Date) => !!(( minD && d < minD) || (maxD && d > maxD));
  const isSelected  = (d: Date) => !!(selD && toYMD(d) === toYMD(selD));
  const isToday     = (d: Date) =>    toYMD(d) === toYMD(today);
  const isInRange   = (d: Date) => !!(rsD && reD && d > rsD && d < reD);
  const isRangeEdge = (d: Date) => !!((rsD && toYMD(d) === toYMD(rsD)) || (reD && toYMD(d) === toYMD(reD)));

  const prevMonth = () => setCur(p => p.month === 0 ? { year: p.year-1, month: 11 } : { ...p, month: p.month-1 });
  const nextMonth = () => setCur(p => p.month === 11 ? { year: p.year+1, month: 0  } : { ...p, month: p.month+1 });

  const handleDay = (day: number) => {
    const d = new Date(cur.year, cur.month, day);
    if (isDisabled(d)) return;
    onChange(toYMD(d));
    setOpen(false);
  };

  // quick picker: clicking a month commits year + month → back to day view
  const handleQuickMonth = (monthIdx: number) => {
    setCur({ year: qYear, month: monthIdx });
    setView('day');
  };

  const yearList = buildYearList(qYear, 21);

  // ── popup JSX ────────────────────────────────────────────────────────────────
  const popup = open ? createPortal(
    <div
      ref={popupRef}
      style={{ position: 'absolute', top: pos.top, left: pos.left, width: pos.width, zIndex: 9999, backgroundColor: CHARCOAL }}
      className="rounded-xl shadow-2xl overflow-hidden select-none"
      onMouseDown={e => e.stopPropagation()}
    >

      {/* ════════════════════ DAY VIEW ════════════════════════════════════ */}
      {view === 'day' && (
        <>
          {/* Header — click label → Quick Picker */}
          <div className="flex items-center justify-between px-4 pt-3.5 pb-2.5">
            <button
              type="button"
              onClick={() => { setQYear(cur.year); setView('quick'); }}
              className="flex items-center gap-1.5 group"
            >
              <span className="text-[15px] font-semibold text-white group-hover:opacity-75 transition-opacity">
                {MONTHS_LONG[cur.month]} {cur.year}
              </span>
              <ChevronDown className="w-3.5 h-3.5 text-white/50 group-hover:text-white/80 transition-colors" />
            </button>
            <div className="flex items-center gap-0.5">
              <button type="button" onClick={prevMonth}
                className="p-1.5 rounded-lg hover:bg-white/10 text-white/60 hover:text-white transition-colors">
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button type="button" onClick={nextMonth}
                className="p-1.5 rounded-lg hover:bg-white/10 text-white/60 hover:text-white transition-colors">
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Day name row */}
          <div className="grid grid-cols-7 px-3 pb-1">
            {DAYS_SHORT.map(d => (
              <div key={d} className="text-center text-[11px] font-semibold py-1" style={{ color: DIM }}>{d}</div>
            ))}
          </div>

          {/* Day cells */}
          <div className="grid grid-cols-7 px-3 pb-2 gap-y-0.5">
            {grid.map((day, idx) => {
              if (day === null) return <div key={idx} className="h-8" />;
              const d    = new Date(cur.year, cur.month, day);
              const sel  = isSelected(d);
              const tod  = isToday(d);
              const dis  = isDisabled(d);
              const rng  = isInRange(d);
              const edge = isRangeEdge(d);

              let bg = 'transparent';
              let fg = dis ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.88)';
              let extra = '';

              if (sel || edge)        { bg = AZURE;             fg = '#fff'; }
              else if (rng)           { bg = `${AZURE}26`;      fg = '#fff'; extra = 'rounded-none'; }
              else if (!dis)          { extra = 'hover:bg-white/10'; }

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={dis}
                  onClick={() => handleDay(day)}
                  style={{ backgroundColor: bg, color: fg }}
                  className={[
                    'relative h-8 w-full flex items-center justify-center rounded-lg text-[13px] font-medium transition-all',
                    dis ? 'cursor-not-allowed' : 'cursor-pointer',
                    extra,
                    tod && !sel ? 'ring-1 ring-white/30 ring-inset' : '',
                  ].join(' ')}
                >
                  {day}
                  {tod && !sel && (
                    <span className="absolute bottom-[3px] left-1/2 -translate-x-1/2 w-[3px] h-[3px] rounded-full bg-white/50" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between px-4 py-2.5" style={{ borderTop: `1px solid ${DIVIDER}` }}>
            {clearable && value ? (
              <button type="button" onClick={() => { onChange(''); setOpen(false); }}
                className="text-[12px] font-medium hover:opacity-70 transition-opacity"
                style={{ color: AZURE }}>
                Clear
              </button>
            ) : <span />}
            <button type="button" onClick={() => { onChange(toYMD(today)); setOpen(false); }}
              className="text-[12px] font-medium hover:opacity-70 transition-opacity"
              style={{ color: AZURE }}>
              Today
            </button>
          </div>
        </>
      )}

      {/* ════════════════ QUICK PICKER VIEW (Month grid + Year scroll) ════ */}
      {view === 'quick' && (
        <>
          {/* Header */}
          <div className="flex items-center justify-between px-4 pt-3.5 pb-2.5">
            <button
              type="button"
              onClick={() => setView('day')}
              className="flex items-center gap-1.5 group"
            >
              <ChevronLeft className="w-4 h-4 text-white/50 group-hover:text-white/80 transition-colors" />
              <span className="text-[14px] font-semibold text-white group-hover:opacity-75 transition-opacity">
                Pilih Bulan & Tahun
              </span>
            </button>
          </div>

          {/* Divider */}
          <div style={{ height: 1, background: DIVIDER, margin: '0 16px 12px' }} />

          {/* Two-column layout: Month grid (left) + Year scroller (right) */}
          <div className="flex gap-0 px-3 pb-1" style={{ minHeight: 200 }}>

            {/* Month grid 4×3 */}
            <div className="flex-1 grid grid-cols-4 gap-1 content-start pr-2" style={{ borderRight: `1px solid ${DIVIDER}` }}>
              <div className="col-span-4 text-[10px] font-semibold mb-1 px-1" style={{ color: DIM, letterSpacing: '0.08em' }}>
                BULAN
              </div>
              {MONTHS_SHORT.map((m, i) => {
                const isActive = i === cur.month && qYear === cur.year;
                return (
                  <button
                    key={m}
                    type="button"
                    onClick={() => handleQuickMonth(i)}
                    style={isActive ? { backgroundColor: AZURE, color: '#fff' } : {}}
                    className={[
                      'py-2 rounded-lg text-[12px] font-medium transition-colors text-center',
                      isActive ? '' : 'text-white/80 hover:bg-white/10',
                    ].join(' ')}
                  >
                    {m}
                  </button>
                );
              })}
            </div>

            {/* Year scroller */}
            <div className="pl-2 flex flex-col" style={{ width: 74 }}>
              <div className="text-[10px] font-semibold mb-1 px-1" style={{ color: DIM, letterSpacing: '0.08em' }}>
                TAHUN
              </div>
              <div
                ref={yearListRef}
                className="flex-1 overflow-y-auto space-y-0.5 pr-1"
                style={{ maxHeight: 196, scrollbarWidth: 'thin', scrollbarColor: 'rgba(255,255,255,0.15) transparent' }}
              >
                {yearList.map(y => {
                  const isActive = y === qYear;
                  return (
                    <button
                      key={y}
                      type="button"
                      data-selected={isActive ? 'true' : 'false'}
                      onClick={() => setQYear(y)}
                      style={isActive ? { backgroundColor: AZURE, color: '#fff' } : {}}
                      className={[
                        'w-full py-1.5 rounded-lg text-[13px] font-medium transition-colors text-center block',
                        isActive ? '' : 'text-white/75 hover:bg-white/10',
                      ].join(' ')}
                    >
                      {y}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Hint */}
          <p className="text-center text-[10px] pb-3 pt-2" style={{ color: DIM }}>
            Pilih bulan untuk konfirmasi
          </p>
        </>
      )}
    </div>,
    document.body,
  ) : null;

  // ── trigger ────────────────────────────────────────────────────────────────
  return (
    <div className={`relative ${className}`}>
      {label && (
        <label className="block text-[11px] font-medium text-gray-500 mb-1.5 uppercase tracking-wide">
          {label}
        </label>
      )}
      <div
        ref={triggerRef}
        onClick={handleOpen}
        className={[
          'relative flex items-center gap-2 w-full px-3 py-2 border rounded-lg cursor-pointer select-none transition-colors bg-white',
          open ? 'border-[#1E3A8A] ring-2 ring-[#1E3A8A]/20' : 'border-gray-300 hover:border-gray-400',
        ].join(' ')}
      >
        <CalendarDays className={`w-3.5 h-3.5 shrink-0 transition-colors ${value ? 'text-[#1E3A8A]' : 'text-gray-400'}`} />
        <span className={`flex-1 text-[13px] truncate ${value ? 'text-gray-800' : 'text-gray-400'}`}>
          {value ? displayDate(value) : placeholder}
        </span>
        {clearable && value && (
          <button
            type="button"
            onClick={e => { e.stopPropagation(); onChange(''); }}
            className="p-0.5 rounded hover:bg-gray-100 text-gray-400 hover:text-gray-600"
          >
            <X className="w-3 h-3" />
          </button>
        )}
      </div>
      {popup}
    </div>
  );
}
