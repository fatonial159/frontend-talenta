// app/(public)/not-found.tsx
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
      {/* Icon Besar */}
      <div className="text-9xl mb-4">😕</div>
      
      <h2 className="text-3xl font-bold text-gray-900 mb-2">
        Mahasiswa Tidak Ditemukan
      </h2>
      
      <p className="text-gray-600 max-w-md mb-8">
        Maaf, profil talenta yang Anda cari tidak ada atau mungkin URL-nya salah.
      </p>

      {/* Tombol Kembali ke Home */}
      <Link 
        href="/"
        className="px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition shadow-sm"
      >
        Kembali ke Beranda
      </Link>
    </div>
  );
}