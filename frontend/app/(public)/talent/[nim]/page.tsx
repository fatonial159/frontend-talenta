import { talents } from '@/lib/dumyData';
import { notFound } from 'next/navigation';
import CVSection from '@/components/talent/CVSection';

interface PageProps {
  params: Promise<{ nim: string }>;
}

export default async function TalentDetailPage({ params }: PageProps) {
  const { nim } = await params;
  const profile = talents.find((t) => t.nim === decodeURIComponent(nim));

  if (!profile) {
    return notFound();
  }

  return (
    <main className="max-w-6xl mx-auto px-4 py-10">
      
      {/* --- BAGIAN 1: PROFILE & CV (GABUNGAN) --- */}
      {/* Kita kirim data Nama, Foto, dan Bio ke komponen CVSection */}
      <div id="profile-header">
        <CVSection 
          fullName={profile.full_name}
          profilePicture={profile.profile_picture}
          text={profile.cv_text || profile.bio || "Belum ada deskripsi."} 
          fileUrl={profile.cv_file || ""}
          webUrl={profile.cv_link || ""} 
        />
      </div>

      {/* --- BAGIAN 2: GRID CONTENT --- */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
        
        {/* === KOLOM KIRI (Skill & Contact) === */}
        <div className="md:col-span-1 space-y-6">
          
          {/* A. CARD SKILL */}
          <div className="bg-white rounded-xl shadow-sm border p-6">
            <h2 className="text-xl font-bold mb-4 border-b pb-2 text-gray-900">Keahlian</h2>
            <div className="flex flex-wrap gap-2">
              {profile.skills.length > 0 ? (
                profile.skills.map((skill) => (
                  <span key={skill.id} className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm font-medium border border-blue-100">
                    {skill.name}
                  </span>
                ))
              ) : (
                <span className="text-gray-400 italic text-sm">Tidak ada data skill.</span>
              )}
            </div>
          </div>

          {/* B. CARD CONTACT (REQ NO 4: Di bawah Skill) */}
          <div className="bg-white rounded-xl shadow-sm border p-6">
            <h2 className="text-xl font-bold mb-4 border-b pb-2 text-gray-900">Kontak</h2>
            <div className="space-y-4">
                
                {/* Email */}
                <div className="flex items-start gap-3">
                    <div className="bg-blue-100 p-2 rounded-lg text-blue-600 text-sm">✉️</div>
                    <div className="overflow-hidden">
                        <p className="text-xs text-gray-500 font-semibold uppercase">Email</p>
                        <a href={`mailto:${profile.contacts.email}`} className="text-sm text-gray-900 hover:text-blue-600 truncate block font-medium">
                            {profile.contacts.email}
                        </a>
                    </div>
                </div>

                {/* LinkedIn */}
                {profile.contacts.linkedin && (
                    <div className="flex items-start gap-3">
                        <div className="bg-blue-100 p-2 rounded-lg text-blue-600 text-sm">💼</div>
                        <div>
                            <p className="text-xs text-gray-500 font-semibold uppercase">LinkedIn</p>
                            <a href={profile.contacts.linkedin} target="_blank" className="text-sm text-blue-600 hover:underline font-medium">
                                Lihat Profil
                            </a>
                        </div>
                    </div>
                )}

                {/* Github (Optional) */}
                {profile.contacts.github && (
                    <div className="flex items-start gap-3">
                        <div className="bg-gray-100 p-2 rounded-lg text-gray-800 text-sm">🐙</div>
                        <div>
                            <p className="text-xs text-gray-500 font-semibold uppercase">GitHub</p>
                            <a href={profile.contacts.github} target="_blank" className="text-sm text-gray-900 hover:underline font-medium">
                                Lihat Repo
                            </a>
                        </div>
                    </div>
                )}
            </div>
          </div>

        </div>

        {/* === KOLOM KANAN (Pengalaman) === */}
        <div className="md:col-span-2">
          <div className="bg-white rounded-xl shadow-sm border p-6 h-full">
            <h2 className="text-xl font-bold mb-6 border-b pb-2 text-gray-900">Pengalaman</h2>
            <div className="space-y-8">
              {profile.experiences.map((exp) => (
                <div key={exp.id} className="relative pl-6 border-l-2 border-gray-200 last:border-0 pb-2">
                  <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-blue-600 border-2 border-white shadow-sm"></div>
                  <h3 className="font-bold text-lg text-gray-900">{exp.title}</h3>
                  <div className="flex flex-col sm:flex-row sm:items-center text-sm text-gray-500 mb-2 gap-1 sm:gap-2">
                      <span className="font-medium text-gray-700">{exp.institution}</span>
                      <span className="hidden sm:inline">•</span>
                      <span>{exp.start_date} — {exp.is_current ? <span className="text-green-600 font-semibold">Sekarang</span> : exp.end_date}</span>
                  </div>
                  <p className="text-gray-700 leading-relaxed text-sm">{exp.description}</p>
                </div>
              ))}
              {profile.experiences.length === 0 && (
                 <p className="text-gray-400 italic">Belum ada pengalaman.</p>
              )}
            </div>
          </div>
        </div>

      </div>

    </main>
  );
}