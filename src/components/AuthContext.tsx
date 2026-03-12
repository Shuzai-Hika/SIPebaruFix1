import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type UserRole = 'masyarakat' | 'admin' | 'petugas';

export interface User {
  id: string;
  username: string;
  name: string;
  email: string;
  phone: string;
  nik?: string;
  role: UserRole;
  photo?: string;
}

export interface Pengaduan {
  id: string;
  userId: string;
  username: string;
  userName: string;
  judul: string;
  isi: string;
  lokasi: string;
  kategori: string;
  foto?: string;
  status: 'baru' | 'diverifikasi' | 'diproses' | 'selesai' | 'ditolak';
  tanggalDibuat: string;
  tanggapan: Tanggapan[];
  catatanAdmin?: string;
  verified: boolean;
}

export interface Tanggapan {
  id: string;
  userId: string;
  username: string;
  userName: string;
  pesan: string;
  tanggal: string;
  foto?: string;
  type: 'admin' | 'petugas' | 'system';
}

interface AuthContextType {
  user: User | null;
  users: User[];
  pengaduanList: Pengaduan[];
  login: (username: string, password: string, rememberMe: boolean) => boolean;
  logout: () => void;
  register: (data: RegisterData) => boolean;
  createPengaduan: (data: Omit<Pengaduan, 'id' | 'userId' | 'username' | 'userName' | 'status' | 'tanggalDibuat' | 'tanggapan' | 'verified'>) => void;
  updatePengaduanStatus: (id: string, status: Pengaduan['status']) => void;
  verifyPengaduan: (id: string, catatan: string, approved: boolean) => void;
  addTanggapan: (pengaduanId: string, pesan: string, foto?: string) => void;
  deleteUser: (userId: string) => void;
  updateUser: (userId: string, data: Partial<User>) => void;
}

interface RegisterData {
  username: string;
  password: string;
  name: string;
  email: string;
  phone: string;
  nik?: string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [pengaduanList, setPengaduanList] = useState<Pengaduan[]>([]);

