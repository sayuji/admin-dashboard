import React, { useState } from 'react';
import { StatCard } from '../../components/common/StatCard';
import { SearchBar } from '../../components/common/SearchBar';
import { DataTable } from '../../components/common/DataTable';
import { formatDate } from '../../utils/formatters';

const attendanceColumns = [
    { header: 'ID', accessor: 'id' },
    { header: 'Nama', accessor: 'name' },
    { header: 'Jam Masuk', accessor: 'checkIn' },
    { header: 'Jam Keluar', accessor: 'checkOut' },
    {
        header: 'Status', render: (row) => (
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(row.status)}`}>
                {row.status}
            </span>
        )
    },
    { header: 'Tanggal', render: (row) => formatDate(row.date) }
];

const getStatusColor = (status) => {
    switch (status) {
        case 'Hadir': return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
        case 'Terlambat': return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400';
        case 'Izin': return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400';
        case 'Sakit': return 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400';
        default: return 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300';
    }
};

const mockAttendanceData = [
    { id: 1, name: 'Budi Santoso', checkIn: '08:00', checkOut: '17:00', status: 'Hadir', date: '2024-01-20' },
    { id: 2, name: 'Siti Aminah', checkIn: '08:15', checkOut: '17:00', status: 'Terlambat', date: '2024-01-20' },
    { id: 3, name: 'Ahmad Rizki', checkIn: '-', checkOut: '-', status: 'Izin', date: '2024-01-20' },
    { id: 4, name: 'Dewi Kartika', checkIn: '07:55', checkOut: '17:00', status: 'Hadir', date: '2024-01-20' },
    { id: 5, name: 'Eko Prasetyo', checkIn: '08:30', checkOut: '16:30', status: 'Terlambat', date: '2024-01-20' },
    { id: 6, name: 'Fitri Handayani', checkIn: '08:00', checkOut: '17:00', status: 'Hadir', date: '2024-01-20' },
    { id: 7, name: 'Gilang Pratama', checkIn: '-', checkOut: '-', status: 'Sakit', date: '2024-01-20' },
];

export const AttendancePage = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 5;

    const filteredData = mockAttendanceData.filter(item =>
        item.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const totalPages = Math.ceil(filteredData.length / itemsPerPage);
    const paginatedData = filteredData.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );

    const stats = {
        totalEmployees: 45,
        presentToday: mockAttendanceData.filter(d => d.status === 'Hadir').length,
        late: mockAttendanceData.filter(d => d.status === 'Terlambat').length,
        permission: mockAttendanceData.filter(d => d.status === 'Izin' || d.status === 'Sakit').length
    };

    return (
        <div className="p-6">
            <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard Absensi</h2>
                <p className="text-gray-600 dark:text-gray-400 mt-1">Monitoring kehadiran karyawan</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <StatCard title="Total Karyawan" value={stats.totalEmployees} icon="Users" color="blue" />
                <StatCard title="Hadir Hari Ini" value={stats.presentToday} icon="CheckSquare" color="green" subtitle={`${Math.round(stats.presentToday / stats.totalEmployees * 100)}% dari total`} />
                <StatCard title="Terlambat" value={stats.late} icon="AlertCircle" color="yellow" />
                <StatCard title="Izin/Sakit" value={stats.permission} icon="User" color="orange" />
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
                <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                    <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                        <h3 className="text-lg font-semibold">Data Absensi Hari Ini</h3>
                        <div className="w-full sm:w-96">
                            <SearchBar value={searchTerm} onChange={setSearchTerm} placeholder="Cari nama karyawan..." />
                        </div>
                    </div>
                </div>

                <DataTable columns={attendanceColumns} data={paginatedData} />

                <div className="px-6 py-4 border-t border-gray-200 dark:border-gray-700 flex justify-center">
                    <div className="flex gap-2">
                        <button
                            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                            disabled={currentPage === 1}
                            className="px-3 py-1 bg-gray-100 dark:bg-gray-700 rounded disabled:opacity-50 hover:bg-gray-200 transition-colors"
                        >
                            Sebelumnya
                        </button>
                        <span className="px-3 py-1 text-sm">
                            Halaman {currentPage} dari {totalPages}
                        </span>
                        <button
                            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                            disabled={currentPage === totalPages}
                            className="px-3 py-1 bg-gray-100 dark:bg-gray-700 rounded disabled:opacity-50 hover:bg-gray-200 transition-colors"
                        >
                            Selanjutnya
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};