import { useState } from 'react';
import { useAuth } from './AuthContext';
import Sidebar from './Sidebar';
import Header from './Header';
import { ArrowLeft, Send, Upload, X, CheckCircle, AlertCircle } from 'lucide-react';

type Page = 'petugas-dashboard' | 'data-pengaduan' | 'profil-user';

interface TanggapanPetugasProps {
  pengaduanId: string;
  onNavigate: (page: Page) => void;
}

export default function TanggapanPetugas({ pengaduanId, onNavigate }: TanggapanPetugasProps) {
  const { user, pengaduanList, addTanggapan, updatePengaduanStatus } = useAuth();
  const [tanggapan, setTanggapan] = useState('');
  const [foto, setFoto] = useState('');
  const [preview, setPreview] = useState('');
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const pengaduan = pengaduanList.find(p => p.id === pengaduanId);

  if (!pengaduan) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-gray-900 mb-4">Pengaduan tidak ditemukan</h2>
          <button
            onClick={() => onNavigate(user?.role === 'petugas' ? 'petugas-dashboard' : 'data-pengaduan')}
            className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
          >
            Kembali
          </button>
        </div>
      </div>
    );
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        setError('Ukuran file maksimal 2MB');
        return;
      }
      
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setFoto(result);
        setPreview(result);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = () => {
    setFoto('');
    setPreview('');
  };

  const handleSubmit = () => {
    if (!tanggapan.trim()) {
      setError('Tanggapan harus diisi');
      return;
    }

    addTanggapan(pengaduanId, tanggapan, foto);
    
    // Update status to diproses if still diverifikasi
    if (pengaduan.status === 'diverifikasi') {
      updatePengaduanStatus(pengaduanId, 'diproses');
    }

    setSuccess(true);
    setTanggapan('');
    setFoto('');
    setPreview('');
    
    setTimeout(() => {
      setSuccess(false);
    }, 3000);
  };

  const handleSelesaikan = () => {
    if (!window.confirm('Apakah Anda yakin ingin menandai pengaduan ini sebagai selesai?')) {
      return;
    }

    updatePengaduanStatus(pengaduanId, 'selesai');
    addTanggapan(pengaduanId, 'Pengaduan telah selesai ditangani. Terima kasih atas laporannya.', foto);
    
    setSuccess(true);
    setTimeout(() => {
      onNavigate(user?.role === 'petugas' ? 'petugas-dashboard' : 'data-pengaduan');
    }, 2000);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar 
        role={user?.role || 'petugas'} 
        currentPage="data-pengaduan" 
        onNavigate={onNavigate} 
      />
      
      <div className="flex-1">
        <Header onNavigate={onNavigate} />
        
        <main className="p-6">
          <div className="max-w-5xl mx-auto">
            <button
              onClick={() => onNavigate(user?.role === 'petugas' ? 'petugas-dashboard' : 'data-pengaduan')}
              className="flex items-center gap-2 text-gray-700 hover:text-gray-900 mb-6"
            >
              <ArrowLeft className="w-5 h-5" />
              Kembali
            </button>

            {success && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6 flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <p className="text-green-800">Tanggapan berhasil dikirim!</p>
              </div>
            )}

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6 flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                <p className="text-red-800">{error}</p>
              </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Detail Laporan */}
              <div className="lg:col-span-2 space-y-6">
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <h2 className="text-gray-900 mb-6">Detail Laporan</h2>

                  <div className="space-y-4 mb-6">
                    <div>
                      <p className="text-gray-600 mb-1">Judul:</p>
                      <p className="text-gray-900">{pengaduan.judul}</p>
                    </div>
                    <div>
                      <p className="text-gray-600 mb-1">Pelapor:</p>
                      <p className="text-gray-900">{pengaduan.userName}</p>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-gray-600 mb-1">Kategori:</p>
                        <p className="text-gray-900">{pengaduan.kategori}</p>
                      </div>
                      <div>
                        <p className="text-gray-600 mb-1">Tanggal:</p>
                        <p className="text-gray-900">{formatDate(pengaduan.tanggalDibuat)}</p>
                      </div>
                    </div>
                    <div>
                      <p className="text-gray-600 mb-1">Lokasi:</p>
                      <p className="text-gray-900">{pengaduan.lokasi}</p>
                    </div>
                    <div>
                      <p className="text-gray-600 mb-1">Isi Laporan:</p>
                      <p className="text-gray-900 whitespace-pre-wrap">{pengaduan.isi}</p>
                    </div>
                  </div>

                  {pengaduan.foto && (
                    <div>
                      <p className="text-gray-600 mb-2">Foto:</p>
                      <img
                        src={pengaduan.foto}
                        alt="Foto pengaduan"
                        className="w-full rounded-lg shadow-md"
                      />
                    </div>
                  )}
                </div>

                {/* Form Tanggapan */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <h3 className="text-gray-900 mb-4">Input Tanggapan</h3>

                  <div className="space-y-4">
                    <div>
                      <label htmlFor="tanggapan" className="block text-gray-700 mb-2">
                        Tanggapan / Update
                      </label>
                      <textarea
                        id="tanggapan"
                        value={tanggapan}
                        onChange={(e) => setTanggapan(e.target.value)}
                        rows={5}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                        placeholder="Tulis tanggapan atau update penanganan..."
                      />
                    </div>

                    <div>
                      <label className="block text-gray-700 mb-2">
                        Upload Foto Bukti Penanganan <span className="text-gray-500">(Opsional)</span>
                      </label>
                      
                      {!preview ? (
                        <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-green-500 transition-colors">
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleFileChange}
                            className="hidden"
                            id="foto-upload"
                          />
                          <label
                            htmlFor="foto-upload"
                            className="cursor-pointer flex flex-col items-center"
                          >
                            <Upload className="w-10 h-10 text-gray-400 mb-2" />
                            <p className="text-gray-700">Klik untuk upload foto</p>
                            <p className="text-gray-500 mt-1">PNG, JPG hingga 2MB</p>
                          </label>
                        </div>
                      ) : (
                        <div className="relative">
                          <img
                            src={preview}
                            alt="Preview"
                            className="w-full h-64 object-cover rounded-lg"
                          />
                          <button
                            type="button"
                            onClick={removeImage}
                            className="absolute top-2 right-2 bg-red-600 text-white p-2 rounded-full hover:bg-red-700"
                          >
                            <X className="w-5 h-5" />
                          </button>
                        </div>
                      )}
                    </div>

                    <button
                      onClick={handleSubmit}
                      className="w-full flex items-center justify-center gap-2 bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition-colors"
                    >
                      <Send className="w-5 h-5" />
                      Kirim Tanggapan
                    </button>
                  </div>
                </div>
              </div>

              {/* Sidebar Actions */}
              <div className="space-y-6">
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <h3 className="text-gray-900 mb-4">Status</h3>
                  <div className={`p-4 rounded-lg text-center ${
                    pengaduan.status === 'diverifikasi' ? 'bg-purple-100 text-purple-800' :
                    pengaduan.status === 'diproses' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-green-100 text-green-800'
                  }`}>
                    {pengaduan.status === 'diverifikasi' ? 'Diverifikasi' :
                     pengaduan.status === 'diproses' ? 'Diproses' : 'Selesai'}
                  </div>
                </div>

                {pengaduan.status !== 'selesai' && (
                  <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                    <h3 className="text-gray-900 mb-4">Aksi</h3>
                    <button
                      onClick={handleSelesaikan}
                      className="w-full flex items-center justify-center gap-2 bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition-colors"
                    >
                      <CheckCircle className="w-5 h-5" />
                      Tandai sebagai Selesai
                    </button>
                  </div>
                )}

                <div className="bg-blue-50 rounded-xl border border-blue-200 p-6">
                  <h3 className="text-blue-900 mb-3">Catatan</h3>
                  <div className="space-y-2 text-blue-800">
                    <p>• Berikan tanggapan yang jelas dan informatif</p>
                    <p>• Upload foto bukti jika memungkinkan</p>
                    <p>• Tandai selesai setelah masalah tertangani</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
