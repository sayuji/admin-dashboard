import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ProtectedRoute } from './components/common/ProtectedRoute';
import { Sidebar } from './components/layout/Sidebar';
import { Navbar } from './components/layout/Navbar';
import { DashboardPage } from './pages/Dashboard/DashboardPage';
import { SalesPage } from './pages/Sales/SalesPage';
import { AttendancePage } from './pages/Attendance/AttendancePage';
import { InventoryPage } from './pages/Inventory/InventoryPage';
import { TasksPage } from './pages/Tasks/TasksPage';
import { useDarkMode } from './hooks/useDarkMode';

function DashboardContent() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [darkMode, setDarkMode] = useDarkMode();
  const { user } = useAuth();

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardPage />;
      case 'sales':
        return <SalesPage />;
      case 'attendance':
        return <AttendancePage />;
      case 'inventory':
        return <InventoryPage />;
      case 'tasks':
        return <TasksPage />;
      default:
        return <DashboardPage />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="ml-64">
        <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
        <main className="p-6">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <ProtectedRoute>
        <DashboardContent />
      </ProtectedRoute>
    </AuthProvider>
  );
}

export default App;