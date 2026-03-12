import { useState } from 'react';
import { useAuth } from './AuthContext';
import Sidebar from './Sidebar';
import Header from './Header';
import { Upload, X, AlertCircle, CheckCircle } from 'lucide-react';

type Page = 'user-dashboard' | 'profil-user';

interface FormPengaduanProps {
  onNavigate: (page: Page) => void;
}

export default function FormPengaduan({ onNavigate }: FormPengaduanProps) {
  const { createPengaduan } = useAuth();
  const [formData, setFormData] = useState({
    judul: '',
    isi: '',
    lokasi: '',
    kategori: 'Infrastruktur',
    foto: ''
  });
  const [preview, setPreview] = useState<string>('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const categories = [
    'Infrastruktur',
    'Kebersihan',
    'Keamanan',
    'Air Bersih',
    'Listrik',
    'Lainnya'
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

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
        setFormData({ ...formData, foto: result });
        setPreview(result);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = () => {
    setFormData({ ...formData, foto: '' });
    setPreview('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess(false);

    if (!formData.judul || !formData.isi || !formData.lokasi) {
      setError('Judul, isi laporan, dan lokasi harus diisi');
      return;
    }

    createPengaduan({
      judul: formData.judul,
      isi: formData.isi,
      lokasi: formData.lokasi,
      kategori: formData.kategori,
      foto: formData.foto
    });

    setSuccess(true);
    setTimeout(() => {
      onNavigate('user-dashboard');
    }, 2000);
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar role="masyarakat" currentPage="form-pengaduan" onNavigate={onNavigate} />
      
      <div className="flex-1">
        <Header onNavigate={onNavigate} />
        
        <main className="p-6">
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
              <div className="mb-6">
                <h2 className="text-gray-900">Buat Pengaduan Baru</h2>
                <p className="text-gray-600 mt-2">
                  Sampaikan keluhan atau laporan Anda tentang fasilitas dan pelayanan publik
                </p>
              </div>

              {error && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6 flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                  <p className="text-red-800">{error}</p>
                </div>
              )}

              {success && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6 flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <p className="text-green-800">
                    Pengaduan berhasil dibuat! Mengalihkan ke dashboard...
                  </p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="judul" className="block text-gray-700 mb-2">
                    Judul Pengaduan <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="judul"
                    name="judul"
                    type="text"
                    value={formData.judul}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder="Contoh: Jalan Rusak di Kelurahan Sukamaju"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="kategori" className="block text-gray-700 mb-2">
                      Kategori <span className="text-red-600">*</span>
                    </label>
                    <select
                      id="kategori"
                      name="kategori"
                      value={formData.kategori}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    >
                      {categories.map(cat => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="lokasi" className="block text-gray-700 mb-2">
                      Lokasi Pengaduan <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="lokasi"
                      name="lokasi"
                      type="text"
                      value={formData.lokasi}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                      placeholder="Contoh: Jl. Raya Sukamaju No. 45"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="isi" className="block text-gray-700 mb-2">
                    Isi Laporan <span className="text-red-600">*</span>
                  </label>
                  <textarea
                    id="isi"
                    name="isi"
                    value={formData.isi}
                    onChange={handleChange}
                    rows={6}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder="Jelaskan kronologi atau detail masalah yang ingin dilaporkan..."
                  />
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">
                    Upload Foto <span className="text-gray-500">(Maks. 2MB)</span>
                  </label>
                  
                  {!preview ? (
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center hover:border-green-500 transition-colors">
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
                        <Upload className="w-12 h-12 text-gray-400 mb-3" />
                        <p className="text-gray-700 mb-1">Klik untuk upload foto</p>
                        <p className="text-gray-500">PNG, JPG hingga 2MB</p>
                      </label>
                    </div>
                  ) : (
                    <div className="relative">
                      <img
                        src={preview}
                        alt="Preview"
                        className="w-full h-80 object-cover rounded-lg"
                      />
                      <button
                        type="button"
                        onClick={removeImage}
                        className="absolute top-3 right-3 bg-red-600 text-white p-2 rounded-full hover:bg-red-700 shadow-lg"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>
                  )}
                </div>

                <div className="flex gap-4 pt-4">
                  <button
                    type="submit"
                    className="flex-1 bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition-colors"
                  >
                    Kirim Pengaduan
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('user-dashboard')}
                    className="px-8 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    Batal
                  </button>
                </div>
              </form>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
