import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

export const Signup = () => {
    const [formData, setFormData] = useState({ fullName: '', email: '', password: '', confirmPassword: '', division: 'Development', year: '4th' });
    const [error, setError] = useState('');
    const { signup } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (formData.password !== formData.confirmPassword) return setError('Passwords do not match');
        if (formData.password.length < 8) return setError('Password must be at least 8 characters');
        try {
            await signup(formData);
            navigate('/');
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#F4F5F7] p-6">
            <div className="bg-white w-full max-w-xl p-10 rounded-3xl shadow-xl border border-gray-100">
                <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 bg-[#002D82] rounded-xl flex items-center justify-center text-white font-bold text-xl">⚡</div>
                    <span className="text-2xl font-black tracking-tight text-[#0A192F]">Logoipsum</span>
                </div>
                <h2 className="text-2xl font-bold text-[#0A192F] mb-2">Create Account 🚀</h2>
                <p className="text-gray-400 mb-6 text-sm">Join our management system</p>

                {error && <div className="mb-4 p-3 bg-red-50 text-red-600 rounded-xl text-sm">{error}</div>}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-xs font-semibold text-[#002D82] mb-1 uppercase tracking-wider">Full Name</label>
                        <input type="text" name="fullName" onChange={handleChange} required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#002D82] text-sm" />
                    </div>
                    <div>
                        <label className="block text-xs font-semibold text-[#002D82] mb-1 uppercase tracking-wider">Email Address</label>
                        <input type="email" name="email" onChange={handleChange} required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#002D82] text-sm" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-semibold text-[#002D82] mb-1 uppercase tracking-wider">Password</label>
                            <input type="password" name="password" onChange={handleChange} required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#002D82] text-sm" />
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-[#002D82] mb-1 uppercase tracking-wider">Confirm Password</label>
                            <input type="password" name="confirmPassword" onChange={handleChange} required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#002D82] text-sm" />
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-semibold text-[#002D82] mb-1 uppercase tracking-wider">Division</label>
                            <select name="division" onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#002D82] text-sm bg-white">
                                <option>Development</option>
                                <option>Design</option>
                                <option>CPD</option>
                                <option>Cyber</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-[#002D82] mb-1 uppercase tracking-wider">Year</label>
                            <select name="year" onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#002D82] text-sm bg-white">
                                <option>1st</option><option>2nd</option><option>3rd</option><option>4th</option><option>5th</option>
                            </select>
                        </div>
                    </div>
                    <button type="submit" className="w-full py-4 bg-[#002D82] text-white font-semibold rounded-xl hover:bg-blue-900 transition shadow-lg shadow-blue-900/20 mt-2">Sign Up</button>
                </form>
                <p className="mt-4 text-center text-sm text-gray-500">Already have an account? <Link to="/login" className="text-[#002D82] font-semibold hover:underline">Login</Link></p>
            </div>
        </div>
    );
};