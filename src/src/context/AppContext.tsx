import React, { createContext, useContext, useState } from 'react';

export interface TimelineEvent {
  status: string;
  timestamp: string;
}

export interface Complaint {
  id: string;
  noJor: string;
  tanggalLapor: string;
  jamLapor: string;
  nama: string;
  npk: string;
  unitKerja: string;
  namaItem: string;
  jumlah: number;
  deskripsi: string;
  status: 'Lapor' | 'Proses' | 'Selesai';
  catatanAdmin: string;
  timeline: TimelineEvent[];
}

interface AppContextType {
  complaints: Complaint[];
  addComplaint: (c: Complaint) => void;
  updateComplaint: (id: string, c: Partial<Complaint>) => void;
  deleteComplaint: (id: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{children: React.ReactNode}> = ({ children }) => {
  const currentYear = new Date().getFullYear();
  const [complaints, setComplaints] = useState<Complaint[]>([
    {
      id: '1',
      noJor: `001/JOR-ADKOR/MAR/${currentYear}`,
      tanggalLapor: `${currentYear}-03-12`,
      jamLapor: '08:30',
      nama: 'Budi Santoso',
      npk: '12345',
      unitKerja: 'Operations',
      namaItem: 'Monitor Dell 24"',
      jumlah: 1,
      deskripsi: 'Layar bergaris dan sering mati sendiri.',
      status: 'Proses',
      catatanAdmin: 'Sedang dicek oleh tim IT hardware. Estimasi selesai besok.',
      timeline: [
        { status: 'Lapor', timestamp: `${currentYear}-03-12 08:30` },
        { status: 'Proses', timestamp: `${currentYear}-03-12 10:15` }
      ]
    }
  ]);

  const addComplaint = (c: Complaint) => setComplaints(prev => [c, ...prev]);
  
  const updateComplaint = (id: string, updates: Partial<Complaint>) => {
    setComplaints(prev => prev.map(c => {
      if (c.id !== id) return c;
      return { ...c, ...updates };
    }));
  };

  const deleteComplaint = (id: string) => setComplaints(prev => prev.filter(c => c.id !== id));

  return (
    <AppContext.Provider value={{ complaints, addComplaint, updateComplaint, deleteComplaint }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppContext must be used within AppProvider');
  return context;
};