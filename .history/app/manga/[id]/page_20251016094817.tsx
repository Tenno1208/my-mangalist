// app/manga/[id]/page.tsx
import Image from "next/image";
import Link from "next/link";

// ⬅️ Definisikan PLACEHOLDER_IMAGE di sini atau impor dari file util
const PLACEHOLDER_IMAGE = "https://cdn.myanimelist.net/img/sp/icon/apple-touch-icon-256.png"; 

// --- TIPE DATA ---
type MangaDetail = {
    mal_id: number;
    title: string;
    title_english: string;
    synopsis: string;
    // PENTING: Jika properti images bisa undefined/null, tandai di sini
    images: { jpg: { large_image_url: string } } | undefined | null; 
    chapters: number;
    volumes: number;
    score: number;
    scored_by: number;
    rank: number;
    popularity: number;
    status: string;
    published: { string: string };
    authors: { name: string }[];
    genres: { name: string }[];
    themes: { name: string }[];
    demographics: { name: string }[];
};

// --- FUNGSI FETCH DATA ---

async function getManga(id: string): Promise<MangaDetail> {
    const res = await fetch(`https://api.jikan.moe/v4/manga/${id}/full`);
    
    // ⬅️ KOREKSI 1: Lempar Error jika fetch gagal (misal 404 atau ID undefined)
    if (!res.ok) {
        throw new Error(`Gagal mengambil data manga untuk ID: ${id}`);
    }
    
    const data = await res.json();
    return data.data;
}

// --- KOMPONEN UTAMA ---

