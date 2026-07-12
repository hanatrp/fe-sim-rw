import React from 'react';
import { UserRole } from '../types';
import { 
  LayoutDashboard, 
  Users, 
  Wallet, 
  Megaphone, 
  Wrench, 
  Settings, 
  PlusCircle, 
  ShieldAlert,
  ChevronRight,
  FileText
} from 'lucide-react';

interface SidebarProps {
  role: UserRole;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isOpen: boolean;
  onClose: () => void;
  onQuickReport: () => void;
  onLogout?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  role,
  activeTab,
  setActiveTab,
  isOpen,
  onClose,
  onQuickReport,
  onLogout
}) => {
  const adminMenuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'residents', label: 'Residents', icon: Users },
    { id: 'finance', label: 'Finance', icon: Wallet },
    { id: 'announcements', label: 'Broadcast & Requests', icon: Megaphone },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const residentMenuItems = [
    { id: 'res_dashboard', label: 'Dashboard Warga', icon: LayoutDashboard },
    { id: 'res_services', label: 'Layanan Mandiri', icon: Wrench },
    { id: 'res_finance', label: 'Riwayat Iuran', icon: Wallet },
    { id: 'res_settings', label: 'Pengaturan', icon: Settings },
  ];

  const menuItems = role === 'ADMIN' ? adminMenuItems : residentMenuItems;

  const sidebarLogo = 'https://lh3.googleusercontent.com/aida-public/AB6AXuAO3elyM3Yt51FIRC7unYgS26HkspAHDXlVLMsCkSmzA7T8BXLVjyHnhD2vT_Kdq1SzltfRO8ZD9PfBN8LLIwbxJKBADGHJj6tXMBESjB3SnQYjqoBgbLjSniwLh_Sz8Y1QeoIldzX_4QMPKsLwYi0meWuYUR-wpHUNQyKwA_OV0RDxi0d-mkL7DKYKpANieV3d2-Fh_C-SPZAunP4YgfsNaqqFZenOU4jPKkyjiBjYKMRkcFnh_Ldn';

  return (
    <>
      {/* Backdrop for Mobile */}
      {isOpen && (
        <div 
          onClick={onClose}
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs z-40 md:hidden"
        />
      )}

      {/* Sidebar Shell */}
      <aside 
        className={`fixed left-0 top-0 bottom-0 w-[280px] bg-white/5 backdrop-blur-xl border-r border-white/10 py-6 px-4 flex flex-col z-50 transform md:transform-none transition-transform duration-200 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } md:translate-x-0`}
      >
        
        {/* Brand / Logo */}
        <div className="flex items-center gap-3 mb-8 px-2">
          <img 
            src={sidebarLogo} 
            alt="SIM-RW Shield Logo" 
            className="w-10 h-10 object-contain rounded-lg shrink-0" 
          />
          <div>
            <h1 className="font-bold text-white leading-tight">SIM-RW</h1>
            <p className="text-[11px] text-white/50 font-medium">
              {role === 'ADMIN' ? 'Neighborhood Admin' : 'Portal Warga Digital'}
            </p>
          </div>
        </div>

        {/* Menu Items */}
        <nav className="flex-1 space-y-1.5 overflow-y-auto no-scrollbar">
          {menuItems.map((item) => {
            const IconComponent = item.icon;
            const isSelected = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  onClose();
                }}
                className={`w-full flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl transition-all duration-150 text-left active:scale-[0.98] ${
                  isSelected 
                    ? 'bg-white/10 text-white font-bold' 
                    : 'text-white/60 hover:bg-white/5 hover:text-white font-medium'
                }`}
              >
                <div className="flex items-center gap-3">
                  <IconComponent size={18} className={isSelected ? 'text-white stroke-[2.5px]' : 'text-white/40'} />
                  <span className="text-sm">{item.label}</span>
                </div>
                {isSelected && <ChevronRight size={14} className="text-white/80" />}
              </button>
            );
          })}
        </nav>

        {/* Quick Report Footer Button */}
        <div className="mt-auto pt-6 border-t border-white/10 space-y-2">
          {onLogout && (
            <button 
              onClick={onLogout}
              className="w-full flex items-center justify-center gap-2 bg-white/5 text-white/80 py-2.5 px-4 rounded-xl text-sm font-semibold hover:bg-white/10 transition-all active:scale-95 duration-150 border border-white/10 cursor-pointer"
            >
              <span>Logout</span>
            </button>
          )}
          <button 
            onClick={onQuickReport}
            className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-500 to-purple-500 text-white py-2.5 px-4 rounded-xl text-sm font-semibold hover:from-indigo-600 hover:to-purple-600 transition-all shadow-lg shadow-indigo-500/10 active:scale-95 duration-150 border border-white/10"
          >
            <PlusCircle size={16} />
            <span>Quick Report</span>
          </button>
        </div>

      </aside>
    </>
  );
};
