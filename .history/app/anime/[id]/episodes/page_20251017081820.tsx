// app/anime/[id]/episodes/page.tsx

import Link from "next/link";
import Image from "next/image";
import PaginationControls from "@/app/components/PaginationControls"; 
import { PlayCircle } from 'lucide-react'; 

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

type EpisodesResult = {
    episodes: Episode[];
    pagination: Pagination;
    animeTitle: string;
    animeImage: string | null;
};

type EpisodeVideo = {
    title: string;
    episode: string; 
    url: string;
    image_url: string;
};

type EpisodeVideosResponse = {
    data: EpisodeVideo[];
};

// --- FUNGSI FETCHING DATA ---
async function getEpisodesData(id: number, page: number = 1): Promise<EpisodesResult> {
    const currentPage = Math.max(1, page);
    const episodesUrl = `https://api.jikan.moe/v4/anime/${id}/episodes?page=${currentPage}`;
    const animeDetailUrl = `https://api.jikan.moe/v4/anime/${id}`;

    const [episodesRes, animeDetailRes] = await Promise.all([
        fetch(episodesUrl, { next: { revalidate: 3600 } }),
        fetch(animeDetailUrl, { next: { revalidate: 3600 } })
    ]);
    
    if (episodesRes.status === 404) {
        throw new Error("Anime atau daftar episode tidak ditemukan.");
    }
    if (!episodesRes.ok) {
        throw new Error(`Gagal mengambil data episode. Status: ${episodesRes.status}`);
    }
    
    const episodesData = await episodesRes.json();
    
    let animeTitle = `Anime ID: ${id}`;
    let animeImage = null;
    
    if (animeDetailRes.ok) {
        const animeData = await animeDetailRes.json();
        animeTitle = animeData.data.title_english || animeData.data.title || animeTitle;
        animeImage = animeData.data.images?.jpg?.large_image_url || null;
    }
    
    return {
        episodes: episodesData.data as Episode[],
        pagination: episodesData.pagination as Pagination,
        animeTitle: animeTitle,
        animeImage: animeImage
    };
}

