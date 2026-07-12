import axios from 'axios';
import { Resident, Transaction, Announcement, ServiceRequest } from '../types';

const API_URL = 'http://localhost:8000/api';

const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

// Attach Token on requests
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('sim_rw_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// --- Mappers ---

export const mapBackendUserToResident = (user: any): Resident => {
  const kk = user.kartu_keluarga;
  const address = kk ? `${kk.alamat}, Blok ${kk.blok_rumah} No. ${kk.nomor_rumah}` : 'RT 01 / RW 05';
  return {
    id: user.id.toString(),
    name: user.nama,
    nik: user.nik,
    address: address,
    rt: '01',
    rw: '05',
    status: user.role === 'warga' ? 'PERMANENT' : 'PERMANENT',
    kk: kk ? kk.no_kk : '',
    avatar: user.avatar || undefined,
  };
};

export const mapBackendTagihanToTransaction = (tagihan: any): Transaction => {
  const kk = tagihan.kartu_keluarga;
  let residentName = 'Warga';
  let residentBlock = 'Block Unknown';

  if (kk) {
    residentBlock = `Block ${kk.blok_rumah}-${kk.nomor_rumah}`;
    if (kk.anggota_warga && kk.anggota_warga.length > 0) {
      // Cari kepala keluarga, atau default ke anggota pertama
      const kepala = kk.anggota_warga.find((w: any) => w.status_hubungan_keluarga === 'kepala_keluarga');
      residentName = kepala ? kepala.nama : kk.anggota_warga[0].nama;
    }
  }

  // Map status
  let status: Transaction['status'] = 'Belum Bayar';
  if (tagihan.status === 'lunas') status = 'Paid';
  else if (tagihan.status === 'menunggu_verifikasi') status = 'Pending';
  else if (tagihan.status === 'belum_bayar') status = 'Belum Bayar';

  return {
    id: tagihan.id.toString(),
    date: new Date(tagihan.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
    residentName,
    residentBlock,
    category: 'Trash & Security',
    amount: parseFloat(tagihan.total_tagihan),
    status,
    period: tagihan.bulan_tagihan,
    trxCode: `TRX-${tagihan.id}-${new Date(tagihan.created_at).getTime().toString().slice(-4)}`,
  };
};

export const mapBackendAnnouncementToAnnouncement = (ann: any): Announcement => {
  return {
    id: ann.id.toString(),
    title: ann.title,
    body: ann.body,
    category: ann.category as Announcement['category'],
    date: new Date(ann.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }),
    reads: ann.reads,
    recipient: ann.recipient,
    image: ann.image || undefined,
  };
};

export const mapBackendSuratToServiceRequest = (surat: any): ServiceRequest => {
  const user = surat.user;
  const kk = user?.kartu_keluarga;
  const block = kk ? `Blok ${kk.blok_rumah}/${kk.nomor_rumah}` : 'Blok Unknown';

  let status: ServiceRequest['status'] = 'Pending';
  if (surat.status === 'menunggu') status = 'Pending';
  else if (surat.status === 'diproses') status = 'Draft';
  else if (surat.status === 'selesai') status = 'Approved';
  else if (surat.status === 'ditolak') status = 'Rejected';

  // Extract rejection reason from keterangan if status is Rejected
  let reason: string | undefined = undefined;
  let purpose = surat.keterangan || '';
  if (status === 'Rejected' && purpose.includes('Alasan Penolakan:')) {
    const parts = purpose.split('Alasan Penolakan:');
    purpose = parts[0].trim();
    reason = parts[1].trim();
  }

  return {
    id: `SR-${surat.id}`,
    residentName: user ? user.nama : 'Warga',
    block,
    type: surat.jenis_surat,
    priority: 'Medium',
    status,
    date: new Date(surat.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }),
    nik: user ? user.nik : '',
    purpose,
    reason,
  };
};

// --- API Service Calls ---

export const apiService = {
  auth: {
    login: async (nik: string, password: string) => {
      const { data } = await apiClient.post('/login', { nik, password });
      localStorage.setItem('sim_rw_token', data.access_token);
      localStorage.setItem('sim_rw_user', JSON.stringify(data.user));
      return data.user;
    },
    register: async (payload: any) => {
      const { data } = await apiClient.post('/register', payload);
      return data;
    },
    logout: async () => {
      try {
        await apiClient.post('/logout');
      } catch (e) {
        // Silently catch in case token already invalidated
      }
      localStorage.removeItem('sim_rw_token');
      localStorage.removeItem('sim_rw_user');
    },
    me: async () => {
      const { data } = await apiClient.get('/me');
      localStorage.setItem('sim_rw_user', JSON.stringify(data));
      return data;
    }
  },
  residents: {
    getAll: async (): Promise<Resident[]> => {
      const { data } = await apiClient.get('/warga');
      return data.map(mapBackendUserToResident);
    },
    create: async (payload: any) => {
      const formatted = {
        nik: payload.nik,
        nama: payload.name,
        password: 'password123', // default password
        no_hp: payload.no_hp || '',
        role: payload.role || 'warga',
        status_hubungan_keluarga: payload.status_hubungan_keluarga || 'kepala_keluarga',
        kategori_usia: payload.kategori_usia || 'dewasa',
        kartu_keluarga_id: payload.kartu_keluarga_id || null
      };
      const { data } = await apiClient.post('/register', formatted);
      return mapBackendUserToResident(data.user);
    }
  },
  transactions: {
    getAll: async (): Promise<Transaction[]> => {
      const { data } = await apiClient.get('/tagihan');
      return data.map(mapBackendTagihanToTransaction);
    },
    create: async (payload: any) => {
      const { data } = await apiClient.post('/tagihan', payload);
      return mapBackendTagihanToTransaction(data);
    },
    update: async (id: string, payload: any) => {
      const { data } = await apiClient.put(`/tagihan/${id}`, payload);
      return mapBackendTagihanToTransaction(data);
    }
  },
  announcements: {
    getAll: async (): Promise<Announcement[]> => {
      const { data } = await apiClient.get('/announcements');
      return data.map(mapBackendAnnouncementToAnnouncement);
    },
    create: async (payload: any) => {
      const formatted = {
        title: payload.title,
        body: payload.body,
        category: payload.category,
        recipient: payload.recipient || 'All Residents',
        image: payload.image || null,
      };
      const { data } = await apiClient.post('/announcements', formatted);
      return mapBackendAnnouncementToAnnouncement(data);
    }
  },
  requests: {
    getAll: async (): Promise<ServiceRequest[]> => {
      const { data } = await apiClient.get('/pengajuan-surat');
      return data.map(mapBackendSuratToServiceRequest);
    },
    create: async (payload: any) => {
      const formatted = {
        jenis_surat: payload.type,
        keterangan: payload.purpose,
      };
      const { data } = await apiClient.post('/pengajuan-surat', formatted);
      return mapBackendSuratToServiceRequest(data);
    },
    update: async (id: string, payload: any) => {
      const dbId = id.replace('SR-', '');
      const { data } = await apiClient.put(`/pengajuan-surat/${dbId}`, payload);
      return mapBackendSuratToServiceRequest(data);
    }
  },
  kartuKeluarga: {
    getAll: async () => {
      const { data } = await apiClient.get('/kartu-keluarga');
      return data;
    },
    create: async (payload: any) => {
      const { data } = await apiClient.post('/kartu-keluarga', payload);
      return data;
    }
  }
};
