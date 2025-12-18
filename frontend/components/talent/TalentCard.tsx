import Link from 'next/link';
// Kita import 'StudentProfile' (Tipe Datanya), bukan datanya
import { StudentProfile } from '@/lib/dumyData'; 

interface TalentCardProps {
  data: StudentProfile; // Menggunakan tipe data yang benar
}

export default function TalentCard({ data }: TalentCardProps) {
  return (
    <div className="border rounded-xl overflow-hidden shadow-sm hover:shadow-md transition bg-white flex flex-col h-full">
      <div className="h-48 bg-gray-200 w-full flex items-center justify-center text-gray-400">
        <span className="text-4xl">📷</span>
      </div>
      
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="font-bold text-lg text-gray-900">{data.full_name}</h3>
        <p className="text-blue-600 text-sm font-medium mb-2">{data.prodi}</p>
        <p className="text-gray-500 text-sm line-clamp-2 mb-4 flex-grow">
          {data.bio}
        </p>
        
        <Link 
          href={`/talent/${data.nim}`} 
          className="mt-auto w-full block text-center py-2 px-4 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition text-sm font-semibold"
        >
          Lihat Profil
        </Link>
      </div>
    </div>
  );
}