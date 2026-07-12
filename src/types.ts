export interface Resident {
  id: string;
  name: string;
  nik: string;
  address: string;
  rt: string;
  rw: string;
  status: 'PERMANENT' | 'TEMPORARY';
  kk: string; // Nomer Kartu Keluarga (e.g. 8 blocks)
  avatar?: string;
}

export interface Transaction {
  id: string;
  date: string;
  residentName: string;
  residentBlock: string;
  category: string; // "Trash & Security" | "Social Fund" | "Emergency"
  amount: number;
  status: 'Paid' | 'Pending' | 'Diproses' | 'Belum Bayar';
  period: string; // e.g., "Oktober 2023", "Mei 2024"
  trxCode: string; // e.g., "TRX-20231015-001"
}

export interface Announcement {
  id: string;
  title: string;
  body: string;
  category: 'Kesehatan' | 'Sosial' | 'Keuangan' | 'PENTING' | 'Notice';
  date: string;
  reads: number;
  recipient: string;
  image?: string;
}

export interface ServiceRequest {
  id: string;
  residentName: string;
  block: string;
  type: string; // "Surat Pengantar Domisili" | "SKTM" | "Izin Usaha (SKU)" | "Ket. Kematian"
  priority: 'High' | 'Medium' | 'Low';
  status: 'Pending' | 'Approved' | 'Rejected' | 'Draft';
  date: string;
  nik: string;
  purpose: string;
  reason?: string; // Rejection reason if any
  documentName?: string;
}

export type UserRole = 'ADMIN' | 'RESIDENT';
