import React from 'react';
import * as Icons from 'lucide-react';

export const StatCard = ({ title, value, icon, color, change, subtitle }) => {
    const IconComponent = Icons[icon];

    return (
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
                <div className="flex-1">
                    <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">{title}</p>
                    <h3 className="text-2xl font-bold mt-2 text-gray-900 dark:text-white">{value}</h3>
                    {change && (
                        <p className={`text-sm mt-2 flex items-center ${change > 0 ? 'text-green-500' : 'text-red-500'}`}>
                            <span className="mr-1">{change > 0 ? '↑' : '↓'}</span>
                            {Math.abs(change)}% dari bulan lalu
                        </p>
                    )}
                    {subtitle && (
                        <p className="text-xs text-gray-400 mt-1">{subtitle}</p>
                    )}
                </div>
                <div className={`p-3 rounded-xl bg-${color}-50 dark:bg-${color}-900/20`}>
                    <IconComponent className={`w-6 h-6 text-${color}-500`} />
                </div>
            </div>
        </div>
    );
};