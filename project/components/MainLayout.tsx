"use client";

import { useState } from 'react';
import Sidebar from './Sidebar';
import Dashboard from './Dashboard';
import QueueManagement from './QueueManagement';
import AppointmentManagement from './AppointmentManagement';
import DoctorManagement from './DoctorManagement';

interface MainLayoutProps {
  onLogout: () => void;
}

export default function MainLayout({ onLogout }: MainLayoutProps) {
  const [currentPage, setCurrentPage] = useState('dashboard');

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard onNavigate={handleNavigate} />;
      case 'queue':
        return <QueueManagement onNavigate={handleNavigate} />;
      case 'appointments':
        return <AppointmentManagement onNavigate={handleNavigate} />;
      case 'doctors':
        return <DoctorManagement onNavigate={handleNavigate} />;
      default:
        return <Dashboard onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="flex h-screen bg-gradient-to-br from-gray-50 to-blue-50/30">
      <Sidebar 
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onLogout={onLogout}
      />
      <main className="flex-1 overflow-auto">
        <div className="p-6 lg:p-8 lg:ml-0 ml-0 min-h-full">
          {renderCurrentPage()}
        </div>
      </main>
    </div>
  );
}