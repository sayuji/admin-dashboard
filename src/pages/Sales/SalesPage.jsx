import React, { useState } from 'react';
import { Plus, Filter, Download } from 'lucide-react';
import { StatCard } from '../../components/common/StatCard';
import { SearchBar } from '../../components/common/SearchBar';
import { DataTable } from '../../components/common/DataTable';
import { Modal } from '../../components/common/Modal';
import { Pagination } from '../../components/common/Pagination';
import { formatRupiah, formatDate } from '../../utils/formatters';

const salesColumns = [
    { header: 'ID', accessor: 'id' },
    { header: 'Produk', accessor: 'product' },
    { header: 'Quantity', accessor: 'quantity' },
    { header: 'Harga', render: (row) => formatRupiah(row.price) },
    { header: 'Total', render: (row) => formatRupiah(row.total) },
    { header: 'Tanggal', render: (row) => formatDate(row.date) }
];

const mockSalesData = [
    { id: 1, product: 'Laptop', quantity: 2, price: 15000000, total: 30000000, date: '2024-01-15' },
    { id: 2, product: 'Mouse', quantity: 5, price: 150000, total: 750000, date: '2024-01-16' },
    { id: 3, product: 'Keyboard', quantity: 3, price: 350000, total: 1050000, date: '2024-01-17' },
    { id: 4, product: 'Monitor', quantity: 1, price: 2500000, total: 2500000, date: '2024-01-18' },
    { id: 5, product: 'Headset', quantity: 4, price: 500000, total: 2000000, date: '2024-01-19' },
    { id: 6, product: 'Webcam', quantity: 2, price: 750000, total: 1500000, date: '2024-01-20' },
    { id: 7, product: 'Printer', quantity: 1, price: 2000000, total: 2000000, date: '2024-01-21' },
];

export const SalesPage = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const [salesData, setSalesData] = useState(mockSalesData);
    const itemsPerPage = 5;

    const filteredData = salesData.filter(item =>
        item.product.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const totalPages = Math.ceil(filteredData.length / itemsPerPage);
    const paginatedData = filteredData.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );

    const stats = {
        totalSales: 35250000,
        transactions: 156,
        productsSold: 342,
        avgTransaction: 226000
    };

    return (
        <div className="p-6">
            <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard Penjualan</h2>
                <p className="text-gray-600 dark:text-gray-400 mt-1">Kelola dan monitor data penjualan Anda</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <StatCard title="Total Penjualan" value={formatRupiah(stats.totalSales)} icon="ShoppingCart" color="blue" change={12.5} />
                <StatCard title="Transaksi" value={stats.transactions} icon="BarChart2" color="green" change={8.2} />
                <StatCard title="Produk Terjual" value={stats.productsSold} icon="Package" color="purple" change={-2.4} />
                <StatCard title="Rata-rata Transaksi" value={formatRupiah(stats.avgTransaction)} icon="Users" color="orange" change={5.1} />
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
                <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                    <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                        <div className="w-full sm:w-96">
                            <SearchBar value={searchTerm} onChange={setSearchTerm} placeholder="Cari produk..." />
                        </div>
                        <div className="flex gap-2">
                            <button className="flex items-center px-4 py-2 bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
                                <Filter className="w-4 h-4 mr-2" />
                                Filter
                            </button>
                            <button className="flex items-center px-4 py-2 bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
                                <Download className="w-4 h-4 mr-2" />
                                Export
                            </button>
                            <button
                                onClick={() => setIsModalOpen(true)}
                                className="flex items-center px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                            >
                                <Plus className="w-4 h-4 mr-2" />
                                Tambah Data
                            </button>
                        </div>
                    </div>
                </div>

                <DataTable columns={salesColumns} data={paginatedData} />

                <div className="px-6 py-4 border-t border-gray-200 dark:border-gray-700">
                    <Pagination
                        currentPage={currentPage}
                        totalPages={totalPages}
                        onPageChange={setCurrentPage}
                    />
                </div>
            </div>

            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Tambah Data Penjualan">
                <form className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium mb-2">Nama Produk</label>
                        <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-2">Quantity</label>
                        <input type="number" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600" />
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