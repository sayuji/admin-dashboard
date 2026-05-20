import React, { useState } from 'react';
import { Plus, AlertCircle } from 'lucide-react';
import { StatCard } from '../../components/common/StatCard';
import { SearchBar } from '../../components/common/SearchBar';
import { DataTable } from '../../components/common/DataTable';
import { Modal } from '../../components/common/Modal';
import { formatRupiah } from '../../utils/formatters';

const inventoryColumns = [
    { header: 'Kode', accessor: 'code' },
    { header: 'Nama Barang', accessor: 'name' },
    { header: 'Kategori', accessor: 'category' },
    {
        header: 'Stok', render: (row) => (
            <span className={`font-medium ${getStockColor(row.stock, row.minStock)}`}>
                {row.stock}
            </span>
        )
    },
    { header: 'Harga', render: (row) => formatRupiah(row.price) },
    { header: 'Lokasi', accessor: 'location' }
];

const getStockColor = (stock, minStock) => {
    if (stock === 0) return 'text-red-600 dark:text-red-400';
    if (stock <= minStock) return 'text-orange-600 dark:text-orange-400';
    return 'text-green-600 dark:text-green-400';
};

const mockInventoryData = [
    { id: 1, code: 'BRG001', name: 'Laptop', category: 'Elektronik', stock: 15, minStock: 5, price: 15000000, location: 'Gudang A' },
    { id: 2, code: 'BRG002', name: 'Mouse', category: 'Aksesoris', stock: 45, minStock: 10, price: 150000, location: 'Gudang B' },
    { id: 3, code: 'BRG003', name: 'Keyboard', category: 'Aksesoris', stock: 3, minStock: 10, price: 350000, location: 'Gudang B' },
    { id: 4, code: 'BRG004', name: 'Monitor', category: 'Elektronik', stock: 8, minStock: 5, price: 2500000, location: 'Gudang A' },
    { id: 5, code: 'BRG005', name: 'Headset', category: 'Audio', stock: 0, minStock: 15, price: 500000, location: 'Gudang C' },
    { id: 6, code: 'BRG006', name: 'Webcam', category: 'Aksesoris', stock: 12, minStock: 8, price: 750000, location: 'Gudang B' },
    { id: 7, code: 'BRG007', name: 'Printer', category: 'Elektronik', stock: 5, minStock: 3, price: 2000000, location: 'Gudang A' },
];

export const InventoryPage = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 5;

    const filteredData = mockInventoryData.filter(item =>
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.code.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const totalPages = Math.ceil(filteredData.length / itemsPerPage);
    const paginatedData = filteredData.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );

    const lowStockItems = mockInventoryData.filter(item => item.stock <= item.minStock && item.stock > 0);
    const outOfStockItems = mockInventoryData.filter(item => item.stock === 0);
    const totalStock = mockInventoryData.reduce((sum, item) => sum + item.stock, 0);

    return (
        <div className="p-6">
            <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard Inventory</h2>
                <p className="text-gray-600 dark:text-gray-400 mt-1">Kelola stok dan barang inventory</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <StatCard title="Total Barang" value={mockInventoryData.length} icon="Package" color="purple" />
                <StatCard title="Total Stok" value={totalStock} icon="BarChart2" color="blue" />
                <StatCard title="Stok Menipis" value={lowStockItems.length} icon="AlertCircle" color="orange" />
                <StatCard title="Stok Habis" value={outOfStockItems.length} icon="AlertCircle" color="red" />
            </div>

            {outOfStockItems.length > 0 && (
                <div className="mb-6 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
                    <div className="flex items-start">
                        <AlertCircle className="w-5 h-5 text-red-600 mr-3 mt-0.5" />
                        <div>
                            <h4 className="font-semibold text-red-800 dark:text-red-200">Peringatan Stok Habis</h4>
                            <p className="text-sm text-red-700 dark:text-red-300">
                                Terdapat {outOfStockItems.length} barang yang stoknya habis. Segera lakukan pengadaan barang.
                            </p>
                        </div>
                    </div>
                </div>
            )}

            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
                <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                    <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                        <div className="w-full sm:w-96">
                            <SearchBar value={searchTerm} onChange={setSearchTerm} placeholder="Cari barang atau kode..." />
                        </div>
                        <button
                            onClick={() => setIsModalOpen(true)}
                            className="flex items-center px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                        >
                            <Plus className="w-4 h-4 mr-2" />
                            Tambah Barang
                        </button>
                    </div>
                </div>

                <DataTable columns={inventoryColumns} data={paginatedData} />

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

            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Tambah Barang" size="lg">
                <form className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium mb-2">Kode Barang</label>
                            <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-2">Nama Barang</label>
                            <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600" />
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium mb-2">Kategori</label>
                            <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600">
                                <option>Elektronik</option>
                                <option>Aksesoris</option>
                                <option>Audio</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-2">Lokasi</label>
                            <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600">
                                <option>Gudang A</option>
                                <option>Gudang B</option>
                                <option>Gudang C</option>
                            </select>
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium mb-2">Stok Awal</label>
                            <input type="number" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-2">Stok Minimal</label>
                            <input type="number" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600" />
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-2">Harga</label>
                        <input type="number" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600" />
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