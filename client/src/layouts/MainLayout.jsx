import React, { useContext } from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { LayoutDashboard, Users, CalendarCheck, Settings as SettingsIcon, Sun, Moon, LogOut } from 'lucide-react';

export const MainLayout = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();
    const location = useLocation();

    return (
        <div className="flex h-screen bg-[#F8F9FA] text-[#1E1E1E]">
            {/* Sidebar UI matching Figma exactly */}
            <aside className="w-64 bg-[#F0F2F5] border-r border-gray-200 flex flex-col justify-between p-6">
                <div>
                    <div className="flex items-center gap-3 mb-10">
                        <div className="w-9 h-9 bg-[#002D82] rounded-xl flex items-center justify-center text-white font-bold text-xl">⚡</div>
                        <span className="text-xl font-extrabold tracking-tight text-[#0A192F]">Logoipsum</span>
                    </div>
                    <nav className="space-y-2">
                        <Link to="/" className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition ${location.pathname === '/' ? 'bg-[#002D82] text-white shadow-md' : 'text-gray-600 hover:bg-gray-200'}`}>
                            <LayoutDashboard size={20} /> Dashboard
                        </Link>
                        <Link to="/members" className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition ${location.pathname === '/members' ? 'bg-[#002D82] text-white shadow-md' : 'text-gray-600 hover:bg-gray-200'}`}>
                            <Users size={20} /> All Members
                        </Link>
                        {(user?.role === 'Admin' || user?.role === 'Supervisor') && (
                            <Link to="/attendance" className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition ${location.pathname === '/attendance' ? 'bg-[#002D82] text-white shadow-md' : 'text-gray-600 hover:bg-gray-200'}`}>
                                <CalendarCheck size={20} /> Attendance
                            </Link>
                        )}
                        {user?.role === 'Admin' && (
                            <Link to="/settings" className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition ${location.pathname === '/settings' ? 'bg-[#002D82] text-white shadow-md' : 'text-gray-600 hover:bg-gray-200'}`}>
                                <SettingsIcon size={20} /> Settings
                            </Link>
                        )}
                    </nav>
                </div>
                <div className="flex items-center justify-between bg-white p-2 rounded-2xl shadow-sm border border-gray-100">
                    <button className="flex-1 flex items-center justify-center gap-2 py-2 bg-[#002D82] text-white rounded-xl text-sm font-semibold"><Sun size={16} /> Light</button>
                    <button className="flex-1 flex items-center justify-center gap-2 py-2 text-gray-500 rounded-xl text-sm font-semibold hover:bg-gray-100"><Moon size={16} /> Dark</button>
                </div>
            </aside>

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col overflow-hidden">
                <header className="h-20 bg-white border-b border-gray-200 px-8 flex items-center justify-between">
                    <div>
                        <h1 className="text-xl font-bold text-[#0A192F]">
                            {location.pathname === '/' ? 'Dashboard' : location.pathname.substring(1).toUpperCase()}
                        </h1>
                        <p className="text-xs text-gray-400">Welcome back, manage your platform efficiently</p>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
                            <div className="text-right">
                                <p className="text-sm font-bold text-gray-800">{user?.fullName}</p>
                                <p className="text-xs text-gray-400">{user?.role} • {user?.division}</p>
                            </div>
                            <button onClick={() => { logout(); navigate('/login'); }} className="p-2 text-gray-400 hover:text-red-500 transition"><LogOut size={18} /></button>
                        </div>
                    </div>
                </header>
                <main className="flex-1 overflow-y-auto p-8 bg-[#F8F9FA]">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};