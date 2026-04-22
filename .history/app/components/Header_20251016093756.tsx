// app/components/Header.tsx
"use client"; // WAJIB karena mengimpor DropdownMenu yang menggunakan useState

import Link from 'next/link';
import DropdownMenu from './DropdownMenu'; // Import komponen baru

export default function Header() {
  const Icon = '📚'; 
  
  // Data untuk menu Dropdown
  const animeItems = [
    { label: "Top Anime", href: "/anime" },
    { label: "Schedules", href: "/schedules" },
  ];

  const mangaItems = [
    { label: "Top Manga", href: "/manga" },
  ];
  
  const characterItems = [
    { label: "Top Characters", href: "/character" }, 
  ];

  const genresMenu = [
    { label: "Anime Genres", href: "/genres/anime" },
    { label: "Manga Genres", href: "/genres/manga" },
  ];

  const recommendationsMenu = [
    { label: "Anime Recs", href: "/recommendations/anime" },
    { label: "Manga Recs", href: "/recommendations/manga" },
  ];
  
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

        {/* Navigasi: Menggunakan DropdownMenu */}
        <nav className="flex space-x-2 md:space-x-4 text-sm md:text-base">
            
            <DropdownMenu title="Anime" items={animeItems} />
            
            <DropdownMenu title="Manga" items={mangaItems} />

            <DropdownMenu title="Recommendations" items={recommendationsMenu} />

            <DropdownMenu title="Characters" items={characterItems} />

            <DropdownMenu title="Genres" items={genresMenu} />

            <Link 
                href="/reviews"
                className="text-gray-300 hover:text-white transition duration-300 font-medium flex items-center p-2"
            >
                Top Reviews
            </Link>
            
        </nav>
      </div>
    </header>
  );
}