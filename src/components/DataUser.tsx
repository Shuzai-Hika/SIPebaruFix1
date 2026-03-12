import { useAuth } from './AuthContext';
import Sidebar from './Sidebar';
import Header from './Header';
import { Users, Trash2, AlertCircle } from 'lucide-react';

type Page = 'admin-dashboard' | 'profil-user';

interface DataUserProps {
  onNavigate: (page: Page) => void;
}

export default function DataUser({ onNavigate }: DataUserProps) {
  const { users, deleteUser } = useAuth();

  const handleDelete = (userId: string, userName: string) => {
    if (window.confirm(`Apakah Anda yakin ingin menghapus user ${userName}?`)) {
      deleteUser(userId);
    }
  };

  const getRoleBadge = (role: string) => {
    const styles = {
      admin: 'bg-purple-100 text-purple-800',
      petugas: 'bg-blue-100 text-blue-800',
      masyarakat: 'bg-gray-100 text-gray-800'
    };
    const labels = {
      admin: 'Admin',
      petugas: 'Petugas',
      masyarakat: 'Masyarakat'
    };
    return (
      <span className={`px-3 py-1 rounded-full ${styles[role as keyof typeof styles]}`}>
        {labels[role as keyof typeof labels]}
      </span>
    );
  };

  const stats = {
    total: users.length,
    admin: users.filter(u => u.role === 'admin').length,
    petugas: users.filter(u => u.role === 'petugas').length,
    masyarakat: users.filter(u => u.role === 'masyarakat').length,
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar role="admin" currentPage="data-user" onNavigate={onNavigate} />
      
      <div className="flex-1">
        <Header onNavigate={onNavigate} />
        
        <main className="p-6">
          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 mb-1">Total User</p>
                  <p className="text-gray-900">{stats.total}</p>
                </div>
                <div className="bg-green-100 p-4 rounded-xl">
                  <Users className="w-8 h-8 text-green-600" />
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 mb-1">Admin</p>
                  <p className="text-gray-900">{stats.admin}</p>
                </div>
                <div className="bg-purple-100 p-4 rounded-xl">
                  <Users className="w-8 h-8 text-purple-600" />
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 mb-1">Petugas</p>
                  <p className="text-gray-900">{stats.petugas}</p>
                </div>
                <div className="bg-blue-100 p-4 rounded-xl">
                  <Users className="w-8 h-8 text-blue-600" />
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 mb-1">Masyarakat</p>
                  <p className="text-gray-900">{stats.masyarakat}</p>
                </div>
                <div className="bg-gray-100 p-4 rounded-xl">
                  <Users className="w-8 h-8 text-gray-600" />
                </div>
              </div>
            </div>
          </div>

          {/* Data Table */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-gray-900">Data User</h2>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-gray-700">Nama</th>
                    <th className="px-6 py-3 text-left text-gray-700">Username</th>
                    <th className="px-6 py-3 text-left text-gray-700">Email</th>
                    <th className="px-6 py-3 text-left text-gray-700">No HP</th>
                    <th className="px-6 py-3 text-left text-gray-700">NIK</th>
                    <th className="px-6 py-3 text-left text-gray-700">Role</th>
                    <th className="px-6 py-3 text-left text-gray-700">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {users.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="px-6 py-12 text-center text-gray-500">
                        <AlertCircle className="w-12 h-12 mx-auto mb-3 text-gray-400" />
                        <p>Tidak ada data user</p>
                      </td>
                    </tr>
                  ) : (
                    users.map((u) => (
                      <tr key={u.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 text-gray-900">{u.name}</td>
                        <td className="px-6 py-4 text-gray-700">{u.username}</td>
                        <td className="px-6 py-4 text-gray-700">{u.email}</td>
                        <td className="px-6 py-4 text-gray-700">{u.phone}</td>
                        <td className="px-6 py-4 text-gray-700">{u.nik || '-'}</td>
                        <td className="px-6 py-4">{getRoleBadge(u.role)}</td>
                        <td className="px-6 py-4">
                          <button
                            onClick={() => handleDelete(u.id, u.name)}
                            className="flex items-center gap-2 text-red-600 hover:text-red-700"
                          >
                            <Trash2 className="w-4 h-4" />
                            Hapus
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Info Card */}
          <div className="mt-6 bg-blue-50 border border-blue-200 rounded-xl p-6">
            <h3 className="text-blue-900 mb-3">Informasi</h3>
            <div className="space-y-2 text-blue-800">
              <p>• User yang dihapus tidak dapat dikembalikan</p>
              <p>• Pastikan untuk backup data sebelum menghapus user</p>
              <p>• User dengan role Admin memiliki akses penuh ke sistem</p>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
