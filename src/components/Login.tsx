import React, { useState } from 'react';
import { apiService } from '../services/api';
import { ShieldAlert, KeyRound, UserRound, ArrowRight } from 'lucide-react';

interface LoginProps {
  onLoginSuccess: (user: any) => void;
}

export const Login: React.FC<LoginProps> = ({ onLoginSuccess }) => {
  const [nik, setNik] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nik || !password) return;

    setLoading(true);
    setError(null);
    try {
      const user = await apiService.auth.login(nik, password);
      onLoginSuccess(user);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Login gagal. Periksa NIK dan Password.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-[#020617]" style={{ background: 'radial-gradient(at 0% 0%, #0f172a 0%, transparent 50%), radial-gradient(at 100% 0%, #312e81 0%, transparent 50%), radial-gradient(at 50% 50%, #1e1b4b 0%, transparent 100%), #020617' }}>
      <div className="bg-slate-950/85 backdrop-blur-xl border border-white/10 rounded-2xl w-full max-w-md shadow-2xl overflow-hidden p-8 space-y-6">
        <div className="text-center space-y-2">
          <div className="mx-auto w-12 h-12 bg-indigo-500/20 text-indigo-400 rounded-xl flex items-center justify-center border border-indigo-500/30">
            <ShieldAlert size={24} />
          </div>
          <h2 className="text-2xl font-black tracking-tight text-white">SIM-RW Digital</h2>
          <p className="text-sm text-white/50">Masuk untuk mengelola sistem informasi RW 05</p>
        </div>

        {error && (
          <div className="p-3.5 bg-rose-500/20 border border-rose-500/10 text-rose-300 font-bold text-xs rounded-xl leading-relaxed">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <label className="text-xs font-bold text-white/50 uppercase tracking-wide flex items-center gap-1.5">
              <UserRound size={12} />
              <span>NIK Warga</span>
            </label>
            <input
              type="text"
              required
              placeholder="Masukkan NIK"
              value={nik}
              onChange={(e) => setNik(e.target.value)}
              className="w-full border border-white/10 rounded-xl px-3.5 py-2 text-sm bg-white/5 text-white focus:outline-none focus:border-indigo-500 placeholder-white/30"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-white/50 uppercase tracking-wide flex items-center gap-1.5">
              <KeyRound size={12} />
              <span>Password</span>
            </label>
            <input
              type="password"
              required
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-white/10 rounded-xl px-3.5 py-2 text-sm bg-white/5 text-white focus:outline-none focus:border-indigo-500 placeholder-white/30"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 mt-2 bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 text-white rounded-xl font-bold transition-all shadow-md shadow-indigo-500/10 flex items-center justify-center gap-1.5 border border-white/10 disabled:opacity-50"
          >
            {loading ? 'Memproses...' : (
              <>
                <span>Masuk Ke Sistem</span>
                <ArrowRight size={16} />
              </>
            )}
          </button>
        </form>
        
        <div className="text-center text-xs text-white/30 pt-4 border-t border-white/5">
          <p>Gunakan akun Petugas / Warga yang terdaftar di database MySQL.</p>
        </div>
      </div>
    </div>
  );
};
