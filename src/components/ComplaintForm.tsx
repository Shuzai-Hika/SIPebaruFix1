import { useState, useRef, useEffect } from 'react';
import { ArrowLeft, Upload, X, CheckCircle, User as UserIcon, LogOut, FileEdit, Search, ChevronDown } from 'lucide-react';
import type { User, UnitKerja, Complaint } from '../App';

type Page = 'user-home' | 'user-form';

interface ComplaintFormProps {
  user: User;
  units: UnitKerja[];
  onSubmit: (complaint: Omit<Complaint, 'id' | 'kode' | 'noUrut' | 'status'>) => { kode: string; noUrut: string };
  onNavigate: (page: Page) => void;
  onLogout: () => void;
}

export default function ComplaintForm({ user, units, onSubmit, onNavigate, onLogout }: ComplaintFormProps) {
  const [namaItem, setNamaItem] = useState('');
  const [jumlahUnit, setJumlahUnit] = useState<number | ''>(1);
  const [lokasi, setLokasi] = useState('');
  const [deskripsi, setDeskripsi] = useState('');
  const [foto, setFoto] = useState<string | undefined>();
  const [previewUrl, setPreviewUrl] = useState<string | undefined>();
  const [showSuccess, setShowSuccess] = useState(false);
  const [submittedData, setSubmittedData] = useState<{ kode: string; noUrut: string } | null>(null);

  // Unit Kerja Dropdown state
  const [selectedUnit, setSelectedUnit] = useState(user.unitKerja);
  const [isUnitDropdownOpen, setIsUnitDropdownOpen] = useState(false);
  const [unitSearch, setUnitSearch] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);

  const now = new Date();
  const tanggalLapor = now.toISOString().split('T')[0];
  const jamLapor = now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsUnitDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setFoto(result);
        setPreviewUrl(result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemovePhoto = () => {
    setFoto(undefined);
    setPreviewUrl(undefined);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const result = onSubmit({
      npk: user.npk,
      nama: user.nama,
      unitKerja: selectedUnit,
      namaItem,
      jumlahUnit: typeof jumlahUnit === 'number' ? jumlahUnit : 1,
      lokasi,
      deskripsi,
      foto,
      tanggalLapor,
      jamLapor,
    });

    setSubmittedData(result);
    setShowSuccess(true);
  };

  const handleCloseSuccess = () => {
    setShowSuccess(false);
    setSubmittedData(null);
    onNavigate('user-home');
  };

  const filteredUnits = units.filter(u => u.nama.toLowerCase().includes(unitSearch.toLowerCase()));

  return (
    <div className="min-h-screen bg-[#F8F9FA] flex flex-col">
      {/* Header Topbar */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-blue-700 to-blue-900 p-2 rounded-xl">
              <FileEdit className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">SIPebaru</span>
          </div>
          <div className="flex items-center gap-6">
            <p className="text-gray-700 hidden sm:block">Halo, <span className="font-semibold text-gray-900">{user.nama}</span></p>
            <div className="flex items-center gap-3">
              <div className="bg-blue-100 p-2 rounded-full hidden sm:block">
                <UserIcon className="w-5 h-5 text-blue-700" />
              </div>
              <button onClick={onLogout} className="text-gray-600 hover:text-red-600 hover:bg-red-50 transition-colors p-2 rounded-xl flex items-center gap-2 font-medium">
                <LogOut className="w-5 h-5" />
                <span className="hidden sm:block">Keluar</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-5xl mx-auto w-full px-8 py-10">
        <button
          onClick={() => onNavigate('user-home')}
          className="flex items-center gap-2 text-blue-700 hover:text-blue-800 mb-6 transition-colors font-medium"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Kembali ke Dashboard</span>
        </button>

        <div className="bg-[#FFFFFF] rounded-2xl shadow-sm border border-gray-200 p-10">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Form Pengajuan Pengaduan</h2>

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Section 1: Auto-filled Fields */}
            <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-5">Informasi Pelapor</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Tanggal & Jam Lapor</label>
                  <p className="text-gray-900 font-medium">{tanggalLapor} - {jamLapor}</p>
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Nama Pemohon</label>
                  <p className="text-gray-900 font-medium">{user.nama}</p>
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">NPK</label>
                  <p className="text-gray-900 font-medium">{user.npk}</p>
                </div>
                <div ref={dropdownRef} className="relative">
                  <label className="block text-sm text-gray-500 mb-1">Unit Kerja <span className="text-red-500">*</span></label>
                  <div 
                    onClick={() => setIsUnitDropdownOpen(!isUnitDropdownOpen)}
                    className="w-full px-4 py-2 bg-white border border-gray-300 rounded-xl cursor-pointer flex justify-between items-center"
                  >
                    <span className="text-gray-900">{selectedUnit}</span>
                    <ChevronDown className="w-4 h-4 text-gray-500" />
                  </div>
                  
                  {isUnitDropdownOpen && (
                    <div className="absolute z-20 w-full mt-1 bg-white border border-gray-200 rounded-xl shadow-lg max-h-60 flex flex-col">
                      <div className="p-2 border-b border-gray-100 relative">
                        <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input
                          type="text"
                          className="w-full pl-9 pr-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-blue-500"
                          placeholder="Cari Unit Kerja..."
                          value={unitSearch}
                          onChange={(e) => setUnitSearch(e.target.value)}
                          onClick={(e) => e.stopPropagation()}
                        />
                      </div>
                      <div className="overflow-y-auto p-1">
                        {filteredUnits.length > 0 ? (
                          filteredUnits.map(unit => (
                            <div 
                              key={unit.id}
                              className="px-3 py-2 hover:bg-blue-50 rounded-lg cursor-pointer text-gray-700 hover:text-blue-700"
                              onClick={() => {
                                setSelectedUnit(unit.nama);
                                setIsUnitDropdownOpen(false);
                                setUnitSearch('');
                              }}
                            >
                              {unit.nama}
                            </div>
                          ))
                        ) : (
                          <div className="px-3 py-4 text-center text-sm text-gray-500">Unit tidak ditemukan</div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Section 2: User Input Fields */}
            <div className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="namaItem" className="block font-medium text-gray-700 mb-2">
                    Nama Item <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="namaItem"
                    type="text"
                    value={namaItem}
                    onChange={(e) => setNamaItem(e.target.value)}
                    className="w-full px-4 py-3 bg-white border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-700 transition-all"
                    placeholder="Contoh: Komputer, Mesin Cutting"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="jumlahUnit" className="block font-medium text-gray-700 mb-2">
                    Jumlah Unit <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="jumlahUnit"
                    type="number"
                    min="1"
                    value={jumlahUnit}
                    onChange={(e) => setJumlahUnit(e.target.value === '' ? '' : parseInt(e.target.value))}
                    className="w-full px-4 py-3 bg-white border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-700 transition-all"
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="lokasi" className="block font-medium text-gray-700 mb-2">
                  Lokasi <span className="text-red-500">*</span>
                </label>
                <input
                  id="lokasi"
                  type="text"
                  value={lokasi}
                  onChange={(e) => setLokasi(e.target.value)}
                  className="w-full px-4 py-3 bg-white border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-700 transition-all"
                  placeholder="Contoh: Lantai Produksi A"
                  required
                />
              </div>

              <div>
                <label htmlFor="deskripsi" className="block font-medium text-gray-700 mb-2">
                  Deskripsi Kerusakan <span className="text-red-500">*</span>
                </label>
                <textarea
                  id="deskripsi"
                  value={deskripsi}
                  onChange={(e) => setDeskripsi(e.target.value)}
                  rows={4}
                  className="w-full px-4 py-3 bg-white border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-700 transition-all resize-none"
                  placeholder="Jelaskan detail kerusakan barang dengan lengkap..."
                  required
                />
              </div>

              <div>
                <label className="block font-medium text-gray-700 mb-2">
                  Upload Foto Bukti (Opsional)
                </label>
                
                {previewUrl ? (
                  <div className="relative inline-block">
                    <img
                      src={previewUrl}
                      alt="Preview"
                      className="w-full max-w-md h-64 object-cover rounded-xl border border-gray-200 shadow-sm"
                    />
                    <button
                      type="button"
                      onClick={handleRemovePhoto}
                      className="absolute top-3 right-3 bg-white text-red-500 hover:text-white hover:bg-red-500 border border-gray-200 p-2 rounded-full transition-colors shadow-md"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                ) : (
                  <label className="flex flex-col items-center justify-center w-full max-w-md h-48 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer hover:bg-blue-50 hover:border-blue-300 transition-all">
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                      <div className="bg-blue-100 p-3 rounded-full mb-3">
                        <Upload className="w-8 h-8 text-blue-600" />
                      </div>
                      <p className="text-gray-700 font-medium mb-1">Klik untuk upload foto</p>
                      <p className="text-gray-500 text-sm">PNG, JPG (Max. 5MB)</p>
                    </div>
                    <input
                      type="file"
                      className="hidden"
                      accept="image/*"
                      onChange={handleFileChange}
                    />
                  </label>
                )}
              </div>
            </div>

            <div className="flex justify-end gap-4 pt-6 border-t border-gray-100">
              <button
                type="button"
                onClick={() => onNavigate('user-home')}
                className="px-8 py-3 bg-white border border-gray-300 text-gray-700 font-semibold rounded-xl hover:bg-gray-50 transition-colors"
              >
                Batal
              </button>
              <button
                type="submit"
                className="px-8 py-3 bg-[#1E3A8A] text-white font-semibold rounded-xl hover:bg-blue-900 transition-colors shadow-md"
              >
                Ajukan Pengaduan
              </button>
            </div>
          </form>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white py-6 border-t border-gray-200 mt-auto">
        <div className="max-w-7xl mx-auto px-8 flex items-center justify-center gap-2">
          <FileEdit className="w-4 h-4 text-gray-400" />
          <p className="text-gray-500 text-sm">
            © 2026 SIPebaru - Sistem Informasi Pengaduan Barang Rusak. All rights reserved.
          </p>
        </div>
      </footer>

      {/* Success Modal */}
      {showSuccess && submittedData && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden">
            {/* Modal Header */}
            <div className="bg-[#1E3A8A] px-6 py-4 flex items-center justify-between">
              <h3 className="text-white font-semibold text-lg">Berhasil</h3>
              <button 
                onClick={handleCloseSuccess}
                className="text-blue-100 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            {/* Modal Body */}
            <div className="p-8 flex flex-col items-center text-center">
              <div className="bg-green-100 p-4 rounded-full mb-5">
                <CheckCircle className="w-12 h-12 text-green-600" />
              </div>
              <p className="text-gray-800 text-lg mb-6">
                Pengaduan Anda telah berhasil diajukan.
              </p>
              
              <div className="w-full bg-gray-50 rounded-xl p-5 mb-8 border border-gray-200">
                <p className="text-gray-500 text-sm mb-1">Nomor Urut Pengaduan</p>
                <p className="text-xl font-bold text-gray-900 tracking-wide">{submittedData.noUrut}</p>
                <p className="text-gray-500 text-sm mt-3 mb-1">Kode Laporan</p>
                <p className="text-lg font-semibold text-gray-900">{submittedData.kode}</p>
              </div>

              {/* Modal Footer */}
              <button
                onClick={handleCloseSuccess}
                className="w-full bg-gray-100 text-gray-800 font-semibold py-3 rounded-xl hover:bg-gray-200 transition-colors"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}