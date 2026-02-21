import { useEffect, useState, useContext } from 'react';
import api from '../api/axios';
import { AuthContext } from '../context/AuthContext';
import { Plus, Trash2, CheckCircle, Circle, Edit2 } from 'lucide-react';

export default function Dashboard() {
    const { user } = useContext(AuthContext);
    const [tasks, setTasks] = useState([]);
    const [stats, setStats] = useState(null);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [error, setError] = useState('');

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
        fetchTasks();
        if (user?.role === 'admin') {
            fetchStats();
        }
    }, [user]);

    const handleCreateTask = async (e) => {
        e.preventDefault();
        if (!title) {
            setError("Title is required");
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
            setError('Failed to create task');
        }
    };

    const handleDelete = async (id) => {
        try {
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

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
                <p className="mt-2 text-gray-600">Welcome back, {user?.username}!</p>
            </div>

            {user?.role === 'admin' && stats && (
                <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="bg-white overflow-hidden shadow rounded-lg px-4 py-5 sm:p-6 border-l-4 border-indigo-500">
                        <dt className="text-sm font-medium text-gray-500 truncate">Total Users</dt>
                        <dd className="mt-1 text-3xl font-semibold text-gray-900">{stats.users}</dd>
                    </div>
                    <div className="bg-white overflow-hidden shadow rounded-lg px-4 py-5 sm:p-6 border-l-4 border-green-500">
                        <dt className="text-sm font-medium text-gray-500 truncate">Total Tasks System-wide</dt>
                        <dd className="mt-1 text-3xl font-semibold text-gray-900">{stats.tasks}</dd>
                    </div>
                </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-1">
                    <div className="bg-white shadow rounded-lg p-6">
                        <h2 className="text-lg font-medium text-gray-900 mb-4">Create New Task</h2>
                        <form onSubmit={handleCreateTask} className="space-y-4">
                            {error && <p className="text-red-500 text-sm">{error}</p>}
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Title</label>
                                <input
                                    type="text"
                                    className="mt-1 focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md py-2 px-3 border"
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Description</label>
                                <textarea
                                    className="mt-1 focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md py-2 px-3 border"
                                    rows="3"
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                ></textarea>
                            </div>
                            <button
                                type="submit"
                                className="w-full flex justify-center items-center gap-2 py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none"
                            >
                                <Plus size={16} /> Add Task
                            </button>
                        </form>
                    </div>
                </div>

                <div className="lg:col-span-2">
                    <div className="bg-white shadow rounded-lg overflow-hidden">
                        <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
                            <h3 className="text-lg leading-6 font-medium text-gray-900">
                                {user?.role === 'admin' ? 'All System Tasks' : 'Your Tasks'}
                            </h3>
                        </div>
                        <ul className="divide-y divide-gray-200">
                            {tasks.length === 0 ? (
                                <li className="px-4 py-8 text-center text-gray-500">No tasks found. Create one!</li>
                            ) : (
                                tasks.map((task) => (
                                    <li key={task.id} className="px-4 py-4 sm:px-6 hover:bg-gray-50 transition-colors">
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-4 flex-1">
                                                <button
                                                    onClick={() => handleToggleStatus(task)}
                                                    className={`flex-shrink-0 ${task.status === 'completed' ? 'text-green-500' : 'text-gray-300 hover:text-indigo-400'}`}
                                                >
                                                    {task.status === 'completed' ? <CheckCircle size={24} /> : <Circle size={24} />}
                                                </button>
                                                <div>
                                                    <p className={`text-sm font-medium ${task.status === 'completed' ? 'text-gray-400 line-through' : 'text-indigo-600 truncate'}`}>
                                                        {task.title}
                                                    </p>
                                                    <p className="mt-1 flex items-center text-sm text-gray-500">
                                                        {task.description}
                                                    </p>
                                                </div>
                                            </div>
                                            <div className="ml-4 flex-shrink-0 flex items-center gap-4">
                                                {user?.role === 'admin' && (
                                                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                                        User: {task.username || task.user_id}
                                                    </span>
                                                )}
                                                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${task.status === 'completed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                                                    }`}>
                                                    {task.status}
                                                </span>
                                                <button
                                                    onClick={() => handleDelete(task.id)}
                                                    className="text-red-400 hover:text-red-600 transition-colors"
                                                >
                                                    <Trash2 size={18} />
                                                </button>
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
    );
}
