import React from 'react';

export const Settings = () => (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 max-w-3xl">
        <h2 className="text-xl font-bold text-[#0A192F] mb-1">System Settings</h2>
        <p className="text-xs text-gray-400 mb-6">Manage global application preferences</p>
        <div className="space-y-6">
            <div className="flex justify-between items-center py-4 border-b border-gray-100">
                <div>
                    <h4 className="font-semibold text-sm text-gray-800">Appearance Mode</h4>
                    <p className="text-xs text-gray-400">Customize how your theme looks on your device</p>
                </div>
                <select className="px-4 py-2 border rounded-xl text-sm bg-white"><option>Light</option><option>Dark</option></select>
            </div>
            <div className="flex justify-between items-center py-4 border-b border-gray-100">
                <div>
                    <h4 className="font-semibold text-sm text-gray-800">Automatically Add Events to Calendar</h4>
                    <p className="text-xs text-gray-400">Save time by auto-adding events</p>
                </div>
                <input type="checkbox" defaultChecked className="w-5 h-5 accent-[#002D82] rounded" />
            </div>
        </div>
    </div>
);