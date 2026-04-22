import Image from "next/image";
import Link from "next/link";

type AnimeDetail = {
mal_id: number;
title: string;
title_english?: string;
synopsis: string;
episodes: number;
status: string;
aired: { string: string };
duration: string;
source: string;
rank: number;
popularity: number;
score: number;
scored_by?: number;
rating: string;
images: { jpg: { large_image_url: string } };
genres: { name: string }[];
studios: { name: string }[];
trailer: { embed_url: string | null };
};

async function getAnime(id: string): Promise<AnimeDetail> {
    const res = await fetch(`https://api.jikan.moe/v4/anime/${id}/full`, {
    next: { revalidate: 3600 }
    });

    if (!res.ok) {
    throw new Error(`Gagal mengambil data anime: Status ${res.status}`);
    }

    const data = await res.json();
    return data.data;
    }

    export default async function AnimePage({
    params,
    }: {
    params: { id: string };
    }) {
    let anime: AnimeDetail;

    try {
    anime = await getAnime(params.id);
    } catch (e) {
    return (
    <div
        className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950">
        <div
            className="max-w-2xl w-full bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-10 shadow-2xl text-center">
            <div
                className="w-24 h-24 bg-gradient-to-br from-red-500 to-rose-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                        d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            </div>
            <h1 className="text-4xl font-bold mb-4 text-white">
                404 - Anime Tidak Ditemukan
            </h1>
            <p className="text-lg text-gray-300 mb-8">
                Anime dengan ID <span className="font-bold text-red-400">{params.id}</span> tidak ada di database.
            </p>
            <Link href="/anime"
                className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold rounded-xl shadow-lg transition-all duration-300 hover:scale-105">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Kembali ke Daftar Anime
            </Link>
        </div>
    </div>
    );
    }

    const InfoBadge = ({ label, value, icon }: { label: string, value: string | number, icon?: string }) => (
    <div
        className="bg-white/5 backdrop-blur-sm p-4 rounded-xl border border-white/10 hover:bg-white/10 transition-all duration-300">
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">{label}</p>
        <p className="text-xl font-bold text-white">
            {icon && <span className="mr-2">{icon}</span>}
            {value}
        </p>
    </div>
    );

    return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950">
        <div
            className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnptMCAxMmMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnoiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjAyKSIvPjwvZz48L3N2Zz4=')] opacity-30">
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <Link href="/anime"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 backdrop-blur-lg hover:bg-white/20 text-white font-semibold rounded-xl shadow-lg transition-all duration-300 hover:scale-105 mb-8 border border-white/20">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Kembali
            </Link>

            <div className="bg-white/5 backdrop-blur-2xl rounded-3xl shadow-2xl p-6 lg:p-10 border border-white/10">

                {/* Header Section */}
                <div className="mb-8">
                    <h1 className="text-4xl lg:text-6xl font-bold mb-3 text-white leading-tight">
                        {anime.title}
                    </h1>
                    {anime.title_english && anime.title_english !== anime.title && (
                    <p className="text-xl text-gray-300 mb-4 font-medium">
                        {anime.title_english}
                    </p>
                    )}
                    <div className="flex flex-wrap items-center gap-3">
                        <div
                            className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-amber-500 to-orange-600 rounded-full shadow-lg">
                            <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                                <path
                                    d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                            <span className="font-bold text-white text-sm">Rank #{anime.rank ?? 'N/A'}</span>
                        </div>
                        <div className="px-5 py-2.5 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-full shadow-lg">
                            <span className="font-bold text-white text-sm">🔥 Popularity #{anime.popularity ??
                                'N/A'}</span>
                        </div>
                    </div>
                </div>

                <div className="grid lg:grid-cols-3 gap-8">

                    {/* Left Column: Image & Actions */}
                    <div className="lg:col-span-1 space-y-6">
                        <div className="relative group">
                            <div
                                className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition duration-300">
                            </div>
                            <div className="relative overflow-hidden rounded-2xl border border-white/20">
                                <Image src={anime.images.jpg.large_image_url} alt={anime.title} width={400} height={560}
                                    className="w-full object-cover" priority />
                            </div>
                        </div>

                        {/* Episode Button */}
                        {anime.episodes > 0 && (
                        <Link href={`/anime/${anime.mal_id}/episodes`}
                            className="w-full flex items-center justify-center gap-3 px-6 py-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold rounded-xl shadow-lg transition-all duration-300 hover:scale-[1.02]">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.878v4.244a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        Lihat {anime.episodes} Episode
                        </Link>
                        )}

                        {/* Video Button */}
                        <Link href={`/anime/${anime.mal_id}/videos`}
                            className="w-full flex items-center justify-center gap-3 px-6 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-bold rounded-xl shadow-lg transition-all duration-300 hover:scale-[1.02]">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M4 6h8a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V8a2 2 0 012-2z" />
                        </svg>
                        Lihat Video & Trailer
                        </Link>

                        <Link href={`/anime/${anime.mal_id}/streaming`}
                            className="w-full flex items-center justify-center gap-3 px-6 py-4 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-bold rounded-xl shadow-lg transition-all duration-300 hover:scale-[1.02]">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.878v4.244a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        Lihat Situs Streaming
                        </Link>


                        {/* Trailer */}
                        {anime.trailer?.embed_url && (
                        <div className="relative group">
                            <div
                                className="absolute -inset-1 bg-gradient-to-r from-red-600 to-orange-600 rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition duration-300">
                            </div>
                            <div
                                className="relative aspect-video bg-black rounded-xl overflow-hidden border border-white/20">
                                <iframe width="100%" height="100%"
                                    src={anime.trailer.embed_url.replace('autoplay=1', 'autoplay=0' )} allowFullScreen
                                    title={`Trailer: ${anime.title}`} className="w-full h-full"></iframe>
                            </div>
                        </div>
                        )}

                        {/* Quick Stats Mobile */}
                        <div className="lg:hidden grid grid-cols-2 gap-4">
                            <InfoBadge label="Skor" value={anime.score ?? 'N/A' } icon="⭐" />
                            <InfoBadge label="Episode" value={anime.episodes ?? 'N/A' } icon="📺" />
                        </div>
                    </div>

                    {/* Right Column: Details */}
                    <div className="lg:col-span-2 space-y-6">

                        {/* Stats Grid - Desktop */}
                        <div className="hidden lg:grid grid-cols-2 md:grid-cols-4 gap-4">
                            <InfoBadge label="Skor" value={anime.score ?? 'N/A' } icon="⭐" />
                            <InfoBadge label="Episode" value={anime.episodes ?? 'N/A' } icon="📺" />
                            <InfoBadge label="Durasi" value={anime.duration ?? 'N/A' } icon="⏱️" />
                            <InfoBadge label="Status" value={anime.status ?? 'N/A' } icon="" />
                        </div>

                        {/* Genres */}
                        <div>
                            <h3 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
                                <span
                                    className="w-1 h-6 bg-gradient-to-b from-purple-500 to-pink-500 rounded-full"></span>
                                Genre
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {anime.genres.map((g) => (
                                <span key={g.name}
                                    className="px-4 py-2 bg-gradient-to-r from-purple-600/80 to-pink-600/80 backdrop-blur-sm hover:from-purple-600 hover:to-pink-600 text-white text-sm font-semibold rounded-full border border-white/20 transition-all duration-300 hover:scale-105">
                                    {g.name}
                                </span>
                                ))}
                            </div>
                        </div>

                        {/* Synopsis */}
                        <div className="bg-white/5 backdrop-blur-sm p-6 rounded-2xl border border-white/10">
                            <h2 className="text-2xl font-bold mb-4 flex items-center gap-3 text-white">
                                <span
                                    className="w-1 h-8 bg-gradient-to-b from-purple-500 to-pink-500 rounded-full"></span>
                                Sinopsis
                            </h2>
                            <p className="text-gray-300 whitespace-pre-line leading-relaxed">
                                {anime.synopsis || "Sinopsis belum tersedia."}
                            </p>
                        </div>

                        {/* Info Cards */}
                        <div className="grid md:grid-cols-2 gap-4">
                            <div className="bg-white/5 backdrop-blur-sm p-6 rounded-2xl border border-white/10">
                                <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-white">
                                    <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor"
                                        viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                            d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    Informasi
                                </h3>
                                <div className="space-y-3 text-sm">
                                    <div className="flex justify-between">
                                        <span className="font-semibold text-gray-400">Status:</span>
                                        <span className="font-bold text-white">{anime.status}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="font-semibold text-gray-400">Tayang:</span>
                                        <span className="font-bold text-white">{anime.aired.string}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="font-semibold text-gray-400">Sumber:</span>
                                        <span className="font-bold text-white">{anime.source}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="font-semibold text-gray-400">Rating:</span>
                                        <span className="font-bold text-white">{anime.rating}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white/5 backdrop-blur-sm p-6 rounded-2xl border border-white/10">
                                <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-white">
                                    <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor"
                                        viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                            d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                    </svg>
                                    Produksi
                                </h3>
                                <div className="space-y-3 text-sm">
                                    <div>
                                        <span className="font-semibold text-gray-400 block mb-2">Studio:</span>
                                        <div className="flex flex-wrap gap-2">
                                            {anime.studios.length > 0 ? (
                                            anime.studios.map(s => (
                                            <span key={s.name}
                                                className="px-3 py-1.5 bg-purple-600/80 backdrop-blur-sm text-white rounded-full font-semibold text-xs border border-white/20">
                                                {s.name}
                                            </span>
                                            ))
                                            ) : (
                                            <span className="text-gray-400">N/A</span>
                                            )}
                                        </div>
                                    </div>
                                    {anime.scored_by && (
                                    <div className="flex justify-between pt-3 border-t border-white/10">
                                        <span className="font-semibold text-gray-400">Scored by:</span>
                                        <span className="font-bold text-white">{anime.scored_by.toLocaleString()}
                                            users</span>
                                    </div>
                                    )}
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    </div>
    );
    }
