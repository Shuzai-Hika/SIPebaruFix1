import { useState } from 'react';
import { useAuth } from './AuthContext';
import Sidebar from './Sidebar';
import Header from './Header';
import { User, Camera, CheckCircle, AlertCircle } from 'lucide-react';

type Page = 'user-dashboard' | 'admin-dashboard' | 'petugas-dashboard';

interface ProfilUserProps {
  onNavigate: (page: Page) => void;
}

export default function ProfilUser({ onNavigate }: ProfilUserProps) {
  const { user, updateUser } = useAuth();
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    nik: user?.nik || '',
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [photo, setPhoto] = useState(user?.photo || '');
  const [preview, setPreview] = useState(user?.photo || '');
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setPhoto(result);
        setPreview(result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess(false);

    // Validate password change if attempted
    if (formData.newPassword) {
      if (formData.newPassword !== formData.confirmPassword) {
        setError('Password baru dan konfirmasi password tidak cocok');
        return;
      }
      if (formData.newPassword.length < 6) {
        setError('Password minimal 6 karakter');
        return;
      }
    }

    if (!user) return;

    // Update user data
    updateUser(user.id, {
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      nik: formData.nik || undefined,
      photo: photo
    });

    setSuccess(true);
    setTimeout(() => {
      setSuccess(false);
    }, 3000);
  };

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const getBackPage = (): Page => {
    if (user?.role === 'masyarakat') return 'user-dashboard';
    if (user?.role === 'petugas') return 'petugas-dashboard';
    return 'admin-dashboard';
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar 
        role={user?.role || 'masyarakat'} 
        currentPage="profil-user" 
        onNavigate={onNavigate} 
      />
      
      <div className="flex-1">
        <Header onNavigate={onNavigate} />
        
        <main className="p-6">
          <div className="max-w-4xl mx-auto">
            {success && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6 flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <p className="text-green-800">Profil berhasil diperbarui!</p>
              </div>
            )}

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6 flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                <p className="text-red-800">{error}</p>
              </div>
            )}

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
              <h2 className="text-gray-900 mb-8">Profil Pengguna</h2>

              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Photo Upload */}
                <div className="flex flex-col items-center">
                  <div className="relative">
                    {preview ? (
                      <img
                        src={preview}
                        alt="Profile"
                        className="w-32 h-32 rounded-full object-cover"
                      />
                    ) : (
                      <div className="w-32 h-32 rounded-full bg-green-600 text-white flex items-center justify-center text-3xl">
                        {getInitials(user?.name || 'U')}
                      </div>
                    )}
                    <label
                      htmlFor="photo-upload"
                      className="absolute bottom-0 right-0 bg-green-600 text-white p-2 rounded-full cursor-pointer hover:bg-green-700 shadow-lg"
                    >
                      <Camera className="w-5 h-5" />
                      <input
                        id="photo-upload"
                        type="file"
                        accept="image/*"
                        onChange={handlePhotoChange}
                        className="hidden"
                      />
                    </label>
                  </div>
                  <p className="text-gray-500 mt-3">Klik ikon kamera untuk mengubah foto</p>
                </div>

                {/* User Info */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-gray-700 mb-2">
                      Nama Lengkap
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>

                  <div>
                    <label htmlFor="nik" className="block text-gray-700 mb-2">
                      NIK <span className="text-gray-500">(Opsional)</span>
                    </label>
                    <input
                      id="nik"
                      name="nik"
                      type="text"
                      maxLength={16}
                      value={formData.nik}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-gray-700 mb-2">
                      Nomor HP
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-gray-700 mb-2">
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>
                </div>

                {/* Change Password */}
                <div className="pt-6 border-t border-gray-200">
                  <h3 className="text-gray-900 mb-4">Ubah Password</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <label htmlFor="currentPassword" className="block text-gray-700 mb-2">
                        Password Saat Ini
                      </label>
                      <input
                        id="currentPassword"
                        name="currentPassword"
                        type="password"
                        value={formData.currentPassword}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                      />
                    </div>

                    <div>
                      <label htmlFor="newPassword" className="block text-gray-700 mb-2">
                        Password Baru
                      </label>
                      <input
                        id="newPassword"
                        name="newPassword"
                        type="password"
                        value={formData.newPassword}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                      />
                    </div>

                    <div>
                      <label htmlFor="confirmPassword" className="block text-gray-700 mb-2">
                        Konfirmasi Password Baru
                      </label>
                      <input
                        id="confirmPassword"
                        name="confirmPassword"
                        type="password"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                      />
                    </div>
                  </div>
                  <p className="text-gray-500 mt-2">
                    * Biarkan kosong jika tidak ingin mengubah password
                  </p>
                </div>

                {/* Submit Button */}
                <div className="flex gap-4 pt-4">
                  <button
                    type="submit"
                    className="flex-1 bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition-colors"
                  >
                    Simpan Perubahan
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate(getBackPage())}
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
