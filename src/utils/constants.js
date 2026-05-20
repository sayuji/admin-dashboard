export const MENU_ITEMS = [
    { id: 'dashboard', name: 'Dashboard', icon: 'LayoutDashboard', color: 'text-indigo-500' },
    { id: 'sales', name: 'Penjualan', icon: 'ShoppingCart', color: 'text-blue-500' },
    { id: 'attendance', name: 'Absensi', icon: 'Users', color: 'text-green-500' },
    { id: 'inventory', name: 'Inventory', icon: 'Package', color: 'text-purple-500' },
    { id: 'tasks', name: 'Manajemen Tugas', icon: 'CheckSquare', color: 'text-orange-500' }
];

export const API_ENDPOINTS = {
    SALES: '/api/sales',
    ATTENDANCE: '/api/attendance',
    INVENTORY: '/api/inventory',
    TASKS: '/api/tasks',
    DASHBOARD: '/api/dashboard'
};

export const STATUS_COLORS = {
    success: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
    warning: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
    danger: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
    info: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
    default: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
};

export const PRIORITY_LEVELS = {
    High: { label: 'Tinggi', color: 'danger' },
    Medium: { label: 'Sedang', color: 'warning' },
    Low: { label: 'Rendah', color: 'success' }
};

export const ATTENDANCE_STATUS = {
    HADIR: { label: 'Hadir', color: 'success' },
    TERLAMBAT: { label: 'Terlambat', color: 'warning' },
    IZIN: { label: 'Izin', color: 'info' },
    SAKIT: { label: 'Sakit', color: 'info' },
    ALPA: { label: 'Alpa', color: 'danger' }
};

export const TASK_STATUS = {
    PENDING: { label: 'Pending', color: 'warning' },
    IN_PROGRESS: { label: 'In Progress', color: 'info' },
    COMPLETED: { label: 'Completed', color: 'success' }
};