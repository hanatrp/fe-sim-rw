import React, { useState } from 'react';
import { UserRole } from '../types';
import { Settings, Shield, Bell, Lock, User, CheckCircle, RefreshCw } from 'lucide-react';

interface SettingsProps {
  role: UserRole;
}

export const SettingsComponent: React.FC<SettingsProps> = ({ role }) => {
  const [notifEmails, setNotifEmails] = useState(true);
  const [notifSms, setNotifSms] = useState(false);
  const [notifApp, setNotifApp] = useState(true);
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <div className="bg-white/5 rounded-2xl border border-white/10 p-6 max-w-2xl shadow-lg space-y-6 backdrop-blur-md text-white">
      
      <div>
        <h3 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
          <span className="p-1 bg-white/10 text-indigo-300 rounded-md">
            <Settings size={18} />
          </span>
          <span>System Settings</span>
        </h3>
        <p className="text-xs text-white/50 font-medium mt-1">Configure security profiles, notification thresholds, and credentials.</p>
      </div>

      {isSaved && (
        <div className="p-3 bg-emerald-500/20 border border-emerald-500/10 text-emerald-300 font-bold text-xs rounded-xl flex items-center gap-2 animate-in fade-in duration-150">
          <CheckCircle size={14} />
          <span>Pengaturan berhasil disimpan ke dalam profil lokal!</span>
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-6">
        
        {/* Profile Info */}
        <div className="space-y-4">
          <h4 className="text-sm font-bold text-white flex items-center gap-2 border-b border-white/10 pb-2">
            <User size={16} className="text-white/40" />
            <span>Profile Information</span>
          </h4>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-white/50 uppercase tracking-wide">Role Name</label>
              <input
                type="text"
                disabled
                value={role === 'ADMIN' ? 'RW 05 Administrator' : 'Verified Resident'}
                className="w-full border border-white/10 bg-slate-900/40 rounded-xl px-3.5 py-2 text-xs font-semibold text-white/60 focus:outline-none"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-white/50 uppercase tracking-wide">Local Authority Code</label>
              <input
                type="text"
                disabled
                value="RW-05-JKT-IND"
                className="w-full border border-white/10 bg-slate-900/40 rounded-xl px-3.5 py-2 text-xs font-mono font-bold text-white/60 focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Security / Password */}
        <div className="space-y-4">
          <h4 className="text-sm font-bold text-white flex items-center gap-2 border-b border-white/10 pb-2">
            <Lock size={16} className="text-white/40" />
            <span>Security Credentials</span>
          </h4>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-white/50 uppercase tracking-wide">New Password</label>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full border border-white/10 rounded-xl px-3.5 py-2 text-xs focus:outline-none focus:border-indigo-400 bg-slate-900/40 text-white"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-white/50 uppercase tracking-wide">Confirm Password</label>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full border border-white/10 rounded-xl px-3.5 py-2 text-xs focus:outline-none focus:border-indigo-400 bg-slate-900/40 text-white"
              />
            </div>
          </div>
        </div>

        {/* Notifications */}
        <div className="space-y-4">
          <h4 className="text-sm font-bold text-white flex items-center gap-2 border-b border-white/10 pb-2">
            <Bell size={16} className="text-white/40" />
            <span>Notification Preferences</span>
          </h4>
          
          <div className="space-y-3 pl-1">
            <label className="flex items-center gap-3 cursor-pointer text-xs font-semibold text-white/80 hover:text-white">
              <input
                type="checkbox"
                checked={notifEmails}
                onChange={(e) => setNotifEmails(e.target.checked)}
                className="rounded text-indigo-500 focus:ring-indigo-400 w-4 h-4 bg-slate-900/40 border-white/10"
              />
              <span>Send push updates about neighborhood announcements</span>
            </label>

            <label className="flex items-center gap-3 cursor-pointer text-xs font-semibold text-white/80 hover:text-white">
              <input
                type="checkbox"
                checked={notifSms}
                onChange={(e) => setNotifSms(e.target.checked)}
                className="rounded text-indigo-500 focus:ring-indigo-400 w-4 h-4 bg-slate-900/40 border-white/10"
              />
              <span>Send billing invoices and reminders via WhatsApp/SMS</span>
            </label>

            <label className="flex items-center gap-3 cursor-pointer text-xs font-semibold text-white/80 hover:text-white">
              <input
                type="checkbox"
                checked={notifApp}
                onChange={(e) => setNotifApp(e.target.checked)}
                className="rounded text-indigo-500 focus:ring-indigo-400 w-4 h-4 bg-slate-900/40 border-white/10"
              />
              <span>Enable real-time notification bells inside the system</span>
            </label>
          </div>
        </div>

        {/* Save button */}
        <div className="flex justify-end pt-4 border-t border-white/10">
          <button
            type="submit"
            className="px-6 py-2 bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 border border-white/10 text-white font-bold text-xs rounded-xl transition-colors shadow-lg shadow-indigo-500/10 flex items-center gap-1.5 active:scale-95 duration-150 cursor-pointer"
          >
            <RefreshCw size={12} />
            <span>Simpan Pengaturan</span>
          </button>
        </div>

      </form>

    </div>
  );
};
