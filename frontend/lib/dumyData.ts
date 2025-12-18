// lib/dumyData.ts

// 1. Definisi Tipe Data (Interface)
export interface StudentProfile {
  nim: string;
  full_name: string;
  prodi: string;
  bio: string;
  profile_picture: string; // URL atau path gambar
  
  // --- FITUR BARU: CV ---
  cv_text: string;      // Deskripsi panjang CV
  cv_file: string;      // Link download file PDF
  cv_link: string;
  // ----------------------

  contacts: {
    email: string;
    phone: string;
    linkedin: string;
    github: string;
  };
  skills: { id: number; name: string }[];
  experiences: {
    id: number;
    title: string;
    institution: string;
    start_date: string;
    end_date: string;
    is_current: boolean;
    description: string;
  }[];
  portfolios: {
    id: number;
    title: string;
    image: string;
    link: string;
    description: string;
  }[];
}

// 2. Data Dummy (Array of Objects)
export const talents: StudentProfile[] = [
  {
    nim: "L200190001",
    full_name: "Fathoni Alfi",
    prodi: "Informatika",
    bio: "Fullstack Developer yang hobi ngopi dan fixing bug di production. Berpengalaman membangun aplikasi web modern.",
    profile_picture: "", // Kosongkan jika belum ada, logika di page.tsx akan menampilkan icon user
    
    // Data CV Panjang (Untuk tes tombol 'Lihat Selengkapnya')
    cv_text: "Saya adalah mahasiswa tingkat akhir program studi Informatika di Universitas Muhammadiyah Surakarta dengan spesialisasi dalam pengembangan web Fullstack. Saya memiliki pemahaman mendalam tentang ekosistem JavaScript, termasuk React, Next.js, dan Node.js. Selain kemampuan teknis, saya juga aktif dalam organisasi Himpunan Mahasiswa sebagai Ketua Divisi IPTEK, di mana saya belajar tentang kepemimpinan dan manajemen proyek. Saya mencari kesempatan magang atau kerja full-time untuk menerapkan skill saya dalam memecahkan masalah nyata.",
    cv_file: "/files/cv-fatonial159.pdf", // Pastikan nanti Anda buat folder 'public/files' dan isi file dummy disana
    cv_link: "https://fatoni-cv.vercel.app/",

    contacts: {
      email: "fathoni@student.ums.ac.id",
      phone: "08123456789",
      linkedin: "https://linkedin.com/in/fathonialfi",
      github: "https://github.com/fathonialfi",
    },
    skills: [
      { id: 1, name: "Next.js" },
      { id: 2, name: "TypeScript" },
      { id: 3, name: "Tailwind CSS" },
      { id: 4, name: "PostgreSQL" },
    ],
    experiences: [
      {
        id: 1,
        title: "Frontend Engineer Intern",
        institution: "Startup Unicorn Indonesia",
        start_date: "Jan 2023",
        end_date: "Sekarang",
        is_current: true,
        description: "Bertanggung jawab mengembangkan antarmuka pengguna yang responsif menggunakan React dan memastikan performa website tetap optimal.",
      },
      {
        id: 2,
        title: "Ketua Panitia Workshop IT",
        institution: "Himpunan Mahasiswa Informatika",
        start_date: "Agu 2022",
        end_date: "Des 2022",
        is_current: false,
        description: "Mengkoordinir tim beranggotakan 20 orang untuk menyelenggarakan pelatihan koding bagi mahasiswa baru.",
      },
    ],
    portfolios: [],
  },
  {
    nim: "L200190002",
    full_name: "Ahmad Dahlan",
    prodi: "Sistem Informasi",
    bio: "Data Scientist enthusiast. Suka mengolah data menjadi insight yang berguna untuk pengambilan keputusan bisnis.",
    profile_picture: "", 
    
    cv_text: "Mahasiswa Sistem Informasi yang memiliki ketertarikan kuat pada bidang Data Science dan Machine Learning. Terbiasa menggunakan Python dan R untuk analisis statistik. Memiliki sertifikasi Google Data Analytics Professional. Saya adalah pribadi yang teliti, analitis, dan mampu bekerja di bawah tekanan.",
    cv_file: "", // Kosongkan string jika mahasiswa ini belum punya file CV

    contacts: {
      email: "ahmad@student.ums.ac.id",
      phone: "08987654321",
      linkedin: "https://linkedin.com",
      github: "https://github.com",
    },
    skills: [
      { id: 1, name: "Python" },
      { id: 2, name: "TensorFlow" },
      { id: 3, name: "SQL" },
      { id: 4, name: "Tableau" },
    ],
    experiences: [
      {
        id: 1,
        title: "Data Analyst Intern",
        institution: "PT Telkom Indonesia",
        start_date: "Juni 2023",
        end_date: "September 2023",
        is_current: false,
        description: "Menganalisis data pelanggan untuk meningkatkan retensi pengguna layanan Indihome.",
      },
    ],
    portfolios: [],
  },
];