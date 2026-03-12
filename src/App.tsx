import { useState, useEffect } from 'react';
import { Toaster, toast } from 'sonner@2.0.3';
import LoginPage from './components/LoginPage';
import UserHome from './components/UserHome';
import ComplaintForm from './components/ComplaintForm';
import UserComplaintStatus from './components/UserComplaintStatus';
import AdminLayout from './components/AdminLayout';
import AdminDashboard from './components/AdminDashboard';
import AdminComplaints from './components/AdminComplaints';
import AdminUnits from './components/AdminUnits';
import AdminUsers from './components/AdminUsers';
import AdminReports from './components/AdminReports';
import AdminComplaintForm from './components/AdminComplaintForm';

export interface User {
  id: string;
  npk: string;
  nama: string;
  unitKerja: string;
  role: 'admin' | 'user';
  status: 'aktif' | 'nonaktif';
}

export interface UnitKerja {
  id: string;
  nama: string;
  status: 'aktif' | 'nonaktif';
}

export interface Complaint {
  id: string;
  kode: string;
  noUrut: string;
  npk: string;
  nama: string;
  unitKerja: string;
  namaItem: string;
  jumlahUnit: number;
  lokasi: string;
  deskripsi: string;
  foto?: string;
  fotoBefore?: string;
  fotoAfter?: string;
  tanggalLapor: string;
  jamLapor: string;
  tanggalProses?: string;
  jamProses?: string;
  tanggalSelesai?: string;
  jamSelesai?: string;
  status: 'belum-diproses' | 'sedang-diproses' | 'selesai';
  catatan?: string;
}

export interface ActivityLog {
  id: string;
  tanggal: string;
  jam: string;
  aksi: string;
}

type AdminPage = 'dashboard' | 'complaints' | 'add-complaint' | 'edit-complaint' | 'units' | 'users' | 'reports';

