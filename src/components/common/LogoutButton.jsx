import React, { useState } from 'react';
import { LogOut, AlertCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Modal } from './Modal';

export const LogoutButton = ({ variant = 'sidebar' }) => {
    const [showConfirm, setShowConfirm] = useState(false);
    const { logout } = useAuth();

    const handleLogout = () => {
        logout();
        setShowConfirm(false);
    };

    if (variant === 'sidebar') {
        return (
            <>
                <button
                    onClick={() => setShowConfirm(true)}
                    className="w-full flex items-center px-4 py-2 rounded-lg text-red-400 hover:bg-red-900/20 transition-colors mt-2"
                >
                    <LogOut className="w-5 h-5 mr-3" />
                    <span>Keluar</span>
                </button>

                <Modal
                    isOpen={showConfirm}
                    onClose={() => setShowConfirm(false)}
                    title="Konfirmasi Keluar"
                    size="sm"
                >
                    <div className="text-center">
                        <div className="w-12 h-12 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
                            <AlertCircle className="w-6 h-6 text-red-500" />
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                            Apakah Anda yakin?
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400 mb-6">
                            Anda akan keluar dari dashboard admin.
                        </p>
                        <div className="flex gap-3">
                            <button
                                onClick={() => setShowConfirm(false)}
                                className="flex-1 px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
                            >
                                Batal
                            </button>
                            <button
                                onClick={handleLogout}
                                className="flex-1 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
                            >
                                Keluar
                            </button>
                        </div>
                    </div>
                </Modal>
            </>
        );
    }

    // Variant untuk dropdown di navbar
    return (
        <>
            <button
                onClick={() => setShowConfirm(true)}
                className="w-full flex items-center px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
            >
                <LogOut className="w-4 h-4 mr-3" />
                Keluar
            </button>

            <Modal
                isOpen={showConfirm}
                onClose={() => setShowConfirm(false)}
                title="Konfirmasi Keluar"
                size="sm"
            >
                <div className="text-center">
                    <div className="w-12 h-12 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
                        <AlertCircle className="w-6 h-6 text-red-500" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                        Apakah Anda yakin?
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-6">
                        Anda akan keluar dari dashboard admin.
                    </p>
                    <div className="flex gap-3">
                        <button
                            onClick={() => setShowConfirm(false)}
                            className="flex-1 px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
                        >
                            Batal
                        </button>
                        <button
                            onClick={handleLogout}
                            className="flex-1 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
                        >
                            Keluar
                        </button>
                    </div>
                </div>
            </Modal>
        </>
    );
};