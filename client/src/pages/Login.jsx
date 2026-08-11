import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Eye, EyeOff } from 'lucide-react';

export const Login = () => {
    const [email, setEmail] = useState('robertallen@example.com');
    const [password, setPassword] = useState('password123');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await login(email, password);
            navigate('/');
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to login');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#F4F5F7] p-6">
            <div className="bg-white w-full max-w-lg p-12 rounded-3xl shadow-xl border border-gray-100">
                <div className="flex items-center gap-3 mb-8">
                    <div className="w-10 h-10 bg-[#002D82] rounded-xl flex items-center justify-center text-white font-bold text-xl">⚡</div>
                    <span className="text-2xl font-black tracking-tight text-[#0A192F]">Logoipsum</span>
                </div>
                <h2 className="text-3xl font-bold text-[#0A192F] mb-2">Welcome 👋</h2>
                <p className="text-gray-400 mb-8 text-sm">Please login here</p>

                {error && <div className="mb-4 p-3 bg-red-50 text-red-600 rounded-xl text-sm">{error}</div>}

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-xs font-semibold text-[#002D82] mb-2 uppercase tracking-wider">Email Address</label>
                        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="w-full px-4 py-3.5 rounded-xl border border-blue-900/30 focus:outline-none focus:ring-2 focus:ring-[#002D82] text-sm text-gray-800" />
                    </div>
                    <div className="relative">
                        <label className="block text-xs font-semibold text-[#002D82] mb-2 uppercase tracking-wider">Password</label>
                        <input type={showPassword ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} required className="w-full px-4 py-3.5 rounded-xl border border-blue-900/30 focus:outline-none focus:ring-2 focus:ring-[#002D82] text-sm text-gray-800" />
                        <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-11 text-gray-400 hover:text-gray-600">
                            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                        </button>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                        <label className="flex items-center gap-2 cursor-pointer">
                            <input type="checkbox" className="w-4 h-4 accent-[#002D82] rounded" /> Remember Me
                        </label>
                    </div>
                    <button type="submit" className="w-full py-4 bg-[#002D82] text-white font-semibold rounded-xl hover:bg-blue-900 transition shadow-lg shadow-blue-900/20">Login</button>
                </form>
                <p className="mt-6 text-center text-sm text-gray-500">Don't have an account? <Link to="/signup" className="text-[#002D82] font-semibold hover:underline">Sign up</Link></p>
            </div>
        </div>
    );
};