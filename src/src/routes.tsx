import React from 'react';
import { createBrowserRouter } from 'react-router';
import { Layout } from './components/Layout';
import { Dashboard } from './pages/Dashboard';
import { DataPengaduan } from './pages/DataPengaduan';
import { Laporan } from './pages/Laporan';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Layout,
    children: [
      { index: true, Component: Dashboard },
      { path: 'pengaduan', Component: DataPengaduan },
      { path: 'laporan', Component: Laporan },
    ],
  },
]);
