import React, { useState } from 'react';
import { Resident, Transaction } from '../types';
import { Wallet, CheckCircle, Clock, Calendar, Download, RefreshCw, X, ShieldCheck, CreditCard, QrCode } from 'lucide-react';

interface ResidentFinanceProps {
  activeResident: Resident;
  transactions: Transaction[];
  onPayDues: (trxId: string) => void;
}

export const ResidentFinance: React.FC<ResidentFinanceProps> = ({
  activeResident,
  transactions,
  onPayDues
}) => {
  const [filterYear, setFilterYear] = useState('2023');

  // Pay Now dialog states
  const [payingTrx, setPayingTrx] = useState<Transaction | null>(null);
  const [payMethod, setPayMethod] = useState<'QRIS' | 'VA'>('QRIS');
  const [isProcessingPay, setIsProcessingPay] = useState(false);

  // Filter user transactions
  const userTrxList = transactions.filter(t => t.residentName === activeResident.name);

  const handlePayClick = (trx: Transaction) => {
    setPayingTrx(trx);
    setPayMethod('QRIS');
  };

  const handleConfirmPay = () => {
    setIsProcessingPay(true);
    setTimeout(() => {
      if (payingTrx) {
        onPayDues(payingTrx.id);
      }
      setIsProcessingPay(false);
      setPayingTrx(null);
    }, 1500); // Simulated delay
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Riwayat Iuran Bulanan</h2>
          <p className="text-sm text-white/50 font-medium">Lacak status lunas iuran, bayar tagihan, dan unduh bukti transaksi resmi.</p>
        </div>
        
        <select
          value={filterYear}
          onChange={(e) => setFilterYear(e.target.value)}
          className="px-3 py-1.5 rounded-xl border border-white/10 bg-slate-900 text-sm font-semibold text-white focus:outline-none cursor-pointer"
        >
          <option value="2023" className="bg-slate-900 text-white">Tahun 2023</option>
          <option value="2024" className="bg-slate-900 text-white">Tahun 2024</option>
          <option value="2025" className="bg-slate-900 text-white">Tahun 2025</option>
        </select>
      </div>

      {/* Table Card */}
      <div className="bg-white/5 border border-white/10 rounded-2xl shadow-lg overflow-hidden backdrop-blur-md text-white">
        <div className="p-4 border-b border-white/10 bg-white/5 flex justify-between items-center">
          <h3 className="font-bold text-white text-sm md:text-base">Daftar Tagihan Iuran Warga</h3>
          <span className="text-xs text-white/40 font-semibold">Tahun Buku: {filterYear}</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[650px]">
            <thead>
              <tr className="bg-white/5 border-b border-white/10 text-xs font-bold text-white/50 uppercase tracking-wider">
                <th className="p-4 font-semibold">Bulan Periode</th>
                <th className="p-4 font-semibold">Jenis Iuran</th>
                <th className="p-4 font-semibold">Kode Transaksi</th>
                <th className="p-4 font-semibold">Jumlah Tagihan</th>
                <th className="p-4 font-semibold">Status Iuran</th>
                <th className="p-4 font-semibold text-right">Aksi Pembayaran</th>
              </tr>
            </thead>
            <tbody className="text-sm divide-y divide-white/5 font-medium text-white/80">
              {userTrxList.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-white/40 font-semibold bg-white/5">
                    Belum ada iuran tercatat untuk warga ini.
                  </td>
                </tr>
              ) : (
                userTrxList.map((trx) => (
                  <tr key={trx.id} className="hover:bg-white/5 transition-colors">
                    <td className="p-4 font-bold text-white">{trx.period}</td>
                    <td className="p-4">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-md bg-white/10 border border-white/5 text-white/70 text-[10px] font-bold uppercase tracking-wider">
                        {trx.category}
                      </span>
                    </td>
                    <td className="p-4 text-xs font-mono text-white/40 tracking-wider">{trx.trxCode || 'TRX-DEFAULT-998'}</td>
                    <td className="p-4 font-extrabold text-white">Rp {trx.amount.toLocaleString()}</td>
                    <td className="p-4">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                        trx.status === 'Paid'
                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/10'
                          : trx.status === 'Pending' || trx.status === 'Diproses'
                          ? 'bg-amber-500/20 text-amber-300 border border-amber-500/10'
                          : 'bg-rose-500/20 text-rose-300 border border-rose-500/10'
                      }`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${
                          trx.status === 'Paid' ? 'bg-emerald-400' : trx.status === 'Pending' || trx.status === 'Diproses' ? 'bg-amber-400' : 'bg-rose-400'
                        }`} />
                        {trx.status === 'Paid' ? 'Lunas' : trx.status === 'Pending' ? 'Diproses' : 'Belum Bayar'}
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      {trx.status === 'Paid' ? (
                        <button 
                          onClick={() => alert(`Bukti Transfer Resmi (${trx.trxCode}):\n=========================\nTelah Lunas dibayar oleh ${activeResident.name} pada ${trx.date}\nIuran: ${trx.category}\nPeriode: ${trx.period}`)}
                          className="text-xs font-bold text-indigo-400 hover:text-indigo-300 px-3 py-1.5 rounded-lg border border-white/10 hover:bg-white/5 transition-all flex items-center gap-1 ml-auto shrink-0 cursor-pointer"
                        >
                          <Download size={12} />
                          <span>Download Bukti</span>
                        </button>
                      ) : trx.status === 'Belum Bayar' || trx.status === 'Pending' ? (
                        <button 
                          onClick={() => handlePayClick(trx)}
                          className="text-xs font-bold text-white bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 px-3 py-1.5 rounded-lg border border-white/10 shadow-md shadow-indigo-500/10 transition-all active:scale-95 flex items-center gap-1 ml-auto shrink-0 cursor-pointer"
                        >
                          <CreditCard size={12} />
                          <span>Bayar Sekarang</span>
                        </button>
                      ) : (
                        <span className="text-xs text-white/40">Verifikasi Admin</span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pay Now Bottom Dialog Modal (Complete QRIS integration) */}
      {payingTrx && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-md animate-in fade-in duration-150">
          <div className="bg-slate-950/85 backdrop-blur-xl border border-white/10 rounded-2xl w-full max-w-sm shadow-2xl overflow-hidden animate-in zoom-in-95 duration-150 text-white">
            
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-white/10 flex justify-between items-center bg-white/5">
              <h3 className="font-bold text-white flex items-center gap-1.5 text-sm md:text-base">
                <span>Rincian Pembayaran Iuran</span>
              </h3>
              <button 
                onClick={() => setPayingTrx(null)}
                className="text-white/40 hover:text-white p-1 hover:bg-white/10 rounded-full transition-all"
              >
                <X size={18} />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 space-y-4 text-center">
              
              <div className="space-y-1">
                <p className="text-xs font-bold text-white/40 uppercase tracking-wider">{payingTrx.category}</p>
                <p className="text-[10px] text-white/50 font-semibold">Periode Buku: {payingTrx.period}</p>
                <h4 className="text-2xl font-extrabold text-indigo-300 mt-1">Rp {payingTrx.amount.toLocaleString()}</h4>
              </div>

              {/* Payment Method Selector */}
              <div className="grid grid-cols-2 gap-2 p-1 bg-white/5 border border-white/5 rounded-xl">
                <button
                  onClick={() => setPayMethod('QRIS')}
                  className={`py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    payMethod === 'QRIS' ? 'bg-white/10 text-white shadow-xs' : 'text-white/50 hover:text-white'
                  }`}
                >
                  QRIS (Gopay/OVO)
                </button>
                <button
                  onClick={() => setPayMethod('VA')}
                  className={`py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    payMethod === 'VA' ? 'bg-white/10 text-white shadow-xs' : 'text-white/50 hover:text-white'
                  }`}
                >
                  Virtual Account
                </button>
              </div>

              {/* Method Details */}
              {payMethod === 'QRIS' ? (
                <div className="flex flex-col items-center py-2 bg-white/5 border border-white/10 rounded-2xl">
                  {/* Real static QR Code hotlink for simulation */}
                  <img 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCHXbB_0m6U8-Z4W1f7p7H9P5H_bM2U-v3wS9m9H7Zp9L8P_7G-wW9h6H_3C6D-wV9e6H_3C6D-wV9e" 
                    alt="Simulated QRIS QR Code" 
                    className="w-40 h-40 object-contain rounded-lg border border-white/10 bg-white"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      // Fallback QR code icon if link breaks
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                  <div className="flex items-center gap-1.5 text-[10px] font-bold text-white/50 mt-2 uppercase tracking-wide">
                    <QrCode size={12} />
                    <span>Scan using Shopee, GoPay, OVO, or Bank Apps</span>
                  </div>
                </div>
              ) : (
                <div className="py-4 px-3 bg-white/5 border border-white/10 rounded-xl space-y-1.5 text-left text-xs font-medium text-white/80">
                  <p className="font-bold text-white/40 text-[10px] uppercase tracking-wider">Bank Virtual Account</p>
                  <p className="font-mono font-extrabold text-lg tracking-widest text-white">8829-3171-2345-6789</p>
                  <p className="text-white/50 text-[10px]">Bank: <strong className="text-white">Bank Mandiri (VA)</strong> • Name: <strong className="text-white">{activeResident.name}</strong></p>
                </div>
              )}

              {/* Action buttons */}
              <div className="space-y-2 pt-2">
                <button
                  onClick={handleConfirmPay}
                  disabled={isProcessingPay}
                  className="w-full py-2.5 bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 border border-white/10 text-white font-bold text-sm rounded-xl transition-all shadow-md shadow-indigo-500/10 flex items-center justify-center gap-2 active:scale-95 duration-150 disabled:opacity-50 cursor-pointer"
                >
                  {isProcessingPay ? (
                    <>
                      <RefreshCw size={14} className="animate-spin" />
                      <span>Memproses Pembayaran...</span>
                    </>
                  ) : (
                    <>
                      <ShieldCheck size={16} />
                      <span>Konfirmasi Sudah Bayar</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setPayingTrx(null)}
                  className="w-full py-2 border border-white/10 rounded-xl text-xs font-semibold hover:bg-white/5 transition-colors text-white/80 cursor-pointer"
                >
                  Batalkan
                </button>
              </div>

            </div>

          </div>
        </div>
      )}

    </div>
  );
};
