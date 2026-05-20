import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within AuthProvider');
    }
    return context;
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        // Check if user is logged in on mount
        const checkAuth = () => {
            const token = localStorage.getItem('auth_token');
            const userData = localStorage.getItem('user_data');

            if (token && userData) {
                setUser(JSON.parse(userData));
            }
            setLoading(false);
        };

        checkAuth();
    }, []);

    const login = async (email, password) => {
        setLoading(true);
        setError(null);

        // Simulasi API call
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                // Validasi sederhana untuk demo
                if (email === 'admin@example.com' && password === 'admin123') {
                    const userData = {
                        id: 1,
                        name: 'Admin User',
                        email: 'admin@example.com',
                        role: 'super_admin',
                        avatar: 'A',
                        permissions: ['all']
                    };

                    const token = 'fake_jwt_token_' + Date.now();

                    localStorage.setItem('auth_token', token);
                    localStorage.setItem('user_data', JSON.stringify(userData));

                    setUser(userData);
                    setLoading(false);
                    resolve(userData);
                } else {
                    const errorMsg = 'Email atau password salah';
                    setError(errorMsg);
                    setLoading(false);
                    reject(errorMsg);
                }
            }, 1000);
        });
    };

    const logout = () => {
        localStorage.removeItem('auth_token');
        localStorage.removeItem('user_data');
        setUser(null);
        setError(null);
    };

    const updateUser = (userData) => {
        const updatedUser = { ...user, ...userData };
        localStorage.setItem('user_data', JSON.stringify(updatedUser));
        setUser(updatedUser);
    };

    const value = {
        user,
        loading,
        error,
        login,
        logout,
        updateUser,
        isAuthenticated: !!user
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};