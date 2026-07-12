import React, { useState } from 'react';
import { Resident, Transaction, Announcement, ServiceRequest } from '../types';
import { Wrench, Wallet, Megaphone, CheckCircle, Clock, AlertTriangle, ShieldAlert, ArrowRight, Home, MapPin, Landmark, Eye } from 'lucide-react';

interface ResidentDashboardProps {
  activeResident: Resident;
  transactions: Transaction[];
  announcements: Announcement[];
  requests: ServiceRequest[];
  onNavigate: (tab: string) => void;
  onOpenQuickReport: () => void;
}

export const ResidentDashboard: React.FC<ResidentDashboardProps> = ({
  activeResident,
  transactions,
  announcements,
  requests,
  onNavigate,
  onOpenQuickReport
}) => {
  // Compute active user stats
  const activeUserTransactions = transactions.filter(t => t.residentName === activeResident.name);
  
  // Find current dues state
  const trashDues = activeUserTransactions.find(t => t.category === 'Trash & Security' && t.period.includes('2023'));
  const socialDues = activeUserTransactions.find(t => t.category === 'Social Fund' && t.period.includes('2023'));

  const pendingRequests = requests.filter(r => r.residentName === activeResident.name && r.status === 'Pending');

  // Stylized Interactive Digital Map Zone clicked element
  const [mapSelection, setMapSelection] = useState<string | null>('Pos Keamanan Utama');

  const neighborhoodZones = [
    { name: 'Pos Satpam Utama', type: 'Security', desc: 'Sentry post and emergency backup generator.', coords: 'x: 10, y: 35' },
    { name: 'Rumah Ketua RW (Blok A-12)', type: 'Office', desc: 'Administrative center of RW 05.', coords: 'x: 45, y: 20' },
    { name: 'Taman Bermain Anak & Lapangan', type: 'Green', desc: 'Central public gathering and physical field.', coords: 'x: 75, y: 60' },
    { name: 'Pos Satpam Utara (Blok C)', type: 'Security', desc: 'Secondary guard checkpoint.', coords: 'x: 80, y: 15' }
  ];

  return (
    <div className="space-y-6">
      
      {/* Resident Welcome & Status */}
      <div className="bg-white/10 text-white p-6 rounded-2xl shadow-lg relative overflow-hidden border border-white/10 backdrop-blur-md">
        {/* Subtle background SVG */}
        <div className="absolute right-0 bottom-0 opacity-5 translate-y-8 translate-x-8 text-indigo-500">
          <Landmark size={240} className="stroke-1" />
        </div>

        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="space-y-2">
            <span className="bg-indigo-500/20 text-indigo-200 font-bold px-3 py-1 rounded-full text-[10px] uppercase tracking-wider border border-indigo-400/20">
              Verified Resident Portal
            </span>
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">Selamat Datang, {activeResident.name}!</h2>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-white/70 font-medium">
              <span>NIK: <strong className="text-white font-mono">{activeResident.nik}</strong></span>
              <span>•</span>
              <span>Alamat: <strong className="text-white">{activeResident.address}</strong></span>
            </div>
          </div>
          
          <div className="bg-white/5 backdrop-blur-md border border-white/10 p-4 rounded-xl text-center shrink-0 w-full md:w-auto">
            <p className="text-[10px] text-indigo-300 font-bold uppercase tracking-wider">Status KK Terdaftar</p>
            <p className="text-sm font-bold tracking-widest font-mono mt-1 text-white">{activeResident.kk || '3275012345678901'}</p>
          </div>
        </div>
      </div>

      {/* Grid of Dues Status & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Warga Status Iuran Widget */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-5 shadow-lg backdrop-blur-md text-white space-y-4">
          <h3 className="font-extrabold text-white text-sm md:text-base">Informasi Iuran Bulanan</h3>
          
          <div className="space-y-3">
            {/* Trash and Security */}
            <div className="flex justify-between items-center p-3 rounded-xl border border-white/10 bg-white/5">
              <div>
                <h4 className="font-bold text-white text-xs sm:text-sm">Iuran Sampah & Keamanan</h4>
                <p className="text-[10px] text-white/40 font-semibold">Periode: Oktober 2023</p>
              </div>
              <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold ${
                trashDues?.status === 'Paid'
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/10'
                  : 'bg-rose-500/20 text-rose-300 border border-rose-500/10'
              }`}>
                {trashDues?.status === 'Paid' ? <CheckCircle size={12} /> : <AlertTriangle size={12} />}
                <span>{trashDues?.status === 'Paid' ? 'LUNAS' : 'BELUM BAYAR'}</span>
              </span>
            </div>

            {/* Social Fund */}
            <div className="flex justify-between items-center p-3 rounded-xl border border-white/10 bg-white/5">
              <div>
                <h4 className="font-bold text-white text-xs sm:text-sm">Iuran Dana Sosial</h4>
                <p className="text-[10px] text-white/40 font-semibold">Periode: Oktober 2023</p>
              </div>
              <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold ${
                socialDues?.status === 'Paid'
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/10'
                  : 'bg-rose-500/20 text-rose-300 border border-rose-500/10'
              }`}>
                {socialDues?.status === 'Paid' ? <CheckCircle size={12} /> : <AlertTriangle size={12} />}
                <span>{socialDues?.status === 'Paid' ? 'LUNAS' : 'BELUM BAYAR'}</span>
              </span>
            </div>
          </div>

          <button 
            onClick={() => onNavigate('res_finance')}
            className="w-full text-center py-2 text-xs font-bold text-indigo-400 hover:text-indigo-300 border border-white/10 hover:bg-white/5 rounded-xl transition-all cursor-pointer"
          >
            Lihat Riwayat & Bayar Online
          </button>
        </div>

        {/* Quick Actions (Aksi Cepat) */}
        <div className="lg:col-span-2 bg-white/5 rounded-2xl p-5 border border-white/10 shadow-lg backdrop-blur-md text-white space-y-4">
          <h3 className="font-extrabold text-white text-sm md:text-base">Aksi Cepat (Layanan Warga)</h3>
          
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            
            <button 
              onClick={() => onNavigate('res_services')}
              className="flex flex-col items-center justify-center p-4 border border-white/10 hover:border-indigo-400/50 hover:bg-white/5 rounded-2xl text-center group transition-all cursor-pointer active:scale-[0.98]"
            >
              <span className="p-3 bg-indigo-500/20 text-indigo-300 rounded-2xl group-hover:bg-indigo-600 group-hover:text-white transition-all">
                <Wrench size={20} />
              </span>
              <span className="text-xs font-bold text-white/80 mt-3 block group-hover:text-white">Buat Surat</span>
            </button>

            <button 
              onClick={() => onNavigate('res_finance')}
              className="flex flex-col items-center justify-center p-4 border border-white/10 hover:border-indigo-400/50 hover:bg-white/5 rounded-2xl text-center group transition-all cursor-pointer active:scale-[0.98]"
            >
              <span className="p-3 bg-cyan-500/20 text-cyan-300 rounded-2xl group-hover:bg-cyan-600 group-hover:text-white transition-all">
                <Wallet size={20} />
              </span>
              <span className="text-xs font-bold text-white/80 mt-3 block group-hover:text-white">Bayar Iuran</span>
            </button>

            <button 
              onClick={onOpenQuickReport}
              className="flex flex-col items-center justify-center p-4 border border-white/10 hover:border-indigo-400/50 hover:bg-white/5 rounded-2xl text-center group transition-all cursor-pointer active:scale-[0.98]"
            >
              <span className="p-3 bg-rose-500/20 text-rose-300 rounded-2xl group-hover:bg-rose-600 group-hover:text-white transition-all">
                <ShieldAlert size={20} />
              </span>
              <span className="text-xs font-bold text-white/80 mt-3 block group-hover:text-white">Lapor RW</span>
            </button>

            <button 
              onClick={() => alert('Demo: Panduan ini berisi nomor darurat pemadam kebakaran, kepolisian, ambulans, dan kontak darurat RT.')}
              className="flex flex-col items-center justify-center p-4 border border-white/10 hover:border-indigo-400/50 hover:bg-white/5 rounded-2xl text-center group transition-all cursor-pointer active:scale-[0.98]"
            >
              <span className="p-3 bg-emerald-500/20 text-emerald-300 rounded-2xl group-hover:bg-emerald-600 group-hover:text-white transition-all">
                <Megaphone size={20} />
              </span>
              <span className="text-xs font-bold text-white/80 mt-3 block group-hover:text-white">Panduan Warga</span>
            </button>

          </div>
        </div>

      </div>

      {/* Bento Layout: Interactive digital Map & Announcements Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Beautiful Interactive Digital Map */}
        <div className="lg:col-span-2 bg-white/5 rounded-2xl border border-white/10 shadow-lg p-5 flex flex-col justify-between backdrop-blur-md text-white">
          <div>
            <h3 className="font-extrabold text-white text-sm md:text-base">Peta Digital Lingkungan RW 05</h3>
            <p className="text-xs text-white/50 font-medium">Click active nodes on the layout map below to view neighborhood checkpoints and public facility details.</p>
          </div>

          {/* Styled SVG Map Block */}
          <div className="relative border border-white/10 rounded-xl my-4 bg-white/5 overflow-hidden h-[240px] flex items-center justify-center">
            
            {/* Grid Line overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:24px_24px] opacity-5" />

            {/* Blocks Layout Nodes representation */}
            <div className="absolute top-8 left-16 w-16 h-10 bg-indigo-500/10 border border-indigo-400/20 rounded-md flex items-center justify-center text-[10px] font-bold text-indigo-200">
              Blok A
            </div>
            <div className="absolute top-8 left-36 w-16 h-10 bg-indigo-500/10 border border-indigo-400/20 rounded-md flex items-center justify-center text-[10px] font-bold text-indigo-200">
              Blok B
            </div>
            <div className="absolute top-24 left-16 w-16 h-10 bg-indigo-500/10 border border-indigo-400/20 rounded-md flex items-center justify-center text-[10px] font-bold text-indigo-200">
              Blok A2
            </div>
            <div className="absolute top-24 left-36 w-16 h-10 bg-indigo-500/10 border border-indigo-400/20 rounded-md flex items-center justify-center text-[10px] font-bold text-indigo-200">
              Blok C
            </div>

            {/* Main Road */}
            <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-4 bg-white/5 border-y border-white/10 flex items-center justify-center text-[8px] font-bold text-white/40 uppercase tracking-widest">
              Jl. Merdeka Utama
            </div>

            {/* Interactive map pins */}
            {neighborhoodZones.map((zone) => {
              const isSelected = mapSelection === zone.name;
              // Determine hardcoded node placements
              let stylePos = {};
              if (zone.name.includes('Utama')) stylePos = { bottom: '24px', left: '48px' };
              else if (zone.name.includes('RW')) stylePos = { top: '16px', left: '260px' };
              else if (zone.name.includes('Taman')) stylePos = { bottom: '24px', right: '48px' };
              else stylePos = { top: '16px', right: '48px' };

              return (
                <button
                  key={zone.name}
                  onClick={() => setMapSelection(zone.name)}
                  style={stylePos}
                  className="absolute p-2 rounded-full cursor-pointer transition-all active:scale-95 duration-150 z-10"
                  title={zone.name}
                >
                  <span className="relative flex h-3 w-3">
                    {isSelected && <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>}
                    <span className={`relative inline-flex rounded-full h-3 w-3 ${isSelected ? 'bg-indigo-400' : 'bg-white/30'}`}></span>
                  </span>
                </button>
              );
            })}

            {/* Map Node Label Overlay Card */}
            {mapSelection && (
              <div className="absolute bottom-3 right-3 left-3 sm:left-auto sm:w-64 bg-slate-950/80 backdrop-blur-md border border-white/10 p-3 rounded-xl shadow-xl text-xs text-white animate-in slide-in-from-bottom-2 duration-150">
                <p className="font-extrabold text-indigo-300 flex items-center gap-1 mb-1">
                  <MapPin size={12} />
                  <span>{mapSelection}</span>
                </p>
                <p className="text-white/70 font-medium">
                  {neighborhoodZones.find(z => z.name === mapSelection)?.desc}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Community Announcements Feed */}
        <div className="bg-white/5 border border-white/10 rounded-2xl shadow-lg p-5 flex flex-col justify-between backdrop-blur-md text-white">
          <div className="mb-4">
            <h3 className="font-extrabold text-white text-sm md:text-base">Warta & Pengumuman RW</h3>
            <p className="text-xs text-white/50 font-medium">Informasi terkini kegiatan warga RT / RW 05.</p>
          </div>

          <div className="flex-1 space-y-4 overflow-y-auto no-scrollbar max-h-[250px]">
            {announcements.map((ann) => (
              <div key={ann.id} className="group border-b border-white/10 last:border-none pb-4 last:pb-0 space-y-2">
                {ann.image && (
                  <img 
                    src={ann.image} 
                    alt={ann.title} 
                    className="w-full h-24 object-cover rounded-xl border border-white/10" 
                  />
                )}
                <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-wider">
                  <span className={ann.category === 'PENTING' ? 'text-rose-400' : 'text-indigo-300'}>
                    {ann.category}
                  </span>
                  <span className="text-white/40 font-semibold">{ann.date}</span>
                </div>
                <h4 className="font-extrabold text-white text-sm group-hover:text-indigo-300 transition-colors cursor-pointer" onClick={() => alert(`Pengumuman: ${ann.title}\n\n${ann.body}`)}>
                  {ann.title}
                </h4>
                <p className="text-white/60 text-xs line-clamp-2 leading-relaxed">{ann.body}</p>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};