export default async function MangaPage({
    params,
}: {
    params: { id: string };
}) {
    let manga: MangaDetail;
    
    // Tangkap error dari getManga
    try {
        manga = await getManga(params.id);
    } catch (e) {
        // Ini akan dieksekusi jika ID tidak valid atau fetch gagal
        return (
            <div className="text-center p-16 bg-white dark:bg-gray-800 rounded-2xl shadow-xl max-w-lg mx-auto mt-20">
                <h1 className="text-3xl font-bold mb-4 text-red-600">404 - Manga Tidak Ditemukan</h1>
                <p className="text-gray-600 dark:text-gray-300">
                    Manga dengan ID "{params.id}" tidak ditemukan atau terjadi kesalahan server.
                </p>
                <Link href="/manga" className="mt-4 inline-block text-blue-600 hover:underline">
                    ← Kembali ke Library
                </Link>
            </div>
        );
    }

    // Tentukan URL gambar utama dengan pengecekan aman
    const primaryImageUrl = manga.images?.jpg?.large_image_url || PLACEHOLDER_IMAGE;

    const statBadgeClass = "bg-gradient-to-br from-purple-500/10 to-pink-500/10 backdrop-blur-sm rounded-xl p-4 border border-purple-500/20";
    const tagBadgeClass = "bg-purple-500/20 text-purple-200 px-3 py-1 rounded-full text-sm border border-purple-500/30";

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
            {/* Header */}
            <header className="backdrop-blur-md bg-black/30 border-b border-purple-500/20 sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                    <Link 
                        href="/manga"
                        className="inline-flex items-center gap-2 text-purple-300 hover:text-purple-100 transition-colors"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                        Back to Library
                    </Link>
                </div>
            </header>

            {/* Hero Section with Background */}
            <div className="relative overflow-hidden">
                <div className="absolute inset-0 opacity-20">
                    <Image
                        // ⬅️ KOREKSI 2: Pengecekan aman pada src gambar latar belakang
                        src={primaryImageUrl}
                        alt={manga.title || "Gambar Latar Belakang"}
                        fill
                        className="object-cover blur-3xl scale-110"
                    />
                </div>
                
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                    <div className="flex flex-col lg:flex-row gap-8">
                        {/* Cover Image */}
                        <div className="flex-shrink-0">
                            <div className="relative group">
                                <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity"></div>
                                <div className="relative rounded-2xl overflow-hidden border-4 border-purple-500/30 shadow-2xl">
                                    <Image
                                        // Gunakan URL aman untuk gambar utama
                                        src={primaryImageUrl} 
                                        alt={manga.title}
                                        width={300}
                                        height={450}
                                        className="rounded-xl"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Info Section */}
                        <div className="flex-1 space-y-6">
                            {/* Title & Badges */}
                            <div>
                                <div className="flex flex-wrap gap-3 mb-4">
                                    <span className="bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-bold px-4 py-1 rounded-full text-sm">
                                        #{manga.rank} Rank
                                    </span>
                                    <span className="bg-purple-500/20 backdrop-blur-sm text-purple-300 px-4 py-1 rounded-full text-sm border border-purple-500/30">
                                        {manga.status}
                                    </span>
                                    <span className="bg-pink-500/20 backdrop-blur-sm text-pink-300 px-4 py-1 rounded-full text-sm border border-pink-500/30">
                                        #{manga.popularity} Popularity
                                    </span>
                                </div>

                                <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600 mb-2">
                                    {manga.title}
                                </h1>
                                {manga.title_english && manga.title_english !== manga.title && (
                                    <p className="text-purple-300 text-xl">{manga.title_english}</p>
                                )}
                            </div>

                            {/* Stats Grid */}
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                <div className={statBadgeClass}>
                                    <div className="flex items-center gap-2 mb-1">
                                        <svg className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 20 20">
                                            <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
                                        </svg>
                                        <span className="text-2xl font-bold text-white">{manga.score ?? "N/A"}</span>
                                    </div>
                                    <p className="text-purple-300 text-xs">{manga.scored_by?.toLocaleString()} users</p>
                                </div>

                                <div className={statBadgeClass}>
                                    <p className="text-2xl font-bold text-white">{manga.chapters ?? "?"}</p>
                                    <p className="text-purple-300 text-xs">Chapters</p>
                                </div>

                                <div className={statBadgeClass}>
                                    <p className="text-2xl font-bold text-white">{manga.volumes ?? "?"}</p>
                                    <p className="text-purple-300 text-xs">Volumes</p>
                                </div>

                                <div className={statBadgeClass}>
                                    <p className="text-2xl font-bold text-white">{manga.status}</p>
                                    <p className="text-purple-300 text-xs">Status</p>
                                </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex flex-wrap gap-3">
                                <button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold px-8 py-3 rounded-full hover:from-purple-500 hover:to-pink-500 transition-all shadow-lg hover:shadow-purple-500/50">
                                    Add to Library
                                </button>
                                <button className="bg-white/10 backdrop-blur-sm text-white font-semibold px-8 py-3 rounded-full border border-purple-500/30 hover:bg-white/20 transition-all">
                                    Share
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Content Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
                {/* Synopsis */}
                <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 backdrop-blur-sm rounded-2xl p-8 border border-purple-500/20">
                    <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                        <span className="w-1 h-8 bg-gradient-to-b from-purple-500 to-pink-500 rounded-full"></span>
                        Synopsis
                    </h2>
                    <p className="text-purple-100 leading-relaxed text-lg">{manga.synopsis}</p>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                    {/* Information */}
                    <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 backdrop-blur-sm rounded-2xl p-8 border border-purple-500/20">
                        <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                            <span className="w-1 h-8 bg-gradient-to-b from-purple-500 to-pink-500 rounded-full"></span>
                            Information
                        </h2>
                        
                        <div className="space-y-4">
                            {manga.authors && manga.authors.length > 0 && (
                                <div>
                                    <p className="text-purple-400 text-sm font-semibold mb-2">Authors</p>
                                    <div className="flex flex-wrap gap-2">
                                        {manga.authors.map((author, idx) => (
                                            <span 
                                                key={idx}
                                                className={tagBadgeClass}
                                            >
                                                {author.name}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {manga.published && (
                                <div>
                                    <p className="text-purple-400 text-sm font-semibold mb-2">Published</p>
                                    <p className="text-white">{manga.published.string}</p>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Genres & Tags */}
                    <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 backdrop-blur-sm rounded-2xl p-8 border border-purple-500/20">
                        <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                            <span className="w-1 h-8 bg-gradient-to-b from-purple-500 to-pink-500 rounded-full"></span>
                            Genres & Tags
                        </h2>
                        
                        <div className="space-y-4">
                            {manga.genres && manga.genres.length > 0 && (
                                <div>
                                    <p className="text-purple-400 text-sm font-semibold mb-2">Genres</p>
                                    <div className="flex flex-wrap gap-2">
                                        {manga.genres.map((genre, idx) => (
                                            <span 
                                                key={idx}
                                                className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-2 rounded-full text-sm font-medium shadow-lg"
                                            >
                                                {genre.name}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {manga.themes && manga.themes.length > 0 && (
                                <div>
                                    <p className="text-purple-400 text-sm font-semibold mb-2">Themes</p>
                                    <div className="flex flex-wrap gap-2">
                                        {manga.themes.map((theme, idx) => (
                                            <span 
                                                key={idx}
                                                className={tagBadgeClass}
                                            >
                                                {theme.name}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {manga.demographics && manga.demographics.length > 0 && (
                                <div>
                                    <p className="text-purple-400 text-sm font-semibold mb-2">Demographics</p>
                                    <div className="flex flex-wrap gap-2">
                                        {manga.demographics.map((demo, idx) => (
                                            <span 
                                                key={idx}
                                                className="bg-blue-500/20 text-blue-200 px-3 py-1 rounded-full text-sm border border-blue-500/30"
                                            >
                                                {demo.name}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer */}
            <footer className="mt-20 py-8 border-t border-purple-500/20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <p className="text-purple-300">Powered by Jikan API</p>
                </div>
            </footer>
        </div>
    );
}