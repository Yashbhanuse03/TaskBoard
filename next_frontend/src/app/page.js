"use client";

import { useEffect, useState, useContext } from 'react';
import api from '@/api/axios';
import { AuthContext } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';

export default function Dashboard() {
  const { user, loading } = useContext(AuthContext);
  const router = useRouter();

  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);

  const fetchTasks = async () => {
    try {
      const res = await api.get('/tasks');
      setTasks(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchStats = async () => {
    try {
      const res = await api.get('/tasks/admin/stats');
      setStats(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (user) {
      fetchTasks();
      if (user.role === 'admin') {
        fetchStats();
      }
    }
  }, [user]);

  const handleCreateTask = async (e) => {
    e.preventDefault();
    if (!title) {
      setError('Subject title is required');
      return;
    }
    setError('');
    try {
      await api.post('/tasks', { title, description });
      setTitle('');
      setDescription('');
      fetchTasks();
      if (user?.role === 'admin') fetchStats();
    } catch (err) {
      setError('Failed to record task');
    }
  };

  const handleDelete = async (id) => {
    try {
      if (!window.confirm("Are you sure you wish to discard this record?")) return;
      await api.delete(`/tasks/${id}`);
      fetchTasks();
      if (user?.role === 'admin') fetchStats();
    } catch (err) {
      console.error(err);
    }
  };

  const handleToggleStatus = async (task) => {
    try {
      const newStatus = task.status === 'completed' ? 'pending' : 'completed';
      await api.put(`/tasks/${task.id}`, { status: newStatus });
      fetchTasks();
    } catch (err) {
      console.error(err);
    }
  };

  if (loading || !user) {
    return null; // Let the AuthProvider handle the global loading state
  }

  return (
    <div className="bg-[var(--color-classic-bg)] min-h-[calc(100vh-5rem)] pb-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <header className="mb-12 border-b border-[var(--color-classic-border)] pb-6 flex justify-between items-end">
          <div>
            <h1 className="text-4xl text-[var(--color-classic-accent)]">
              Chronicle
            </h1>
            <p className="mt-3 text-[var(--color-classic-muted)] text-lg font-serif italic">Archive and examine your ongoing tasks.</p>
          </div>
          <div className="text-right">
            <p className="text-sm font-medium tracking-widest uppercase text-[var(--color-classic-muted)]">Librarian</p>
            <p className="text-lg font-serif text-[var(--color-classic-accent)]">{user?.username}</p>
          </div>
        </header>

        {user?.role === 'admin' && stats && (
          <div className="mb-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div className="card relative overflow-hidden bg-[var(--color-classic-surface)]">
              <div className="absolute top-0 right-0 p-4 opacity-5 text-9xl font-serif">I</div>
              <dt className="text-xs font-bold text-[var(--color-classic-muted)] uppercase tracking-widest mb-2 z-10 relative">Catalogued Patrons</dt>
              <dd className="mt-2 text-6xl font-serif text-[var(--color-classic-accent)] z-10 relative">{stats.users}</dd>
            </div>
            <div className="card relative overflow-hidden bg-[var(--color-classic-surface)]">
              <div className="absolute top-0 right-0 p-4 opacity-5 text-9xl font-serif">II</div>
              <dt className="text-xs font-bold text-[var(--color-classic-muted)] uppercase tracking-widest mb-2 z-10 relative">Global Records</dt>
              <dd className="mt-2 text-6xl font-serif text-[var(--color-classic-accent)] z-10 relative">{stats.tasks}</dd>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <div className="card sticky top-24 bg-[var(--color-classic-surface)]">
              <h2 className="text-2xl mb-6 pb-4 border-b border-[var(--color-classic-border)] font-serif text-[var(--color-classic-accent)]">Pen a New Entry</h2>
              <form onSubmit={handleCreateTask} className="space-y-6">
                {error && <p className="text-red-800 text-sm font-medium">{error}</p>}
                <div>
                  <label className="block text-xs uppercase tracking-widest font-bold text-[var(--color-classic-muted)] mb-2">Subject</label>
                  <input
                    type="text"
                    className="input-field"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Enter the title..."
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest font-bold text-[var(--color-classic-muted)] mb-2">Details</label>
                  <textarea
                    className="input-field min-h-[120px]"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Elaborate on the subject..."
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="btn-primary w-full tracking-widest uppercase"
                >
                  Inscribe Record
                </button>
              </form>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="card p-0 overflow-hidden bg-[#FAF9F6]">
              <div className="bg-[var(--color-classic-surface)] px-8 py-5 border-b border-[var(--color-classic-border)] flex justify-between items-center">
                <h3 className="text-sm uppercase tracking-widest font-bold text-[var(--color-classic-muted)]">
                  {user?.role === 'admin' ? 'Universal Registry' : 'Personal Registry'}
                </h3>
                <span className="text-sm font-serif italic text-[var(--color-classic-muted)]">{tasks.length} items logged</span>
              </div>
              <ul className="divide-y divide-[var(--color-classic-border)]">
                {tasks.length === 0 ? (
                  <li className="px-8 py-16 text-center">
                    <p className="text-[var(--color-classic-muted)] text-xl font-serif italic">The registry is currently silent.</p>
                  </li>
                ) : (
                  tasks.map((task) => (
                    <li key={task.id} className="px-8 py-6 hover:bg-white transition-colors group">
                      <div className="flex items-start justify-between">
                        <div className="flex items-start gap-5 flex-1 pr-4">
                          <button
                            onClick={() => handleToggleStatus(task)}
                            className={`mt-1 flex-shrink-0 w-5 h-5 border-2 rounded-sm flex items-center justify-center transition-colors ${task.status === 'completed'
                                ? 'bg-[var(--color-classic-accent)] border-[var(--color-classic-accent)] text-white'
                                : 'border-[var(--color-classic-muted)] hover:border-[var(--color-classic-accent)] text-transparent'
                              }`}
                          >
                            <svg viewBox="0 0 14 14" fill="none" className={`w-3 h-3 ${task.status === 'completed' ? 'opacity-100' : 'opacity-0'}`}>
                              <path d="M3 8L6 11L11 3.5" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
                            </svg>
                          </button>
                          <div>
                            <p className={`text-xl font-serif ${task.status === 'completed' ? 'text-[var(--color-classic-muted)] line-through' : 'text-[var(--color-classic-accent)] font-semibold'}`}>
                              {task.title}
                            </p>
                            {task.description && (
                              <p className={`mt-2 text-sm leading-relaxed ${task.status === 'completed' ? 'text-[var(--color-classic-muted)] opacity-70' : 'text-[var(--color-classic-text)]'}`}>
                                {task.description}
                              </p>
                            )}
                          </div>
                        </div>
                        <div className="flex-shrink-0 flex flex-col items-end gap-3 justify-center h-full">
                          {user?.role === 'admin' && (
                            <span className="inline-flex font-serif text-sm tracking-wide text-[var(--color-classic-muted)] italic">
                              Authored by {task.username || task.user_id}
                            </span>
                          )}
                          <div className="flex items-center gap-4">
                            <span className={`inline-flex items-center px-3 py-1 text-[10px] uppercase tracking-widest font-bold border ${task.status === 'completed' ? 'bg-[#f4f4f5] border-[var(--color-classic-border)] text-[var(--color-classic-muted)]' : 'border-[var(--color-classic-accent)] text-[var(--color-classic-accent)]'
                              }`}>
                              {task.status}
                            </span>
                            <button
                              onClick={() => handleDelete(task.id)}
                              className="text-xs uppercase tracking-widest font-bold text-[var(--color-classic-muted)] hover:text-red-800 transition-colors opacity-0 group-hover:opacity-100"
                              title="Discard"
                            >
                              Discard
                            </button>
                          </div>
                        </div>
                      </div>
                    </li>
                  ))
                )}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
