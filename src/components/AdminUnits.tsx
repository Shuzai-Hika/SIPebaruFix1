import { useState } from 'react';
import { Plus, Search, Edit2, Trash2, X, Building2 } from 'lucide-react';
import type { UnitKerja } from '../App';

interface AdminUnitsProps {
  units: UnitKerja[];
  onAddUnit: (unit: Omit<UnitKerja, 'id'>) => void;
  onUpdateUnit: (id: string, data: Partial<UnitKerja>) => void;
  onDeleteUnit: (id: string) => void;
}

export default function AdminUnits({ units, onAddUnit, onUpdateUnit, onDeleteUnit }: AdminUnitsProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedUnit, setSelectedUnit] = useState<UnitKerja | null>(null);

  const filteredUnits = units.filter(unit => 
    unit.nama.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDelete = (id: string, nama: string) => {
    if (window.confirm(`Apakah Anda yakin ingin menghapus unit kerja "${nama}"?`)) {
      onDeleteUnit(id);
    }
  };

  return (
    <div className="p-6 lg:p-8 max-w-[1400px] mx-auto">
      {/* Top Section */}
      <div className="mb-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Data Unit Kerja</h2>
            <p className="text-gray-500 mt-1">Kelola daftar unit kerja yang dapat memilih pengaduan</p>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center justify-center gap-2 bg-[#1E3A8A] text-white px-5 py-2.5 rounded-xl hover:bg-blue-900 transition-colors shadow-sm font-medium"
          >
            <Plus className="w-5 h-5" />
            Tambah Unit Kerja
          </button>
        </div>

        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Cari nama unit..."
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
                <th className="px-6 py-4 font-semibold text-gray-700 text-sm">Nama Unit Kerja</th>
                <th className="px-6 py-4 font-semibold text-gray-700 text-sm">Status</th>
                <th className="px-6 py-4 font-semibold text-gray-700 text-sm text-center w-[150px]">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredUnits.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-6 py-12 text-center text-gray-500">
                    Tidak ada data unit kerja yang ditemukan.
                  </td>
                </tr>
              ) : (
                filteredUnits.map((unit, index) => (
                  <tr key={unit.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 text-gray-600 text-sm">{index + 1}</td>
                    <td className="px-6 py-4 font-medium text-gray-900 text-sm flex items-center gap-3">
                      <div className="bg-blue-50 p-2 rounded-lg text-blue-700">
                        <Building2 className="w-4 h-4" />
                      </div>
                      {unit.nama}
                    </td>
                    <td className="px-6 py-4">
                      {unit.status === 'aktif' ? (
                        <span className="inline-flex items-center px-3 py-1 rounded-full bg-green-100/80 text-green-800 text-sm font-medium">Aktif</span>
                      ) : (
                        <span className="inline-flex items-center px-3 py-1 rounded-full bg-red-100/80 text-red-800 text-sm font-medium">Nonaktif</span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() => {
                            setSelectedUnit(unit);
                            setShowEditModal(true);
                          }}
                          className="p-2 bg-blue-50 text-blue-700 hover:bg-blue-100 rounded-lg transition-colors"
                          title="Edit"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(unit.id, unit.nama)}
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
      <UnitModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onSave={(data) => {
          onAddUnit(data as Omit<UnitKerja, 'id'>);
          setShowAddModal(false);
        }}
        title="Tambah Unit Kerja"
      />

      {selectedUnit && (
        <UnitModal
          isOpen={showEditModal}
          onClose={() => {
            setShowEditModal(false);
            setSelectedUnit(null);
          }}
          onSave={(data) => {
            onUpdateUnit(selectedUnit.id, data);
            setShowEditModal(false);
            setSelectedUnit(null);
          }}
          initialData={selectedUnit}
          title="Edit Unit Kerja"
        />
      )}
    </div>
  );
}

// Reusable Modal Component
function UnitModal({
  isOpen,
  onClose,
  onSave,
  title,
  initialData,
}: {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: any) => void;
  title: string;
  initialData?: UnitKerja;
}) {
  const [formData, setFormData] = useState({
    nama: initialData?.nama || '',
    status: initialData?.status || 'aktif',
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col">
        <div className="bg-[#1E3A8A] px-6 py-4 flex items-center justify-between shrink-0">
          <h3 className="text-white font-semibold text-lg">{title}</h3>
          <button onClick={onClose} className="text-blue-100 hover:text-white transition-colors p-1 rounded-full hover:bg-white/10">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex-1">
          <div className="p-6 space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Nama Unit Kerja *</label>
              <input
                type="text"
                required
                value={formData.nama}
                onChange={(e) => setFormData({ ...formData, nama: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-700 text-sm"
                placeholder="Contoh: Produksi, IT, HRD..."
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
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

          <div className="p-6 bg-gray-50 border-t border-gray-100 flex justify-end gap-3">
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