import { Resident, Transaction, Announcement, ServiceRequest } from '../types';

export const initialResidents: Resident[] = [
  {
    id: '1',
    name: 'Budi Santoso',
    nik: '3171234567890001',
    address: 'Jl. Merdeka No. 45, RT 01 / RW 05',
    rt: '01',
    rw: '05',
    status: 'PERMANENT',
    kk: '3275012345678901',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCRh6HFaHKJgwkSW9rI0Fq7HCiumVO5lvXpch-mU9OG8Uwu4J45AaUYEK_wVtZLmZRljo4g9m2xXwtpPKd_Q7XttnckS1YmwaTk9_pVaj_8_ycOtHYbuMOdwhd8um9OTYO7cnvi-9PvaAC1KXamI0Ky68RI18jRRRv6xML06kjCYpYlmfKRBE1MTc_vWS16olsNyJ8UEZEDXLno6GSH3DZnquPOeHKcEPn2QQnufeE1F7_yxOLe5XP9'
  },
  {
    id: '2',
    name: 'Siti Aminah',
    nik: '3171234567890002',
    address: 'Jl. Merdeka No. 47, RT 01 / RW 05',
    rt: '01',
    rw: '05',
    status: 'PERMANENT',
    kk: '3275012345678902'
  },
  {
    id: '3',
    name: 'Andi Wijaya',
    nik: '3171234567890003',
    address: 'Kos Mawar, Kamar 04, RT 02 / RW 05',
    rt: '02',
    rw: '05',
    status: 'TEMPORARY',
    kk: '3275012345678903'
  },
  {
    id: '4',
    name: 'Lina Marlina',
    nik: '3171234567890004',
    address: 'Jl. Sudirman Gg. 2 No. 10, RT 03 / RW 05',
    rt: '03',
    rw: '05',
    status: 'PERMANENT',
    kk: '3275012345678904'
  },
  {
    id: '5',
    name: 'Ahmad Budi',
    nik: '3171234567890005',
    address: 'Jl. Pahlawan No. 12, RT 01 / RW 05',
    rt: '01',
    rw: '05',
    status: 'PERMANENT',
    kk: '3275012345678905'
  },
  {
    id: '6',
    name: 'Citra Sari',
    nik: '3171234567890006',
    address: 'Jl. Kenanga No. 8, RT 02 / RW 05',
    rt: '02',
    rw: '05',
    status: 'PERMANENT',
    kk: '3275012345678906'
  },
  {
    id: '7',
    name: 'Dian Wijaya',
    nik: '3171234567890007',
    address: 'Jl. Melati No. 5, RT 01 / RW 05',
    rt: '01',
    rw: '05',
    status: 'PERMANENT',
    kk: '3275012345678907'
  },
  {
    id: '8',
    name: 'Eko Hadi',
    nik: '3171234567890008',
    address: 'Jl. Merdeka Gg. 3 No. 4, RT 01 / RW 05',
    rt: '01',
    rw: '05',
    status: 'PERMANENT',
    kk: '3275012345678908'
  },
  {
    id: '9',
    name: 'Ahmad Subarjo',
    nik: '3171234567890009',
    address: 'Blok A2 / No. 12, RT 02 / RW 05',
    rt: '02',
    rw: '05',
    status: 'PERMANENT',
    kk: '3275012345678909',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAvMsL0PVajeEKsU6g2uPzh-Kb4ktukkXRWW_LTKmRZk5RrxHrLfSqmsS29JRV-jsQ68HQufpFhAq6aD3woEdPgG6bCsjR8em9xF_VqgtZR6RgFfdABlu5LmlqAPFbWDaMEt3nNk3kKIeAFRqAsLvNd2yyI5T09Zm-uIYv8kyhUVPcfIXxrQzlxD_nltBCHCALx0F2seFLAIX7K9HsIhKvNYpTP374qCur_auAaGHvql6Ipf0YFZCOD'
  }
];

