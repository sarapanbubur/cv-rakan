/**
 * Data Personal Digital CV — Rakan Hafizh Atafka
 * Seluruh entri menggunakan data pribadi terverifikasi tanpa angka atau detail buatan.
 */

window.CV_DATA = {
  profile: {
    name: 'Rakan Hafizh Atafka',
    status: 'Mahasiswa Aktif',
    institution: 'Politeknik Negeri Semarang',
    field: 'Teknik Telekomunikasi',
    location: 'Semarang, Indonesia',
    email: 'kannrnz2@gmail.com',
    cvPath: 'assets/docs/CV-Rakan-Hafizh-Atafka.pdf',
  },

  stats: [
    { value: '4', label: 'Bidang Keahlian Utama' },
    { value: '4', label: 'Sertifikasi Kompetensi' },
    { value: '1', label: 'Proyek Infrastruktur' },
  ],

  education: [
    {
      period: 'Mahasiswa Aktif',
      badge: 'Pendidikan Tinggi',
      title: 'Program Studi Teknik Telekomunikasi',
      org: 'Politeknik Negeri Semarang',
      desc: 'Menempuh pendidikan tinggi di bidang Teknik Telekomunikasi dengan ketertarikan pada telekomunikasi, jaringan komputer, infrastruktur komunikasi, Internet of Things (IoT), keamanan siber, serta otomotif.',
      points: [],
      tags: ['S.Tr. Teknik Telekomunikasi', 'Jaringan Komputer', 'Infrastruktur Komunikasi'],
    },
  ],

  skillGroups: [
    {
      title: 'Networking',
      tag: 'NET_INFRA',
      icon: 'network',
      badge: 'Bidang Keahlian',
      description: 'Pengembangan pemahaman dan kompetensi di bidang jaringan komputer serta infrastruktur komunikasi.',
    },
    {
      title: 'MikroTik',
      tag: 'MIKROTIK_NETWORK',
      icon: 'router',
      badge: 'Bidang Keahlian',
      description: 'Memahami konfigurasi perangkat MikroTik, RouterOS, Winbox, routing, DHCP, NAT, dan pengelolaan jaringan komputer.',
    },
    {
      title: 'Project Management',
      tag: 'PROJECT_MANAGEMENT',
      icon: 'clipboard-list',
      badge: 'Bidang Keahlian',
      description: 'Memiliki pemahaman dalam perencanaan proyek, pengelolaan waktu, koordinasi tim, pembagian tugas, dan pemantauan progres pekerjaan.',
    },
    {
      title: 'Automotive',
      tag: 'AUTO_TECH',
      icon: 'gauge',
      badge: 'Bidang Keahlian',
      description: 'Minat terhadap perkembangan teknologi otomotif serta penerapannya di dunia teknik dan operasional industri.',
    },
  ],

  tools: [],

  experience: [
    {
      period: 'Pengalaman',
      badge: 'Magang',
      title: 'Magang',
      org: 'PT. Manunggal Sistem Sejahtera',
      desc: 'Pengalaman magang industri di PT. Manunggal Sistem Sejahtera.',
      points: [],
      tags: [],
    },
  ],

  projects: [
    {
      id: 'proj-backbone-fiber-arisamandiri',
      title: 'Pembangunan Infrastruktur Jaringan Backbone Fiber Optik pada PT. Arisamandiri Pratama',
      category: 'Networking',
      year: 'Ilustrasi Konseptual',
      image: 'assets/images/project-networking.svg',
      summary:
        'Proyek pembangunan infrastruktur jaringan backbone fiber optik pada PT. Arisamandiri Pratama. (Visual di atas merupakan ilustrasi konseptual).',
      details:
        'Pembangunan Infrastruktur Jaringan Backbone Fiber Optik pada PT. Arisamandiri Pratama. Gambar yang ditampilkan pada kartu proyek merupakan ilustrasi konseptual dan bukan dokumentasi foto proyek asli.',
      stack: ['Networking', 'Backbone Fiber Optik'],
      repoUrl: '',
    },
  ],

  certificates: [
    {
      title: 'CCNA: Introduction to Networks',
      issuer: 'Sertifikasi CCNA',
      date: 'Oktober 2025',
      id: '',
      domain: 'Networking',
      summary: 'Sertifikat CCNA: Introduction to Networks — Oktober 2025.',
    },
    {
      title: 'CCNA: Switching, Routing, and Wireless Essentials',
      issuer: 'Sertifikasi CCNA',
      date: 'Juni 2025',
      id: '',
      domain: 'Networking',
      summary: 'Sertifikat CCNA: Switching, Routing, and Wireless Essentials — Juni 2025.',
    },
    {
      title: 'CCNA: Enterprise Networking, Security, and Automation',
      issuer: 'Sertifikasi CCNA',
      date: 'Februari 2025',
      id: '',
      domain: 'Networking & Cybersecurity',
      summary: 'Sertifikat CCNA: Enterprise Networking, Security, and Automation — Februari 2025.',
    },
    {
      title: 'Linux Unhatched',
      issuer: 'Sertifikasi Linux',
      date: 'Desember 2024',
      id: '',
      domain: 'Linux & Systems',
      summary: 'Sertifikat Linux Unhatched — Desember 2024.',
    },
  ],
};
