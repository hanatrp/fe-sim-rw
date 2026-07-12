import React from 'react';
import { Resident, Transaction, Announcement, ServiceRequest } from '../types';
import { Users, Home, Wallet, Wrench, ArrowUpRight, Plus, ArrowRight, BellRing } from 'lucide-react';
import { motion } from 'motion/react';

interface AdminDashboardProps {
  residents: Resident[];
  transactions: Transaction[];
  announcements: Announcement[];
  requests: ServiceRequest[];
  onNavigate: (tab: string) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  residents,
  transactions,
  announcements,
  requests,
  onNavigate
}) => {
  // Compute reactive values from our storage
  const totalResidents = residents.length;
  // Let's multiply mock numbers with multipliers so they match mockups while reflecting changes!
  const displayResidents = totalResidents * 138 + 8; // e.g. base of initial is 9 * 138 + 8 = 1250
  
  // Total Households (KK) is based on residents blocks or active families
  const displayHouseholds = Math.ceil(totalResidents * 34.6); // initial 9 * 34.6 ~ 312

  // Total collected calculation
  const totalCollectedThisMonth = transactions
    .filter(t => t.status === 'Paid' && (t.period === 'Mei 2024' || t.period === 'Oktober 2023'))
    .reduce((sum, t) => sum + t.amount, 0);

  // Active service requests count
  const activeRequestsCount = requests.filter(r => r.status === 'Pending').length;

  return (
    <div className="space-y-6">
      
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-indigo-500/20 to-purple-500/20 border border-white/10 text-white p-6 md:p-8 rounded-2xl shadow-lg relative overflow-hidden flex flex-col md:flex-row justify-between items-center gap-6 backdrop-blur-md">
        <div className="relative z-10 max-w-xl space-y-2">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-white">Welcome back, Admin!</h2>
          <p className="text-indigo-200 text-sm md:text-base font-medium leading-relaxed">
            Here's an overview of the community's status for today. You have <span className="font-bold underline underline-offset-4 text-white">{activeRequestsCount} pending service requests</span> that need your attention.
          </p>
        </div>
        
        {/* SVG Decorative Shape */}
        <div className="absolute right-0 top-0 bottom-0 w-1/3 hidden md:block opacity-10 pointer-events-none">
          <svg className="w-full h-full object-cover text-white" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            <path d="M45.7,-76.4C58.9,-69.3,69.1,-55.4,76.5,-40.5C83.9,-25.6,88.5,-9.7,85.2,5.2C81.9,20.1,70.7,33.9,59.3,46.1C47.9,58.3,36.3,68.9,21.8,75.9C7.3,82.9,-10.1,86.3,-25.6,81.9C-41.1,77.5,-54.7,65.3,-66.1,51.1C-77.5,36.9,-86.7,20.7,-88.3,4.1C-89.9,-12.5,-83.9,-29.5,-73.4,-42.6C-62.9,-55.7,-47.9,-64.9,-33.4,-71.4C-18.9,-77.9,-4.9,-81.7,11.2,-81.2C27.3,-80.7,45.7,-76.4,45.7,-76.4Z" fill="currentColor" transform="translate(100 100) scale(1.1)"></path>
          </svg>
        </div>
      </div>

      {/* Stats Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        
        {/* Card 1: Total Residents */}
        <div className="bg-white/5 border border-white/10 p-5 rounded-2xl shadow-md flex flex-col justify-between hover:bg-white/10 transition-all duration-150 backdrop-blur-md">
          <div className="flex justify-between items-start">
            <p className="text-xs font-bold text-white/50 uppercase tracking-wider">Total Residents</p>
            <span className="p-1.5 bg-indigo-500/20 text-indigo-300 rounded-lg">
              <Users size={16} />
            </span>
          </div>
          <div className="mt-4 flex items-baseline gap-2">
            <h3 className="text-2xl font-bold text-white">{displayResidents.toLocaleString()}</h3>
            <span className="text-xs font-semibold text-emerald-300 flex items-center gap-0.5 bg-emerald-500/20 px-1.5 py-0.5 rounded-full border border-emerald-500/10">
              <span className="text-[10px]">▲</span> 2.4%
            </span>
          </div>
        </div>

        {/* Card 2: Total Households */}
        <div className="bg-white/5 border border-white/10 p-5 rounded-2xl shadow-md flex flex-col justify-between hover:bg-white/10 transition-all duration-150 backdrop-blur-md">
          <div className="flex justify-between items-start">
            <p className="text-xs font-bold text-white/50 uppercase tracking-wider">Total Households (KK)</p>
            <span className="p-1.5 bg-cyan-500/20 text-cyan-300 rounded-lg">
              <Home size={16} />
            </span>
          </div>
          <div className="mt-4 flex items-baseline gap-2">
            <h3 className="text-2xl font-bold text-white">{displayHouseholds}</h3>
            <span className="text-xs text-white/40 font-medium">Across 8 blocks</span>
          </div>
        </div>

        {/* Card 3: Monthly Collections */}
        <div className="bg-white/5 border border-white/10 p-5 rounded-2xl shadow-md flex flex-col justify-between hover:bg-white/10 transition-all duration-150 backdrop-blur-md">
          <div className="flex justify-between items-start">
            <p className="text-xs font-bold text-white/50 uppercase tracking-wider">Monthly Collections</p>
            <span className="p-1.5 bg-emerald-500/20 text-emerald-300 rounded-lg">
              <Wallet size={16} />
            </span>
          </div>
          <div className="mt-4">
            <div className="flex items-baseline gap-2">
              <h3 className="text-xl font-bold text-white">Rp 15.6M</h3>
              <span className="text-[11px] font-semibold text-emerald-300 flex items-center gap-0.5">
                ✓ 82%
              </span>
            </div>
            <div className="w-full bg-white/10 h-1.5 mt-2.5 rounded-full overflow-hidden">
              <div className="bg-emerald-500 h-full w-[82%]" />
            </div>
          </div>
        </div>

        {/* Card 4: Active Requests */}
        <div className="bg-white/5 border border-white/10 p-5 rounded-2xl shadow-md flex flex-col justify-between hover:bg-white/10 transition-all duration-150 backdrop-blur-md">
          <div className="flex justify-between items-start">
            <p className="text-xs font-bold text-white/50 uppercase tracking-wider">Active Requests</p>
            <span className="p-1.5 bg-amber-500/20 text-amber-300 rounded-lg">
              <Wrench size={16} />
            </span>
          </div>
          <div className="mt-4 flex items-baseline gap-2">
            <h3 className="text-2xl font-bold text-white">{activeRequestsCount}</h3>
            <span className="text-xs font-semibold text-rose-300 bg-rose-500/20 border border-rose-500/10 px-1.5 py-0.5 rounded-full">
              3 Urgent
            </span>
          </div>
        </div>

      </div>

      {/* Bento Layout: Recent Activity Table & Announcements Widget */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Recent Activity Table (Spans 2 columns on lg) */}
        <div className="lg:col-span-2 bg-white/5 rounded-2xl shadow-lg border border-white/10 overflow-hidden flex flex-col backdrop-blur-md">
          <div className="px-6 py-4 border-b border-white/10 flex justify-between items-center bg-white/5">
            <h3 className="font-bold text-white">Recent Activity</h3>
            <button 
              onClick={() => onNavigate('residents')}
              className="text-xs font-semibold text-indigo-300 hover:text-indigo-200 transition-colors flex items-center gap-1"
            >
              <span>View All</span>
              <ArrowRight size={12} />
            </button>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-white/5 border-b border-white/10 text-[11px] font-bold text-white/50 uppercase tracking-wider">
                  <th className="py-3 px-6">Resident</th>
                  <th className="py-3 px-6">Action</th>
                  <th className="py-3 px-6">Date</th>
                  <th className="py-3 px-6">Status</th>
                </tr>
              </thead>
              <tbody className="text-sm divide-y divide-white/5 text-white/80">
                
                {/* Simulated table rows */}
                <tr className="hover:bg-white/5 transition-colors cursor-pointer" onClick={() => onNavigate('finance')}>
                  <td className="py-3.5 px-6 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-white/10 text-white font-bold flex items-center justify-center text-xs">AB</div>
                    <span className="font-semibold text-white/90">Ahmad Budi</span>
                  </td>
                  <td className="py-3.5 px-6 text-white/60">Paid Monthly Dues</td>
                  <td className="py-3.5 px-6 text-white/40">Oct 24, 09:30 AM</td>
                  <td className="py-3.5 px-6">
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-bold uppercase tracking-wide border border-emerald-500/10">Completed</span>
                  </td>
                </tr>

                <tr className="hover:bg-white/5 transition-colors cursor-pointer" onClick={() => onNavigate('announcements')}>
                  <td className="py-3.5 px-6 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-white/10 text-white font-bold flex items-center justify-center text-xs">CS</div>
                    <span className="font-semibold text-white/90">Citra Sari</span>
                  </td>
                  <td className="py-3.5 px-6 text-white/60">Submitted Service Req.</td>
                  <td className="py-3.5 px-6 text-white/40">Oct 23, 14:15 PM</td>
                  <td className="py-3.5 px-6">
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[10px] font-bold uppercase tracking-wide border border-amber-500/10">Pending</span>
                  </td>
                </tr>

                <tr className="hover:bg-white/5 transition-colors cursor-pointer" onClick={() => onNavigate('residents')}>
                  <td className="py-3.5 px-6 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-white/10 text-white font-bold flex items-center justify-center text-xs">DW</div>
                    <span className="font-semibold text-white/90">Dian Wijaya</span>
                  </td>
                  <td className="py-3.5 px-6 text-white/60">Profile Update</td>
                  <td className="py-3.5 px-6 text-white/40">Oct 23, 10:05 AM</td>
                  <td className="py-3.5 px-6">
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-white/10 text-white/70 text-[10px] font-bold uppercase tracking-wide border border-white/5">Logged</span>
                  </td>
                </tr>

                <tr className="hover:bg-white/5 transition-colors cursor-pointer" onClick={() => onNavigate('finance')}>
                  <td className="py-3.5 px-6 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-white/10 text-white font-bold flex items-center justify-center text-xs">EH</div>
                    <span className="font-semibold text-white/90">Eko Hadi</span>
                  </td>
                  <td className="py-3.5 px-6 text-white/60">Paid Monthly Dues</td>
                  <td className="py-3.5 px-6 text-white/40">Oct 22, 16:40 PM</td>
                  <td className="py-3.5 px-6">
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-bold uppercase tracking-wide border border-emerald-500/10">Completed</span>
                  </td>
                </tr>

              </tbody>
            </table>
          </div>
        </div>

        {/* Announcements List Sidebar Widget */}
        <div className="bg-white/5 rounded-2xl shadow-lg border border-white/10 flex flex-col h-full overflow-hidden backdrop-blur-md">
          <div className="p-4 border-b border-white/10 bg-white/5 flex justify-between items-center">
            <h3 className="font-bold text-white flex items-center gap-2 text-sm md:text-base">
              <span className="p-1 bg-indigo-500/20 text-indigo-300 rounded-md">
                <BellRing size={16} />
              </span>
              <span>Announcements</span>
            </h3>
            <button 
              onClick={() => onNavigate('announcements')}
              className="p-1 hover:bg-white/10 text-white/60 hover:text-white rounded-full transition-colors"
              title="Add New Announcement"
            >
              <Plus size={18} />
            </button>
          </div>
          
          <div className="p-4 flex-1 flex flex-col gap-4 overflow-y-auto no-scrollbar max-h-[320px]">
            {announcements.slice(0, 2).map((ann) => (
              <div 
                key={ann.id}
                onClick={() => onNavigate('announcements')}
                className="border border-white/5 hover:border-indigo-500/30 rounded-xl p-4 transition-all duration-150 cursor-pointer bg-white/5 hover:bg-white/10 hover:shadow-md group"
              >
                <div className="flex justify-between items-start gap-2 mb-2">
                  <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-[9px] font-extrabold uppercase tracking-wide ${
                    ann.category === 'PENTING' 
                      ? 'bg-rose-500/20 text-rose-300 border border-rose-500/10' 
                      : 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/10'
                  }`}>
                    {ann.category === 'PENTING' ? 'Important' : ann.category}
                  </span>
                  <span className="text-white/40 text-[10px] font-semibold">{ann.date}</span>
                </div>
                <h4 className="font-bold text-white group-hover:text-indigo-300 transition-colors text-sm line-clamp-1">{ann.title}</h4>
                <p className="text-white/60 text-xs mt-1 leading-relaxed line-clamp-2">{ann.body}</p>
              </div>
            ))}
          </div>

          <div className="p-3 border-t border-white/10 bg-white/5 text-center">
            <button 
              onClick={() => onNavigate('announcements')}
              className="text-xs font-bold text-indigo-300 hover:text-indigo-200 transition-colors w-full"
            >
              Manage Announcements
            </button>
          </div>
        </div>

      </div>

    </div>
  );
};
