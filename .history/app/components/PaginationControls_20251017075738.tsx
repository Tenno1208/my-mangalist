// app/components/PaginationControls.tsx
"use client";

import Link from "next/link";

interface PaginationControlsProps {
    currentPage: number;
    lastPage: number;
    hasNextPage: boolean;
    basePath: string; // Misal: /anime/123/episodes
}

export default function PaginationControls({ 
    currentPage, 
    lastPage, 
    hasNextPage,
    basePath
}: PaginationControlsProps) {
    const renderPageNumbers = () => {
        const pages = [];
        const maxVisiblePages = 5; 
        let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
        let endPage = Math.min(lastPage, startPage + maxVisiblePages - 1);

        if (endPage - startPage + 1 < maxVisiblePages) {
            startPage = Math.max(1, endPage - maxVisiblePages + 1);
        }

        if (startPage > 1) {
             // Tampilkan Halaman 1 dan elipsis jika tidak dimulai dari 1
             pages.push(
                <Link key={1} href={`${basePath}?page=${1}`} className="px-4 py-2 mx-1 rounded-full text-sm font-semibold bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-purple-100 dark:hover:bg-gray-600">
                    1
                </Link>
            );
            if (startPage > 2) {
                pages.push(<span key="start-dots" className="px-2 py-2 text-gray-500 dark:text-gray-400">...</span>);
            }
        }

        for (let i = startPage; i <= endPage; i++) {
            const isActive = i === currentPage;
            pages.push(
                <Link
                    key={i}
                    href={`${basePath}?page=${i}`}
                    scroll={true}
                    className={`
                        px-4 py-2 mx-1 rounded-full text-sm font-semibold transition duration-200
                        ${isActive 
                            ? "bg-purple-600 text-white shadow-md shadow-purple-500/50 dark:bg-purple-500" 
                            : "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-purple-100 dark:hover:bg-gray-600"
                        }
                    `}
                >
                    {i}
                </Link>
            );
        }
        
        if (endPage < lastPage) {
            // Tampilkan elipsis dan Halaman Terakhir jika tidak berakhir di halaman terakhir
            if (endPage < lastPage - 1) {
                 pages.push(<span key="end-dots" className="px-2 py-2 text-gray-500 dark:text-gray-400">...</span>);
            }
            pages.push(
                <Link key={lastPage} href={`${basePath}?page=${lastPage}`} className="px-4 py-2 mx-1 rounded-full text-sm font-semibold bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-purple-100 dark:hover:bg-gray-600">
                    {lastPage}
                </Link>
            );
        }

        return pages;
    };

    return (
        <div className="flex justify-center items-center flex-wrap gap-2 text-sm">
            {/* Tombol Sebelumnya */}
            <Link
                href={`${basePath}?page=${currentPage - 1}`}
                scroll={true}
                className={`
                    flex items-center gap-2 px-4 py-2 rounded-full font-semibold transition duration-200
                    ${currentPage > 1
                        ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600 shadow-md"
                        : "bg-gray-200 text-gray-500 cursor-not-allowed dark:bg-gray-800 dark:text-gray-600 pointer-events-none"
                    }
                `}
                aria-disabled={currentPage <= 1}
                tabIndex={currentPage <= 1 ? -1 : 0}
            >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
                    flex items-center gap-2 px-4 py-2 rounded-full font-semibold transition duration-200
                    ${hasNextPage
                        ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600 shadow-md"
                        : "bg-gray-200 text-gray-500 cursor-not-allowed dark:bg-gray-800 dark:text-gray-600 pointer-events-none"
                    }
                `}
                aria-disabled={!hasNextPage}
                tabIndex={!hasNextPage ? -1 : 0}
            >
                <span>Selanjutnya</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
            </Link>
        </div>
    );
}