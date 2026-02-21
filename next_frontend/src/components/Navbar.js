"use client";

import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function Navbar() {
    const { user, logout } = useContext(AuthContext);
    const router = useRouter();

    const handleLogout = () => {
        logout();
        router.push('/login');
    };

    return (
        <nav className="bg-[var(--color-classic-surface)] border-b border-[var(--color-classic-border)] sticky top-0 z-50">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">
                    <div className="flex">
                        <Link href="/" className="flex-shrink-0 flex items-center font-serif text-3xl font-bold tracking-wider text-[var(--color-classic-accent)] italic">
                            TaskBoard.
                        </Link>
                    </div>
                    <div className="flex items-center gap-6">
                        {user ? (
                            <>
                                <div className="flex items-center gap-2 text-sm text-[var(--color-classic-muted)]">
                                    <span className="font-medium text-[var(--color-classic-accent)]">{user.username}</span>
                                    <span className="text-xs uppercase tracking-widest bg-[var(--color-classic-bg)] px-2 py-0.5 border border-[var(--color-classic-border)]">{user.role}</span>
                                </div>
                                <button
                                    onClick={handleLogout}
                                    className="link-hover text-sm font-medium uppercase tracking-widest text-[var(--color-classic-muted)] transition-colors py-1"
                                >
                                    Logout
                                </button>
                            </>
                        ) : (
                            <>
                                <Link
                                    href="/login"
                                    className="link-hover text-sm font-medium uppercase tracking-widest text-[var(--color-classic-muted)]"
                                >
                                    Log In
                                </Link>
                                <Link
                                    href="/register"
                                    className="btn-primary"
                                >
                                    Start Now
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
}