export const initialTransactions: Transaction[] = [
  {
    id: 'TX1',
    date: 'Oct 24, 2023',
    residentName: 'Budi Santoso',
    residentBlock: 'Block A-12',
    category: 'Trash & Security',
    amount: 150000,
    status: 'Paid',
    period: 'Oktober 2023',
    trxCode: 'TRX-20231015-001'
  },
  {
    id: 'TX2',
    date: 'Oct 24, 2023',
    residentName: 'Siti Aminah',
    residentBlock: 'Block B-05',
    category: 'Social Fund',
    amount: 50000,
    status: 'Paid',
    period: 'Oktober 2023',
    trxCode: 'TRX-20231015-002'
  },
  {
    id: 'TX3',
    date: 'Oct 23, 2023',
    residentName: 'Agus Pratama',
    residentBlock: 'Block C-21',
    category: 'Trash & Security',
    amount: 150000,
    status: 'Pending',
    period: 'Oktober 2023',
    trxCode: 'TRX-20231023-011'
  },
  {
    id: 'TX4',
    date: 'Oct 22, 2023',
    residentName: 'Diana Wijaya',
    residentBlock: 'Block A-02',
    category: 'Trash & Security',
    amount: 150000,
    status: 'Paid',
    period: 'Oktober 2023',
    trxCode: 'TRX-20231022-005'
  },
  {
    id: 'TX5',
    date: 'Sep 12, 2023',
    residentName: 'Ahmad Subarjo',
    residentBlock: 'Blok A2 / No. 12',
    category: 'Trash & Security',
    amount: 150000,
    status: 'Paid',
    period: 'September 2023',
    trxCode: 'TRX-20230912-042'
  },
  {
    id: 'TX6',
    date: 'Aug 10, 2023',
    residentName: 'Ahmad Subarjo',
    residentBlock: 'Blok A2 / No. 12',
    category: 'Social Fund',
    amount: 50000,
    status: 'Diproses',
    period: 'Agustus 2023',
    trxCode: 'TRX-20230810-091'
  },
  {
    id: 'TX7',
    date: 'Aug 05, 2023',
    residentName: 'Ahmad Subarjo',
    residentBlock: 'Blok A2 / No. 12',
    category: 'Trash & Security',
    amount: 100000,
    status: 'Paid',
    period: 'Agustus 2023',
    trxCode: 'TRX-20230805-015'
  },
  {
    id: 'TX8',
    date: 'Jul 15, 2023',
    residentName: 'Ahmad Subarjo',
    residentBlock: 'Blok A2 / No. 12',
    category: 'Social Fund',
    amount: 50000,
    status: 'Belum Bayar',
    period: 'Juli 2023',
    trxCode: 'TRX-20230715-092'
  },
  {
    id: 'TX9',
    date: 'May 05, 2024',
    residentName: 'Budi Santoso',
    residentBlock: 'Block A-12',
    category: 'Trash & Security',
    amount: 150000,
    status: 'Paid',
    period: 'Mei 2024',
    trxCode: 'TRX-20240505-012'
  }
];

