import React, { useState, useEffect } from 'react';
import API from '../services/api';

export const Attendance = () => {
    const [members, setMembers] = useState([]);
    const [records, setRecords] = useState({});

    useEffect(() => {
        API.get('/members').then(res => setMembers(res.data));
    }, []);

    const handleStatusChange = (memberId, status) => {
        setRecords(prev => ({ ...prev, [memberId]: status }));
    };

    const handleSave = async () => {
        try {
            for (const [memberId, status] of Object.entries(records)) {
                await API.post('/attendance', { member: memberId, status });
            }
            alert('Attendance saved successfully!');
        } catch (err) {
            alert('Failed to save attendance');
        }
    };

    return (
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h2 className="text-xl font-bold text-[#0A192F]">Attendance Tracking</h2>
                    <p className="text-xs text-gray-400">Mark daily session records</p>
                </div>
                <button onClick={handleSave} className="px-6 py-2.5 bg-[#002D82] text-white rounded-xl text-sm font-semibold shadow-md">Save Attendance</button>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="border-b border-gray-100 text-xs text-gray-400 uppercase">
                            <th className="pb-3 font-semibold">Member Name</th>
                            <th className="pb-3 font-semibold">Division</th>
                            <th className="pb-3 font-semibold text-center">Attendance Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50 text-sm">
                        {members.map(m => (
                            <tr key={m._id} className="hover:bg-gray-50/50">
                                <td className="py-4 font-medium text-gray-800">{m.memberName}</td>
                                <td className="py-4 text-gray-500">{m.division}</td>
                                <td className="py-4 text-center">
                                    <div className="inline-flex gap-2">
                                        <button onClick={() => handleStatusChange(m._id, 'Present')} className={`px-4 py-1.5 rounded-lg text-xs font-semibold ${records[m._id] === 'Present' ? 'bg-[#002D82] text-white' : 'bg-gray-100 text-gray-600'}`}>Present</button>
                                        <button onClick={() => handleStatusChange(m._id, 'Absent')} className={`px-4 py-1.5 rounded-lg text-xs font-semibold ${records[m._id] === 'Absent' ? 'bg-red-500 text-white' : 'bg-gray-100 text-gray-600'}`}>Absent</button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};