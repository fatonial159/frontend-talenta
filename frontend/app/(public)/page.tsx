import { talents } from '@/lib/dumyData';
import Image from 'next/image';
import { notFound } from 'next/navigation';

interface PageProps {
  params: Promise<{ nim: string }>;
}

export default async function TalentDetailPage({ params }: PageProps) {
  const { nim } = await params;

  // Mencari data di dalam array 'talents'
  // decodeURIComponent berguna jika url mengandung spasi/karakter khusus
  const profile = talents.find((t) => t.nim === decodeURIComponent(nim));

  if (!profile) {
    return notFound();
  }

  return (
    <main className="max-w-5xl mx-auto px-4 py-10">
      
      {/* --- BAGIAN 1: HEADER PROFIL (Sudah ada sebelumnya) --- */}
      <div className="bg-white rounded-2xl shadow-sm border p-6 md:p-8 flex flex-col md:flex-row gap-8 items-start mb-8">
        {/* Placeholder Foto */}
        <div className="w-32 h-32 md:w-40 md:h-40 bg-gray-200 rounded-full flex items-center justify-center text-4xl flex-shrink-0 overflow-hidden relative">
            {/* Logika: Jika ada foto profil tampilkan gambar, jika tidak tampilkan icon */}
            {profile.profile_picture ? (
               <Image 
                 src={profile.profile_picture} 
                 alt={profile.full_name}
                 fill
                 className="object-cover"
               />
            ) : (
               <span>👤</span>
            )}
        </div>

        <div className="flex-1">
          <h1 className="text-3xl font-bold text-gray-900">{profile.full_name}</h1>
          <p className="text-lg text-blue-600 font-medium mt-1">{profile.prodi}</p>
          <p className="mt-4 text-gray-600 leading-relaxed">{profile.bio}</p>

          <div className="flex gap-4 mt-6">
            <a href={`mailto:${profile.contacts.email}`} className="px-4 py-2 border rounded-lg text-sm hover:bg-gray-50 flex items-center gap-2">
               ✉️ Email
            </a>
            {profile.contacts.linkedin && (
                <a href={profile.contacts.linkedin} target="_blank" rel="noopener noreferrer" className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 flex items-center gap-2">
                🔗 LinkedIn
                </a>
            )}
          </div>
        </div>
      </div>
      
      {/* --- BAGIAN 2: SKILL & PENGALAMAN (Kode Lanjutan) --- */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* KOLOM KIRI: SKILLS */}
        <div className="md:col-span-1 space-y-6">
          <div className="bg-white rounded-xl shadow-sm border p-6">
            <h2 className="text-xl font-bold mb-4 border-b pb-2 text-gray-900">Keahlian</h2>
            
            {profile.skills.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                {profile.skills.map((skill) => (
                    <span key={skill.id} className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm font-medium border border-blue-100">
                    {skill.name}
                    </span>
                ))}
                </div>
            ) : (
                <p className="text-gray-500 italic text-sm">Belum menambahkan keahlian.</p>
            )}
          </div>

          {/* Anda bisa menambahkan widget lain di sini nanti, misal: Sertifikat */}
        </div>

        {/* KOLOM KANAN: PENGALAMAN */}
        <div className="md:col-span-2 space-y-6">
          <div className="bg-white rounded-xl shadow-sm border p-6">
            <h2 className="text-xl font-bold mb-6 border-b pb-2 text-gray-900">Pengalaman</h2>
            
            <div className="space-y-8">
              {profile.experiences.length > 0 ? (
                profile.experiences.map((exp) => (
                  <div key={exp.id} className="relative pl-6 border-l-2 border-gray-200 last:border-0">
                    {/* Dot Timeline */}
                    <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-blue-600 border-2 border-white shadow-sm"></div>
                    
                    <h3 className="font-bold text-lg text-gray-900">{exp.title}</h3>
                    <div className="flex flex-col sm:flex-row sm:items-center text-sm text-gray-500 mb-2 gap-1 sm:gap-2">
                        <span className="font-medium text-gray-700">{exp.institution}</span>
                        <span className="hidden sm:inline">•</span>
                        <span>
                            {exp.start_date} — {exp.is_current ? <span className="text-green-600 font-semibold">Sekarang</span> : exp.end_date}
                        </span>
                    </div>
                    <p className="text-gray-700 leading-relaxed text-sm">{exp.description}</p>
                  </div>
                ))
              ) : (
                <div className="text-center py-8 text-gray-400">
                    <p className="text-4xl mb-2">💼</p>
                    <p>Belum ada pengalaman kerja atau organisasi.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

    </main>
  );
}