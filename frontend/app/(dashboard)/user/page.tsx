export default function UserDashboard() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900">Selamat Datang, Mahasiswa! 👋</h1>
      <p className="text-gray-600 mt-2">
        Ini adalah panel kontrol Anda. Silakan lengkapi profil agar terlihat menarik bagi perekrut.
      </p>

      {/* Statistik Singkat */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        {/* Card 1 */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-blue-100">
          <h3 className="text-gray-500 text-sm font-medium">Status Profil</h3>
          <p className="text-2xl font-bold text-green-600 mt-2">Aktif</p>
          <p className="text-xs text-gray-400 mt-1">Dapat dilihat publik</p>
        </div>

        {/* Card 2 */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-blue-100">
          <h3 className="text-gray-500 text-sm font-medium">Total Skill</h3>
          <p className="text-2xl font-bold text-blue-600 mt-2">3 Skill</p>
        </div>

        {/* Card 3 */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-blue-100">
          <h3 className="text-gray-500 text-sm font-medium">Pengalaman</h3>
          <p className="text-2xl font-bold text-blue-600 mt-2">1 Item</p>
        </div>
      </div>

      {/* Alert Warning jika data belum lengkap */}
      <div className="mt-8 bg-yellow-50 border border-yellow-200 rounded-lg p-4 flex gap-3">
        <span className="text-yellow-600 text-xl">⚠️</span>
        <div>
          <h4 className="font-bold text-yellow-800">Profil Belum Lengkap</h4>
          <p className="text-sm text-yellow-700 mt-1">
            Anda belum mengunggah foto profil dan CV. Segera lengkapi di menu <strong>Edit Biodata</strong>.
          </p>
        </div>
      </div>
    </div>
  );
}