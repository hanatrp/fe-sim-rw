import React from 'react';
import { UserRole, Resident } from '../types';
import { Search, Bell, HelpCircle, Shield, User, RefreshCw, Layers } from 'lucide-react';

interface HeaderProps {
  role: UserRole;
  setRole: (role: UserRole) => void;
  residents: Resident[];
  activeResidentId: string;
  setActiveResidentId: (id: string) => void;
  title: string;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onOpenMobileMenu?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  role,
  setRole,
  residents,
  activeResidentId,
  setActiveResidentId,
  title,
  searchQuery,
  setSearchQuery,
  onOpenMobileMenu
}) => {
  const activeResident = residents.find(r => r.id === activeResidentId) || residents[0];

  const adminAvatar = 'https://lh3.googleusercontent.com/aida-public/AB6AXuA_eAR02xyIDJb8qTwYOC8pLOUrshDRA_0OLDU0p1WZg2FLOYWIDOth8xGPBkj37N1Zr1apB32gQoFfz1jMJCr9sG4_bmwN4-iU6wZIMrsDMgf434TNTAEvUFnkWsuWbqfpCqNRh8lln_wzHlCpRKNHHDC9YTc6F6GHQso1uifbVJfcioNKIcSSz-SeQzM03tngDe5GOqRum40R3wO53UgzGP4dEHmd1uZ0osYOj9iJOdzrYQd5xVq8';

  return (
    <header className="bg-white/5 backdrop-blur-md border-b border-white/10 sticky top-0 z-30 px-6 py-3 flex items-center justify-between transition-all duration-200">
      
      {/* Mobile Toggle & Left Title */}
      <div className="flex items-center gap-3">
        {onOpenMobileMenu && (
          <button 
            onClick={onOpenMobileMenu}
            className="md:hidden p-1.5 hover:bg-white/10 rounded-full text-white/80 transition-colors"
          >
            <span className="material-symbols-outlined text-[24px]">menu</span>
          </button>
        )}
        <div className="hidden sm:block">
          <h2 className="text-xl font-bold text-white tracking-tight">{title}</h2>
          <p className="text-xs text-white/50 font-medium">Sistem Informasi Manajemen RW (SIM-RW)</p>
        </div>
        <div className="sm:hidden">
          <span className="text-lg font-bold text-indigo-400">SIM-RW</span>
        </div>
      </div>

      {/* Right User State Controls */}
      <div className="flex items-center gap-4">
        
        {/* Dynamic Search */}
        <div className="relative hidden lg:block">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/40" size={16} />
          <input
            type="text"
            placeholder={role === 'ADMIN' ? 'Search resident directory...' : 'Search letters, news...'}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 pr-4 py-1.5 bg-white/5 border border-white/10 rounded-full text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 focus:bg-white/10 w-56 transition-all duration-150 placeholder-white/35"
          />
        </div>

        {/* Dynamic Resident Selector (Visible only when role === 'RESIDENT' to showcase Budi vs Ahmad) */}
        {role === 'RESIDENT' && (
          <div className="flex items-center gap-1.5 bg-indigo-500/10 border border-indigo-400/20 px-2.5 py-1 rounded-lg text-xs font-medium text-indigo-200">
            <Layers size={12} className="text-indigo-300 shrink-0" />
            <select
              value={activeResidentId}
              onChange={(e) => setActiveResidentId(e.target.value)}
              className="bg-transparent border-none pr-6 focus:ring-0 text-xs font-semibold text-white cursor-pointer p-0 outline-none select-none"
              title="Switch Demo Resident Profile"
            >
              {residents.filter(r => r.id === '1' || r.id === '9').map(r => (
                <option key={r.id} value={r.id} className="text-white bg-slate-900">
                  {r.name === 'Budi Santoso' ? 'Budi Santoso (Blok A)' : 'Ahmad Subarjo (Blok A2)'}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Notification Bell */}
        <button className="p-2 text-white/60 hover:text-white hover:bg-white/5 rounded-full transition-colors relative">
          <Bell size={18} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full animate-pulse"></span>
        </button>

        {/* Help */}
        <button className="p-2 text-white/60 hover:text-white hover:bg-white/5 rounded-full transition-colors hidden sm:block">
          <HelpCircle size={18} />
        </button>

        {/* Divider */}
        <div className="h-6 w-px bg-white/10 hidden sm:block"></div>

        {/* Active Profile Info */}
        <div className="flex items-center gap-2">
          {role === 'ADMIN' ? (
            <div className="flex items-center gap-2">
              <div className="text-right hidden md:block">
                <p className="text-xs font-bold text-white">Administrator</p>
                <p className="text-[10px] text-white/50 font-medium">RW 05 Admin</p>
              </div>
              <img
                src={adminAvatar}
                alt="Admin Profile"
                className="w-8 h-8 rounded-full object-cover border border-white/20 shadow-xs"
              />
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <div className="text-right hidden md:block">
                <p className="text-xs font-bold text-white">{activeResident.name}</p>
                <p className="text-[10px] text-white/50 font-medium">
                  {activeResident.name === 'Budi Santoso' ? 'Blok A / 12' : 'Blok A2 / No. 12'}
                </p>
              </div>
              <img
                src={activeResident.avatar || 'https://lh3.googleusercontent.com/aida-public/AB6AXuCRh6HFaHKJgwkSW9rI0Fq7HCiumVO5lvXpch-mU9OG8Uwu4J45AaUYEK_wVtZLmZRljo4g9m2xXwtpPKd_Q7XttnckS1YmwaTk9_pVaj_8_ycOtHYbuMOdwhd8um9OTYO7cnvi-9PvaAC1KXamI0Ky68RI18jRRRv6xML06kjCYpYlmfKRBE1MTc_vWS16olsNyJ8UEZEDXLno6GSH3DZnquPOeHKcEPn2QQnufeE1F7_yxOLe5XP9'}
                alt="Resident Profile"
                className="w-8 h-8 rounded-full object-cover border border-white/20 shadow-xs"
              />
            </div>
          )}
        </div>

      </div>
    </header>
  );
};
