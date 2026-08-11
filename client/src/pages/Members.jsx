import React, { useState, useEffect, useContext } from 'react';
import API from '../services/api';
import { AuthContext } from '../context/AuthContext';
import { Users, Trash2, Shield, UserCheck } from 'lucide-react';

export const Members = () => {
    const { user } = useContext(AuthContext);
    const [members, setMembers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const fetchMembers = async () => {
        try {
            setLoading(true);
            const response = await API.get('/members');
            // Safely extract members array from backend payload: { success, count, members: [...] }
            setMembers(response.data.members || []);
        } catch (err) {
            console.error('Failed to fetch members', err);
            setError('Could not load members list.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchMembers();
    }, []);

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this member?')) return;
        try {
            await API.delete(`/members/${id}`);
            setMembers(members.filter((m) => m._id !== id));
        } catch (err) {
            alert(err.response?.data?.message || 'Failed to delete member');
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                <div>
                    <h1 className="text-2xl font-black text-[#0A192F]">Club Members</h1>
                    <p className="text-sm text-gray-500 mt-1">Manage and view all registered community members.</p>
                </div>
                <div className="bg-blue-50 text-[#002D82] px-4 py-2 rounded-xl font-bold flex items-center gap-2">
                    <Users size={18} /> Total: {members.length}
                </div>
            </div>

            {error && <div className="bg-red-50 text-red-600 p-4 rounded-xl text-sm">{error}</div>}

            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                {loading ? (
                    <div className="text-center py-12 text-gray-400 font-medium">Loading members...</div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-gray-50 border-b border-gray-100 text-xs font-bold text-gray-400 uppercase tracking-wider">
                                    <th className="p-4">Full Name</th>
                                    <th className="p-4">Email</th>
                                    <th className="p-4">Division</th>
                                    <th className="p-4">Year</th>
                                    {user?.role === 'Admin' && <th className="p-4 text-right">Actions</th>}
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100 text-sm">
                                {members.length > 0 ? (
                                    members.map((m) => (
                                        <tr key={m._id} className="hover:bg-gray-50/50 transition">
                                            <td className="p-4 font-bold text-[#0A192F] flex items-center gap-2">
                                                <UserCheck size={16} className="text-blue-500" />
                                                {m.fullName}
                                            </td>
                                            <td className="p-4 text-gray-600">{m.email}</td>
                                            <td className="p-4">
                                                <span className="px-3 py-1 bg-blue-50 text-[#002D82] rounded-full text-xs font-semibold">
                                                    {m.division}
                                                </span>
                                            </td>
                                            <td className="p-4 text-gray-600">{m.year}</td>
                                            {user?.role === 'Admin' && (
                                                <td className="p-4 text-right">
                                                    <button
                                                        onClick={() => handleDelete(m._id)}
                                                        className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition"
                                                        title="Delete Member"
                                                    >
                                                        <Trash2 size={16} />
                                                    </button>
                                                </td>
                                            )}
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="5" className="text-center py-12 text-gray-400">
                                            No members found in the database.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
};