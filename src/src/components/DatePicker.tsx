import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { usePopper } from 'react-popper';
import { ChevronUp, ChevronDown, Calendar as CalendarIcon } from 'lucide-react';

const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const shortMonthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const daysOfWeek = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

const isSameDay = (d1: Date | null, d2: Date | null) => {
  if (!d1 || !d2) return false;
  return d1.getFullYear() === d2.getFullYear() && 
    d1.getMonth() === d2.getMonth() && 
    d1.getDate() === d2.getDate();
};

const isToday = (d: Date) => isSameDay(d, new Date());

export function DatePicker({ value, onChange, placeholder = "Select date", className = "" }: { value: Date | null, onChange: (d: Date | null) => void, placeholder?: string, className?: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const [referenceElement, setReferenceElement] = useState<HTMLDivElement | null>(null);
  const [popperElement, setPopperElement] = useState<HTMLDivElement | null>(null);
  
  const { styles, attributes } = usePopper(referenceElement, popperElement, {
    placement: 'bottom-start',
    modifiers: [
      { name: 'offset', options: { offset: [0, 8] } },
      { name: 'preventOverflow', options: { padding: 8 } }
    ],
  });

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        popperElement && !popperElement.contains(event.target as Node) &&
        referenceElement && !referenceElement.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [popperElement, referenceElement]);

  return (
    <div className={`relative w-full ${className}`}>
      <div 
        ref={setReferenceElement} 
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between px-3 py-2 bg-white border border-gray-300 rounded-md cursor-pointer hover:border-blue-500 focus-within:ring-2 focus-within:ring-blue-100 transition-all w-full min-w-[140px] shadow-sm h-[40px]"
      >
        <span className={`text-sm ${value ? "text-gray-900 font-medium" : "text-gray-500"}`}>
          {value ? `${value.getDate()} ${shortMonthNames[value.getMonth()]} ${value.getFullYear()}` : placeholder}
        </span>
        <CalendarIcon size={16} className="text-gray-400" />
      </div>

      {isOpen && typeof document !== 'undefined' && createPortal(
        <div
          ref={setPopperElement}
          style={{...styles.popper, zIndex: 9999}}
          {...attributes.popper}
        >
          <DatePickerDropdown 
            selectedDate={value} 
            onChange={(date) => { onChange(date); setIsOpen(false); }} 
            onClear={() => { onChange(null); setIsOpen(false); }}
          />
        </div>,
        document.body
      )}
    </div>
  );
}

const ScrollbarStyle = () => (
  <style>{`
    .dp-scrollbar::-webkit-scrollbar {
      width: 4px;
    }
    .dp-scrollbar::-webkit-scrollbar-track {
      background: transparent;
    }
    .dp-scrollbar::-webkit-scrollbar-thumb {
      background-color: #4B5563;
      border-radius: 10px;
    }
    .dp-scrollbar::-webkit-scrollbar-thumb:hover {
      background-color: #6B7280;
    }
  `}</style>
);

