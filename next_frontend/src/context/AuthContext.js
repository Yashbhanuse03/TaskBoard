"use client";

import { createContext, useState, useEffect } from 'react';
import api from '../api/axios';
import { jwtDecode } from 'jwt-decode';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (token) {
            try {
                const decoded = jwtDecode(token);
                setUser({ username: decoded.username, role: decoded.role, id: decoded.id });
            } catch (err) {
                localStorage.removeItem('token');
            }
        }
        setLoading(false);
    }, []);

    const login = async (username, password) => {
        const res = await api.post('/auth/login', { username, password });
        localStorage.setItem('token', res.data.token);
        const decoded = jwtDecode(res.data.token);
        setUser({ username: decoded.username, role: decoded.role, id: decoded.id });
    };

    const registerUser = async (username, password, role) => {
        await api.post('/auth/register', { username, password, role });
    };

    const logout = () => {
        localStorage.removeItem('token');
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, registerUser, logout, loading }}>
            {!loading ? children : <div className="h-screen w-full flex items-center justify-center font-serif text-classic-muted italic">Loading...</div>}
        </AuthContext.Provider>
    );
};
