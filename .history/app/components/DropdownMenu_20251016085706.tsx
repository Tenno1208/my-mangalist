// app/components/DropdownMenu.tsx
"use client"; 

import Link from 'next/link';
import { useState, useRef } from 'react'; // Impor useRef
import { ChevronDown } from 'lucide-react'; 

type DropdownItem = {
    label: string;
    href: string;
};

type DropdownProps = {
    title: string;
    items: DropdownItem[];
};

// Konstanta Waktu Tunda Penutupan (misalnya 200 milidetik)
const HIDE_DELAY = 200; 

export default function DropdownMenu({ title, items }: DropdownProps) {
    const [isOpen, setIsOpen] = useState(false);
    // ⬅️ Gunakan useRef untuk menyimpan timer penundaan
    const hideTimeoutRef = useRef<NodeJS.Timeout | null>(null); 

    // 1. Fungsi untuk Membuka Menu
    const handleMouseEnter = () => {
        // Hapus timer penundaan jika ada (misal, mouse masuk kembali dengan cepat)
        if (hideTimeoutRef.current) {
            clearTimeout(hideTimeoutRef.current);
            hideTimeoutRef.current = null;
        }
        setIsOpen(true);
    };

    // 2. Fungsi untuk Menutup Menu (Dengan Penundaan)
    const handleMouseLeave = () => {
        // Set timer penundaan sebelum menutup menu
        hideTimeoutRef.current = setTimeout(() => {
            setIsOpen(false);
            hideTimeoutRef.current = null;
        }, HIDE_DELAY); // Tunda penutupan selama 200ms
    };

    // Catatan: Clean up timer saat komponen dilepas (unmount)
    // Walaupun tidak kritis untuk hover, ini praktik yang baik.
    // useEffect(() => {
    //     return () => {
    //         if (hideTimeoutRef.current) {
    //             clearTimeout(hideTimeoutRef.current);
    //         }
    //     };
    // }, []);

    return (
        <div 
            className="relative"
            // ⬅️ Gunakan fungsi handler baru
            onMouseEnter={handleMouseEnter} 
            onMouseLeave={handleMouseLeave}
        >
            <button 
                className="text-gray-300 hover:text-white transition duration-300 font-medium flex items-center space-x-1 p-2 focus:outline-none"
            >
                <span>{title}</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : 'rotate-0'}`} />
            </button>

            {isOpen && (
                <div 
                    className="absolute z-10 top-full left-0 mt-1 w-40 bg-gray-700 rounded-md shadow-lg overflow-hidden"
                >
                    {items.map((item) => (
                        <Link 
                            key={item.href}
                            href={item.href}
                            className="block px-4 py-2 text-sm text-gray-200 hover:bg-gray-600 hover:text-white transition duration-150"
                            onClick={() => setIsOpen(false)}
                        >
                            {item.label}
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
}