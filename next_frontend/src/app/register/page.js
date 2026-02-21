"use client";

import { useState, useContext, useEffect } from 'react';
import { AuthContext } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function Register() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('user');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const { registerUser, user, loading } = useContext(AuthContext);
    const router = useRouter();

    useEffect(() => {
        if (user) {
            router.push('/');
        }
    }, [user, router]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setIsSubmitting(true);
        try {
            await registerUser(username, password, role);
            setSuccess('Registration successful. Redirecting to login...');
            setTimeout(() => router.push('/login'), 2000);
        } catch (err) {
            setError(err.response?.data?.error || err.response?.data?.errors?.[0]?.msg || 'Registration failed');
            setIsSubmitting(false);
        }
    };

    if (loading || user) return null;

    return (
        <div className="min-h-[calc(100vh-5rem)] flex flex-col justify-center py-16 sm:px-6 lg:px-8 bg-[var(--color-classic-bg)]">
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: "url('https://www.transparenttextures.com/patterns/always-grey.png')" }}></div>
            <div className="relative sm:mx-auto sm:w-full sm:max-w-md text-center">
                <h2 className="mt-2 text-4xl font-serif text-[var(--color-classic-accent)] mb-2 font-bold tracking-tight">Engage With Us</h2>
                <p className="text-[var(--color-classic-muted)] text-lg font-serif italic mb-8">Join the classic task management experience.</p>
            </div>

            <div className="relative mt-2 sm:mx-auto sm:w-full sm:max-w-md">
                <div className="card border-t-4 border-[var(--color-classic-accent)]">
                    <form className="space-y-6" onSubmit={handleSubmit}>
                        {error && (
                            <div className="bg-[#FFF4F4] border-l-4 border-red-800 p-4">
                                <p className="text-sm font-medium text-red-900">{error}</p>
                            </div>
                        )}
                        {success && (
                            <div className="bg-[#F4FFF8] border-l-4 border-green-800 p-4">
                                <p className="text-sm font-medium text-green-900">{success}</p>
                            </div>
                        )}
                        <div>
                            <label className="block text-xs uppercase tracking-widest font-bold text-[var(--color-classic-muted)] mb-2">Username</label>
                            <input
                                type="text"
                                required
                                className="input-field"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                            />
                        </div>

                        <div>
                            <label className="block text-xs uppercase tracking-widest font-bold text-[var(--color-classic-muted)] mb-2">Password</label>
                            <input
                                type="password"
                                required
                                className="input-field"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>

                        <div>
                            <label className="block text-xs uppercase tracking-widest font-bold text-[var(--color-classic-muted)] mb-2">Account Type</label>
                            <select
                                value={role}
                                onChange={(e) => setRole(e.target.value)}
                                className="input-field bg-white bg-none"
                            >
                                <option value="user">Standard User</option>
                                <option value="admin">Administrator</option>
                            </select>
                        </div>

                        <div className="pt-2">
                            <button type="submit" className="btn-primary w-full tracking-widest uppercase" disabled={isSubmitting}>
                                {isSubmitting ? 'Processing...' : 'Register'}
                            </button>
                        </div>
                    </form>

                    <div className="mt-8 pt-6 border-t border-[var(--color-classic-border)] text-center">
                        <p className="text-sm text-[var(--color-classic-muted)]">
                            Already have an account?{' '}
                            <Link href="/login" className="font-semibold text-[var(--color-classic-accent)] link-hover">
                                Sign in
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
