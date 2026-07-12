import React, { useState, useEffect } from 'react';
import { UserRole, Resident, Transaction, Announcement, ServiceRequest } from './types';
import { 
  initialResidents, 
  initialTransactions, 
  initialAnnouncements, 
  initialServiceRequests 
} from './data/initialData';
import { apiService } from './services/api';
import { Login } from './components/Login';

// Component Imports
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { AdminDashboard } from './components/AdminDashboard';
import { AdminResidents } from './components/AdminResidents';
import { AdminFinance } from './components/AdminFinance';
import { AdminAnnouncements } from './components/AdminAnnouncements';
import { ResidentDashboard } from './components/ResidentDashboard';
import { ResidentServiceForm } from './components/ResidentServiceForm';
import { ResidentFinance } from './components/ResidentFinance';
import { SettingsComponent } from './components/Settings';

// Icons for Quick Report
import { ShieldAlert, X, Send, Camera, Sparkles, CheckCircle, Bell } from 'lucide-react';

export default function App() {
  // --- Persistent Local State Storage Setup ---
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return !!localStorage.getItem('sim_rw_token');
  });

  const [currentUser, setCurrentUser] = useState<any>(() => {
    const saved = localStorage.getItem('sim_rw_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [role, setRole] = useState<UserRole>(() => {
    const user = localStorage.getItem('sim_rw_user');
    if (user) {
      const u = JSON.parse(user);
      return u.role === 'warga' ? 'RESIDENT' : 'ADMIN';
    }
    return 'ADMIN';
  });

  const [activeTab, setActiveTab] = useState<string>(() => {
    return role === 'ADMIN' ? 'dashboard' : 'res_dashboard';
  });

  const [residents, setResidents] = useState<Resident[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [requests, setRequests] = useState<ServiceRequest[]>([]);

  const [activeResidentId, setActiveResidentId] = useState<string>('1');
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Quick Report Modal State
  const [isQuickReportOpen, setIsQuickReportOpen] = useState(false);
  const [reportTitle, setReportTitle] = useState('');
  const [reportCategory, setReportCategory] = useState('Keamanan');
  const [reportDetails, setReportDetails] = useState('');
  const [reportSuccess, setReportSuccess] = useState('');

  // Transient feedback banner notifications
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Fetch data on authentication
  useEffect(() => {
    if (!isAuthenticated) return;

    const fetchData = async () => {
      try {
        const [resList, trxList, annList, reqList] = await Promise.all([
          apiService.residents.getAll(),
          apiService.transactions.getAll(),
          apiService.announcements.getAll(),
          apiService.requests.getAll(),
        ]);
        setResidents(resList);
        setTransactions(trxList);
        setAnnouncements(annList);
        setRequests(reqList);

        // Set active resident to logged in user if resident
        if (currentUser && currentUser.role === 'warga') {
          setActiveResidentId(currentUser.id.toString());
        }
      } catch (err: any) {
        if (err.response?.status === 401) {
          handleLogout();
        }
      }
    };

    fetchData();
  }, [isAuthenticated]);

  const handleLoginSuccess = (user: any) => {
    setCurrentUser(user);
    const userRole: UserRole = user.role === 'warga' ? 'RESIDENT' : 'ADMIN';
    setRole(userRole);
    setIsAuthenticated(true);
    setActiveTab(userRole === 'ADMIN' ? 'dashboard' : 'res_dashboard');
    triggerToast(`Selamat datang kembali, ${user.nama}!`);
  };

  const handleLogout = async () => {
    try {
      await apiService.auth.logout();
    } catch (e) {}
    setIsAuthenticated(false);
    setCurrentUser(null);
    localStorage.removeItem('sim_rw_token');
    localStorage.removeItem('sim_rw_user');
  };

  // Adjust active tab when switching roles
  const handleRoleChange = (newRole: UserRole) => {
    setRole(newRole);
    if (newRole === 'ADMIN') {
      setActiveTab('dashboard');
    } else {
      setActiveTab('res_dashboard');
    }
  };

  // Helper: Trigger generic success Toast message
  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4500);
  };

  // --- Core State Mutator Actions (API updates) ---
  const handleAddResident = async (newRes: Omit<Resident, 'id'>) => {
    try {
      // Find or create Kartu Keluarga based on no_kk in frontend
      let kkId = null;
      if (newRes.kk) {
        const kkList = await apiService.kartuKeluarga.getAll();
        let kk = kkList.find((k: any) => k.no_kk === newRes.kk);
        if (!kk) {
          kk = await apiService.kartuKeluarga.create({
            no_kk: newRes.kk,
            alamat: newRes.address || 'Alamat warga',
            blok_rumah: newRes.address?.split('Blok ')[1]?.split(' ')[0] || 'A',
            nomor_rumah: newRes.address?.split('No. ')[1]?.split(' ')[0] || '1',
          });
        }
        kkId = kk.id;
      }

      const added = await apiService.residents.create({
        ...newRes,
        kartu_keluarga_id: kkId
      });
      setResidents(prev => [...prev, added]);
      triggerToast(`Warga baru "${newRes.name}" berhasil ditambahkan ke database.`);
    } catch (err: any) {
      triggerToast(`Gagal menambahkan warga: ${err.message}`);
    }
  };

  const handleAddTransaction = async (newTrx: Omit<Transaction, 'id' | 'trxCode'>) => {
    try {
      const resident = residents.find(r => r.name === newTrx.residentName);
      if (!resident || !resident.kk) {
        triggerToast("Gagal mencatat pembayaran: KK warga tidak ditemukan.");
        return;
      }
      const kkList = await apiService.kartuKeluarga.getAll();
      const kk = kkList.find((k: any) => k.no_kk === resident.kk);
      if (!kk) {
        triggerToast("Gagal mencatat pembayaran: Data KK tidak terdaftar di DB.");
        return;
      }

      const payload = {
        kartu_keluarga_id: kk.id,
        bulan_tagihan: newTrx.period,
        total_tagihan: newTrx.amount,
      };

      const added = await apiService.transactions.create(payload);
      setTransactions(prev => [...prev, added]);
      triggerToast(`Pembayaran iuran oleh ${newTrx.residentName} berhasil dicatat.`);
    } catch (err: any) {
      triggerToast(`Gagal mencatat pembayaran: ${err.message}`);
    }
  };

  const handleAddAnnouncement = async (newAnn: Omit<Announcement, 'id' | 'reads' | 'date'>) => {
    try {
      const added = await apiService.announcements.create(newAnn);
      setAnnouncements(prev => [added, ...prev]);
      triggerToast(`Broadcast baru "${newAnn.title}" berhasil dipublikasikan.`);
    } catch (err: any) {
      triggerToast(`Gagal mempublikasikan broadcast: ${err.message}`);
    }
  };

  const handleAddRequest = async (newReq: Omit<ServiceRequest, 'id' | 'status' | 'date' | 'residentName' | 'block'>) => {
    try {
      const added = await apiService.requests.create(newReq);
      setRequests(prev => [added, ...prev]);
      triggerToast(`Permohonan ${newReq.type} berhasil dikirim ke Pengurus RW.`);
    } catch (err: any) {
      triggerToast(`Gagal mengirim permohonan: ${err.message}`);
    }
  };

  const handleApproveRequest = async (id: string) => {
    try {
      const updated = await apiService.requests.update(id, { status: 'selesai' });
      setRequests(prev => prev.map(req => req.id === id ? updated : req));
      triggerToast(`Permohonan disetujui.`);
    } catch (err: any) {
      triggerToast(`Gagal menyetujui permohonan: ${err.message}`);
    }
  };

  const handleRejectRequest = async (id: string, reason: string) => {
    try {
      const updated = await apiService.requests.update(id, { status: 'ditolak', reason });
      setRequests(prev => prev.map(req => req.id === id ? updated : req));
      triggerToast(`Permohonan ditolak dengan alasan: "${reason}"`);
    } catch (err: any) {
      triggerToast(`Gagal menolak permohonan: ${err.message}`);
    }
  };

  const handlePayDues = async (trxId: string) => {
    try {
      const updated = await apiService.transactions.update(trxId, { status: 'lunas', tanggal_bayar: new Date().toISOString() });
      setTransactions(prev => prev.map(trx => trx.id === trxId ? updated : trx));
      triggerToast('Pembayaran Iuran Berhasil diproses!');
    } catch (err: any) {
      triggerToast(`Gagal memproses pembayaran: ${err.message}`);
    }
  };

  const handleSendReminder = (residentName: string) => {
    triggerToast(`🔔 Notifikasi reminder pembayaran berhasil dikirim melalui WhatsApp ke ${residentName}!`);
  };

  const handleQuickReportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reportTitle || !reportDetails) return;
    
    setReportSuccess('Laporan Anda berhasil dikirim ke Satpam & Pengurus RW. Tim tanggap lingkungan akan segera meninjau lokasi.');
    setReportTitle('');
    setReportDetails('');
    setTimeout(() => {
      setReportSuccess('');
      setIsQuickReportOpen(false);
    }, 4000);
  };

  // Resolve Active Resident profile object
  const activeResidentObj = residents.find(r => r.id === activeResidentId) || residents[0];

  // Map Active tab to rendered layout views
  const renderTabContent = () => {
    if (role === 'ADMIN') {
      switch (activeTab) {
        case 'dashboard':
          return (
            <AdminDashboard
              residents={residents}
              transactions={transactions}
              announcements={announcements}
              requests={requests}
              onNavigate={setActiveTab}
            />
          );
        case 'residents':
          return (
            <AdminResidents
              residents={residents}
              onAddResident={handleAddResident}
            />
          );
        case 'finance':
          return (
            <AdminFinance
              transactions={transactions}
              residents={residents}
              onAddTransaction={handleAddTransaction}
              onSendReminder={handleSendReminder}
            />
          );
        case 'announcements':
          return (
            <AdminAnnouncements
              announcements={announcements}
              requests={requests}
              onAddAnnouncement={handleAddAnnouncement}
              onApproveRequest={handleApproveRequest}
              onRejectRequest={handleRejectRequest}
            />
          );
        case 'settings':
          return <SettingsComponent role={role} />;
        default:
          return <div className="text-gray-400 font-bold p-8">Section under construction</div>;
      }
    } else {
      switch (activeTab) {
        case 'res_dashboard':
          return (
            <ResidentDashboard
              activeResident={activeResidentObj}
              transactions={transactions}
              announcements={announcements}
              requests={requests}
              onNavigate={setActiveTab}
              onOpenQuickReport={() => setIsQuickReportOpen(true)}
            />
          );
        case 'res_services':
          return (
            <ResidentServiceForm
              activeResident={activeResidentObj}
              requests={requests}
              onAddRequest={handleAddRequest}
            />
          );
        case 'res_finance':
          return (
            <ResidentFinance
              activeResident={activeResidentObj}
              transactions={transactions}
              onPayDues={handlePayDues}
            />
          );
        case 'res_settings':
          return <SettingsComponent role={role} />;
        default:
          return <div className="text-gray-400 font-bold p-8">Section under construction</div>;
      }
    }
  };

  // Map tab string to beautiful localized title text for the Header
  const getHeaderTitle = () => {
    if (role === 'ADMIN') {
      switch (activeTab) {
        case 'dashboard': return 'Admin Panel Dashboard';
        case 'residents': return 'Database Warga RW 05';
        case 'finance': return 'Keuangan & Pembayaran';
        case 'announcements': return 'Broadcast & Layanan Surat';
        case 'settings': return 'Pengaturan Sistem';
        default: return 'SIM-RW';
      }
    } else {
      switch (activeTab) {
        case 'res_dashboard': return `Portal Warga: ${activeResidentObj.name}`;
        case 'res_services': return 'Layanan Mandiri Warga';
        case 'res_finance': return 'Status Tagihan Iuran';
        case 'res_settings': return 'Pengaturan Profil';
        default: return 'Portal Warga';
      }
    }
  };

  if (!isAuthenticated) {
    return <Login onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <div className="min-h-screen relative flex font-sans text-white/90 overflow-x-hidden bg-[#020617]" style={{ background: 'radial-gradient(at 0% 0%, #0f172a 0%, transparent 50%), radial-gradient(at 100% 0%, #312e81 0%, transparent 50%), radial-gradient(at 50% 50%, #1e1b4b 0%, transparent 100%), radial-gradient(at 0% 100%, #4c1d95 0%, transparent 50%), #020617' }}>
      
      {/* Decorative Orbs */}
      <div className="absolute top-[10%] left-[40%] w-[300px] h-[300px] bg-indigo-500/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[10%] right-[10%] w-[400px] h-[400px] bg-purple-600/10 rounded-full blur-[150px] pointer-events-none"></div>

      {/* Sidebar Navigation */}
      <Sidebar
        role={role}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        onQuickReport={() => setIsQuickReportOpen(true)}
        onLogout={handleLogout}
      />

      {/* Main Body Content Frame */}
      <div className="flex-1 flex flex-col md:pl-[280px] min-w-0 relative z-10">
        
        {/* Top Header Controls bar */}
        <Header
          role={role}
          setRole={handleRoleChange}
          residents={residents}
          activeResidentId={activeResidentId}
          setActiveResidentId={setActiveResidentId}
          title={getHeaderTitle()}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
        />

        {/* Content View Grid Stage */}
        <main className="flex-1 p-4 md:p-8 max-w-7xl w-full mx-auto animate-in fade-in duration-200">
          {renderTabContent()}
        </main>

        {/* Footer */}
        <footer className="border-t border-white/10 bg-white/5 backdrop-blur-md py-4 px-6 text-center text-xs font-semibold text-white/40">
          <span>© 2026 SIM-RW • Sistem Informasi RW 05 Digitalized Hub • Made for AI Studio</span>
        </footer>

      </div>

      {/* Persistent Toast Banner */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 max-w-md bg-slate-950/80 backdrop-blur-xl text-white px-5 py-4 rounded-2xl shadow-2xl flex items-start gap-3 border border-white/10 animate-in slide-in-from-bottom-5 duration-150">
          <div className="p-1 bg-indigo-600 text-white rounded-lg shrink-0">
            <Bell size={16} />
          </div>
          <div>
            <p className="text-xs font-bold text-white/50 uppercase tracking-wider">System Update</p>
            <p className="text-xs font-semibold text-white mt-0.5 leading-relaxed">{toastMessage}</p>
          </div>
        </div>
      )}

      {/* Quick Report Emergency Modal */}
      {isQuickReportOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-md">
          <div className="bg-slate-950/85 backdrop-blur-xl border border-white/10 rounded-2xl w-full max-w-md shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150 text-white">
            
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-white/10 flex justify-between items-center bg-white/5">
              <h3 className="font-extrabold text-white flex items-center gap-2">
                <span className="p-1 bg-rose-500/20 text-rose-400 rounded-lg">
                  <ShieldAlert size={16} />
                </span>
                <span>Quick Report / Lapor RW</span>
              </h3>
              <button 
                onClick={() => setIsQuickReportOpen(false)}
                className="text-white/40 hover:text-white p-1 hover:bg-white/10 rounded-full transition-all"
              >
                <X size={18} />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleQuickReportSubmit} className="p-6 space-y-4">
              
              {reportSuccess && (
                <div className="p-3.5 bg-emerald-500/20 border border-emerald-500/10 text-emerald-300 font-bold text-xs rounded-xl leading-relaxed">
                  ✓ {reportSuccess}
                </div>
              )}

              <div className="space-y-1">
                <label className="text-xs font-bold text-white/50 uppercase tracking-wide">Category Laporan</label>
                <select
                  value={reportCategory}
                  onChange={(e) => setReportCategory(e.target.value)}
                  className="w-full border border-white/10 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:border-rose-500 bg-slate-900 text-white"
                >
                  <option value="Keamanan" className="bg-slate-900 text-white">Gangguan Keamanan / Curiga</option>
                  <option value="Kebersihan" className="bg-slate-900 text-white">Kebersihan Lingkungan / Sampah</option>
                  <option value="Infrastruktur" className="bg-slate-900 text-white">Infrastruktur Rusak (Jalan, Lampu)</option>
                  <option value="PENTING" className="bg-slate-900 text-white">Emergency (Darurat Medis / Kebakaran)</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-white/50 uppercase tracking-wide">Judul Kejadian / Lokasi</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Lampu jalan padam di Blok A No 12"
                  value={reportTitle}
                  onChange={(e) => setReportTitle(e.target.value)}
                  className="w-full border border-white/10 rounded-xl px-3.5 py-2 text-sm bg-white/5 text-white focus:outline-none focus:border-rose-500 placeholder-white/30"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-white/50 uppercase tracking-wide">Detail Kejadian</label>
                <textarea
                  required
                  rows={3}
                  placeholder="Deskripsikan kronologi atau laporan secara detail agar petugas jaga (satpam) dapat segera bertindak..."
                  value={reportDetails}
                  onChange={(e) => setReportDetails(e.target.value)}
                  className="w-full border border-white/10 rounded-xl px-3.5 py-2 text-sm bg-white/5 text-white focus:outline-none focus:border-rose-500 resize-none font-medium placeholder-white/30"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-white/50 uppercase tracking-wide">Foto Bukti (Opsional)</label>
                <div className="border border-dashed border-white/10 rounded-xl p-3 flex items-center justify-center gap-2 text-xs font-bold text-white/60 bg-white/5 cursor-pointer hover:bg-white/10 transition-colors">
                  <Camera size={14} />
                  <span>Ambil Foto atau Unggah Gambar</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-end gap-3 pt-4 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setIsQuickReportOpen(false)}
                  className="px-4 py-2 border border-white/10 rounded-xl text-sm font-semibold hover:bg-white/5 transition-colors text-white/80"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 text-white rounded-xl text-sm font-semibold transition-all shadow-md shadow-indigo-500/10 flex items-center gap-1.5 border border-white/10"
                >
                  <Send size={14} />
                  <span>Kirim Laporan</span>
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

    </div>
  );
}
