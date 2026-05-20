import React, { useState } from 'react';
import { Search, Bell, Sun, Moon, User, Settings, LogOut } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { LogoutButton } from '../common/LogoutButton';

export const Navbar = ({ darkMode, setDarkMode }) => {
    const [showProfile, setShowProfile] = useState(false);
    const { user } = useAuth();

    return (
        <nav className="bg-white dark:bg-gray-800 shadow-sm sticky top-0 z-40">
            <div className="px-6 py-3 flex justify-between items-center">
                <div className="flex items-center flex-1">
                    <div className="relative w-96">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                        <input
                            type="text"
                            placeholder="Cari..."
                            className="w-full pl-10 pr-4 py-2 border border-gray-200 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white transition-all"
                        />
                    </div>
                </div>

                <div className="flex items-center space-x-3">
                    <button
                        onClick={() => setDarkMode(!darkMode)}
                        className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                    >
                        {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                    </button>

                    <button className="relative p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                        <Bell className="w-5 h-5" />
                        <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
                    </button>

                    <div className="relative">
                        <button
                            onClick={() => setShowProfile(!showProfile)}
                            className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                        >
                            <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-semibold">
                                {user?.avatar || 'A'}
                            </div>
                            <span className="text-sm font-medium hidden sm:inline">{user?.name || 'Admin User'}</span>
                        </button>

                        {showProfile && (
                            <div className="absolute right-0 mt-2 w-64 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 z-50">
                                <div className="px-4 py-3 border-b border-gray-200 dark:border-gray-700">
                                    <div className="flex items-center space-x-3">
                                        <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-semibold">
                                            {user?.avatar || 'A'}
                                        </div>
                                        <div>
                                            <p className="text-sm font-semibold text-gray-900 dark:text-white">{user?.name || 'Admin User'}</p>
                                            <p className="text-xs text-gray-500">{user?.email || 'admin@example.com'}</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="py-2">
                                    <button className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors flex items-center">
                                        <User className="w-4 h-4 mr-3" />
                                        Profile
                                    </button>
                                    <button className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors flex items-center">
                                        <Settings className="w-4 h-4 mr-3" />
                                        Settings
                                    </button>
                                    <div className="border-t border-gray-200 dark:border-gray-700 my-1"></div>
                                    <div className="px-4 py-2">
                                        <LogoutButton variant="dropdown" />
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};