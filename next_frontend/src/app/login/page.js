"use client";

import { useState, useContext, useEffect } from 'react';
import { AuthContext } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function Login() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const { login, user, loading } = useContext(AuthContext);
    const router = useRouter();

    useEffect(() => {
        if (user) {
            router.push('/');
        }
    }, [user, router]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            await login(username, password);
            router.push('/');
        } catch (err) {
            setError(err.response?.data?.error || err.response?.data?.errors?.[0]?.msg || 'Login failed');
            setIsSubmitting(false);
        }
    };

    if (loading || user) return null;

    return (
        <div className="min-h-[calc(100vh-5rem)] flex flex-col justify-center py-16 sm:px-6 lg:px-8 bg-[var(--color-classic-bg)]">
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: "url('https://www.transparenttextures.com/patterns/always-grey.png')" }}></div>
            <div className="relative sm:mx-auto sm:w-full sm:max-w-md text-center">
                <h2 className="mt-2 text-4xl font-serif text-[var(--color-classic-accent)] mb-2 font-bold tracking-tight">Welcome Back</h2>
                <p className="text-[var(--color-classic-muted)] text-lg font-serif italic mb-8">Access your personalized workspace.</p>
            </div>

            <div className="relative mt-2 sm:mx-auto sm:w-full sm:max-w-md">
                <div className="card">
                    <form className="space-y-6" onSubmit={handleSubmit}>
                        {error && (
                            <div className="bg-[#FFF4F4] border-l-4 border-red-800 p-4">
                                <p className="text-sm font-medium text-red-900">{error}</p>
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

                        <div className="pt-2">
                            <button type="submit" className="btn-primary w-full tracking-widest uppercase" disabled={isSubmitting}>
                                {isSubmitting ? 'Authenticating...' : 'Sign In'}
                            </button>
                        </div>
                    </form>

                    <div className="mt-8 pt-6 border-t border-[var(--color-classic-border)] text-center">
                        <p className="text-sm text-[var(--color-classic-muted)]">
                            Don't have an account?{' '}
                            <Link href="/register" className="font-semibold text-[var(--color-classic-accent)] link-hover">
                                Create one
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
