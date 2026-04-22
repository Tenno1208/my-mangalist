// app/anime/page.tsx
import Link from "next/link";
import AnimeCard from "./AnimeCard";
import AnimeSearch from "./AnimeSearch"; // Impor komponen pencarian

// --- Bagian Server Component (Fetch Top Anime) ---

type Anime = {
    mal_id: number;
    title: string;
    images: { jpg: { image_url: string } };
    score: number;
};

async function getTopAnime(): Promise<Anime[]> {
    // ⬅️ Fetch Top Anime sebagai fallback/initial data
    const res = await fetch("https://api.jikan.moe/v4/top/anime?limit=20"); 
    if (!res.ok) throw new Error("Gagal mengambil data Top Anime.");
    
    const data = await res.json();
    return data.data;
}


// --- Komponen Utama ---

export default async function AnimePage() {
    let topAnimeList: Anime[] = [];
    let error: string | null = null;
    
    try {
        topAnimeList = await getTopAnime();
    } catch (e: any) {
        console.error(e);
        error = "Gagal memuat daftar anime teratas.";
    }

    return (
        <div>
            {/* 1. Komponen Pencarian (Client-side) */}
            <AnimeSearch />

            {/* 2. Judul dan Daftar Top Anime (Server-side, hanya ditampilkan jika tidak sedang mencari) */}
            <div className="mt-10 pt-8 border-t border-gray-200 dark:border-gray-600">
                <h1 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">Anime Teratas (Awal)</h1>

                {error && (
                    <div className="text-center p-5 bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-300 rounded-lg">
                        <p>{error}</p>
                    </div>
                )}
                
                {!error && topAnimeList.length > 0 && (
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
                        {topAnimeList.map((anime) => (
                            <AnimeCard key={anime.mal_id} anime={anime} />
                        ))}
                    </div>
                )}

                {!error && topAnimeList.length === 0 && (
                    <p className="text-center mt-10">Tidak ada anime teratas yang tersedia.</p>
                )}
            </div>
        </div>
    );
}