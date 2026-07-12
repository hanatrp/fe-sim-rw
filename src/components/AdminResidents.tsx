import React, { useState } from 'react';
import { Resident } from '../types';
import { Search, Plus, Download, Printer, UserPlus, Eye, Edit, X, Save } from 'lucide-react';

interface AdminResidentsProps {
  residents: Resident[];
  onAddResident: (resident: Omit<Resident, 'id'>) => void;
}

export const AdminResidents: React.FC<AdminResidentsProps> = ({
  residents,
  onAddResident
}) => {
  // Search & Filter state
  const [searchTerm, setSearchQuery] = useState('');
  const [filterRT, setFilterRT] = useState('');
  const [filterRW, setFilterRW] = useState('');
  const [filterStatus, setFilterStatus] = useState('');

  // Add Resident Modal Open State
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // New Resident Form States
  const [newName, setNewName] = useState('');
  const [newNik, setNewNik] = useState('');
  const [newAddress, setNewAddress] = useState('');
  const [newRT, setNewRT] = useState('01');
  const [newRW, setNewRW] = useState('05');
  const [newStatus, setNewStatus] = useState<'PERMANENT' | 'TEMPORARY'>('PERMANENT');
  const [newKK, setNewKK] = useState('');

  const [formError, setFormError] = useState('');

  // Filter residents
  const filteredResidents = residents.filter(res => {
    const matchesSearch = 
      res.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
      res.nik.includes(searchTerm);
    const matchesRT = filterRT === '' ? true : res.rt === filterRT;
    const matchesRW = filterRW === '' ? true : res.rw === filterRW;
    const matchesStatus = filterStatus === '' ? true : res.status === filterStatus;

    return matchesSearch && matchesRT && matchesRW && matchesStatus;
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName || !newNik || !newAddress || !newKK) {
      setFormError('Please fill out all fields.');
      return;
    }
    if (newNik.length !== 16) {
      setFormError('NIK must be exactly 16 characters.');
      return;
    }
    if (newKK.length !== 16) {
      setFormError('No. KK must be exactly 16 characters.');
      return;
    }

    onAddResident({
      name: newName,
      nik: newNik,
      address: newAddress,
      rt: newRT,
      rw: newRW,
      status: newStatus,
      kk: newKK
    });

    // Reset Form
    setNewName('');
    setNewNik('');
    setNewAddress('');
    setNewRT('01');
    setNewRW('05');
    setNewStatus('PERMANENT');
    setNewKK('');
    setFormError('');
    setIsAddModalOpen(false);
  };

  return (
    <div className="space-y-6">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Data Warga</h2>
          <p className="text-sm text-white/50 font-medium">Manage resident information, documentation, and status.</p>
        </div>
        <button 
          onClick={() => setIsAddModalOpen(true)}
          className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-semibold text-sm px-4 py-2.5 rounded-xl hover:from-indigo-600 hover:to-purple-600 border border-white/10 transition-all shadow-lg shadow-indigo-500/10 flex items-center gap-2 whitespace-nowrap active:scale-[0.98]"
        >
          <UserPlus size={16} />
          <span>Add Resident</span>
        </button>
      </div>

      {/* Filter & Search Bar Area */}
      <div className="bg-white/5 p-4 rounded-2xl shadow-lg border border-white/10 flex flex-col lg:flex-row gap-4 items-center justify-between backdrop-blur-md">
        <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
          
          {/* Search Box */}
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" size={16} />
            <input
              type="text"
              placeholder="Search by name or NIK..."
              value={searchTerm}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-sm border border-white/10 rounded-xl bg-white/5 text-white placeholder-white/30 focus:outline-none focus:border-indigo-400 focus:bg-white/10 transition-colors"
            />
          </div>

          {/* Selector Filters */}
          <div className="flex gap-2 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0 no-scrollbar">
            <select
              value={filterRT}
              onChange={(e) => setFilterRT(e.target.value)}
              className="px-3 py-1.5 rounded-xl border border-white/10 bg-white/5 text-white text-sm font-medium focus:outline-none focus:border-indigo-400 focus:bg-slate-900 cursor-pointer"
            >
              <option value="" className="bg-slate-900 text-white">All RT</option>
              <option value="01" className="bg-slate-900 text-white">RT 01</option>
              <option value="02" className="bg-slate-900 text-white">RT 02</option>
              <option value="03" className="bg-slate-900 text-white">RT 03</option>
            </select>

            <select
              value={filterRW}
              onChange={(e) => setFilterRW(e.target.value)}
              className="px-3 py-1.5 rounded-xl border border-white/10 bg-white/5 text-white text-sm font-medium focus:outline-none focus:border-indigo-400 focus:bg-slate-900 cursor-pointer"
            >
              <option value="" className="bg-slate-900 text-white">All RW</option>
              <option value="05" className="bg-slate-900 text-white">RW 05</option>
            </select>

            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-3 py-1.5 rounded-xl border border-white/10 bg-white/5 text-white text-sm font-medium focus:outline-none focus:border-indigo-400 focus:bg-slate-900 cursor-pointer"
            >
              <option value="" className="bg-slate-900 text-white">Status</option>
              <option value="PERMANENT" className="bg-slate-900 text-white">Permanent</option>
              <option value="TEMPORARY" className="bg-slate-900 text-white">Temporary</option>
            </select>
          </div>

        </div>

        {/* Action icons & Count */}
        <div className="flex items-center gap-4 w-full lg:w-auto justify-end text-white/50 text-xs font-semibold">
          <button 
            className="p-1.5 rounded-lg hover:bg-white/10 transition-colors hover:text-white" 
            title="Export CSV"
            onClick={() => alert('Demo: Exporting ' + filteredResidents.length + ' records...')}
          >
            <Download size={16} />
          </button>
          <button 
            className="p-1.5 rounded-lg hover:bg-white/10 transition-colors hover:text-white" 
            title="Print List"
            onClick={() => window.print()}
          >
            <Printer size={16} />
          </button>
          <div className="w-px h-4 bg-white/10" />
          <span>Total: {filteredResidents.length} Residents</span>
        </div>
      </div>

      {/* Residents List Data Table */}
      <div className="bg-white/5 rounded-2xl shadow-lg border border-white/10 overflow-hidden backdrop-blur-md">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="bg-white/5 border-b border-white/10 text-xs font-bold text-white/50 uppercase tracking-wider">
                <th className="py-3 px-6 w-12">No</th>
                <th className="py-3 px-6">Name</th>
                <th className="py-3 px-6">NIK</th>
                <th className="py-3 px-6">Address</th>
                <th className="py-3 px-6">Status</th>
                <th className="py-3 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="text-sm divide-y divide-white/5 font-medium text-white/80">
              {filteredResidents.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-white/40 font-semibold bg-white/5">
                    No residents match the active filter criteria.
                  </td>
                </tr>
              ) : (
                filteredResidents.map((res, index) => (
                  <tr key={res.id} className="hover:bg-white/5 transition-colors group">
                    <td className="py-4 px-6 text-white/40 font-mono text-xs">{index + 1}</td>
                    <td className="py-4 px-6 text-white font-bold">{res.name}</td>
                    <td className="py-4 px-6 text-white/50 font-mono text-xs tracking-wider">{res.nik}</td>
                    <td className="py-4 px-6 text-white/60 text-xs">
                      <div className="truncate max-w-[280px]" title={res.address}>
                        {res.address} (RT {res.rt} / RW {res.rw})
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        res.status === 'PERMANENT'
                          ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/10'
                          : 'bg-white/10 text-white/70 border border-white/5'
                      }`}>
                        {res.status === 'PERMANENT' ? 'Permanent' : 'Temporary'}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-right">
                      <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button 
                          className="p-1 text-white/40 hover:text-white hover:bg-white/10 rounded-lg transition-all"
                          title="View Details"
                          onClick={() => alert(`Detail Kartu Keluarga (${res.name}): \nNIK: ${res.nik}\nNo. KK: ${res.kk}\nAlamat: ${res.address}`)}
                        >
                          <Eye size={16} />
                        </button>
                        <button 
                          className="p-1 text-white/40 hover:text-white hover:bg-white/10 rounded-lg transition-all"
                          title="Edit Info"
                          onClick={() => alert('Demo: Edit triggers a fully operational update popup in production.')}
                        >
                          <Edit size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Resident Modal Dialog (Absolute Overlay) */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-md">
          <div className="bg-slate-950/85 backdrop-blur-xl border border-white/10 rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150 text-white">
            
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-white/10 flex justify-between items-center bg-white/5">
              <h3 className="font-bold text-white flex items-center gap-2">
                <span className="p-1 bg-indigo-500/20 text-indigo-300 rounded-lg">
                  <UserPlus size={16} />
                </span>
                <span>Add Resident Directory</span>
              </h3>
              <button 
                onClick={() => setIsAddModalOpen(false)}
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

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-white/50 uppercase tracking-wide">Nama Lengkap</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ahmad Sucipto"
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    className="w-full border border-white/10 bg-white/5 text-white rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20 placeholder-white/30"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-white/50 uppercase tracking-wide">NIK (16 Digit)</label>
                  <input
                    type="text"
                    required
                    maxLength={16}
                    placeholder="3171234567890005"
                    value={newNik}
                    onChange={(e) => setNewNik(e.target.value.replace(/\D/g, ''))}
                    className="w-full border border-white/10 bg-white/5 text-white rounded-xl px-3.5 py-2 text-sm font-mono focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20 placeholder-white/30"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-white/50 uppercase tracking-wide">No. KK (16 Digit)</label>
                  <input
                    type="text"
                    required
                    maxLength={16}
                    placeholder="3275012345678905"
                    value={newKK}
                    onChange={(e) => setNewKK(e.target.value.replace(/\D/g, ''))}
                    className="w-full border border-white/10 bg-white/5 text-white rounded-xl px-3.5 py-2 text-sm font-mono focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20 placeholder-white/30"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-white/50 uppercase tracking-wide">Status Tinggal</label>
                  <select
                    value={newStatus}
                    onChange={(e) => setNewStatus(e.target.value as 'PERMANENT' | 'TEMPORARY')}
                    className="w-full border border-white/10 bg-slate-900 text-white rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20"
                  >
                    <option value="PERMANENT" className="bg-slate-900 text-white">Permanent (Warga Tetap)</option>
                    <option value="TEMPORARY" className="bg-slate-900 text-white">Temporary (Kontrak/Kost)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-white/50 uppercase tracking-wide">RT</label>
                  <select
                    value={newRT}
                    onChange={(e) => setNewRT(e.target.value)}
                    className="w-full border border-white/10 bg-slate-900 text-white rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20"
                  >
                    <option value="01" className="bg-slate-900 text-white">RT 01</option>
                    <option value="02" className="bg-slate-900 text-white">RT 02</option>
                    <option value="03" className="bg-slate-900 text-white">RT 03</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-white/50 uppercase tracking-wide">RW</label>
                  <select
                    value={newRW}
                    onChange={(e) => setNewRW(e.target.value)}
                    className="w-full border border-white/10 bg-slate-900 text-white rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20"
                  >
                    <option value="05" className="bg-slate-900 text-white">RW 05</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-white/50 uppercase tracking-wide">Alamat Lengkap</label>
                <textarea
                  required
                  rows={2}
                  placeholder="e.g. Jl. Pahlawan No. 12"
                  value={newAddress}
                  onChange={(e) => setNewAddress(e.target.value)}
                  className="w-full border border-white/10 bg-white/5 text-white rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20 resize-none placeholder-white/30"
                />
              </div>

              {/* Action Buttons */}
              <div className="flex justify-end gap-3 pt-4 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 border border-white/10 rounded-xl text-sm font-semibold hover:bg-white/5 transition-colors text-white/80"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 text-white rounded-xl text-sm font-semibold transition-all shadow-md shadow-indigo-500/10 flex items-center gap-1.5 border border-white/10"
                >
                  <Save size={16} />
                  <span>Save Resident</span>
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

    </div>
  );
};
