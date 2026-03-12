import { useState } from 'react';
import { Plus, Search, Edit2, Trash2, X, UserCircle } from 'lucide-react';
import type { User, UnitKerja } from '../App';

interface AdminUsersProps {
  users: User[];
  units: UnitKerja[];
  onAddUser: (user: Omit<User, 'id'>) => void;
  onUpdateUser: (id: string, data: Partial<User>) => void;
  onDeleteUser: (id: string) => void;
}

export default function AdminUsers({ users, units, onAddUser, onUpdateUser, onDeleteUser }: AdminUsersProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  const filteredUsers = users.filter(user => 
    user.nama.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.npk.includes(searchTerm)
  );

  const handleDelete = (id: string, nama: string) => {
    if (window.confirm(`Apakah Anda yakin ingin menghapus user "${nama}"?`)) {
      onDeleteUser(id);
    }
  };

  return (
    <div className="p-6 lg:p-8 max-w-[1400px] mx-auto">
      {/* Top Section */}
      <div className="mb-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Data User</h2>
            <p className="text-gray-500 mt-1">Kelola data pengguna aplikasi dan hak akses</p>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center justify-center gap-2 bg-[#1E3A8A] text-white px-5 py-2.5 rounded-xl hover:bg-blue-900 transition-colors shadow-sm font-medium"
          >
            <Plus className="w-5 h-5" />
            Tambah User
          </button>
        </div>

        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Cari nama atau NPK..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-700 text-sm bg-white"
          />
        </div>
      </div>

      {/* Tabel Data */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="px-6 py-4 font-semibold text-gray-700 text-sm w-[80px]">No</th>
                <th className="px-6 py-4 font-semibold text-gray-700 text-sm">Nama User</th>
                <th className="px-6 py-4 font-semibold text-gray-700 text-sm">NPK</th>
                <th className="px-6 py-4 font-semibold text-gray-700 text-sm">Unit Kerja</th>
                <th className="px-6 py-4 font-semibold text-gray-700 text-sm">Role</th>
                <th className="px-6 py-4 font-semibold text-gray-700 text-sm">Status</th>
                <th className="px-6 py-4 font-semibold text-gray-700 text-sm text-center w-[120px]">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredUsers.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-gray-500">
                    Tidak ada data user yang ditemukan.
                  </td>
                </tr>
              ) : (
                filteredUsers.map((u, index) => (
                  <tr key={u.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 text-gray-600 text-sm">{index + 1}</td>
                    <td className="px-6 py-4 font-medium text-gray-900 text-sm flex items-center gap-3">
                      <div className="bg-blue-50 p-2 rounded-full text-blue-700">
                        <UserCircle className="w-5 h-5" />
                      </div>
                      {u.nama}
                    </td>
                    <td className="px-6 py-4 text-gray-600 text-sm">{u.npk}</td>
                    <td className="px-6 py-4 text-gray-600 text-sm">{u.unitKerja}</td>
                    <td className="px-6 py-4">
                      {u.role === 'admin' ? (
                        <span className="inline-flex px-2.5 py-1 rounded-md bg-purple-100 text-purple-800 text-xs font-semibold uppercase tracking-wider">Admin</span>
                      ) : (
                        <span className="inline-flex px-2.5 py-1 rounded-md bg-gray-100 text-gray-800 text-xs font-semibold uppercase tracking-wider">User</span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      {u.status === 'aktif' ? (
                        <span className="inline-flex items-center px-3 py-1 rounded-full bg-green-100/80 text-green-800 text-sm font-medium">Aktif</span>
                      ) : (
                        <span className="inline-flex items-center px-3 py-1 rounded-full bg-red-100/80 text-red-800 text-sm font-medium">Nonaktif</span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() => {
                            setSelectedUser(u);
                            setShowEditModal(true);
                          }}
                          className="p-2 bg-blue-50 text-blue-700 hover:bg-blue-100 rounded-lg transition-colors"
                          title="Edit"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(u.id, u.nama)}
                          className="p-2 bg-red-50 text-red-700 hover:bg-red-100 rounded-lg transition-colors"
                          title="Hapus"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modals */}
      <UserModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onSave={(data) => {
          onAddUser(data as Omit<User, 'id'>);
          setShowAddModal(false);
        }}
        units={units}
        title="Tambah User"
      />

      {selectedUser && (
        <UserModal
          isOpen={showEditModal}
          onClose={() => {
            setShowEditModal(false);
            setSelectedUser(null);
          }}
          onSave={(data) => {
            onUpdateUser(selectedUser.id, data);
            setShowEditModal(false);
            setSelectedUser(null);
          }}
          units={units}
          initialData={selectedUser}
          title="Edit User"
        />
      )}
    </div>
  );
}

// Reusable Modal Component
function UserModal({
  isOpen,
  onClose,
  onSave,
  title,
  units,
  initialData,
}: {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: any) => void;
  title: string;
  units: UnitKerja[];
  initialData?: User;
}) {
  const [formData, setFormData] = useState({
    nama: initialData?.nama || '',
    npk: initialData?.npk || '',
    unitKerja: initialData?.unitKerja || units[0]?.nama || '',
    role: initialData?.role || 'user',
    status: initialData?.status || 'aktif',
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50 backdrop-blur-sm overflow-y-auto">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg my-8 flex flex-col overflow-hidden">
        <div className="bg-[#1E3A8A] px-6 py-4 flex items-center justify-between shrink-0">
          <h3 className="text-white font-semibold text-lg">{title}</h3>
          <button onClick={onClose} className="text-blue-100 hover:text-white transition-colors p-1 rounded-full hover:bg-white/10">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto">
          <div className="p-6 space-y-5">
            <div className="grid grid-cols-2 gap-5">
              <div className="col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Nama Lengkap *</label>
                <input
                  type="text"
                  required
                  value={formData.nama}
                  onChange={(e) => setFormData({ ...formData, nama: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-700 text-sm"
                  placeholder="Masukkan nama lengkap"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">NPK *</label>
                <input
                  type="text"
                  required
                  value={formData.npk}
                  onChange={(e) => setFormData({ ...formData, npk: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-700 text-sm"
                  placeholder="Masukkan NPK"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Unit Kerja *</label>
                <select
                  value={formData.unitKerja}
                  onChange={(e) => setFormData({ ...formData, unitKerja: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-700 text-sm"
                >
                  {units.map((unit) => (
                    <option key={unit.id} value={unit.nama}>{unit.nama}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Role *</label>
                <select
                  value={formData.role}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value as 'admin' | 'user' })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-700 text-sm"
                >
                  <option value="user">User</option>
                  <option value="admin">Admin</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Status *</label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value as 'aktif' | 'nonaktif' })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-700 text-sm"
                >
                  <option value="aktif">Aktif</option>
                  <option value="nonaktif">Nonaktif</option>
                </select>
              </div>
            </div>
          </div>

          <div className="p-6 bg-gray-50 border-t border-gray-100 flex justify-end gap-3 shrink-0">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2.5 bg-white border border-gray-300 text-gray-700 font-semibold rounded-xl hover:bg-gray-50 transition-colors text-sm"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 bg-[#1E3A8A] text-white font-semibold rounded-xl hover:bg-blue-900 transition-colors text-sm shadow-sm"
            >
              Simpan Data
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}