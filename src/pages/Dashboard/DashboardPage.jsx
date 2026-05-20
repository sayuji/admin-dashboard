import React from 'react';
import { TrendingUp, Users, Package, CheckSquare, ArrowUp, ArrowDown } from 'lucide-react';
import { formatRupiah } from '../../utils/formatters';

const recentActivities = [
    { id: 1, action: 'Penjualan baru', item: 'Laptop', amount: 'Rp 15.000.000', time: '5 menit lalu', type: 'sale' },
    { id: 2, action: 'Stok menipis', item: 'Keyboard', amount: 'Sisa 3 unit', time: '1 jam lalu', type: 'warning' },
    { id: 3, action: 'Karyawan absen', item: 'Budi Santoso', amount: 'Terlambat', time: '2 jam lalu', type: 'attendance' },
    { id: 4, action: 'Tugas selesai', item: 'Review Laporan', amount: '100%', time: '3 jam lalu', type: 'task' },
    { id: 5, action: 'Penjualan baru', item: 'Mouse', amount: 'Rp 750.000', time: '4 jam lalu', type: 'sale' },
];

const getActivityIcon = (type) => {
    switch (type) {
        case 'sale': return '💰';
        case 'warning': return '⚠️';
        case 'attendance': return '👤';
        case 'task': return '✅';
        default: return '📌';
    }
};

export const DashboardPage = () => {
    return (
        <div className="p-6 animate-fade-in">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
                <p className="text-gray-600 dark:text-gray-400 mt-2">Selamat datang kembali, Admin!</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between mb-4">
                        <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-xl">
                            <TrendingUp className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                        </div>
                        <span className="text-green-600 text-sm font-medium flex items-center">
                            <ArrowUp className="w-3 h-3 mr-1" />
                            +12.5%
                        </span>
                    </div>
                    <h3 className="text-gray-500 dark:text-gray-400 text-sm font-medium">Total Penjualan</h3>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{formatRupiah(35250000)}</p>
                    <p className="text-xs text-gray-400 mt-2">Bulan ini</p>
                </div>

                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between mb-4">
                        <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-xl">
                            <Users className="w-6 h-6 text-green-600 dark:text-green-400" />
                        </div>
                        <span className="text-red-600 text-sm font-medium flex items-center">
                            <ArrowDown className="w-3 h-3 mr-1" />
                            -2.4%
                        </span>
                    </div>
                    <h3 className="text-gray-500 dark:text-gray-400 text-sm font-medium">Karyawan Hadir</h3>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">38/45</p>
                    <p className="text-xs text-gray-400 mt-2">84% kehadiran</p>
                </div>

                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between mb-4">
                        <div className="p-3 bg-purple-100 dark:bg-purple-900/30 rounded-xl">
                            <Package className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                        </div>
                        <span className="text-orange-600 text-sm font-medium flex items-center">
                            <ArrowDown className="w-3 h-3 mr-1" />
                            -8
                        </span>
                    </div>
                    <h3 className="text-gray-500 dark:text-gray-400 text-sm font-medium">Total Stok</h3>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">234</p>
                    <p className="text-xs text-gray-400 mt-2">45 item menipis</p>
                </div>

                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between mb-4">
                        <div className="p-3 bg-orange-100 dark:bg-orange-900/30 rounded-xl">
                            <CheckSquare className="w-6 h-6 text-orange-600 dark:text-orange-400" />
                        </div>
                        <span className="text-green-600 text-sm font-medium flex items-center">
                            <ArrowUp className="w-3 h-3 mr-1" />
                            +3
                        </span>
                    </div>
                    <h3 className="text-gray-500 dark:text-gray-400 text-sm font-medium">Tugas Selesai</h3>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">12/15</p>
                    <p className="text-xs text-gray-400 mt-2">80% progres</p>
                </div>
            </div>

            {/* Recent Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
                    <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Aktivitas Terbaru</h3>
                    </div>
                    <div className="divide-y divide-gray-200 dark:divide-gray-700">
                        {recentActivities.map((activity) => (
                            <div key={activity.id} className="p-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center space-x-3">
                                        <span className="text-xl">{getActivityIcon(activity.type)}</span>
                                        <div>
                                            <p className="font-medium text-gray-900 dark:text-white">{activity.action}</p>
                                            <p className="text-sm text-gray-500">{activity.item}</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-sm font-medium text-gray-900 dark:text-white">{activity.amount}</p>
                                        <p className="text-xs text-gray-400">{activity.time}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
                    <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Statistik Cepat</h3>
                    </div>
                    <div className="p-6">
                        <div className="space-y-4">
                            <div>
                                <div className="flex justify-between text-sm mb-1">
                                    <span className="text-gray-600 dark:text-gray-400">Target Penjualan Bulanan</span>
                                    <span className="font-medium text-gray-900 dark:text-white">65%</span>
                                </div>
                                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                                    <div className="bg-blue-600 h-2 rounded-full" style={{ width: '65%' }}></div>
                                </div>
                            </div>
                            <div>
                                <div className="flex justify-between text-sm mb-1">
                                    <span className="text-gray-600 dark:text-gray-400">Kehadiran Karyawan</span>
                                    <span className="font-medium text-gray-900 dark:text-white">84%</span>
                                </div>
                                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                                    <div className="bg-green-600 h-2 rounded-full" style={{ width: '84%' }}></div>
                                </div>
                            </div>
                            <div>
                                <div className="flex justify-between text-sm mb-1">
                                    <span className="text-gray-600 dark:text-gray-400">Proyek Selesai</span>
                                    <span className="font-medium text-gray-900 dark:text-white">45%</span>
                                </div>
                                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                                    <div className="bg-purple-600 h-2 rounded-full" style={{ width: '45%' }}></div>
                                </div>
                            </div>
                        </div>

                        <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                            <div className="flex items-start space-x-3">
                                <div className="p-2 bg-blue-100 dark:bg-blue-800 rounded-lg">
                                    <TrendingUp className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-blue-900 dark:text-blue-200">Tips Hari Ini</p>
                                    <p className="text-xs text-blue-700 dark:text-blue-300 mt-1">
                                        Tingkatkan penjualan dengan memberikan diskon untuk produk dengan stok terbanyak.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};