'use client';

import { useState } from 'react';
import Image from 'next/image';

interface CVSectionProps {
  fullName: string;
  profilePicture: string;
  text: string;
  fileUrl: string;
  webUrl: string;
}

export default function CVSection({ fullName, profilePicture, text, fileUrl, webUrl }: CVSectionProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  
  // Logic untuk memotong teks jika terlalu panjang
  const displayedText = isExpanded ? text : text.slice(0, 200) + (text.length > 200 ? '...' : '');

  return (
    <div className="bg-white rounded-xl shadow-sm border p-6 md:p-8">
      
      {/* --- BAGIAN 1: HEADER PROFIL (GABUNGAN) --- */}
      {/* Layout: Foto di Kiri, Kanan berisi Nama -> Tombol -> Ringkasan */}
      <div className="flex flex-col md:flex-row gap-6 md:gap-8 items-start">
        
        {/* A. FOTO PROFIL (KIRI) */}
        <div className="w-32 h-32 md:w-40 md:h-40 flex-shrink-0 relative rounded-full overflow-hidden border-4 border-gray-100 shadow-sm bg-gray-200 flex items-center justify-center">
           {profilePicture ? (
             <Image 
               src={profilePicture} 
               alt={fullName}
               fill
               className="object-cover"
             />
           ) : (
             <span className="text-5xl">👤</span>
           )}
        </div>

        {/* B. KONTEN KANAN */}
        <div className="flex-1 w-full">
          {/* 1. Nama Mahasiswa */}
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{fullName}</h1>

          {/* 2. Tombol Lihat/Unduh CV (DI BAWAH NAMA) */}
          <div className="mb-4">
            {fileUrl && (
              <a 
                href={fileUrl} 
                target="_blank"
                download
                className="inline-flex items-center gap-2 px-5 py-2 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-800 transition shadow-sm"
              >
                <span>📄</span> Lihat / Unduh CV
              </a>
            )}
          </div>

          {/* 3. Ringkasan Profil (Bio) */}
          <div className="text-gray-700 leading-relaxed text-sm bg-gray-50 p-4 rounded-lg border border-gray-100">
            <h3 className="font-bold text-gray-900 mb-1 text-xs uppercase tracking-wide">Ringkasan Profil</h3>
            <p>{displayedText}</p>
            
            {text.length > 200 && (
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="mt-2 text-blue-600 font-medium hover:underline text-xs focus:outline-none"
              >
                {isExpanded ? 'Sembunyikan' : 'Baca Selengkapnya'}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* --- BAGIAN 2: LIVE PREVIEW WEBSITE (IFRAME) --- */}
      {/* Ini tetap ada di bawah header profil */}
      {webUrl && (
        <div className="mt-8 pt-8 border-t">
          <div className="relative group">
            <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3 flex items-center gap-2">
               🌐 CV Online (Live Preview)
            </h3>
            
            <a 
              href={webUrl}
              target="_blank" 
              rel="noopener noreferrer"
              className="block overflow-hidden rounded-xl border-2 border-gray-200 hover:border-blue-500 transition-all duration-300 relative shadow-sm hover:shadow-lg h-[400px]"
            >
              <iframe 
                src={webUrl}
                title="Website Preview"
                className="w-[200%] h-[200%] transform scale-50 origin-top-left border-0 pointer-events-none select-none bg-white"
                loading="lazy"
              />

              {/* Overlay Hover */}
              <div className="absolute inset-0 bg-transparent group-hover:bg-black/10 transition-all duration-300 flex items-center justify-center">
                <span className="opacity-0 group-hover:opacity-100 bg-white text-blue-700 font-bold px-6 py-3 rounded-full shadow-xl transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 flex items-center gap-2 z-10">
                  🚀 Buka Website Full Screen
                </span>
              </div>
            </a>
          </div>
        </div>
      )}

    </div>
  );
}