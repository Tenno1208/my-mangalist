// app/anime/[id]/episodes/page.tsx
import Link from "next/link";
// Pastikan path ini mengarah ke komponen PaginationControls Anda
import PaginationControls from "@/app/components/PaginationControls"; 

// --- TIPE DATA ---
type Episode = {
    mal_id: number;
    url: string;
    title: string;
    title_japanese: string | null;
    aired: string;
    score: number | null;
    filler: boolean;
    recap: boolean;
};

type Pagination = {
    last_visible_page: number;
    has_next_page: boolean;
    current_page: number;
};

// --- FUNGSI FETCH DATA ---
async function getEpisodesData(id: number, page: number = 1) {
    const currentPage = Math.max(1, page);
    const episodesUrl = `https://api.jikan.moe/v4/anime/${id}/episodes?page=${currentPage}`;
    const animeDetailUrl = `https://api.jikan.moe/v4/anime/${id}`;

    // Jalankan 2 fetch secara paralel untuk data episode dan detail anime (untuk judul)
    const [episodesRes, animeDetailRes] = await Promise.all([
        fetch(episodesUrl, { next: { revalidate: 3600 } }),
        fetch(animeDetailUrl, { next: { revalidate: 3600 } })
    ]);
    
    // Penanganan error utama
    if (episodesRes.status === 404) {
        throw new Error("Anime atau daftar episode tidak ditemukan.");
    }
    if (!episodesRes.ok) {
        throw new Error(`Gagal mengambil data episode. Status: ${episodesRes.status}`);
    }
    
    const episodesData = await episodesRes.json();
    
    let animeTitle = `Anime ID: ${id}`;
    if (animeDetailRes.ok) {
        const animeData = await animeDetailRes.json();
        // Ambil judul berbahasa Inggris, jika tidak ada gunakan judul utama
        animeTitle = animeData.data.title_english || animeData.data.title || animeTitle;
    }
    
    return {
        episodes: episodesData.data as Episode[],
        pagination: episodesData.pagination as Pagination,
        animeTitle: animeTitle
    };
}


// --- KOMPONEN HALAMAN UTAMA ---
export default async function EpisodesPage({
    params,
    searchParams,
}: {
    params: { id: string };
    searchParams: { [key: string]: string | string[] | undefined };
}) {
    const animeId = parseInt(params.id);

    if (isNaN(animeId)) {
        return (
            <div className="min-h-screen pt-20 text-center bg-white dark:bg-gray-900 text-red-500">
                <h1 className="text-2xl font-bold">ID Anime tidak valid.</h1>
            </div>
        );
    }

    const pageParam = searchParams.page;
    const currentPage = typeof pageParam === 'string' && !isNaN(parseInt(pageParam))
        ? parseInt(pageParam)
        : 1;

    let episodesList: Episode[] = [];
    let paginationData: Pagination | null = null;
    let animeTitle: string = `Anime ID: ${animeId}`;
    let error: string | null = null;

    try {
        const result = await getEpisodesData(animeId, currentPage);
        episodesList = result.episodes;
        paginationData = result.pagination;
        animeTitle = result.animeTitle;
    } catch (e: any) {
        console.error(e);
        error = e.message || "Gagal memuat daftar episode.";
    }

    const totalPages = paginationData?.last_visible_page || 1;
    const basePath = `/anime/${animeId}/episodes`; // Path dasar untuk navigasi paginasi


    return (
        <div className="min-h-screen bg-white dark:bg-gray-900 py-12 sm:py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-12">
                    <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 dark:text-white mb-2">
                        Daftar Episode
                    </h1>
                    <h2 className="text-xl sm:text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">
                        {animeTitle}
                    </h2>
                    <p className="text-gray-600 dark:text-gray-400 mt-2">
                        Halaman **{currentPage}** dari **{totalPages}**
                    </p>
                </div>

                <hr className="mb-8 border-gray-200 dark:border-gray-700" />

                {/* Error State */}
                {error && (
                    <div className="max-w-xl mx-auto bg-red-100 dark:bg-red-900/30 border-l-4 border-red-500 p-4 rounded-lg shadow-lg">
                        <p className="font-bold text-red-700 dark:text-red-300">Terjadi Kesalahan:</p>
                        <p className="text-red-600 dark:text-red-400">{error}</p>
                    </div>
                )}

                {/* Konten Episodes */}
                {!error && episodesList.length > 0 && (
                    <>
                        {/* Pagination di atas */}
                        {paginationData && totalPages > 1 && (
                            <div className="mb-6">
                                <PaginationControls 
                                    currentPage={paginationData.current_page}
                                    lastPage={totalPages}
                                    hasNextPage={paginationData.has_next_page}
                                    basePath={basePath} 
                                />
                            </div>
                        )}
                        
                        {/* Daftar Episode */}
                        <div className="space-y-4">
                            {episodesList.map((episode) => (
                                <Link 
                                    key={episode.mal_id}
                                    href={episode.url || '#'} 
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="block p-4 bg-gray-50 dark:bg-gray-800 rounded-xl shadow-md hover:shadow-lg transition transform hover:scale-[1.01] border-l-4 border-purple-500 dark:border-pink-500"
                                >
                                    <div className="flex justify-between items-center">
                                        <div>
                                            <p className="text-sm font-light text-gray-500 dark:text-gray-400">
                                                Episode **{episode.mal_id}**
                                                {episode.filler && <span className="ml-2 px-2 py-0.5 text-xs font-semibold rounded-full bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300">Filler</span>}
                                                {episode.recap && <span className="ml-2 px-2 py-0.5 text-xs font-semibold rounded-full bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300">Recap</span>}
                                            </p>
                                            <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-1">
                                                {episode.title}
                                            </h3>
                                            {episode.title_japanese && (
                                                <p className="text-xs text-gray-500 dark:text-gray-400 italic">
                                                    ({episode.title_japanese})
                                                </p>
                                            )}
                                        </div>
                                        <div className="text-right">
                                            {episode.score !== null && (
                                                <div className="flex items-center justify-end text-yellow-500 dark:text-yellow-400">
                                                    <svg className="w-5 h-5 mr-1" fill="currentColor" viewBox="0 0 20 20">
                                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.538 1.118l-2.8-2.034a1 1 0 00-1.176 0l-2.8 2.034c-.783.57-1.838-.197-1.538-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.729c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                                    </svg>
                                                    <span className="font-bold">{episode.score.toFixed(2)}</span>
                                                </div>
                                            )}
                                            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                                                Tayang: {new Date(episode.aired).toLocaleDateString('id-ID', { year: 'numeric', month: 'short', day: 'numeric' })}
                                            </p>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>

                        {/* Pagination di bawah */}
                        {paginationData && totalPages > 1 && (
                            <div className="mt-8">
                                <PaginationControls 
                                    currentPage={paginationData.current_page}
                                    lastPage={totalPages}
                                    hasNextPage={paginationData.has_next_page}
                                    basePath={basePath} 
                                />
                            </div>
                        )}
                    </>
                )}

                {/* Empty State */}
                {!error && episodesList.length === 0 && (
                    <div className="text-center py-20 bg-gray-50 dark:bg-gray-800 rounded-xl shadow-lg">
                        <svg className="w-12 h-12 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <h3 className="text-xl font-bold text-gray-700 dark:text-gray-300 mb-2">
                            Tidak Ada Episode
                        </h3>
                        <p className="text-gray-500 dark:text-gray-400">
                            Daftar episode untuk anime ini tidak tersedia atau belum dimuat.
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}