type Page = 
  | 'login' 
  | 'user-home' 
  | 'user-form' 
  | 'user-status'
  | AdminPage;

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('login');
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [units, setUnits] = useState<UnitKerja[]>([]);
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>([]);
  const [selectedComplaintId, setSelectedComplaintId] = useState<string | null>(null);

  // Initialize data
  useEffect(() => {
    const savedUser = localStorage.getItem('currentUser');
    const savedUsers = localStorage.getItem('users');
    const savedUnits = localStorage.getItem('units');
    const savedComplaints = localStorage.getItem('complaints');
    const savedLogs = localStorage.getItem('activityLogs');

    if (savedUser) {
      const user = JSON.parse(savedUser);
      setCurrentUser(user);
      setCurrentPage(user.role === 'admin' ? 'dashboard' : 'user-home');
    }

    if (savedUsers) {
      setUsers(JSON.parse(savedUsers));
    } else {
      const initialUsers: User[] = [
        { id: '1', npk: '100001', nama: 'Admin System', unitKerja: 'IT', role: 'admin', status: 'aktif' },
        { id: '2', npk: '200001', nama: 'John Doe', unitKerja: 'Produksi', role: 'user', status: 'aktif' },
        { id: '3', npk: '200002', nama: 'Jane Smith', unitKerja: 'QC', role: 'user', status: 'aktif' },
        { id: '4', npk: '200003', nama: 'Ahmad Wijaya', unitKerja: 'Maintenance', role: 'user', status: 'aktif' },
      ];
      setUsers(initialUsers);
      localStorage.setItem('users', JSON.stringify(initialUsers));
    }

    if (savedUnits) {
      setUnits(JSON.parse(savedUnits));
    } else {
      const initialUnits: UnitKerja[] = [
        { id: '1', nama: 'Produksi', status: 'aktif' },
        { id: '2', nama: 'QC', status: 'aktif' },
        { id: '3', nama: 'Maintenance', status: 'aktif' },
        { id: '4', nama: 'IT', status: 'aktif' },
        { id: '5', nama: 'HRD', status: 'aktif' },
        { id: '6', nama: 'Finance', status: 'aktif' },
      ];
      setUnits(initialUnits);
      localStorage.setItem('units', JSON.stringify(initialUnits));
    }

    if (savedComplaints) {
      setComplaints(JSON.parse(savedComplaints));
    } else {
      const initialComplaints: Complaint[] = [
        {
          id: '1',
          kode: '50601',
          noUrut: '0001/PROD/MAR/2026',
          npk: '200001',
          nama: 'John Doe',
          unitKerja: 'Produksi',
          namaItem: 'Mesin Cutting',
          jumlahUnit: 1,
          lokasi: 'Lantai Produksi A',
          deskripsi: 'Mesin tidak bisa menyala',
          tanggalLapor: '2026-03-01',
          jamLapor: '08:30',
          tanggalProses: '2026-03-01',
          jamProses: '09:00',
          tanggalSelesai: '2026-03-02',
          jamSelesai: '14:30',
          status: 'selesai',
          catatan: 'Sudah diperbaiki dan mesin berfungsi normal'
        },
        {
          id: '2',
          kode: '50602',
          noUrut: '0002/QC/MAR/2026',
          npk: '200002',
          nama: 'Jane Smith',
          unitKerja: 'QC',
          namaItem: 'Komputer QC Station 2',
          jumlahUnit: 1,
          lokasi: 'Ruang QC',
          deskripsi: 'Monitor tidak bisa menyala',
          tanggalLapor: '2026-03-05',
          jamLapor: '10:15',
          tanggalProses: '2026-03-05',
          jamProses: '11:00',
          status: 'sedang-diproses',
          catatan: 'Sedang menunggu spare part'
        }
      ];
      setComplaints(initialComplaints);
      localStorage.setItem('complaints', JSON.stringify(initialComplaints));
    }

    if (savedLogs) {
      setActivityLogs(JSON.parse(savedLogs));
    } else {
      const initialLogs: ActivityLog[] = [
        { id: '1', tanggal: '2026-03-10', jam: '09:20', aksi: 'Pengaduan baru dari Unit Produksi' },
        { id: '2', tanggal: '2026-03-10', jam: '09:45', aksi: 'Pengaduan diproses admin' },
      ];
      setActivityLogs(initialLogs);
      localStorage.setItem('activityLogs', JSON.stringify(initialLogs));
    }
  }, []);

  const addActivityLog = (aksi: string) => {
    const now = new Date();
    const tanggal = now.toLocaleDateString('id-ID');
    const jam = now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
    const newId = String(activityLogs.length > 0 ? Math.max(...activityLogs.map(l => Number(l.id) || 0)) + 1 : 1);
    const newLog: ActivityLog = {
      id: newId,
      tanggal,
      jam,
      aksi
    };
    const updatedLogs = [newLog, ...activityLogs];
    setActivityLogs(updatedLogs);
    localStorage.setItem('activityLogs', JSON.stringify(updatedLogs));
  };

  const handleLogin = (npk: string) => {
    const user = users.find(u => u.npk === npk && u.status === 'aktif');
    if (user) {
      setCurrentUser(user);
      localStorage.setItem('currentUser', JSON.stringify(user));
      setCurrentPage(user.role === 'admin' ? 'dashboard' : 'user-home');
      addActivityLog(`User ${user.nama} login ke sistem`);
      return true;
    }
    return false;
  };

  const handleLogout = () => {
    if (currentUser) {
      addActivityLog(`User ${currentUser.nama} logout dari sistem`);
    }
    setCurrentUser(null);
    localStorage.removeItem('currentUser');
    setCurrentPage('login');
  };

  const handleAddComplaint = (complaint: Omit<Complaint, 'id' | 'kode' | 'noUrut' | 'status'>) => {
    const dateObj = new Date(complaint.tanggalLapor || new Date());
    const monthNames = ['JAN', 'FEB', 'MAR', 'APR', 'MEI', 'JUN', 'JUL', 'AGU', 'SEP', 'OKT', 'NOV', 'DES'];
    const month = monthNames[dateObj.getMonth()];
    const year = dateObj.getFullYear();
    const unitCode = complaint.unitKerja.substring(0, 4).toUpperCase();
    
    const newId = String(complaints.length > 0 ? Math.max(...complaints.map(c => Number(c.id))) + 1 : 1);
    const kode = String(50600 + Number(newId));
    const noUrut = `${String(newId).padStart(4, '0')}/JOR-ADKOR/${month}/${year}`;
    
    const newComplaint: Complaint = {
      ...complaint,
      id: newId,
      kode,
      noUrut,
      status: 'belum-diproses'
    };
    
    const updatedComplaints = [...complaints, newComplaint];
    setComplaints(updatedComplaints);
    localStorage.setItem('complaints', JSON.stringify(updatedComplaints));
    addActivityLog(`Pengaduan baru dari Unit ${complaint.unitKerja}`);
    toast.success('Pengaduan berhasil ditambahkan');
    
    return { kode, noUrut };
  };

  const handleUpdateComplaint = (id: string, updates: Partial<Complaint>) => {
    const complaintToUpdate = complaints.find(c => c.id === id);
    if (!complaintToUpdate) return;

    let finalUpdates = { ...updates };

    if (updates.tanggalLapor && updates.tanggalLapor !== complaintToUpdate.tanggalLapor) {
      const dateObj = new Date(updates.tanggalLapor);
      const monthNames = ['JAN', 'FEB', 'MAR', 'APR', 'MEI', 'JUN', 'JUL', 'AGU', 'SEP', 'OKT', 'NOV', 'DES'];
      const month = monthNames[dateObj.getMonth()];
      const year = dateObj.getFullYear();
      const sequenceMatch = complaintToUpdate.noUrut.match(/^(\d{4})/);
      const sequence = sequenceMatch ? sequenceMatch[1] : String(complaintToUpdate.id).padStart(4, '0');
      finalUpdates.noUrut = `${sequence}/JOR-ADKOR/${month}/${year}`;
    }

    const updatedComplaints = complaints.map(c => 
      c.id === id ? { ...c, ...finalUpdates } : c
    );
    setComplaints(updatedComplaints);
    localStorage.setItem('complaints', JSON.stringify(updatedComplaints));
    
    if (finalUpdates.status) {
      addActivityLog(`Pengaduan ${complaintToUpdate.noUrut} status diubah menjadi ${finalUpdates.status}`);
    }
    toast.success('Pengaduan berhasil diperbarui');
  };

  const handleDeleteComplaint = (id: string) => {
    const updatedComplaints = complaints.filter(c => c.id !== id);
    setComplaints(updatedComplaints);
    localStorage.setItem('complaints', JSON.stringify(updatedComplaints));
    toast.success('Pengaduan berhasil dihapus');
  };

  // Admin helper functions
  const handleAddUnit = (unit: Omit<UnitKerja, 'id'>) => {
    const newId = String(units.length > 0 ? Math.max(...units.map(u => Number(u.id))) + 1 : 1);
    const newUnit: UnitKerja = {
      ...unit,
      id: newId,
    };
    const updatedUnits = [...units, newUnit];
    setUnits(updatedUnits);
    localStorage.setItem('units', JSON.stringify(updatedUnits));
    addActivityLog(`Unit kerja "${unit.nama}" ditambahkan`);
  };

  const handleUpdateUnit = (id: string, data: Partial<UnitKerja>) => {
    const updatedUnits = units.map(u => u.id === id ? { ...u, ...data } : u);
    setUnits(updatedUnits);
    localStorage.setItem('units', JSON.stringify(updatedUnits));
  };

  const handleDeleteUnit = (id: string) => {
    const updatedUnits = units.filter(u => u.id !== id);
    setUnits(updatedUnits);
    localStorage.setItem('units', JSON.stringify(updatedUnits));
  };

  const handleAddUser = (user: Omit<User, 'id'>) => {
    const newId = String(users.length > 0 ? Math.max(...users.map(u => Number(u.id))) + 1 : 1);
    const newUser: User = {
      ...user,
      id: newId,
    };
    const updatedUsers = [...users, newUser];
    setUsers(updatedUsers);
    localStorage.setItem('users', JSON.stringify(updatedUsers));
    addActivityLog(`User "${user.nama}" ditambahkan`);
  };

  const handleUpdateUser = (id: string, data: Partial<User>) => {
    const updatedUsers = users.map(u => u.id === id ? { ...u, ...data } : u);
    setUsers(updatedUsers);
    localStorage.setItem('users', JSON.stringify(updatedUsers));
  };

  const handleDeleteUser = (id: string) => {
    const updatedUsers = users.filter(u => u.id !== id);
    setUsers(updatedUsers);
    localStorage.setItem('users', JSON.stringify(updatedUsers));
  };

  const handleNavigate = (page: Page, complaintId?: string) => {
    if (complaintId) {
      setSelectedComplaintId(complaintId);
    }
    setCurrentPage(page);
  };

  if (!currentUser) {
    return <LoginPage onLogin={handleLogin} />;
  }

  // User Pages
  if (currentUser.role === 'user') {
    switch (currentPage) {
      case 'user-form':
        return (
          <ComplaintForm
            user={currentUser}
            units={units.filter(u => u.status === 'aktif')}
            onSubmit={handleAddComplaint}
            onNavigate={handleNavigate}
            onLogout={handleLogout}
          />
        );
      case 'user-status':
        return (
          <UserComplaintStatus
            user={currentUser}
            complaints={complaints.filter(c => c.npk === currentUser.npk)}
            onNavigate={handleNavigate}
            onLogout={handleLogout}
          />
        );
      default:
        return (
          <UserHome
            user={currentUser}
            onNavigate={handleNavigate}
            onLogout={handleLogout}
          />
        );
    }
  }

  // Admin Pages
  const adminPageAsAdminPage = currentPage as AdminPage;
  
  return (
    <>
      <Toaster position="top-right" richColors />
      <AdminLayout
        user={currentUser}
        currentPage={adminPageAsAdminPage}
        onNavigate={handleNavigate}
        onLogout={handleLogout}
      >
      {currentPage === 'complaints' && (
        <AdminComplaints
          complaints={complaints}
          units={units}
          onUpdateComplaint={handleUpdateComplaint}
          onDeleteComplaint={handleDeleteComplaint}
          onAddComplaint={handleAddComplaint}
          onNavigate={handleNavigate}
        />
      )}
      {currentPage === 'add-complaint' && (
        <AdminComplaintForm
          units={units}
          users={users}
          complaints={complaints}
          onSave={(data) => {
            handleAddComplaint(data);
            handleNavigate('complaints');
          }}
          onCancel={() => handleNavigate('complaints')}
        />
      )}
      {currentPage === 'edit-complaint' && selectedComplaintId && (
        <AdminComplaintForm
          complaint={complaints.find(c => c.id === selectedComplaintId)}
          units={units}
          users={users}
          complaints={complaints}
          onSave={(data) => {
            handleUpdateComplaint(selectedComplaintId, data);
            handleNavigate('complaints');
          }}
          onCancel={() => handleNavigate('complaints')}
        />
      )}
      {currentPage === 'units' && (
        <AdminUnits
          units={units}
          onAddUnit={handleAddUnit}
          onUpdateUnit={handleUpdateUnit}
          onDeleteUnit={handleDeleteUnit}
        />
      )}
      {currentPage === 'users' && (
        <AdminUsers
          users={users}
          units={units}
          onAddUser={handleAddUser}
          onUpdateUser={handleUpdateUser}
          onDeleteUser={handleDeleteUser}
        />
      )}
      {currentPage === 'reports' && (
        <AdminReports
          complaints={complaints}
          units={units}
        />
      )}
      {currentPage === 'dashboard' && (
        <AdminDashboard
          complaints={complaints}
          units={units}
          activityLogs={activityLogs}
        />
      )}
      </AdminLayout>
    </>
  );
}