import Link from 'next/link';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen bg-gray-100">
      {/* --- SIDEBAR (KIRI) --- */}
      <aside className="w-64 bg-white border-r hidden md:flex flex-col">
        {/* Logo Area */}
        <div className="h-16 flex items-center px-6 border-b">
          <Link href="/" className="text-xl font-bold text-blue-600">
            Talenta UMS
          </Link>
        </div>

        {/* Menu Navigasi */}
        <nav className="flex-1 p-4 space-y-2">
          <p className="px-4 text-xs font-semibold text-gray-400 uppercase mb-2">
            Menu Mahasiswa
          </p>
          
          <Link href="/user" className="flex items-center px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition group">
            <span className="mr-3">🏠</span>
            Dashboard
          </Link>

          <Link href="/user/biodata" className="flex items-center px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition">
            <span className="mr-3">👤</span>
            Edit Biodata
          </Link>

          <Link href="/user/experience" className="flex items-center px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition">
            <span className="mr-3">💼</span>
            Pengalaman
          </Link>
          
          <Link href="/user/skill" className="flex items-center px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition">
            <span className="mr-3">⚡</span>
            Skill
          </Link>
        </nav>

        {/* Tombol Logout */}
        <div className="p-4 border-t">
          <Link href="/login" className="flex items-center px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition">
            <span className="mr-3">🚪</span>
            Keluar
          </Link>
        </div>
      </aside>

      {/* --- CONTENT AREA (KANAN) --- */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header Mobile (Hanya muncul di layar kecil) */}
        <header className="h-16 bg-white border-b flex items-center justify-between px-4 md:hidden">
          <span className="font-bold text-blue-600">Talenta UMS</span>
          <button className="text-gray-500">☰ Menu</button>
        </header>

        {/* Isi Halaman (Dynamic Content) */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}