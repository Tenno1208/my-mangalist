// app/components/Header.tsx
import Link from 'next/link';
// import { BookOpen } from 'lucide-react'; // Gunakan jika sudah terinstal

export default function Header() {
  // Ganti '📚' dengan <BookOpen className="w-7 h-7" /> jika ikon sudah terinstal
  const Icon = '📚'; 
  
  return (
    <header className="bg-gray-900 shadow-xl">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        
        {/* Logo/Judul */}
        <Link 
          href="/" 
          className="text-white text-3xl font-extrabold flex items-center space-x-2 transition duration-300 hover:text-red-400"
        >
          <span>{Icon}</span>
          <span>Manga List App</span>
        </Link>

        {/* Navigasi: Tambahkan Top Anime */}
        <nav className="space-x-4">
            <Link 
                href="/" 
                className="text-gray-300 hover:text-white transition duration-300 font-medium"
            >
                Manga Top
            </Link>
             <Link 
                href="/anime" // ⬅️ LINK BARU
                className="text-gray-300 hover:text-white transition duration-300 font-medium"
            >
                Top Anime
            </Link>
        </nav>
      </div>
    </header>
  );
}