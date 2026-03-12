import { 
  LayoutDashboard, 
  FileText, 
  History, 
  HelpCircle, 
  Users, 
  FolderOpen,
  BarChart3,
  Settings,
  User
} from 'lucide-react';

type Page = 
  | 'user-dashboard' 
  | 'admin-dashboard'
  | 'petugas-dashboard'
  | 'form-pengaduan' 
  | 'riwayat-pengaduan'
  | 'profil-user'
  | 'data-pengaduan'
  | 'data-user'
  | 'laporan-admin';

interface SidebarProps {
  role: 'masyarakat' | 'admin' | 'petugas';
  currentPage: string;
  onNavigate: (page: Page) => void;
}

export default function Sidebar({ role, currentPage, onNavigate }: SidebarProps) {
  const menuItems = {
    masyarakat: [
      { id: 'user-dashboard', icon: LayoutDashboard, label: 'Dashboard' },
      { id: 'form-pengaduan', icon: FileText, label: 'Buat Pengaduan' },
      { id: 'riwayat-pengaduan', icon: History, label: 'Riwayat Pengaduan' },
      { id: 'profil-user', icon: User, label: 'Profil' },
      { id: 'bantuan', icon: HelpCircle, label: 'Bantuan' },
    ],
    admin: [
      { id: 'admin-dashboard', icon: LayoutDashboard, label: 'Dashboard' },
      { id: 'data-pengaduan', icon: FolderOpen, label: 'Data Pengaduan' },
      { id: 'data-user', icon: Users, label: 'Data User' },
      { id: 'laporan-admin', icon: BarChart3, label: 'Laporan' },
      { id: 'profil-user', icon: User, label: 'Profil' },
      { id: 'pengaturan', icon: Settings, label: 'Pengaturan' },
    ],
    petugas: [
      { id: 'petugas-dashboard', icon: LayoutDashboard, label: 'Dashboard' },
      { id: 'data-pengaduan', icon: FolderOpen, label: 'Data Pengaduan' },
      { id: 'riwayat-pengaduan', icon: History, label: 'Riwayat' },
      { id: 'profil-user', icon: User, label: 'Profil' },
    ],
  };

  const items = menuItems[role];

  return (
    <aside className="w-72 bg-white border-r border-gray-200 min-h-screen flex flex-col">
      <div className="p-6 border-b border-gray-100 flex flex-col items-start">
        <div className="flex items-center gap-3 mb-6 w-full">
          <div className="bg-gradient-to-br from-blue-700 to-blue-900 p-2.5 rounded-xl shrink-0">
            <span className="text-white font-bold">FE</span>
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-black text-gray-900 tracking-tight leading-none">SIPEBARU</span>
            <span className="text-[10px] text-gray-500 font-medium tracking-wide">Pengaduan Barang Rusak</span>
          </div>
        </div>
        
        <div className="bg-gray-50 w-full p-4 rounded-2xl border border-gray-100 flex items-center gap-4">
          <div className="bg-blue-100 p-2.5 rounded-full shrink-0">
            <User className="w-5 h-5 text-blue-700" />
          </div>
          <div className="flex flex-col overflow-hidden text-left">
            <span className="text-sm font-bold text-gray-900 truncate">Nama User</span>
            <span className="text-xs text-gray-500 truncate capitalize">{role}</span>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.id || 
            (currentPage.includes('dashboard') && item.id.includes('dashboard'));
          
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id as Page)}
              className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl transition-colors text-left ${
                isActive
                  ? 'bg-[#1E3A8A] text-white shadow-md'
                  : 'text-gray-700 hover:bg-gray-50 hover:text-[#1E3A8A]'
              }`}
            >
              <Icon className={`w-5 h-5 shrink-0 ${isActive ? 'text-white' : 'text-gray-500'}`} />
              <span className="font-medium whitespace-nowrap">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
