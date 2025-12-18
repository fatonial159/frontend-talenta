'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import api from '@/lib/api'; // Import jembatan API

export default function EditBiodataPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [isFetching, setIsFetching] = useState(true);

  // State Form Data
  const [formData, setFormData] = useState({
    fullName: '',
    nim: '',
    prodi: 'Informatika', // Default value
    phone: '',
    bio: '',
    photoUrl: '', // Untuk preview foto lama
  });

  // State untuk File Foto Baru (jika user ganti foto)
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewImage, setPreviewImage] = useState<string | null>(null);

  // 1. USE EFFECT: AMBIL DATA LAMA SAAT HALAMAN DIBUKA
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        // Panggil API Backend (Ganti endpoint sesuai backend teman Anda)
        const response = await api.get('/talent/profile/');
        
        // Jika sukses, isi form dengan data dari database
        const data = response.data;
        setFormData({
          fullName: data.full_name || '',
          nim: data.nim || '',
          prodi: data.prodi || 'Informatika',
          phone: data.contacts?.phone || '',
          bio: data.bio || '',
          photoUrl: data.profile_picture || '',
        });
      } catch (error) {
        console.log("User belum punya profil atau error fetch:", error);
        // Biarkan form kosong agar user mengisi dari awal
      } finally {
        setIsFetching(false);
      }
    };

    fetchProfile();
  }, []);

  // Handler Input Teks
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Handler Ganti Foto
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedFile(file);
      setPreviewImage(URL.createObjectURL(file)); // Buat preview lokal
    }
  };

  // 2. HANDLE SUBMIT: SIMPAN DATA (CREATE / UPDATE)
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // Kita pakai FormData karena ada upload file gambar
      const dataToSend = new FormData();
      dataToSend.append('full_name', formData.fullName);
      dataToSend.append('nim', formData.nim);
      dataToSend.append('prodi', formData.prodi);
      dataToSend.append('phone', formData.phone);
      dataToSend.append('bio', formData.bio);
      
      // Hanya kirim foto jika user memilih file baru
      if (selectedFile) {
        dataToSend.append('profile_picture', selectedFile);
      }

      // Kirim ke Backend (Gunakan method POST atau PUT tergantung kesepakatan Backend)
      // Biasanya POST ke /profile/ update data jika sudah ada
      await api.post('/talent/profile/', dataToSend, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      alert('Biodata berhasil disimpan!');
      
    } catch (error) {
      console.error(error);
      alert('Gagal menyimpan biodata. Silakan coba lagi.');
    } finally {
      setIsLoading(false);
    }
  };

  if (isFetching) {
    return <div className="p-8 text-center text-gray-500">Memuat data profil...</div>;
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border p-6 md:p-8">
      <h1 className="text-xl font-bold text-gray-900 mb-6">Edit Biodata</h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        
        {/* --- BAGIAN FOTO PROFIL --- */}
        <div className="flex items-center gap-6 pb-6 border-b">
          <div className="w-24 h-24 rounded-full bg-gray-100 border-2 border-dashed border-gray-300 flex items-center justify-center overflow-hidden relative">
            {/* Tampilkan Preview (Prioritas: File Baru > Data Lama > Icon Default) */}
            {previewImage ? (
              <Image src={previewImage} alt="Preview" fill className="object-cover" />
            ) : formData.photoUrl ? (
              <Image src={formData.photoUrl} alt="Old Profile" fill className="object-cover" />
            ) : (
              <span className="text-3xl text-gray-400">📷</span>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Foto Profil</label>
            <input 
              type="file" 
              accept="image/*"
              onChange={handleFileChange}
              className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 transition"
            />
            <p className="text-xs text-gray-500 mt-1">JPG, PNG atau GIF. Maks 2MB.</p>
          </div>
        </div>

        {/* --- BAGIAN INPUT TEKS --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nama Lengkap</label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              placeholder="Nama sesuai KTM"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">NIM</label>
            <input
              type="text"
              name="nim"
              value={formData.nim}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-gray-50"
              placeholder="L200..."
              // readOnly // Uncomment jika NIM tidak boleh diedit
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Program Studi</label>
            <select
              name="prodi"
              value={formData.prodi}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            >
              <option value="Informatika">Informatika</option>
              <option value="Sistem Informasi">Sistem Informasi</option>
              <option value="Teknik Elektro">Teknik Elektro</option>
              <option value="Ilmu Komunikasi">Ilmu Komunikasi</option>
              {/* Tambahkan prodi lain sesuai kebutuhan */}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nomor WhatsApp</label>
            <input
              type="text"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              placeholder="0812..."
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Bio Singkat</label>
          <textarea
            name="bio"
            rows={4}
            value={formData.bio}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            placeholder="Ceritakan sedikit tentang diri Anda, minat, dan tujuan karir..."
          />
        </div>

        <div className="flex justify-end pt-4">
          <button
            type="submit"
            disabled={isLoading}
            className="px-6 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 focus:ring-4 focus:ring-blue-200 transition disabled:bg-blue-300"
          >
            {isLoading ? 'Menyimpan...' : 'Simpan Perubahan'}
          </button>
        </div>

      </form>
    </div>
  );
}