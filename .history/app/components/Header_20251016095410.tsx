// app/components/Header.tsx
"use client";

import Link from 'next/link';
import DropdownMenu from './DropdownMenu'; 
import { useState } from 'react';
import { Menu, X, Star } from 'lucide-react'; // Mengasumsikan ikon terinstal

export default function Header() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const Icon = '📚'; 

    // --- Data Menu yang Diperbarui ---

    const animeMenu = [
        { label: "Top Anime", href: "/anime" },
        { label: "Schedules", href: "/schedules" },
    ];

    const mangaMenu = [
        { label: "Top Manga", href: "/manga" },
    ];

    // ⬅️ MENU CHARACTERS DIKEMBALIKAN KE SINI
    const characterMenu = [
        { label: "Top Characters", href: "/characters" },
        { label: "Random Character", href: "/character/1" },
    ];

    // ⬅️ MENU DISCOVER HANYA BERISI GENRES & RECS
    const discoverMenu = [
        // --- Genre ---
        { label: "— Genres Anime", href: "/genres/anime" },
        { label: "— Genres Manga", href: "/genres/manga" },
        // --- Recommendations ---
        { label: "— Anime Recs", href: "/recommendations/anime" },
        { label: "— Manga Recs", href: "/recommendations/manga" },
    ];

    // --- Komponen Utama ---

    return (
        <header className="bg-gray-900 shadow-xl sticky top-0 z-50">
            <div className="container mx-auto px-4 py-3 flex justify-between items-center">
                
                {/* Logo/Judul */}
                <Link 
                    href="/" 
                    className="text-white text-2xl md:text-3xl font-extrabold flex items-center space-x-2 transition duration-300 hover:text-red-400"
                >
                    <span>{Icon}</span>
                    <span className="hidden sm:inline">Manga List App</span>
                </Link>

                {/* Navigasi Desktop */}
                <nav className="hidden md:flex space-x-2 md:space-x-4 text-sm md:text-base items-center">
                    
                    <DropdownMenu title="Anime" items={animeMenu} />
                    
                    <DropdownMenu title="Manga" items={mangaMenu} />
                    
                    {/* ⬅️ CHARACTERS DI SINI */}
                    <DropdownMenu title="Characters" items={characterMenu} /> 
                    
                    {/* ⬅️ DISCOVER DI SINI */}
                    <DropdownMenu title="Discover" items={discoverMenu} /> 

                    <Link 
                        href="/reviews"
                        className="text-gray-300 hover:text-white transition duration-300 font-medium flex items-center p-2 rounded-lg bg-red-600/20 hover:bg-red-600/30"
                    >
                        <Star className="w-4 h-4 mr-1 text-yellow-400 fill-yellow-400" />
                        Top Reviews
                    </Link>
                </nav>

                {/* Tombol Menu Mobile */}
                <button 
                    className="md:hidden p-2 text-white hover:text-red-400"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
            </div>

            {/* Menu Mobile (Dropdown Penuh) */}
            {isMobileMenuOpen && (
                <div className="md:hidden bg-gray-800 border-t border-gray-700 pb-4">
                    <div className="px-4 pt-2 flex flex-col space-y-2">
                        {/* Navigasi Utama */}
                        <Link href="/anime" className="text-white hover:text-red-400 px-3 py-2 rounded-md">Anime</Link>
                        <Link href="/manga" className="text-white hover:text-red-400 px-3 py-2 rounded-md">Manga</Link>
                        <Link href="/characters" className="text-white hover:text-red-400 px-3 py-2 rounded-md">Characters</Link>
                        
                        {/* Sub-menu Discover */}
                        <h4 className="text-gray-400 pt-2 border-t border-gray-700 px-3">Discover</h4>
                        {discoverMenu.map(item => (
                            <Link key={item.href} href={item.href} className="text-gray-300 hover:text-red-400 px-3 py-1 ml-4 text-sm rounded-md">
                                {item.label.replace('—', '•')}
                            </Link>
                        ))}

                        <Link 
                            href="/reviews"
                            className="flex items-center justify-center mt-3 bg-red-600 hover:bg-red-700 text-white font-semibold py-2 rounded-md transition"
                        >
                            <Star className="w-4 h-4 mr-1 text-yellow-400 fill-yellow-400" />
                            Top Reviews
                        </Link>
                    </div>
                </div>
            )}
        </header>
    );
}