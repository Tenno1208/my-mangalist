// app/components/Header.tsx
import Link from 'next/link';
import { BookOpen } from 'lucide-react'; // Asumsi Anda menggunakan library ikon seperti lucide-react

export default function Header() {
  return (
    <header className="bg-gray-900 shadow-xl">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        
        {/* Logo/Judul */}
        <Link 
          href="/" 
          className="text-white text-3xl font-extrabold flex items-center space-x-2 transition duration-300 hover:text-red-400"
        >
          <BookOpen className="w-7 h-7" />
          <span>Manga List App</span>
        </Link>

        {/* Navigasi (Bisa ditambahkan item lain di sini) */}
        <nav>
            <Link 
                href="/" 
                className="text-gray-300 hover:text-white transition duration-300 font-medium"
            >
                Home
            </Link>
        </nav>
      </div>
    </header>
  );
}

// Catatan: Jika Anda tidak menggunakan Lucide-React, ganti <BookOpen /> dengan '📚' atau ikon lain.