export const initialAnnouncements: Announcement[] = [
  {
    id: 'AN1',
    title: 'Gotong Royong - Block A',
    body: 'Scheduled community clean-up this Sunday starting at 08:00 AM. All Block A residents are expected to participate.',
    category: 'PENTING',
    date: 'Today',
    reads: 98,
    recipient: 'Block A Residents'
  },
  {
    id: 'AN2',
    title: 'Water Supply Interruption',
    body: 'Temporary water shutoff on Tuesday for main pipe maintenance between 10:00 AM and 14:00 PM.',
    category: 'Notice',
    date: 'Oct 20',
    reads: 125,
    recipient: 'All Residents'
  },
  {
    id: 'AN3',
    title: 'Fogging Serentak Tahap II: Persiapan Musim Hujan',
    body: 'Untuk mencegah penyebaran DBD, RW 05 akan melaksanakan fogging pada hari Minggu besok pukul 08:00 WIB. Mohon warga menutup makanan dan membiarkan petugas masuk ke pekarangan.',
    category: 'Kesehatan',
    date: '20 Mei 2024',
    reads: 145,
    recipient: 'All Residents',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCyuoz5BTzv71-Mb1_I7Bt2ck4EwBDJNfaLuOz3MRBGb8zs2Y7gp0wvNA1lLKdmN6pf-hCyJQt6GNkZdRMBDag1SNzI7Ofj5mTdUj45GjcJ0TjPfavmcwUDnUu6vHT9PO-2Aya0l4FySEMuCVvxjzCLRioT2gEQhyd1Imie1j04OMLTNkudsYjZvqNM9cLCxKhNzsBKuZZQv-I7JxC1F4bllLPDfs9pGDov6XLnT0IBVOevOHpv6flp'
  },
  {
    id: 'AN4',
    title: 'Pertemuan Bulanan: Pembahasan Keamanan Lingkungan',
    body: 'Undangan bagi seluruh Kepala Keluarga untuk menghadiri musyawarah rutin bulan Mei terkait evaluasi jadwal satpam dan CCTV blok.',
    category: 'Sosial',
    date: '18 Mei 2024',
    reads: 112,
    recipient: 'Heads of Household',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB3HIM62-pINpL5VS7CZOxELP_Kxaua_0RJpjNgKvXSCVj4n21XeBM3GE0pIyFgYIf9B-BzcM4rwdWiP-3c2alG3f0E-I2eYQTLtwjDUuyRHPWlrib4fGBoBg-jyIY8_xjODZVXGMlOeGLsZFZaorEPr48QJx_LbPgNZmi2E4Ztp4wFD5toy3XxGGciogLYLJopUtbPslELKMVY9XaoPQzr7tY9pyQj3UxnK6PN6ZEh39AONsO6ZNVc'
  },
  {
    id: 'AN5',
    title: 'Laporan Keuangan Kas RW Bulan April 2024',
    body: 'Laporan penggunaan dana iuran warga untuk bulan April telah dirilis secara transparan. Silahkan klik untuk melihat detail pengeluaran.',
    category: 'Keuangan',
    date: '15 Mei 2024',
    reads: 201,
    recipient: 'All Residents',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAshRDUiBXLftsj98s49DAH4XQ0eYF4sZxUPBuZpYPe-rF_rRLLXV0luJWD_nH7ijzC-Pi16OQwkhJJGzVoRa9Q5cP9FIaekjKOaQytRbbXNyys0V3-io1IN6TsqXgMF0P9L1VqhnnVGNI3Y82b_yrz7RBibpctUTTMDjKwpAlNEOTYvlBTChQtIubdtrMiC1dYQ7MuwcNhOVIDwd4a-POqiy_ufwH0dKcsRfU2SPnqpf4NnxcHaVTh'
  }
];

export const initialServiceRequests: ServiceRequest[] = [
  {
    id: 'SR-8829',
    residentName: 'Budi Santoso',
    block: 'Blok A2/14',
    type: 'Surat Pengantar Domisili',
    priority: 'High',
    status: 'Approved',
    date: '12 Mei 2024',
    nik: '3275012345678901',
    purpose: 'Untuk pembuatan KTP baru dan pembukaan rekening bank Mandiri.'
  },
  {
    id: 'SR-9011',
    residentName: 'Budi Santoso',
    block: 'Blok A2/14',
    type: 'Izin Usaha (SKU)',
    priority: 'Medium',
    status: 'Pending',
    date: 'Kemarin',
    nik: '3275012345678901',
    purpose: 'Pengantar pendaftaran legalitas UMKM warung makan bakso.'
  },
  {
    id: 'SR-8700',
    residentName: 'Budi Santoso',
    block: 'Blok A2/14',
    type: 'SKTM',
    priority: 'High',
    status: 'Rejected',
    date: '05 Mei 2024',
    nik: '3275012345678901',
    purpose: 'Persyaratan beasiswa sekolah menengah anak pertama.',
    reason: 'Foto KK tidak terbaca/buram.'
  },
  {
    id: 'SR-9020',
    residentName: 'Siti Aminah',
    block: 'Blok B1/05',
    type: 'Izin Usaha (SKU)',
    priority: 'Medium',
    status: 'Approved',
    date: 'Oct 23, 2023',
    nik: '3171234567890002',
    purpose: 'Pengajuan surat keterangan usaha toko jilbab.'
  },
  {
    id: 'SR-9030',
    residentName: 'Agus Riyadi',
    block: 'Blok C3/22',
    type: 'Ket. Kematian',
    priority: 'High',
    status: 'Draft',
    date: 'Oct 23, 2023',
    nik: '3171234567890003',
    purpose: 'Klaim asuransi kematian kakek.'
  }
];
