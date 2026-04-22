// app/anime/page.tsx (atau file yang relevan)

import Link from "next/link";
import AnimeCard from "./AnimeCard";
import AnimeSearch from "./AnimeSearch";
// Import komponen paginasi baru (Client Component)
import PaginationControls from "@/components/PaginationControls"; // Sesuaikan path

type Anime = {
    mal_id: number;
    title: string;
    images: { jpg: { image_url: string } };
    score: number;
};

// Tambahkan type untuk data pagination
type Pagination = {
    last_visible_page: number;
    has_next_page: boolean;
    current_page: number;
};

// Ubah fungsi agar menerima parameter halaman
async function getTopAnime(page: number = 1): Promise<{ animeList: Anime[], pagination: Pagination }> {
    // Pastikan halaman adalah angka positif
    const currentPage = Math.max(1, page);

    // Tambahkan parameter `page` ke URL API
    const res = await fetch(`https://api.jikan.moe/v4/top/anime?page=${currentPage}`, {
        next: { revalidate: 3600 } 
    }); 
    
    if (!res.ok) throw new Error("Gagal mengambil data Top Anime.");
    
    const data = await res.json();
    
    return {
        animeList: data.data,
        pagination: data.pagination
    };
}

// Tambahkan prop `searchParams` ke AnimePage
export default async function AnimePage({
    searchParams,
}: {
    searchParams: { [key: string]: string | string[] | undefined };
}) {
    // Ambil nilai 'page' dari URL search parameters, default ke 1
    const pageParam = searchParams.page;
    const currentPage = typeof pageParam === 'string' && !isNaN(parseInt(pageParam))
        ? parseInt(pageParam)
        : 1;

    let topAnimeList: Anime[] = [];
    let paginationData: Pagination | null = null;
    let error: string | null = null;
    
    try {
        const { animeList, pagination } = await getTopAnime(currentPage);
        topAnimeList = animeList;
        paginationData = pagination;
    } catch (e: any) {
        console.error(e);
        error = "Gagal memuat daftar anime teratas.";
    }

    // Tentukan page yang ditampilkan dalam UI
    const displayedPage = paginationData ? paginationData.current_page : currentPage;
    
    return (
        <div className="min-h-screen">
            {/* ... Hero Section ... (tetap sama) */}
            <div className="relative overflow-hidden bg-gradient-to-br from-purple-600 via-pink-500 to-red-500 dark:from-purple-900 dark:via-pink-800 dark:to-red-900">
                {/* ... Animated Background Pattern ... */}
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse"></div>
                    <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse animation-delay-1000"></div>
                </div>
                
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
                    {/* Hero Text */}
                    <div className="text-center mb-8">
                        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white mb-4 drop-shadow-lg">
                            Temukan Anime Favoritmu
                        </h1>
                        <p className="text-lg sm:text-xl text-white/90 max-w-2xl mx-auto drop-shadow">
                            Jelajahi ribuan anime dari berbagai genre dan temukan petualangan baru hari ini
                        </p>
                    </div>

                    {/* Search Component */}
                    <div className="max-w-3xl mx-auto">
                        <AnimeSearch />
                    </div>

                    {/* Quick Stats */}
                    <div className="mt-12 grid grid-cols-3 gap-4 max-w-2xl mx-auto">
                        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-4 text-center border border-white/20">
                            <div className="text-3xl font-bold text-white mb-1">{paginationData ? paginationData.last_visible_page : '20+'}</div>
                            <div className="text-sm text-white/80">Total Halaman</div>
                        </div>
                        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-4 text-center border border-white/20">
                            <div className="text-3xl font-bold text-white mb-1">Halaman {displayedPage}</div>
                            <div className="text-sm text-white/80">Saat Ini</div>
                        </div>
                        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-4 text-center border border-white/20">
                            <div className="text-3xl font-bold text-white mb-1">🔥</div>
                            <div className="text-sm text-white/80">Trending</div>
                        </div>
                    </div>
                </div>

                {/* Wave Divider */}
                <div className="absolute bottom-0 left-0 right-0">
                    <svg className="w-full h-12 sm:h-16 text-white dark:text-gray-900" viewBox="0 0 1200 120" preserveAspectRatio="none">
                        <path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z" opacity=".25" fill="currentColor"></path>
                        <path d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z" opacity=".5" fill="currentColor"></path>
                        <path d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z" fill="currentColor"></path>
                    </svg>
                </div>
            </div>

            {/* Top Anime Section */}
            <div className="bg-white dark:bg-gray-900 py-12 sm:py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* ... Section Header ... (tetap sama) */}
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <div className="flex items-center gap-3 mb-2">
                                <div className="w-1 h-8 bg-gradient-to-b from-purple-600 to-pink-600 rounded-full"></div>
                                <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white">
                                    Anime Teratas
                                </h2>
                            </div>
                            <p className="text-gray-600 dark:text-gray-400 ml-6">
                                Koleksi anime terbaik dengan rating tertinggi
                            </p>
                        </div>
                        
                        <Link 
                            href="/anime/top"
                            className="hidden sm:flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold rounded-full shadow-lg transition transform hover:scale-105"
                        >
                            Lihat Semua
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                            </svg>
                        </Link>
                    </div>

                    {/* Error State */}
                    {error && (
                        // ... Error block (tetap sama)
                        <div className="max-w-2xl mx-auto">
                            <div className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/30 dark:to-red-800/30 border-2 border-red-300 dark:border-red-700 rounded-2xl p-8 shadow-xl">
                                <div className="flex items-center justify-center mb-4">
                                    <div className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center">
                                        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                    </div>
                                </div>
                                <p className="text-xl font-bold text-center text-red-700 dark:text-red-300 mb-2">
                                    Oops! Terjadi Kesalahan
                                </p>
                                <p className="text-center text-red-600 dark:text-red-400">{error}</p>
                            </div>
                        </div>
                    )}
                    
                    {/* Anime Grid */}
                    {!error && topAnimeList.length > 0 && (
                        <>
                            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
                                {topAnimeList.map((anime) => (
                                    <div 
                                        key={anime.mal_id}
                                        className="animate-fade-in-up"
                                    >
                                        {/* Ganti dengan komponen AnimeCard yang sesuai */}
                                        <AnimeCard anime={anime} />
                                    </div>
                                ))}
                            </div>
                            
                            {/* Paginasi di Bawah Grid */}
                            {paginationData && paginationData.last_visible_page > 1 && (
                                <PaginationControls 
                                    currentPage={paginationData.current_page}
                                    lastPage={paginationData.last_visible_page}
                                    hasNextPage={paginationData.has_next_page}
                                    basePath="/anime" // Ganti dengan path halaman Anda
                                />
                            )}
                        </>
                    )}

                    {/* Empty State */}
                    {!error && topAnimeList.length === 0 && (
                        // ... Empty state block (tetap sama)
                        <div className="text-center py-20">
                            <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700 mb-6 shadow-lg">
                                <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                                </svg>
                            </div>
                            <h3 className="text-2xl font-bold text-gray-700 dark:text-gray-300 mb-2">
                                Belum Ada Anime
                            </h3>
                            <p className="text-gray-500 dark:text-gray-400 mb-6">
                                Tidak ada anime teratas yang tersedia saat ini
                            </p>
                        </div>
                    )}

                    {/* Mobile "Lihat Semua" Button */}
                    {!error && topAnimeList.length > 0 && (
                        <div className="mt-8 sm:hidden">
                            <Link 
                                href="/anime/top"
                                className="flex items-center justify-center gap-2 w-full px-6 py-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold rounded-2xl shadow-lg transition"
                            >
                                Lihat Semua Anime
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                </svg>
                            </Link>
                        </div>
                    )}
                </div>
            </div>

            {/* Additional Features Section (tetap sama) */}
            <div className="bg-gray-50 dark:bg-gray-800 py-12 sm:py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-3 gap-6 sm:gap-8">
                        {/* ... Feature 1 ... */}
                        <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 sm:p-8 shadow-lg hover:shadow-2xl transition group">
                            <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition">
                                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                                Pencarian Cerdas
                            </h3>
                            <p className="text-gray-600 dark:text-gray-400">
                                Temukan anime favorit dengan pencarian yang cepat dan akurat
                            </p>
                        </div>

                        {/* ... Feature 2 ... */}
                        <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 sm:p-8 shadow-lg hover:shadow-2xl transition group">
                            <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition">
                                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                                Rating Terpercaya
                            </h3>
                            <p className="text-gray-600 dark:text-gray-400">
                                Lihat rating dan review dari jutaan penggemar anime di seluruh dunia
                            </p>
                        </div>

                        {/* ... Feature 3 ... */}
                        <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 sm:p-8 shadow-lg hover:shadow-2xl transition group">
                            <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition">
                                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                                Update Berkala
                            </h3>
                            <p className="text-gray-600 dark:text-gray-400">
                                Selalu update dengan anime terbaru dan trending setiap harinya
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}