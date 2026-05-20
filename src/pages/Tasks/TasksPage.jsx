import React, { useState } from 'react';
import { Plus, Calendar, Clock, Flag, Edit, Trash2 } from 'lucide-react';
import { StatCard } from '../../components/common/StatCard';
import { Modal } from '../../components/common/Modal';
import { SearchBar } from '../../components/common/SearchBar';
import { formatDate } from '../../utils/formatters';

const mockTasks = [
    { id: 1, title: 'Review Laporan Bulanan', description: 'Review laporan keuangan bulan Januari', priority: 'High', status: 'In Progress', deadline: '2024-01-25', assignee: 'Admin' },
    { id: 2, title: 'Meeting dengan Klien', description: 'Presentasi proposal project baru', priority: 'Medium', status: 'Pending', deadline: '2024-01-26', assignee: 'Tim Sales' },
    { id: 3, title: 'Update Website', description: 'Update konten website perusahaan', priority: 'Low', status: 'Completed', deadline: '2024-01-20', assignee: 'Tim IT' },
    { id: 4, title: 'Training Karyawan', description: 'Pelatihan software baru', priority: 'High', status: 'Pending', deadline: '2024-01-28', assignee: 'HRD' },
    { id: 5, title: 'Pembelian Inventory', description: 'Beli stok barang yang habis', priority: 'High', status: 'In Progress', deadline: '2024-01-23', assignee: 'Gudang' },
    { id: 6, title: 'Evaluasi Kinerja', description: 'Evaluasi kinerja karyawan bulan ini', priority: 'Medium', status: 'Pending', deadline: '2024-01-30', assignee: 'HRD' },
];

const getPriorityColor = (priority) => {
    switch (priority) {
        case 'High': return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400';
        case 'Medium': return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400';
        case 'Low': return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
        default: return 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300';
    }
};

const getStatusColor = (status) => {
    switch (status) {
        case 'Completed': return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
        case 'In Progress': return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400';
        case 'Pending': return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400';
        default: return 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300';
    }
};

export const TasksPage = () => {
    const [tasks, setTasks] = useState(mockTasks);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [filter, setFilter] = useState('all');
    const [searchTerm, setSearchTerm] = useState('');

    const filteredTasks = tasks
        .filter(task => filter === 'all' ? true : task.status.toLowerCase() === filter.toLowerCase())
        .filter(task => task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            task.assignee.toLowerCase().includes(searchTerm.toLowerCase()));

    const stats = {
        total: tasks.length,
        completed: tasks.filter(t => t.status === 'Completed').length,
        inProgress: tasks.filter(t => t.status === 'In Progress').length,
        pending: tasks.filter(t => t.status === 'Pending').length
    };

    return (
        <div className="p-6">
            <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Manajemen Tugas</h2>
                <p className="text-gray-600 dark:text-gray-400 mt-1">Kelola dan monitor tugas karyawan</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <StatCard title="Total Tugas" value={stats.total} icon="CheckSquare" color="blue" />
                <StatCard title="Selesai" value={stats.completed} icon="CheckSquare" color="green" />
                <StatCard title="Sedang Berjalan" value={stats.inProgress} icon="Clock" color="orange" />
                <StatCard title="Pending" value={stats.pending} icon="Calendar" color="yellow" />
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
                <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                    <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                        <div className="flex gap-2 flex-wrap">
                            <button
                                onClick={() => setFilter('all')}
                                className={`px-3 py-1 rounded-lg transition-colors ${filter === 'all' ? 'bg-blue-500 text-white' : 'bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600'}`}
                            >
                                Semua ({stats.total})
                            </button>
                            <button
                                onClick={() => setFilter('pending')}
                                className={`px-3 py-1 rounded-lg transition-colors ${filter === 'pending' ? 'bg-blue-500 text-white' : 'bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600'}`}
                            >
                                Pending ({stats.pending})
                            </button>
                            <button
                                onClick={() => setFilter('in progress')}
                                className={`px-3 py-1 rounded-lg transition-colors ${filter === 'in progress' ? 'bg-blue-500 text-white' : 'bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600'}`}
                            >
                                In Progress ({stats.inProgress})
                            </button>
                            <button
                                onClick={() => setFilter('completed')}
                                className={`px-3 py-1 rounded-lg transition-colors ${filter === 'completed' ? 'bg-blue-500 text-white' : 'bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600'}`}
                            >
                                Completed ({stats.completed})
                            </button>
                        </div>
                        <div className="flex gap-2">
                            <div className="w-64">
                                <SearchBar value={searchTerm} onChange={setSearchTerm} placeholder="Cari tugas..." />
                            </div>
                            <button
                                onClick={() => setIsModalOpen(true)}
                                className="flex items-center px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                            >
                                <Plus className="w-4 h-4 mr-2" />
                                Tambah Tugas
                            </button>
                        </div>
                    </div>
                </div>

                <div className="divide-y divide-gray-200 dark:divide-gray-700">
                    {filteredTasks.map((task) => (
                        <div key={task.id} className="p-6 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                            <div className="flex items-start justify-between">
                                <div className="flex-1">
                                    <div className="flex items-center gap-3 mb-2 flex-wrap">
                                        <h3 className="font-semibold text-gray-900 dark:text-white">{task.title}</h3>
                                        <span className={`px-2 py-1 rounded-full text-xs font-medium flex items-center ${getPriorityColor(task.priority)}`}>
                                            <Flag className="w-3 h-3 mr-1" />
                                            {task.priority === 'High' ? 'Tinggi' : task.priority === 'Medium' ? 'Sedang' : 'Rendah'}
                                        </span>
                                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(task.status)}`}>
                                            {task.status === 'In Progress' ? 'Sedang Berjalan' : task.status}
                                        </span>
                                    </div>
                                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{task.description}</p>
                                    <div className="flex items-center gap-4 text-xs text-gray-500">
                                        <span className="flex items-center">
                                            <Calendar className="w-3 h-3 mr-1" />
                                            Deadline: {formatDate(task.deadline)}
                                        </span>
                                        <span>Assignee: {task.assignee}</span>
                                    </div>
                                </div>
                                <div className="flex gap-2 ml-4">
                                    <button className="text-blue-500 hover:text-blue-700 transition-colors">
                                        <Edit className="w-4 h-4" />
                                    </button>
                                    <button className="text-red-500 hover:text-red-700 transition-colors">
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                    {filteredTasks.length === 0 && (
                        <div className="text-center py-12">
                            <p className="text-gray-500 dark:text-gray-400">Tidak ada tugas yang ditemukan</p>
                        </div>
                    )}
                </div>
            </div>

            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Tambah Tugas Baru" size="lg">
                <form className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium mb-2">Judul Tugas</label>
                        <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-2">Deskripsi</label>
                        <textarea rows="3" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600"></textarea>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium mb-2">Prioritas</label>
                            <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600">
                                <option>High</option>
                                <option>Medium</option>
                                <option>Low</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-2">Status</label>
                            <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600">
                                <option>Pending</option>
                                <option>In Progress</option>
                                <option>Completed</option>
                            </select>
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium mb-2">Deadline</label>
                            <input type="date" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-2">Assignee</label>
                            <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600" />
                        </div>
                    </div>
                    <div className="flex justify-end gap-2 pt-4">
                        <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 bg-gray-300 rounded-lg hover:bg-gray-400 transition-colors">Batal</button>
                        <button type="submit" className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors">Simpan</button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};