import React, { useState } from 'react';
import { Announcement, ServiceRequest } from '../types';
import { Megaphone, Wrench, Check, X, FileText, Plus, Send, AlertTriangle, Image } from 'lucide-react';

interface AdminAnnouncementsProps {
  announcements: Announcement[];
  requests: ServiceRequest[];
  onAddAnnouncement: (ann: Omit<Announcement, 'id' | 'reads' | 'date'>) => void;
  onApproveRequest: (id: string) => void;
  onRejectRequest: (id: string, reason: string) => void;
}

export const AdminAnnouncements: React.FC<AdminAnnouncementsProps> = ({
  announcements,
  requests,
  onAddAnnouncement,
  onApproveRequest,
  onRejectRequest
}) => {
  // Tabs for sub-menus
  const [activeSubTab, setActiveSubTab] = useState<'requests' | 'broadcast'>('requests');

  // Broadcast Form State
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<'Kesehatan' | 'Sosial' | 'Keuangan' | 'PENTING' | 'Notice'>('Notice');
  const [recipient, setRecipient] = useState('All Residents');
  const [body, setBody] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [formSuccess, setFormSuccess] = useState('');

  // Rejection Dialog State
  const [rejectingRequestId, setRejectingRequestId] = useState<string | null>(null);
  const [rejectReason, setRejectReason] = useState('');

  const handleBroadcastSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !body) {
      alert('Please fill out Title and Body.');
      return;
    }

    onAddAnnouncement({
      title,
      category,
      recipient,
      body,
      image: imageUrl || undefined
    });

    setTitle('');
    setBody('');
    setImageUrl('');
    setFormSuccess('Announcement broadcasted successfully!');
    setTimeout(() => setFormSuccess(''), 4000);
  };

  const handleRejectClick = (id: string) => {
    setRejectingRequestId(id);
    setRejectReason('');
  };

  const handleConfirmReject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rejectReason) return;
    if (rejectingRequestId) {
      onRejectRequest(rejectingRequestId, rejectReason);
      setRejectingRequestId(null);
      setRejectReason('');
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Sub tabs header */}
      <div className="flex border-b border-white/10">
        <button
          onClick={() => setActiveSubTab('requests')}
          className={`px-5 py-3 text-sm font-bold border-b-2 transition-all flex items-center gap-2 ${
            activeSubTab === 'requests'
              ? 'border-indigo-400 text-indigo-300'
              : 'border-transparent text-white/50 hover:text-white'
          }`}
        >
          <Wrench size={16} />
          <span>Layanan Mandiri ({requests.filter(r => r.status === 'Pending').length})</span>
        </button>
        <button
          onClick={() => setActiveSubTab('broadcast')}
          className={`px-5 py-3 text-sm font-bold border-b-2 transition-all flex items-center gap-2 ${
            activeSubTab === 'broadcast'
              ? 'border-indigo-400 text-indigo-300'
              : 'border-transparent text-white/50 hover:text-white'
          }`}
        >
          <Megaphone size={16} />
          <span>Broadcast News</span>
        </button>
      </div>

      {/* Content depending on subtab */}
      {activeSubTab === 'requests' ? (
        <div className="space-y-6">
          
          <div>
            <h3 className="text-xl font-bold text-white tracking-tight">Permohonan Surat Pengantar</h3>
            <p className="text-xs text-white/50 font-medium">Approve or reject document requests submitted by neighborhood residents.</p>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {requests.length === 0 ? (
              <div className="bg-white/5 rounded-2xl p-8 border border-white/10 text-center text-white/40 font-semibold backdrop-blur-md">
                No service requests registered in the database.
              </div>
            ) : (
              requests.map((req) => (
                <div 
                  key={req.id}
                  className={`bg-white/5 rounded-2xl p-5 border transition-all text-white backdrop-blur-md ${
                    req.status === 'Pending'
                      ? 'border-indigo-500/30 shadow-md hover:border-indigo-400/50'
                      : 'border-white/10 opacity-80'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
                    
                    <div className="space-y-2 flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                          req.priority === 'High'
                            ? 'bg-rose-500/20 text-rose-300 border border-rose-500/10 animate-pulse'
                            : 'bg-white/10 text-white/70 border border-white/5'
                        }`}>
                          {req.priority} Priority
                        </span>
                        
                        <span className="text-xs text-white/40 font-semibold">{req.date}</span>

                        <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-extrabold uppercase tracking-wide border ${
                          req.status === 'Approved'
                            ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/10'
                            : req.status === 'Rejected'
                            ? 'bg-rose-500/20 text-rose-300 border border-rose-500/10'
                            : 'bg-amber-500/20 text-amber-300 border border-amber-500/10'
                        }`}>
                          {req.status}
                        </span>
                      </div>

                      <div>
                        <h4 className="font-extrabold text-white text-base">{req.type}</h4>
                        <p className="text-xs text-white/50 font-semibold">
                          Submitted by: <span className="text-white font-bold">{req.residentName}</span> ({req.block}) • NIK: {req.nik}
                        </p>
                      </div>

                      <div className="bg-white/5 border border-white/10 rounded-xl p-3 text-xs text-white/80 font-semibold italic">
                        "{req.purpose}"
                      </div>

                      {req.reason && (
                        <div className="bg-rose-500/20 border border-rose-500/10 rounded-xl p-2.5 text-xs text-rose-300 font-bold">
                          Reason for rejection: {req.reason}
                        </div>
                      )}
                    </div>

                    {/* Action buttons (Approve/Reject) */}
                    {req.status === 'Pending' && (
                      <div className="flex sm:flex-col gap-2 shrink-0 w-full sm:w-auto">
                        <button
                          onClick={() => onApproveRequest(req.id)}
                          className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-4 py-2 bg-emerald-600 text-white font-bold text-xs rounded-xl hover:bg-emerald-700 transition-colors active:scale-95 duration-150"
                        >
                          <Check size={14} />
                          <span>Approve</span>
                        </button>
                        <button
                          onClick={() => handleRejectClick(req.id)}
                          className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-4 py-2 bg-white/10 text-rose-300 font-bold text-xs rounded-xl hover:bg-white/20 transition-colors active:scale-95 duration-150 border border-white/10"
                        >
                          <X size={14} />
                          <span>Reject</span>
                        </button>
                      </div>
                    )}

                  </div>

                  {/* Inline Reject Form */}
                  {rejectingRequestId === req.id && (
                    <form onSubmit={handleConfirmReject} className="mt-4 pt-4 border-t border-white/10 space-y-3 animate-in slide-in-from-top-2 duration-150">
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-white/50 uppercase tracking-wide">Alasan Penolakan (Rejection Reason)</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Dokumen foto KK tidak valid atau buram."
                          value={rejectReason}
                          onChange={(e) => setRejectReason(e.target.value)}
                          className="w-full border border-white/10 bg-white/5 text-white rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-indigo-400 placeholder-white/35"
                        />
                      </div>
                      <div className="flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setRejectingRequestId(null)}
                          className="px-3 py-1.5 border border-white/10 rounded-lg text-xs font-semibold hover:bg-white/5 text-white/80 transition-colors"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          className="px-3 py-1.5 bg-rose-600 text-white rounded-lg text-xs font-semibold hover:bg-rose-700 transition-colors"
                        >
                          Confirm Rejection
                        </button>
                      </div>
                    </form>
                  )}

                </div>
              ))
            )}
          </div>

        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* New Broadcast Publisher Form */}
          <div className="lg:col-span-2 bg-white/5 rounded-2xl border border-white/10 p-6 space-y-4 backdrop-blur-md text-white">
            <div>
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <span className="p-1 bg-indigo-500/20 text-indigo-300 rounded-md">
                  <Megaphone size={16} />
                </span>
                <span>Publish Broadcaster News</span>
              </h3>
              <p className="text-xs text-white/50 font-medium">Broadcast notices, health warnings, or financial updates to resident dashboards.</p>
            </div>

            {formSuccess && (
              <div className="p-3 bg-emerald-500/20 border border-emerald-500/10 text-emerald-300 font-bold text-xs rounded-xl">
                ✓ {formSuccess}
              </div>
            )}

            <form onSubmit={handleBroadcastSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-white/50 uppercase tracking-wide">Category Tag</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as any)}
                    className="w-full border border-white/10 bg-slate-900 text-white rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-indigo-400"
                  >
                    <option value="Notice" className="bg-slate-900 text-white">Notice (Pemberitahuan)</option>
                    <option value="Kesehatan" className="bg-slate-900 text-white">Kesehatan</option>
                    <option value="Sosial" className="bg-slate-900 text-white">Sosial</option>
                    <option value="Keuangan" className="bg-slate-900 text-white">Keuangan</option>
                    <option value="PENTING" className="bg-slate-900 text-white">Important (Mendesak)</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-white/50 uppercase tracking-wide">Target Recipient</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. All Residents"
                    value={recipient}
                    onChange={(e) => setRecipient(e.target.value)}
                    className="w-full border border-white/10 bg-white/5 text-white rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-indigo-400 placeholder-white/30"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-white/50 uppercase tracking-wide">Headline Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Jadwal Kerja Bakti Kebersihan Lingkungan"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full border border-white/10 bg-white/5 text-white rounded-xl px-3.5 py-2.5 text-sm font-semibold focus:outline-none focus:border-indigo-400 placeholder-white/30"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-white/50 uppercase tracking-wide">Announcement Cover Image (Hotlink URL)</label>
                <div className="relative">
                  <Image className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" size={14} />
                  <input
                    type="url"
                    placeholder="https://images.unsplash.com/... or blank"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    className="w-full border border-white/10 bg-white/5 text-white rounded-xl pl-9 pr-3 py-2 text-xs focus:outline-none focus:border-indigo-400 placeholder-white/30"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-white/50 uppercase tracking-wide">Message Content Body</label>
                <textarea
                  required
                  rows={4}
                  placeholder="Type details such as schedule, locations, guidelines, and what to bring..."
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  className="w-full border border-white/10 bg-white/5 text-white rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-indigo-400 resize-none placeholder-white/30"
                />
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  className="px-6 py-2 bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 text-white font-bold text-sm rounded-xl transition-all shadow-md shadow-indigo-500/10 flex items-center gap-2 active:scale-95 duration-150 border border-white/10"
                >
                  <Send size={14} />
                  <span>Publish Broadcast</span>
                </button>
              </div>
            </form>
          </div>

          {/* Broadcaster History Feed Widget */}
          <div className="bg-white/5 rounded-2xl border border-white/10 p-4 space-y-4 h-fit backdrop-blur-md text-white">
            <h4 className="font-extrabold text-white text-sm">Published Broadcast Feed</h4>
            <div className="space-y-3 max-h-[360px] overflow-y-auto no-scrollbar">
              {announcements.map((ann) => (
                <div key={ann.id} className="p-3 border border-white/5 rounded-xl bg-white/5 hover:bg-white/10 transition-all text-xs">
                  <div className="flex justify-between items-center gap-2 mb-1.5">
                    <span className="font-bold text-indigo-400">{ann.category}</span>
                    <span className="text-white/40 font-semibold">{ann.date}</span>
                  </div>
                  <h5 className="font-bold text-white mb-1">{ann.title}</h5>
                  <p className="text-white/60 line-clamp-2">{ann.body}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

    </div>
  );
};
