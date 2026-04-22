// app/components/DropdownMenu.tsx
"use client"; // WAJIB karena menggunakan state dan event handler

import Link from 'next/link';
import { useState } from 'react';
// Asumsi Anda menggunakan Lucide-React atau tambahkan ikon panah secara manual
import { ChevronDown } from 'lucide-react'; 

type DropdownItem = {
    label: string;
    href: string;
};

type DropdownProps = {
    title: string;
    items: DropdownItem[];
};

export default function DropdownMenu({ title, items }: DropdownProps) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div 
            className="relative"
            onMouseEnter={() => setIsOpen(true)}
            onMouseLeave={() => setIsOpen(false)}
        >
            {/* Tombol Dropdown (Yang Di-hover) */}
            <button 
                className="text-gray-300 hover:text-white transition duration-300 font-medium flex items-center space-x-1 p-2 focus:outline-none"
            >
                <span>{title}</span>
                {/* ⬅️ Pastikan Anda menginstal lucide-react, atau hapus ikon panah ini jika tidak */}
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : 'rotate-0'}`} />
            </button>

            {/* Konten Dropdown */}
            {isOpen && (
                <div 
                    className="absolute z-10 top-full left-0 mt-1 w-40 bg-gray-700 rounded-md shadow-lg overflow-hidden"
                >
                    {items.map((item) => (
                        <Link 
                            key={item.href}
                            href={item.href}
                            className="block px-4 py-2 text-sm text-gray-200 hover:bg-gray-600 hover:text-white transition duration-150"
                            onClick={() => setIsOpen(false)} // Tutup menu saat diklik
                        >
                            {item.label}
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
}