async function getEpisodeVideosData(id: number): Promise<EpisodeVideo[]> {
    const videosUrl = `https://api.jikan.moe/v4/anime/${id}/videos/episodes`;
    
    try {
        const res = await fetch(videosUrl, { next: { revalidate: 3600 } });

        if (!res.ok) {
            console.warn(`Gagal mengambil data video episode untuk ID ${id}. Status: ${res.status}`);
            return [];
        }

        const data: EpisodeVideosResponse = await res.json();
        return data.data || [];
        
    } catch (error) {
        console.error(`Error fetching episode videos for ID ${id}:`, error);
        return [];
    }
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
            <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950">
                <div className="max-w-md w-full bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 text-center">
                    <h1 className="text-2xl font-bold text-white">ID Anime tidak valid.</h1>
                </div>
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
    let animeImage: string | null = null;
    let error: string | null = null;
    let videoMap: Map<number, EpisodeVideo> = new Map(); 

    try {
        const [episodeResult, videoList] = await Promise.all([
            getEpisodesData(animeId, currentPage),
            getEpisodeVideosData(animeId), 
        ]);

        episodesList = episodeResult.episodes;
        paginationData = episodeResult.pagination;
        animeTitle = episodeResult.animeTitle;
        animeImage = episodeResult.animeImage;
        
        videoList.forEach(video => {
            const epNumber = parseInt(video.episode);
            if (!isNaN(epNumber)) {
                videoMap.set(epNumber, video);
            }
        });

    } catch (e: any) {
        console.error(e);
        error = e.message || "Gagal memuat daftar episode.";
    }

    const totalPages = paginationData?.last_visible_page || 1;
    const basePath = `/anime/${animeId}/episodes`;

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnptMCAxMmMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnoiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjAyKSIvPjwvZz48L3N2Zz4=')] opacity-30"></div>
            
            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                
                {/* Back Button */}
                <Link
                    href={`/anime/${animeId}`}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 backdrop-blur-lg hover:bg-white/20 text-white font-semibold rounded-xl shadow-lg transition-all duration-300 hover:scale-105 mb-8 border border-white/20"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                    </svg>
                    Kembali ke Detail
                </Link>

                {/* Header with Anime Info */}
                <div className="bg-white/5 backdrop-blur-2xl rounded-3xl shadow-2xl p-6 lg:p-10 border border-white/10 mb-8">
                    <div className="flex flex-col md:flex-row gap-6 items-center md:items-start">
                        {animeImage && (
                            <div className="relative group flex-shrink-0">
                                <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl blur-lg opacity-50"></div>
                                <div className="relative overflow-hidden rounded-2xl border border-white/20">
                                    <Image 
                                        src={animeImage} 
                                        alt={animeTitle}
                                        width={128}
                                        height={180}
                                        className="object-cover"
                                        priority
                                    />
                                </div>
                            </div>
                        )}
                        <div className="flex-1 text-center md:text-left">
                            <h1 className="text-3xl lg:text-5xl font-bold text-white mb-3">
                                Daftar Episode
                            </h1>
                            <h2 className="text-xl lg:text-2xl font-semibold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-3">
                                {animeTitle}
                            </h2>
                            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
                                <div className="flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full backdrop-blur-sm border border-white/20">
                                    <svg className="w-5 h-5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                                    </svg>
                                    <span className="font-semibold text-white text-sm">Halaman {currentPage} / {totalPages}</span>
                                </div>
                                {episodesList.length > 0 && (
                                    <div className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full backdrop-blur-sm">
                                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.878v4.244a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                        <span className="font-bold text-white text-sm">{episodesList.length} Episode</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Error State */}
                {error && (
                    <div className="max-w-2xl mx-auto bg-red-500/10 backdrop-blur-xl border border-red-500/30 rounded-2xl p-6 shadow-xl mb-8">
                        <div className="flex items-start gap-4">
                            <div className="flex-shrink-0">
                                <svg className="w-8 h-8 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <div>
                                <p className="font-bold text-red-300 text-lg mb-1">Terjadi Kesalahan</p>
                                <p className="text-red-200">{error}</p>
                            </div>
                        </div>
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
                        <div className="grid gap-4">
                            {episodesList.map((episode) => {
                                const videoData = videoMap.get(episode.mal_id);
                                const primaryUrl = videoData?.url || episode.url || '#';
                                const isVideoLink = !!videoData?.url;

                                return (
                                    <Link 
                                        key={episode.mal_id}
                                        href={primaryUrl} 
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group block bg-white/5 backdrop-blur-sm hover:bg-white/10 rounded-2xl p-5 border border-white/10 hover:border-purple-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-purple-500/20 hover:scale-[1.01]"
                                    >
                                        <div className="flex items-start gap-4">
                                            {/* Episode Number Badge */}
                                            <div className="flex-shrink-0">
                                                <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center shadow-lg">
                                                    <span className="text-2xl font-bold text-white">{episode.mal_id}</span>
                                                </div>
                                            </div>

                                            {/* Episode Info */}
                                            <div className="flex-1 min-w-0">
                                                <div className="flex flex-wrap items-center gap-2 mb-2">
                                                    <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Episode {episode.mal_id}</span>
                                                    {episode.filler && (
                                                        <span className="px-2 py-1 text-xs font-bold rounded-full bg-yellow-500/20 text-yellow-300 border border-yellow-500/30">
                                                            Filler
                                                        </span>
                                                    )}
                                                    {episode.recap && (
                                                        <span className="px-2 py-1 text-xs font-bold rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30">
                                                            Recap
                                                        </span>
                                                    )}
                                                    {isVideoLink && (
                                                        <span className="px-2 py-1 text-xs font-bold rounded-full bg-green-500/20 text-green-300 border border-green-500/30 flex items-center gap-1">
                                                            <PlayCircle className="w-3 h-3" />
                                                            Video
                                                        </span>
                                                    )}
                                                </div>

                                                <h3 className="text-lg font-bold text-white mb-1 group-hover:text-purple-300 transition-colors">
                                                    {episode.title}
                                                </h3>

                                                {episode.title_japanese && (
                                                    <p className="text-sm text-gray-400 mb-2 truncate">
                                                        {episode.title_japanese}
                                                    </p>
                                                )}

                                                <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400">
                                                    <div className="flex items-center gap-1">
                                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                                        </svg>
                                                        <span>{new Date(episode.aired).toLocaleDateString('id-ID', { year: 'numeric', month: 'short', day: 'numeric' })}</span>
                                                    </div>

                                                    {episode.score !== null && (
                                                        <div className="flex items-center gap-1 text-yellow-400">
                                                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.538 1.118l-2.8-2.034a1 1 0 00-1.176 0l-2.8 2.034c-.783.57-1.838-.197-1.538-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.729c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                                            </svg>
                                                            <span className="font-bold">{episode.score.toFixed(2)}</span>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>

                                            {/* Arrow Icon */}
                                            <div className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                                </svg>
                                            </div>
                                        </div>
                                    </Link>
                                );
                            })}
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
                    <div className="text-center py-20 bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10">
                        <div className="w-20 h-20 bg-gradient-to-br from-purple-600 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-6 opacity-50">
                            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-2">
                            Tidak Ada Episode
                        </h3>
                        <p className="text-gray-400">
                            Daftar episode untuk anime ini tidak tersedia atau belum dimuat.
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}