  // Load data from localStorage
  useEffect(() => {
    const storedUser = localStorage.getItem('currentUser');
    const storedUsers = localStorage.getItem('users');
    const storedPengaduan = localStorage.getItem('pengaduanList');

    if (storedUser) setUser(JSON.parse(storedUser));
    if (storedUsers) {
      setUsers(JSON.parse(storedUsers));
    } else {
      // Initialize with default users
      const defaultUsers: User[] = [
        { 
          id: '1', 
          username: 'admin', 
          name: 'Administrator System', 
          email: 'admin@sipemas.id', 
          phone: '081234567890',
          role: 'admin' 
        },
        { 
          id: '2', 
          username: 'petugas1', 
          name: 'Budi Santoso', 
          email: 'budi@sipemas.id', 
          phone: '081234567891',
          role: 'petugas' 
        },
        { 
          id: '3', 
          username: 'user1', 
          name: 'Ahmad Wijaya', 
          email: 'ahmad@email.com', 
          phone: '081234567892',
          nik: '3201012801900001',
          role: 'masyarakat' 
        },
      ];
      setUsers(defaultUsers);
      localStorage.setItem('users', JSON.stringify(defaultUsers));
    }
    
    if (storedPengaduan) {
      setPengaduanList(JSON.parse(storedPengaduan));
    } else {
      // Initialize with sample data
      const samplePengaduan: Pengaduan[] = [
        {
          id: '1',
          userId: '3',
          username: 'user1',
          userName: 'Ahmad Wijaya',
          judul: 'Jalan Rusak di Kelurahan Sukamaju',
          isi: 'Jalan di depan SD Negeri 1 Sukamaju berlubang besar dan membahayakan pengendara motor. Lubang sudah ada sejak 2 minggu yang lalu dan semakin membesar.',
          lokasi: 'Jl. Raya Sukamaju No. 45, Kelurahan Sukamaju',
          kategori: 'Infrastruktur',
          status: 'baru',
          verified: false,
          tanggalDibuat: new Date().toISOString(),
          tanggapan: []
        },
        {
          id: '2',
          userId: '3',
          username: 'user1',
          userName: 'Ahmad Wijaya',
          judul: 'Lampu Jalan Mati',
          isi: 'Lampu penerangan jalan di RT 05/RW 02 sudah mati sejak 3 hari yang lalu. Kondisi jalan menjadi gelap dan rawan tindak kejahatan.',
          lokasi: 'RT 05/RW 02, Kelurahan Sukamaju',
          kategori: 'Listrik',
          status: 'diproses',
          verified: true,
          tanggalDibuat: new Date(Date.now() - 2 * 86400000).toISOString(),
          tanggapan: [
            {
              id: 't1',
              userId: '1',
              username: 'admin',
              userName: 'Administrator System',
              pesan: 'Laporan berhasil diterima dan telah diverifikasi',
              tanggal: new Date(Date.now() - 86400000).toISOString(),
              type: 'system'
            },
            {
              id: 't2',
              userId: '2',
              username: 'petugas1',
              userName: 'Budi Santoso',
              pesan: 'Tim teknis sudah ditugaskan untuk menangani. Estimasi perbaikan 2-3 hari kerja.',
              tanggal: new Date(Date.now() - 43200000).toISOString(),
              type: 'petugas'
            }
          ]
        },
        {
          id: '3',
          userId: '3',
          username: 'user1',
          userName: 'Ahmad Wijaya',
          judul: 'Sampah Menumpuk di TPS',
          isi: 'Sampah di TPS RT 03/RW 01 sudah menumpuk tinggi dan menimbulkan bau tidak sedap.',
          lokasi: 'TPS RT 03/RW 01, Kelurahan Sukamaju',
          kategori: 'Kebersihan',
          status: 'selesai',
          verified: true,
          tanggalDibuat: new Date(Date.now() - 7 * 86400000).toISOString(),
          tanggapan: [
            {
              id: 't3',
              userId: '1',
              username: 'admin',
              userName: 'Administrator System',
              pesan: 'Laporan berhasil diterima dan telah diverifikasi',
              tanggal: new Date(Date.now() - 6 * 86400000).toISOString(),
              type: 'system'
            },
            {
              id: 't4',
              userId: '2',
              username: 'petugas1',
              userName: 'Budi Santoso',
              pesan: 'Tim kebersihan sudah dikirim ke lokasi',
              tanggal: new Date(Date.now() - 5 * 86400000).toISOString(),
              type: 'petugas'
            },
            {
              id: 't5',
              userId: '2',
              username: 'petugas1',
              userName: 'Budi Santoso',
              pesan: 'Sampah telah dibersihkan dan diangkut. Terima kasih atas laporannya.',
              tanggal: new Date(Date.now() - 4 * 86400000).toISOString(),
              type: 'petugas'
            }
          ]
        }
      ];
      setPengaduanList(samplePengaduan);
      localStorage.setItem('pengaduanList', JSON.stringify(samplePengaduan));
    }
  }, []);

