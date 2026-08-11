import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import API from '../services/api';
import { Users, Layers, CheckCircle2, Clock } from 'lucide-react';

export const Dashboard = () => {
    const { user } = useContext(AuthContext);
    const [stats, setStats] = useState({ membersCount: 0, divisionsCount: 0, attendanceRate: '0%' });

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const { data: members } = await API.get('/members');
                setStats({
                    membersCount: members.length,
                    divisionsCount: new Set(members.map(m => m.division)).size,
                    attendanceRate: '75%' // Replace with backend metric if available
                });
            } catch (err) {
                console.error('Failed to load dashboard data', err);
            }
        };
        fetchDashboardData();
    }, []);

    return (
        <div className="space-y-6">
            <div className="bg-gradient-to-r from-[#4A86F7] to-[#3B71CA] rounded-3xl p-8 text-white flex justify-between items-center shadow-lg relative overflow-hidden">
                <div className="max-w-xl z-10">
                    <span className="px-3 py-1 bg-red-500 text-white rounded-full text-xs font-bold uppercase tracking-wider">Members</span>
                    <h2 className="text-3xl font-extrabold mt-3 mb-2">Cross-division knowledge-sharing</h2>
                    <p className="text-blue-100 text-sm mb-6">Collaborate seamlessly across engineering, design, and product divisions.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                    <div className="flex justify-between items-center mb-4 text-gray-400">
                        <Users size={22} className="text-[#002D82]" />
                    </div>
                    <p className="text-sm text-gray-400 font-medium">Total Members</p>
                    <h3 className="text-3xl font-black text-[#0A192F] mt-1">{stats.membersCount}</h3>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                    <div className="flex justify-between items-center mb-4 text-gray-400">
                        <Layers size={22} className="text-[#002D82]" />
                    </div>
                    <p className="text-sm text-gray-400 font-medium">Total Divisions</p>
                    <h3 className="text-3xl font-black text-[#0A192F] mt-1">{stats.divisionsCount}</h3>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                    <div className="flex justify-between items-center mb-4 text-gray-400">
                        <CheckCircle2 size={22} className="text-[#002D82]" />
                    </div>
                    <p className="text-sm text-gray-400 font-medium">Attendance Rate</p>
                    <h3 className="text-3xl font-black text-[#0A192F] mt-1">{stats.attendanceRate}</h3>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                    <div className="flex justify-between items-center mb-4 text-gray-400">
                        <Clock size={22} className="text-[#002D82]" />
                    </div>
                    <p className="text-sm text-gray-400 font-medium">Active User</p>
                    <h3 className="text-lg font-bold text-[#0A192F] mt-1 truncate">{user?.fullName}</h3>
                </div>
            </div>
        </div>
    );
};