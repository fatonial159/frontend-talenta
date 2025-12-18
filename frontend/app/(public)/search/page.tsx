'use client'; // WAJIB: Karena kita pakai useState (interaksi user)

import { useState } from 'react';
import { talents } from '@/lib/dumyData';
import TalentCard from '@/components/talent/TalentCard';

export default function SearchPage() {
  // 1. STATE: Menyimpan apa yang diketik/dipilih user
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProdi, setSelectedProdi] = useState('');

  // 2. LOGIC: Mengambil daftar Prodi unik dari data (agar dropdown otomatis terisi)
  const uniqueProdis = Array.from(new Set(talents.map((t) => t.prodi)));

  // 3. LOGIC: Filter data berdasarkan input user
  const filteredTalents = talents.filter((student) => {
    // Ubah ke huruf kecil semua biar pencarian tidak sensitif huruf besar/kecil
    const term = searchTerm.toLowerCase();
    
    // Cek apakah Nama ATAU salah satu Skill mengandung kata kunci
    const matchName = student.full_name.toLowerCase().includes(term);
    const matchSkill = student.skills.some((skill) => 
      skill.name.toLowerCase().includes(term)
    );

    // Cek apakah Prodi sesuai (kalau kosong berarti pilih semua)
    const matchProdi = selectedProdi === '' || student.prodi === selectedProdi;

    return (matchName || matchSkill) && matchProdi;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      {/* --- HEADER & INPUT SECTION --- */}
      <div className="mb-10 text-center max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Cari Talenta Mahasiswa</h1>
        
        {/* Container Input */}
        <div className="flex flex-col md:flex-row gap-4">
          {/* Input Pencarian (Nama/Skill) */}
          <div className="flex-grow relative">
            <input
              type="text"
              placeholder="Cari nama atau skill (misal: Python)..."
              className="w-full pl-4 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Dropdown Filter Prodi */}
          <select
            className="px-4 py-3 border rounded-lg bg-white focus:ring-2 focus:ring-blue-500 outline-none cursor-pointer"
            value={selectedProdi}
            onChange={(e) => setSelectedProdi(e.target.value)}
          >
            <option value="">Semua Prodi</option>
            {uniqueProdis.map((prodi, index) => (
              <option key={index} value={prodi}>
                {prodi}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* --- RESULTS SECTION --- */}
      <div className="border-t pt-8">
        <h2 className="text-gray-500 mb-6 text-sm font-medium">
          Ditemukan {filteredTalents.length} talenta
        </h2>

        {filteredTalents.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredTalents.map((talent) => (
              <TalentCard key={talent.nim} data={talent} />
            ))}
          </div>
        ) : (
          // Tampilan jika tidak ada hasil
          <div className="text-center py-20 bg-gray-50 rounded-xl border border-dashed">
            <p className="text-4xl mb-2">🔍</p>
            <p className="text-gray-600 font-medium">Tidak ada talenta yang cocok.</p>
            <p className="text-gray-400 text-sm mt-1">Coba kurangi filter atau cari kata kunci lain.</p>
            <button 
              onClick={() => { setSearchTerm(''); setSelectedProdi(''); }}
              className="mt-4 text-blue-600 hover:underline text-sm"
            >
              Reset Pencarian
            </button>
          </div>
        )}
      </div>
    </div>
  );
}