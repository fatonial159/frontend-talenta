'use client';

import { useState, useEffect } from 'react';
// import api from '@/lib/api'; // Import nanti saat backend siap

interface Experience {
  id: number;
  title: string;
  institution: string; // Nama Perusahaan / Organisasi
  startDate: string;
  endDate: string;
  isCurrent: boolean;
  description: string;
}

export default function ManageExperiencePage() {
  const [experiences, setExperiences] = useState<Experience[]>([]);
  
  // State Form
  const [formData, setFormData] = useState({
    title: '',
    institution: '',
    startDate: '',
    endDate: '',
    isCurrent: false,
    description: '',
  });

  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState<number | null>(null);

  // 1. Load Data Dummy
  useEffect(() => {
    // Simulasi Fetch API
    setExperiences([
      {
        id: 1,
        title: 'Ketua Panitia',
        institution: 'Himpunan Mahasiswa',
        startDate: '2023-01-01',
        endDate: '2023-12-31',
        isCurrent: false,
        description: 'Mengelola event kampus skala nasional.',
      },
    ]);
  }, []);

  // 2. Handler Input Change
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCheckbox = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, isCurrent: e.target.checked }));
  };

  // 3. Handler Submit (Create / Update)
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validasi sederhana
    if (!formData.title || !formData.institution) {
      alert('Judul dan Instansi wajib diisi!');
      return;
    }

    if (isEditing && editId !== null) {
      // LOGIKA UPDATE
      setExperiences(experiences.map(exp => 
        exp.id === editId ? { ...formData, id: editId } : exp
      ));
      setIsEditing(false);
      setEditId(null);
    } else {
      // LOGIKA CREATE
      const newExp = { ...formData, id: Math.random() };
      setExperiences([...experiences, newExp]);
    }

    // Reset Form
    resetForm();
  };

  // 4. Handler Edit
  const handleEdit = (exp: Experience) => {
    setIsEditing(true);
    setEditId(exp.id);
    setFormData({
      title: exp.title,
      institution: exp.institution,
      startDate: exp.startDate,
      endDate: exp.endDate,
      isCurrent: exp.isCurrent,
      description: exp.description,
    });
    // Scroll ke atas agar form terlihat
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // 5. Handler Hapus
  const handleDelete = (id: number) => {
    if (confirm('Hapus pengalaman ini?')) {
      setExperiences(experiences.filter((exp) => exp.id !== id));
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      institution: '',
      startDate: '',
      endDate: '',
      isCurrent: false,
      description: '',
    });
    setIsEditing(false);
    setEditId(null);
  };

  return (
    <div className="max-w-5xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Kelola Pengalaman</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        
        {/* --- KOLOM KIRI: FORM --- */}
        <div className="lg:col-span-1 bg-white p-6 rounded-xl shadow-sm border">
          <h2 className="font-bold text-gray-800 mb-4 border-b pb-2">
            {isEditing ? '✏️ Edit Pengalaman' : '➕ Tambah Pengalaman'}
          </h2>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Posisi / Judul Proyek</label>
              <input type="text" name="title" value={formData.title} onChange={handleChange} className="w-full border p-2 rounded-md focus:ring-blue-500" placeholder="Contoh: Ketua OSIS" required />
            </div>
            
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Instansi / Organisasi</label>
              <input type="text" name="institution" value={formData.institution} onChange={handleChange} className="w-full border p-2 rounded-md focus:ring-blue-500" placeholder="Contoh: SMA Negeri 1" required />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Mulai</label>
                <input type="date" name="startDate" value={formData.startDate} onChange={handleChange} className="w-full border p-2 rounded-md" />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Selesai</label>
                <input type="date" name="endDate" value={formData.endDate} onChange={handleChange} disabled={formData.isCurrent} className="w-full border p-2 rounded-md disabled:bg-gray-100" />
              </div>
            </div>

            <div className="flex items-center gap-2">
              <input type="checkbox" id="current" checked={formData.isCurrent} onChange={handleCheckbox} className="rounded text-blue-600" />
              <label htmlFor="current" className="text-sm text-gray-600">Masih aktif sampai sekarang</label>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Deskripsi Singkat</label>
              <textarea name="description" value={formData.description} onChange={handleChange} rows={3} className="w-full border p-2 rounded-md" placeholder="Jelaskan tanggung jawab Anda..." />
            </div>

            <div className="flex gap-2 pt-2">
              <button type="submit" className={`flex-1 text-white py-2 rounded-lg font-medium transition ${isEditing ? 'bg-orange-500 hover:bg-orange-600' : 'bg-blue-600 hover:bg-blue-700'}`}>
                {isEditing ? 'Update Data' : 'Simpan Data'}
              </button>
              {isEditing && (
                <button type="button" onClick={resetForm} className="px-3 bg-gray-200 text-gray-700 rounded-lg">Batal</button>
              )}
            </div>
          </form>
        </div>

        {/* --- KOLOM KANAN: DAFTAR (TIMELINE) --- */}
        <div className="lg:col-span-2 space-y-4">
          {experiences.length === 0 ? (
            <div className="text-center py-10 bg-gray-50 rounded-xl border border-dashed">
              <p className="text-gray-400">Belum ada pengalaman.</p>
            </div>
          ) : experiences.map((exp) => (
            <div key={exp.id} className="bg-white p-5 rounded-xl border shadow-sm relative group hover:border-blue-300 transition">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-bold text-lg text-gray-900">{exp.title}</h3>
                  <p className="text-blue-600 font-medium text-sm">{exp.institution}</p>
                  <p className="text-xs text-gray-500 mt-1">
                    {exp.startDate} — {exp.isCurrent ? 'Sekarang' : exp.endDate}
                  </p>
                </div>
                
                {/* Tombol Aksi */}
                <div className="flex gap-2 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition">
                  <button onClick={() => handleEdit(exp)} className="p-2 bg-orange-50 text-orange-600 rounded-lg hover:bg-orange-100 text-sm">✏️ Edit</button>
                  <button onClick={() => handleDelete(exp.id)} className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 text-sm">🗑️ Hapus</button>
                </div>
              </div>
              <p className="text-gray-600 text-sm mt-3 leading-relaxed border-t pt-2">
                {exp.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}