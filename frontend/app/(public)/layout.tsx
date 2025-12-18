// frontend/app/(public)/layout.tsx
import Link from 'next/link';

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen flex flex-col">
      {/* --- NAVBAR --- */}
      <header className="border-b bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="font-bold text-xl text-blue-600">
            <Link href="/">Talenta UMS</Link>
          </div>
          <nav className="flex gap-4 text-sm font-medium">
            <Link href="/" className="hover:text-blue-600">Home</Link>
            <Link href="/search" className="hover:text-blue-600">Cari Talenta</Link>
            <Link href="/login" className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition">
              Login
            </Link>
          </nav>
        </div>
      </header>

      {/* --- KONTEN HALAMAN (page.tsx akan muncul di sini) --- */}
      <main className="flex-1 bg-gray-50">
        {children}
      </main>

      {/* --- FOOTER --- */}
      <footer className="bg-gray-800 text-white py-6 mt-auto">
        <div className="max-w-7xl mx-auto px-4 text-center text-sm">
          &copy; {new Date().getFullYear()} Talenta Mahasiswa UMS. All rights reserved.
        </div>
      </footer>
    </div>
  );
}