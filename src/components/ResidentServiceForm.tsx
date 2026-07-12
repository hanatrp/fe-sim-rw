import React, { useState, useRef } from 'react';
import { Resident, ServiceRequest } from '../types';
import { Wrench, Upload, HelpCircle, CheckCircle, Clock, X, Send, AlertTriangle, FileText, Check } from 'lucide-react';

interface ResidentServiceFormProps {
  activeResident: Resident;
  requests: ServiceRequest[];
  onAddRequest: (req: Omit<ServiceRequest, 'id' | 'status' | 'date' | 'residentName' | 'block'>) => void;
}

export const ResidentServiceForm: React.FC<ResidentServiceFormProps> = ({
  activeResident,
  requests,
  onAddRequest
}) => {
  // Form states
  const [letterType, setLetterType] = useState('Surat Pengantar Domisili');
  const [purpose, setPurpose] = useState('');
  const [priority, setPriority] = useState<'High' | 'Medium' | 'Low'>('Medium');
  
  // Drag & drop file states
  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [formSuccess, setFormSuccess] = useState('');

  // Past user requests list (filtered by active resident)
  const activeResidentRequests = requests.filter(r => r.residentName === activeResident.name);

  // Requirements mapper
  const requirementsMap: Record<string, string[]> = {
    'Surat Pengantar Domisili': [
      'Foto KTP pemohon',
      'Foto Kartu Keluarga (KK)',
      'Surat Keterangan RT/RW setempat'
    ],
    'Izin Usaha (SKU)': [
      'Foto KTP pemilik usaha',
      'Foto Kartu Keluarga (KK)',
      'Foto tempat usaha / gerai',
      'Surat Pengantar RT'
    ],
    'SKTM': [
      'Foto KTP orang tua / wali',
      'Foto Kartu Keluarga (KK)',
      'Surat Keterangan Penghasilan / Slip Gaji',
      'Surat Rekomendasi Sekolah (bila untuk beasiswa)'
    ],
    'Ket. Kematian': [
      'Surat Kematian dari Rumah Sakit / Puskesmas',
      'Foto KTP Jenazah',
      'Foto KK Jenazah'
    ]
  };

  // Drag handlers
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setSelectedFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!purpose) return;

    onAddRequest({
      type: letterType,
      priority,
      nik: activeResident.nik,
      purpose,
      documentName: selectedFile ? selectedFile.name : 'syarat_dokumen.jpg'
    });

    setPurpose('');
    setSelectedFile(null);
    setFormSuccess('Permohonan surat berhasil dikirim! Silahkan cek lini masa progres di samping.');
    setTimeout(() => setFormSuccess(''), 4000);
  };

  return (
    <div className="space-y-6">
      
      {/* Title */}
      <div>
        <h2 className="text-2xl font-bold text-white tracking-tight">Layanan Mandiri Warga</h2>
        <p className="text-sm text-white/50 font-medium">Buat permohonan surat pengantar, izin, dan pantau status persetujuan secara real-time.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Form Builder & Requirements */}
        <div className="lg:col-span-2 space-y-6">
          
          <div className="bg-white/5 rounded-2xl p-6 border border-white/10 shadow-lg space-y-5 backdrop-blur-md text-white">
            <h3 className="font-extrabold text-white text-base md:text-lg border-b border-white/10 pb-3 flex items-center gap-2">
              <span className="p-1 bg-white/10 text-indigo-300 rounded-md">
                <FileText size={16} />
              </span>
              <span>Formulir Permohonan Surat</span>
            </h3>

            {formSuccess && (
              <div className="p-3 bg-emerald-500/20 border border-emerald-500/10 text-emerald-300 font-bold text-xs rounded-xl">
                ✓ {formSuccess}
              </div>
            )}

            <form onSubmit={handleFormSubmit} className="space-y-4">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Letter Type */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-white/50 uppercase tracking-wide">Pilih Layanan Surat</label>
                  <select
                    value={letterType}
                    onChange={(e) => setLetterType(e.target.value)}
                    className="w-full border border-white/10 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:border-indigo-400 bg-slate-900 text-white cursor-pointer"
                  >
                    <option value="Surat Pengantar Domisili" className="bg-slate-900 text-white">Surat Pengantar Domisili</option>
                    <option value="Izin Usaha (SKU)" className="bg-slate-900 text-white">Surat Keterangan Usaha (SKU)</option>
                    <option value="SKTM" className="bg-slate-900 text-white">Surat Keterangan Tidak Mampu (SKTM)</option>
                    <option value="Ket. Kematian" className="bg-slate-900 text-white">Surat Keterangan Kematian</option>
                  </select>
                </div>

                {/* Priority */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-white/50 uppercase tracking-wide">Tingkat Kepentingan (Priority)</label>
                  <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value as any)}
                    className="w-full border border-white/10 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:border-indigo-400 bg-slate-900 text-white cursor-pointer"
                  >
                    <option value="Low" className="bg-slate-900 text-white">Low (Biasa)</option>
                    <option value="Medium" className="bg-slate-900 text-white">Medium (Normal)</option>
                    <option value="High" className="bg-slate-900 text-white">High (Mendesak)</option>
                  </select>
                </div>

              </div>

              {/* Requirements Checker Section (Highlights requirements as checklists based on letterType selection) */}
              <div className="bg-white/5 border border-white/10 rounded-xl p-4 space-y-2">
                <h4 className="text-xs font-bold text-indigo-300 uppercase tracking-wide flex items-center gap-1.5">
                  <HelpCircle size={14} />
                  <span>Persyaratan Dokumen Pengajuan:</span>
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-white/80 font-semibold pl-1">
                  {requirementsMap[letterType]?.map((req, idx) => (
                    <li key={idx} className="flex items-start gap-1.5">
                      <span className="p-0.5 bg-indigo-500/20 rounded text-indigo-300 shrink-0 mt-0.5">
                        <Check size={8} strokeWidth={4} />
                      </span>
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Purpose */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-white/50 uppercase tracking-wide">Keperluan Pengajuan (Purpose)</label>
                <textarea
                  required
                  rows={3}
                  placeholder="Tulis tujuan pengajuan surat dengan jelas, misal: Untuk persyaratan administratif pendaftaran legalitas UMKM warung makan bakso..."
                  value={purpose}
                  onChange={(e) => setPurpose(e.target.value)}
                  className="w-full border border-white/10 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:border-indigo-400 resize-none font-medium text-white bg-slate-900/40"
                />
              </div>

              {/* Drag-and-drop File Upload Zone */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-white/50 uppercase tracking-wide">Unggah Lampiran Dokumen Pendukung (Upload Zip/PDF/JPG)</label>
                
                <div 
                  onDragEnter={handleDrag}
                  onDragOver={handleDrag}
                  onDragLeave={handleDrag}
                  onDrop={handleDrop}
                  onClick={triggerFileSelect}
                  className={`border-2 border-dashed rounded-2xl p-6 text-center cursor-pointer transition-colors duration-150 flex flex-col items-center justify-center ${
                    dragActive 
                      ? 'border-indigo-400 bg-white/10' 
                      : 'border-white/10 hover:border-indigo-400 bg-white/5'
                  }`}
                >
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    className="hidden"
                  />
                  
                  <span className="p-2.5 bg-white/10 text-indigo-300 rounded-xl mb-2.5">
                    <Upload size={20} />
                  </span>
                  
                  {selectedFile ? (
                    <div>
                      <p className="text-xs font-bold text-indigo-300">{selectedFile.name}</p>
                      <p className="text-[10px] text-white/40 font-semibold mt-0.5">{(selectedFile.size / 1024).toFixed(1)} KB • Click to reselect</p>
                    </div>
                  ) : (
                    <div>
                      <p className="text-xs font-bold text-white/80">Drag & drop your files here or <span className="text-indigo-400 hover:underline">browse</span></p>
                      <p className="text-[10px] text-white/40 font-semibold mt-1">Supports PNG, JPG, PDF up to 5MB</p>
                    </div>
                  )}

                </div>
              </div>

              {/* Submit Buttons */}
              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 border border-white/10 text-white font-bold text-sm rounded-xl transition-colors shadow-lg shadow-indigo-500/10 flex items-center gap-1.5 active:scale-95 duration-150 cursor-pointer"
                >
                  <Send size={14} />
                  <span>Kirim Permohonan</span>
                </button>
              </div>

            </form>
          </div>

        </div>

        {/* Right Column: Timeline tracker ("Riwayat Terakhir") - Layar 2 */}
        <div className="bg-white/5 rounded-2xl p-5 border border-white/10 shadow-lg backdrop-blur-md text-white flex flex-col justify-between h-fit">
          <div className="space-y-4">
            <h3 className="font-extrabold text-white text-sm md:text-base border-b border-white/10 pb-3 flex items-center gap-2">
              <span className="p-1 bg-white/10 text-cyan-300 rounded-md">
                <Clock size={16} />
              </span>
              <span>Riwayat Terakhir</span>
            </h3>

            <div className="space-y-4">
              {activeResidentRequests.length === 0 ? (
                <p className="text-xs text-white/40 font-semibold text-center py-6">Belum ada pengajuan surat yang tercatat.</p>
              ) : (
                activeResidentRequests.map((req) => {
                  
                  // Compute styled progress bar state
                  let percent = 100;
                  let colorClass = 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/10';
                  let barColor = 'bg-emerald-500';
                  let subtitle = 'Selesai disetujui Ketua RW';

                  if (req.status === 'Pending') {
                    percent = 65;
                    colorClass = 'bg-amber-500/20 text-amber-300 border border-amber-500/10';
                    barColor = 'bg-amber-500';
                    subtitle = 'Menunggu verifikasi Ketua RW';
                  } else if (req.status === 'Rejected') {
                    percent = 100;
                    colorClass = 'bg-rose-500/20 text-rose-300 border border-rose-500/10';
                    barColor = 'bg-rose-500';
                    subtitle = 'Pengajuan Ditolak';
                  }

                  return (
                    <div key={req.id} className="p-3 border border-white/10 rounded-xl bg-white/5 hover:shadow-md transition-shadow space-y-2">
                      <div className="flex justify-between items-start gap-1">
                        <div>
                          <h4 className="font-bold text-white text-xs sm:text-sm">{req.type}</h4>
                          <span className="text-[10px] text-white/40 font-bold block">ID #{req.id} • {req.date}</span>
                        </div>
                        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wide ${colorClass}`}>
                          {req.status === 'Approved' ? 'Selesai' : req.status === 'Pending' ? 'Diproses' : 'Ditolak'}
                        </span>
                      </div>

                      {/* Progress bar (Layar 2 style layout tracker) */}
                      {req.status !== 'Rejected' && (
                        <div className="space-y-1 pt-1">
                          <div className="flex justify-between items-center text-[9px] font-bold text-white/50">
                            <span>{subtitle}</span>
                            <span>{percent}%</span>
                          </div>
                          <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                            <div className={`h-full ${barColor}`} style={{ width: `${percent}%` }} />
                          </div>
                        </div>
                      )}

                      {req.status === 'Rejected' && req.reason && (
                        <div className="p-2 bg-rose-500/20 border border-rose-500/10 text-[10px] text-rose-300 rounded-lg font-semibold leading-relaxed">
                          ⚠️ Alasan: {req.reason}
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
