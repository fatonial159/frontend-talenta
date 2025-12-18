'use client';

import { useState, useEffect } from 'react';

// Tipe data Skill
interface Skill {
  id: number;
  name: string;
}

export default function ManageSkillPage() {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [inputSkill, setInputSkill] = useState('');
  
  // State untuk Mode Edit
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState<number | null>(null);

  // 1. Load Data Dummy
  useEffect(() => {
    // Simulasi ambil data
    setSkills([
      { id: 1, name: 'Microsoft Office' },
      { id: 2, name: 'Public Speaking' },
    ]);
  }, []);

  // 2. Handler Submit (Bisa Tambah atau Simpan Edit)
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputSkill.trim()) return;

    if (isEditing && editId !== null) {
      // --- LOGIKA EDIT ---
      // Update array skills yang id-nya cocok
      const updatedSkills = skills.map((skill) => 
        skill.id === editId ? { ...skill, name: inputSkill } : skill
      );
      setSkills(updatedSkills);
      
      // Reset mode
      setIsEditing(false);
      setEditId(null);
    } else {
      // --- LOGIKA TAMBAH ---
      const newEntry = { id: Math.random(), name: inputSkill };
      setSkills([...skills, newEntry]);
    }

    // Bersihkan input
    setInputSkill('');
  };

  // 3. Handler Klik Tombol Edit
  const handleEditClick = (skill: Skill) => {
    setIsEditing(true);
    setEditId(skill.id);
    setInputSkill(skill.name); // Masukkan nama skill lama ke form input
  };

  // 4. Handler Hapus
  const handleDelete = (id: number) => {
    if (confirm('Hapus skill ini?')) {
      setSkills(skills.filter((s) => s.id !== id));
    }
  };

  // 5. Batal Edit
  const handleCancel = () => {
    setIsEditing(false);
    setEditId(null);
    setInputSkill('');
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Kelola Keahlian (Skill)</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* --- FORM INPUT (Bisa jadi Tambah / Edit) --- */}
        <div className="md:col-span-1 bg-white p-6 rounded-xl shadow-sm border h-fit">
          <h2 className="font-bold text-gray-800 mb-4">
            {isEditing ? '✏️ Edit Skill' : '➕ Tambah Skill'}
          </h2>
          
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              value={inputSkill}
              onChange={(e) => setInputSkill(e.target.value)}
              placeholder="Contoh: Python"
              className="w-full border p-2 rounded-lg mb-3 focus:ring-2 focus:ring-blue-500 outline-none"
            />
            
            <div className="flex gap-2">
              <button
                type="submit"
                className={`flex-1 py-2 rounded-lg text-white font-medium transition ${
                  isEditing ? 'bg-orange-500 hover:bg-orange-600' : 'bg-blue-600 hover:bg-blue-700'
                }`}
              >
                {isEditing ? 'Update' : 'Simpan'}
              </button>
              
              {isEditing && (
                <button
                  type="button"
                  onClick={handleCancel}
                  className="px-3 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
                >
                  Batal
                </button>
              )}
            </div>
          </form>
        </div>

        {/* --- DAFTAR SKILL --- */}
        <div className="md:col-span-2 space-y-3">
          {skills.map((skill) => (
            <div key={skill.id} className="flex justify-between items-center bg-white p-4 rounded-xl border shadow-sm">
              <span className="font-medium text-gray-700">{skill.name}</span>
              
              <div className="flex gap-2">
                <button 
                  onClick={() => handleEditClick(skill)}
                  className="p-2 text-orange-500 hover:bg-orange-50 rounded-lg" title="Edit"
                >
                  ✏️
                </button>
                <button 
                  onClick={() => handleDelete(skill.id)}
                  className="p-2 text-red-500 hover:bg-red-50 rounded-lg" title="Hapus"
                >
                  🗑️
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}