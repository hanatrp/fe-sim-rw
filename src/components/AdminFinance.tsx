import React, { useState } from 'react';
import { Transaction, Resident } from '../types';
import { Search, Plus, DollarSign, Wallet, Calendar, AlertCircle, CheckCircle, Clock, X, Save, FileSpreadsheet, Bell } from 'lucide-react';

interface AdminFinanceProps {
  transactions: Transaction[];
  residents: Resident[];
  onAddTransaction: (trx: Omit<Transaction, 'id' | 'trxCode'>) => void;
  onSendReminder: (residentName: string) => void;
}

export const AdminFinance: React.FC<AdminFinanceProps> = ({
  transactions,
  residents,
  onAddTransaction,
  onSendReminder
}) => {
  // Filter & Search states
  const [searchTerm, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState('');

  // Modal Open State
  const [isRecordModalOpen, setIsRecordModalOpen] = useState(false);

  // New Transaction Form State
  const [residentId, setResidentId] = useState('');
  const [category, setCategory] = useState('Trash & Security');
  const [amount, setAmount] = useState('150000');
  const [periodMonth, setPeriodMonth] = useState('Oktober');
  const [periodYear, setPeriodYear] = useState('2023');
  const [status, setStatus] = useState<'Paid' | 'Pending'>('Paid');
  const [formError, setFormError] = useState('');

  // Calculations
  const totalCollected = transactions
    .filter(t => t.status === 'Paid')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalPending = transactions
    .filter(t => t.status === 'Pending')
    .reduce((sum, t) => sum + t.amount, 0);

  const filteredTransactions = transactions.filter(t => {
    const matchesSearch = t.residentName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === '' ? true : t.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!residentId || !amount) {
      setFormError('Please select a resident and enter the amount.');
      return;
    }

    const selectedResident = residents.find(r => r.id === residentId);
    if (!selectedResident) {
      setFormError('Invalid resident selection.');
      return;
    }

    onAddTransaction({
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      residentName: selectedResident.name,
      residentBlock: selectedResident.address.split(',')[0], // Extract block
      category,
      amount: Number(amount),
      status,
      period: `${periodMonth} ${periodYear}`
    });

    // Reset Form
    setResidentId('');
    setCategory('Trash & Security');
    setAmount('150000');
    setFormError('');
    setIsRecordModalOpen(false);
  };

  return (
    <div className="space-y-6">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Manajemen Keuangan</h2>
          <p className="text-sm text-white/50 font-medium">Overview and tracking of community dues (Iuran).</p>
        </div>
        <button 
          onClick={() => setIsRecordModalOpen(true)}
          className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-semibold text-sm px-4 py-2.5 rounded-xl hover:from-indigo-600 hover:to-purple-600 border border-white/10 transition-all shadow-lg shadow-indigo-500/10 flex items-center gap-2 whitespace-nowrap active:scale-[0.98]"
        >
          <DollarSign size={16} />
          <span>Record Payment</span>
        </button>
      </div>

      {/* Summary Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Total Collected */}
        <div className="bg-white/5 rounded-2xl p-6 shadow-lg border border-white/10 flex flex-col relative overflow-hidden backdrop-blur-md text-white">
          <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-bl-full -z-10 animate-pulse" />
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-indigo-500/20 text-indigo-300 rounded-xl border border-indigo-500/20">
              <Wallet size={20} />
            </div>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-500/10">
              ▲ +12%
            </span>
          </div>
          <p className="text-xs font-bold text-white/50 uppercase tracking-wider mb-1">Total Collected (Cash Registry)</p>
          <h3 className="text-3xl font-extrabold text-white">Rp {totalCollected.toLocaleString()}</h3>
          <p className="text-xs text-white/50 mt-2 font-medium">
            Accumulated from all recorded paid transactions.
          </p>
        </div>

        {/* Pending Payments */}
        <div className="bg-white/5 rounded-2xl p-6 shadow-lg border border-white/10 flex flex-col relative overflow-hidden backdrop-blur-md text-white">
          <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-bl-full -z-10 animate-pulse" />
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-amber-500/20 text-amber-300 rounded-xl border border-amber-500/20">
              <Clock size={20} />
            </div>
          </div>
          <p className="text-xs font-bold text-white/50 uppercase tracking-wider mb-1">Pending Payments</p>
          <h3 className="text-3xl font-extrabold text-white">Rp {totalPending.toLocaleString()}</h3>
          
          <div className="flex items-center gap-2 mt-2">
            <div className="flex -space-x-1.5 overflow-hidden">
              <img 
                className="inline-block h-5 w-5 rounded-full ring-2 ring-slate-900 object-cover" 
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80" 
                alt="Avatar" 
              />
              <img 
                className="inline-block h-5 w-5 rounded-full ring-2 ring-slate-900 object-cover" 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80" 
                alt="Avatar" 
              />
              <img 
                className="inline-block h-5 w-5 rounded-full ring-2 ring-slate-900 object-cover" 
                src="https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=100&q=80" 
                alt="Avatar" 
              />
            </div>
            <p className="text-xs text-white/50 font-medium">Residents pending validation require reminders.</p>
          </div>
        </div>

      </div>

      {/* Dues History Table Section */}
      <div className="bg-white/5 rounded-2xl shadow-lg border border-white/10 overflow-hidden backdrop-blur-md text-white">
        <div className="p-4 border-b border-white/10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 bg-white/5">
          <h3 className="font-bold text-white">Iuran History</h3>
          
          <div className="flex gap-2 w-full sm:w-auto">
            {/* Search Box */}
            <div className="relative flex-1 sm:w-48">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 text-white/40" size={14} />
              <input
                type="text"
                placeholder="Search resident..."
                value={searchTerm}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 text-xs border border-white/10 rounded-lg focus:outline-none focus:border-indigo-400 bg-white/5 text-white placeholder-white/30"
              />
            </div>

            {/* Category Filter */}
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="px-2.5 py-1.5 rounded-lg border border-white/10 bg-slate-900 text-xs font-semibold text-white focus:outline-none cursor-pointer"
            >
              <option value="" className="bg-slate-900 text-white">All Categories</option>
              <option value="Trash & Security" className="bg-slate-900 text-white">Trash & Security</option>
              <option value="Social Fund" className="bg-slate-900 text-white">Social Fund</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[700px]">
            <thead>
              <tr className="bg-white/5 border-b border-white/10 text-xs font-bold text-white/50 uppercase tracking-wider">
                <th className="p-4 font-semibold">Date</th>
                <th className="p-4 font-semibold">Resident Name</th>
                <th className="p-4 font-semibold">Category</th>
                <th className="p-4 font-semibold">Amount</th>
                <th className="p-4 font-semibold">Status</th>
                <th className="p-4 font-semibold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="text-sm divide-y divide-white/5 font-medium text-white/80">
              {filteredTransactions.map((trx) => (
                <tr key={trx.id} className="hover:bg-white/5 transition-colors group">
                  <td className="p-4 text-white/40 text-xs whitespace-nowrap">{trx.date}</td>
                  <td className="p-4">
                    <span className="font-bold text-white block">{trx.residentName}</span>
                    <span className="text-xs text-white/40 font-medium block">{trx.residentBlock}</span>
                  </td>
                  <td className="p-4">
                    <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-white/10 border border-white/5 text-white/70 text-[10px] font-bold uppercase tracking-wider">
                      {trx.category}
                    </span>
                  </td>
                  <td className="p-4 font-bold text-white">Rp {trx.amount.toLocaleString()}</td>
                  <td className="p-4">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                      trx.status === 'Paid'
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/10'
                        : trx.status === 'Pending' || trx.status === 'Diproses'
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-500/10'
                        : 'bg-rose-500/20 text-rose-300 border border-rose-500/10'
                    }`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${
                        trx.status === 'Paid' ? 'bg-emerald-400' : 'bg-amber-400'
                      }`} />
                      {trx.status}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    {trx.status === 'Pending' ? (
                      <button 
                        onClick={() => onSendReminder(trx.residentName)}
                        className="text-xs font-bold text-indigo-400 hover:text-indigo-300 px-2.5 py-1 rounded-lg hover:bg-white/10 transition-all flex items-center gap-1 ml-auto shrink-0"
                      >
                        <Bell size={12} />
                        <span>Remind</span>
                      </button>
                    ) : (
                      <span className="text-xs text-white/30">-</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Record Payment Modal Dialog */}
      {isRecordModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-md">
          <div className="bg-slate-950/85 backdrop-blur-xl border border-white/10 rounded-2xl w-full max-w-md shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150 text-white">
            
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-white/10 flex justify-between items-center bg-white/5">
              <h3 className="font-bold text-white flex items-center gap-2">
                <span className="p-1 bg-indigo-500/20 text-indigo-300 rounded-lg">
                  <DollarSign size={16} />
                </span>
                <span>Record Resident Payment</span>
              </h3>
              <button 
                onClick={() => setIsRecordModalOpen(false)}
                className="text-white/40 hover:text-white p-1 hover:bg-white/10 rounded-full transition-all"
              >
                <X size={18} />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              
              {formError && (
                <div className="p-3 bg-rose-500/20 border border-rose-500/10 rounded-xl text-xs font-semibold text-rose-300">
                  ⚠️ {formError}
                </div>
              )}

              <div className="space-y-1">
                <label className="text-xs font-bold text-white/50 uppercase tracking-wide">Pilih Warga (Resident)</label>
                <select
                  required
                  value={residentId}
                  onChange={(e) => setResidentId(e.target.value)}
                  className="w-full border border-white/10 bg-slate-900 text-white rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:border-indigo-500"
                >
                  <option value="" className="bg-slate-900 text-white">-- Pilih Warga --</option>
                  {residents.map(res => (
                    <option key={res.id} value={res.id} className="bg-slate-900 text-white">
                      {res.name} ({res.address.split(',')[0]})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-white/50 uppercase tracking-wide">Jenis Iuran (Category)</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full border border-white/10 bg-slate-900 text-white rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:border-indigo-500"
                  >
                    <option value="Trash & Security" className="bg-slate-900 text-white">Trash & Security</option>
                    <option value="Social Fund" className="bg-slate-900 text-white">Social Fund</option>
                    <option value="Emergency" className="bg-slate-900 text-white">Emergency</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-white/50 uppercase tracking-wide">Jumlah Bayar (Amount)</label>
                  <input
                    type="number"
                    required
                    placeholder="150000"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="w-full border border-white/10 bg-white/5 text-white rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:border-indigo-500 placeholder-white/30"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-white/50 uppercase tracking-wide">Bulan Periode</label>
                  <select
                    value={periodMonth}
                    onChange={(e) => setPeriodMonth(e.target.value)}
                    className="w-full border border-white/10 bg-slate-900 text-white rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:border-indigo-500"
                  >
                    <option value="Januari" className="bg-slate-900 text-white">Januari</option>
                    <option value="Februari" className="bg-slate-900 text-white">Februari</option>
                    <option value="Maret" className="bg-slate-900 text-white">Maret</option>
                    <option value="April" className="bg-slate-900 text-white">April</option>
                    <option value="Mei" className="bg-slate-900 text-white">Mei</option>
                    <option value="Juni" className="bg-slate-900 text-white">Juni</option>
                    <option value="Juli" className="bg-slate-900 text-white">Juli</option>
                    <option value="Agustus" className="bg-slate-900 text-white">Agustus</option>
                    <option value="September" className="bg-slate-900 text-white">September</option>
                    <option value="Oktober" className="bg-slate-900 text-white">Oktober</option>
                    <option value="November" className="bg-slate-900 text-white">November</option>
                    <option value="Desember" className="bg-slate-900 text-white">Desember</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-white/50 uppercase tracking-wide">Tahun Periode</label>
                  <select
                    value={periodYear}
                    onChange={(e) => setPeriodYear(e.target.value)}
                    className="w-full border border-white/10 bg-slate-900 text-white rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:border-indigo-500"
                  >
                    <option value="2023" className="bg-slate-900 text-white">2023</option>
                    <option value="2024" className="bg-slate-900 text-white">2024</option>
                    <option value="2025" className="bg-slate-900 text-white">2025</option>
                    <option value="2026" className="bg-slate-900 text-white">2026</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-white/50 uppercase tracking-wide">Status Pembayaran</label>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2 cursor-pointer font-semibold text-sm text-white/80">
                    <input
                      type="radio"
                      name="status"
                      checked={status === 'Paid'}
                      onChange={() => setStatus('Paid')}
                      className="text-indigo-600 focus:ring-indigo-500 bg-white/5 border-white/10"
                    />
                    <span>Selesai (Paid)</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer font-semibold text-sm text-white/80">
                    <input
                      type="radio"
                      name="status"
                      checked={status === 'Pending'}
                      onChange={() => setStatus('Pending')}
                      className="text-indigo-600 focus:ring-indigo-500 bg-white/5 border-white/10"
                    />
                    <span>Menunggu (Pending)</span>
                  </label>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-end gap-3 pt-4 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setIsRecordModalOpen(false)}
                  className="px-4 py-2 border border-white/10 rounded-xl text-sm font-semibold hover:bg-white/5 transition-colors text-white/80"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 text-white rounded-xl text-sm font-semibold transition-all shadow-md shadow-indigo-500/10 flex items-center gap-1.5 border border-white/10"
                >
                  <Save size={16} />
                  <span>Record Transaction</span>
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

    </div>
  );
};