  const login = (username: string, password: string, rememberMe: boolean): boolean => {
    const foundUser = users.find(u => u.username === username || u.email === username);
    if (foundUser) {
      setUser(foundUser);
      localStorage.setItem('currentUser', JSON.stringify(foundUser));
      if (rememberMe) {
        localStorage.setItem('rememberMe', 'true');
      }
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('currentUser');
  };

  const register = (data: RegisterData): boolean => {
    if (users.find(u => u.username === data.username || u.email === data.email)) {
      return false;
    }

    const newUser: User = {
      id: Date.now().toString(),
      username: data.username,
      name: data.name,
      email: data.email,
      phone: data.phone,
      nik: data.nik,
      role: 'masyarakat'
    };

    const updatedUsers = [...users, newUser];
    setUsers(updatedUsers);
    localStorage.setItem('users', JSON.stringify(updatedUsers));
    return true;
  };

  const createPengaduan = (data: Omit<Pengaduan, 'id' | 'userId' | 'username' | 'userName' | 'status' | 'tanggalDibuat' | 'tanggapan' | 'verified'>) => {
    if (!user) return;

    const newPengaduan: Pengaduan = {
      ...data,
      id: Date.now().toString(),
      userId: user.id,
      username: user.username,
      userName: user.name,
      status: 'baru',
      verified: false,
      tanggalDibuat: new Date().toISOString(),
      tanggapan: []
    };

    const updatedList = [...pengaduanList, newPengaduan];
    setPengaduanList(updatedList);
    localStorage.setItem('pengaduanList', JSON.stringify(updatedList));
  };

  const updatePengaduanStatus = (id: string, status: Pengaduan['status']) => {
    const updatedList = pengaduanList.map(p => 
      p.id === id ? { ...p, status } : p
    );
    setPengaduanList(updatedList);
    localStorage.setItem('pengaduanList', JSON.stringify(updatedList));
  };

  const verifyPengaduan = (id: string, catatan: string, approved: boolean) => {
    if (!user) return;

    const updatedList = pengaduanList.map(p => {
      if (p.id === id) {
        const systemTanggapan: Tanggapan = {
          id: Date.now().toString(),
          userId: user.id,
          username: user.username,
          userName: user.name,
          pesan: approved 
            ? `Laporan telah diverifikasi dan diteruskan ke petugas. ${catatan ? `Catatan: ${catatan}` : ''}`
            : `Laporan ditolak. Alasan: ${catatan}`,
          tanggal: new Date().toISOString(),
          type: 'admin'
        };

        return {
          ...p,
          status: approved ? 'diverifikasi' : 'ditolak',
          verified: approved,
          catatanAdmin: catatan,
          tanggapan: [...p.tanggapan, systemTanggapan]
        };
      }
      return p;
    });

    setPengaduanList(updatedList);
    localStorage.setItem('pengaduanList', JSON.stringify(updatedList));
  };

  const addTanggapan = (pengaduanId: string, pesan: string, foto?: string) => {
    if (!user) return;

    const tanggapanBaru: Tanggapan = {
      id: Date.now().toString(),
      userId: user.id,
      username: user.username,
      userName: user.name,
      pesan,
      foto,
      tanggal: new Date().toISOString(),
      type: user.role === 'admin' ? 'admin' : 'petugas'
    };

    const updatedList = pengaduanList.map(p => {
      if (p.id === pengaduanId) {
        return {
          ...p,
          tanggapan: [...p.tanggapan, tanggapanBaru]
        };
      }
      return p;
    });

    setPengaduanList(updatedList);
    localStorage.setItem('pengaduanList', JSON.stringify(updatedList));
  };

  const deleteUser = (userId: string) => {
    const updatedUsers = users.filter(u => u.id !== userId);
    setUsers(updatedUsers);
    localStorage.setItem('users', JSON.stringify(updatedUsers));
  };

  const updateUser = (userId: string, data: Partial<User>) => {
    const updatedUsers = users.map(u => 
      u.id === userId ? { ...u, ...data } : u
    );
    setUsers(updatedUsers);
    localStorage.setItem('users', JSON.stringify(updatedUsers));

    // Update current user if it's the same
    if (user?.id === userId) {
      const updatedUser = { ...user, ...data };
      setUser(updatedUser);
      localStorage.setItem('currentUser', JSON.stringify(updatedUser));
    }
  };

  return (
    <AuthContext.Provider value={{
      user,
      users,
      pengaduanList,
      login,
      logout,
      register,
      createPengaduan,
      updatePengaduanStatus,
      verifyPengaduan,
      addTanggapan,
      deleteUser,
      updateUser
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