function DatePickerDropdown({ selectedDate, onChange, onClear }: { selectedDate: Date | null, onChange: (d: Date) => void, onClear: () => void }) {
  const [view, setView] = useState<'calendar' | 'selection'>('calendar');
  const [currentDate, setCurrentDate] = useState(selectedDate || new Date());
  const yearListRef = useRef<HTMLDivElement>(null);
  
  const currentYear = currentDate.getFullYear();
  const currentMonth = currentDate.getMonth();

  // Generate 40 years range: 20 years before and 20 years after current
  const years = Array.from({length: 40}, (_, i) => new Date().getFullYear() - 20 + i);

  useEffect(() => {
    if (view === 'selection' && yearListRef.current) {
      const activeEl = yearListRef.current.querySelector('.active-year');
      if (activeEl) {
        activeEl.scrollIntoView({ block: 'center', behavior: 'smooth' });
      }
    }
  }, [view]);

  const nextMonth = () => setCurrentDate(new Date(currentYear, currentMonth + 1, 1));
  const prevMonth = () => setCurrentDate(new Date(currentYear, currentMonth - 1, 1));

  const generateDays = () => {
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    const firstDay = new Date(currentYear, currentMonth, 1).getDay();
    const days = [];
    
    // Previous month filler days
    const prevMonthDays = new Date(currentYear, currentMonth, 0).getDate();
    for (let i = firstDay - 1; i >= 0; i--) {
      days.push({
        date: new Date(currentYear, currentMonth - 1, prevMonthDays - i),
        isCurrentMonth: false
      });
    }
    
    // Current month days
    for (let i = 1; i <= daysInMonth; i++) {
      days.push({
        date: new Date(currentYear, currentMonth, i),
        isCurrentMonth: true
      });
    }
    
    // Next month filler days (to fill 6 rows of 7 days = 42 cells)
    const remaining = 42 - days.length;
    for (let i = 1; i <= remaining; i++) {
      days.push({
        date: new Date(currentYear, currentMonth + 1, i),
        isCurrentMonth: false
      });
    }
    return days;
  };

  return (
    <div className="w-[320px] bg-[#2D2D2D] text-white rounded-[10px] p-4 shadow-2xl font-sans border border-gray-700 animate-in fade-in zoom-in-95 duration-200">
      <ScrollbarStyle />
      {view === 'calendar' ? (
        <>
          {/* Calendar Header */}
          <div className="flex justify-between items-center mb-4">
            <button 
              onClick={() => setView('selection')}
              className="flex items-center space-x-1 hover:bg-gray-700/60 px-2 py-1.5 rounded-md transition-colors group"
            >
              <span className="font-semibold text-[15px]">{monthNames[currentMonth]} {currentYear}</span>
              <ChevronDown size={16} className="text-gray-400 group-hover:text-white transition-colors" />
            </button>
            <div className="flex space-x-1">
              <button onClick={prevMonth} className="p-1.5 hover:bg-gray-700/60 rounded-md transition-colors text-gray-300 hover:text-white">
                <ChevronUp size={18} />
              </button>
              <button onClick={nextMonth} className="p-1.5 hover:bg-gray-700/60 rounded-md transition-colors text-gray-300 hover:text-white">
                <ChevronDown size={18} />
              </button>
            </div>
          </div>
          
          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-y-1 gap-x-1 text-center mb-2">
            {daysOfWeek.map(d => (
              <div key={d} className="text-gray-400 font-medium text-xs py-2">{d}</div>
            ))}
            {generateDays().map((day, i) => {
              const selected = isSameDay(day.date, selectedDate);
              const today = isToday(day.date);
              return (
                <button 
                  key={i}
                  onClick={() => onChange(day.date)}
                  className={`py-2 text-[13px] rounded-[8px] transition-all relative ${
                    selected ? 'bg-blue-500 text-white font-medium shadow-md' :
                    !day.isCurrentMonth ? 'text-gray-500 hover:bg-gray-800' :
                    today ? 'text-blue-400 font-bold hover:bg-gray-700/60' :
                    'text-gray-200 hover:bg-gray-700/60'
                  }`}
                >
                  {day.date.getDate()}
                  {today && !selected && (
                    <span className="absolute bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-blue-400 rounded-full"></span>
                  )}
                </button>
              );
            })}
          </div>
          
          {/* Calendar Footer */}
          <div className="flex justify-between items-center mt-3 pt-3 border-t border-gray-700/50">
            <button onClick={onClear} className="text-[13px] text-gray-400 hover:text-white px-2 py-1 rounded transition-colors hover:bg-gray-800">Clear</button>
            <button onClick={() => onChange(new Date())} className="text-[13px] text-blue-400 hover:text-blue-300 px-2 py-1 rounded font-medium transition-colors hover:bg-blue-900/30">Today</button>
          </div>
        </>
      ) : (
        /* Selection View (Years & Months) */
        <div className="flex h-[290px] -mx-4 -my-4 rounded-[10px] overflow-hidden bg-[#2D2D2D]">
          {/* Years List (Left Column) */}
          <div ref={yearListRef} className="w-[110px] overflow-y-auto border-r border-gray-700/80 bg-[#252525] dp-scrollbar">
            {years.map(y => (
              <button 
                key={y}
                className={`w-full py-3.5 text-[13px] text-center border-b border-gray-700/30 transition-all ${
                  currentYear === y ? 'active-year bg-blue-500 text-white font-semibold shadow-inner' : 'text-gray-400 hover:bg-gray-700/50 hover:text-gray-200'
                }`}
                onClick={() => setCurrentDate(new Date(y, currentMonth, 1))}
              >
                {y}
              </button>
            ))}
          </div>
          {/* Months Grid (Right Column) */}
          <div className="flex-1 p-4 flex flex-col justify-center bg-[#2D2D2D]">
            <div className="text-[13px] font-semibold text-gray-400 mb-4 pl-1 uppercase tracking-wider">{currentYear}</div>
            <div className="grid grid-cols-3 gap-2">
              {shortMonthNames.map((m, i) => (
                <button
                  key={m}
                  className={`py-2.5 text-[13px] rounded-[8px] transition-all ${
                    currentMonth === i ? 'bg-blue-500 text-white font-medium shadow-md' : 'text-gray-300 hover:bg-gray-700/60'
                  }`}
                  onClick={() => {
                    setCurrentDate(new Date(currentYear, i, 1));
                    setView('calendar'); // Auto switch back to calendar view
                  }}
                >
                  {m}
                </button>
              ))}
            </div>
            
            <button 
              onClick={() => setView('calendar')}
              className="mt-6 text-[13px] text-gray-400 hover:text-white transition-colors text-center w-full py-2 bg-gray-800/50 hover:bg-gray-700/50 rounded-[8px]"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
