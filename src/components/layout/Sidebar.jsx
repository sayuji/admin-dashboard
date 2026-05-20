import React from 'react';
import * as Icons from 'lucide-react';
import { MENU_ITEMS } from '../../utils/constants';
import { LogoutButton } from '../common/LogoutButton';

export const Sidebar = ({ activeTab, setActiveTab }) => {
    return (
        <div className="fixed left-0 top-0 h-full w-64 bg-gradient-to-b from-gray-900 to-gray-800 text-white shadow-xl">
            <div className="flex items-center justify-center h-16 border-b border-gray-700">
                <div className="flex items-center space-x-2">
                    <Icons.LayoutDashboard className="w-6 h-6 text-blue-400" />
                    <h1 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                        Admin Dashboard
                    </h1>
                </div>
            </div>

            <nav className="mt-8 px-4">
                {MENU_ITEMS.map((item) => {
                    const IconComponent = Icons[item.icon];
                    return (
                        <button
                            key={item.id}
                            onClick={() => setActiveTab(item.id)}
                            className={`w-full flex items-center px-4 py-3 mb-2 rounded-lg text-gray-300 transition-all duration-200 ${activeTab === item.id
                                    ? 'bg-gray-700 text-white shadow-lg'
                                    : 'hover:bg-gray-700/50 hover:text-white'
                                }`}
                        >
                            <IconComponent className={`w-5 h-5 mr-3 ${item.color}`} />
                            <span className="font-medium">{item.name}</span>
                            {activeTab === item.id && (
                                <div className="ml-auto w-1 h-8 bg-blue-500 rounded-full" />
                            )}
                        </button>
                    );
                })}
            </nav>

            <div className="absolute bottom-0 w-full border-t border-gray-700 p-4">
                <button className="w-full flex items-center px-4 py-2 rounded-lg text-gray-300 hover:bg-gray-700/50 hover:text-white transition-colors">
                    <Icons.Settings className="w-5 h-5 mr-3" />
                    <span>Pengaturan</span>
                </button>
                <LogoutButton variant="sidebar" />
            </div>
        </div>
    );
};