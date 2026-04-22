// components/PaginationControls.tsx
"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react"; // Asumsi Anda punya library icon, jika tidak bisa pakai SVG dari kode sebelumnya

interface PaginationControlsProps {
    currentPage: number;
    lastPage: number;
    hasNextPage: boolean;
    basePath: string; // Path dasar untuk halaman, misal '/anime'
}

export default function PaginationControls({ 
    currentPage, 
    lastPage, 
    hasNextPage,
    basePath
}: PaginationControlsProps) {
    const renderPageNumbers = () => {
        const pages = [];
        const maxVisiblePages = 5; // Maksimal 5 tombol angka yang ditampilkan
        let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
        let endPage = Math.min(lastPage, startPage + maxVisiblePages - 1);

        // Sesuaikan startPage jika endPage mencapai batas akhir
        if (endPage - startPage + 1 < maxVisiblePages) {
            startPage = Math.max(1, endPage - maxVisiblePages + 1);
        }

        for (let i = startPage; i <= endPage; i++) {
            const isActive = i === currentPage;
            pages.push(
                <Link
                    key={i}
                    href={`${basePath}?page=${i}`}
                    scroll={true}
                    className={`
                        px-4 py-2 mx-1 rounded-full font-semibold transition
                        ${isActive 
                            ? "bg-purple-600 text-white shadow-lg dark:bg-purple-500" 
                            : "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-purple-100 dark:hover:bg-purple-800"
                        }
                    `}
                >
                    {i}
                </Link>
            );
        }
        return pages;
    };

    return (
        <div className="mt-16 flex justify-center items-center flex-wrap gap-2">
            {/* Tombol Sebelumnya */}
            <Link
                href={`${basePath}?page=${currentPage - 1}`}
                scroll={true}
                className={`
                    flex items-center gap-2 px-4 py-2 rounded-full font-semibold transition
                    ${currentPage > 1
                        ? "bg-purple-500 text-white hover:bg-purple-600 dark:bg-purple-700 dark:hover:bg-purple-600"
                        : "bg-gray-200 text-gray-500 cursor-not-allowed dark:bg-gray-800 dark:text-gray-600"
                    }
                `}
                aria-disabled={currentPage <= 1}
            >
                {/* Asumsi Anda memiliki icon ChevronLeft, jika tidak bisa pakai < */}
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                <span>Sebelumnya</span>
            </Link>

            {/* Nomor Halaman */}
            {renderPageNumbers()}
            
            {/* Tombol Selanjutnya */}
            <Link
                href={`${basePath}?page=${currentPage + 1}`}
                scroll={true}
                className={`
                    flex items-center gap-2 px-4 py-2 rounded-full font-semibold transition
                    ${hasNextPage
                        ? "bg-purple-500 text-white hover:bg-purple-600 dark:bg-purple-700 dark:hover:bg-purple-600"
                        : "bg-gray-200 text-gray-500 cursor-not-allowed dark:bg-gray-800 dark:text-gray-600"
                    }
                `}
                aria-disabled={!hasNextPage}
            >
                <span>Selanjutnya</span>
                {/* Asumsi Anda memiliki icon ChevronRight, jika tidak bisa pakai > */}
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
            </Link>
        </div>
    );
}