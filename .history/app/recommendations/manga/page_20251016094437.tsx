// app/recommendations/manga/page.tsx
import Link from "next/link";
import Image from "next/image";

// URL placeholder/fallback jika gambar tidak ada
const PLACEHOLDER_IMAGE = "https://cdn.myanimelist.net/img/sp/icon/apple-touch-icon-256.png"; 

// --- TIPE DATA ---

type RecommendationItem = {
    mal_id: number;
    url: string;
    images: { jpg: { image_url: string } };
    title: string;
};

type Recommendation = {
    entry: RecommendationItem;
    content: string; 
    user: {
        username: string;
        url: string;
    };
    mal_id: number;
};

// --- FUNGSI FETCH DATA ---

async function getMangaRecommendations(): Promise<Recommendation[]> {
    const res = await fetch("https://api.jikan.moe/v4/recommendations/manga");
    
    if (!res.ok) {
        throw new Error(`Gagal mengambil data Manga Recommendations: Status ${res.status}`);
    }
    
    const data = await res.json();
    return data.data; 
}

// --- KOMPONEN UTAMA ---

export default async function MangaRecommendationsPage() {
    let recommendations: Recommendation[] = [];
    let error: string | null = null;
    
    try {
        recommendations = await getMangaRecommendations();
    } catch (e: any) {
        console.error(e);
        error = "Gagal memuat daftar rekomendasi manga.";
    }

    if (error) {
        return (
            <div className="text-center p-10 bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-300 rounded-lg shadow-md">
                <p className="text-xl font-medium">{error}</p>
            </div>
        );
    }

    if (recommendations.length === 0) {
        return (
            <div className="text-center mt-10">
                <p className="text-lg">Tidak ada rekomendasi manga baru yang tersedia.</p>
            </div>
        );
    }

    return (
        <div>
            <h1 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white">
                Rekomendasi Manga Terbaru
            </h1>
            
            <div className="space-y-6">
                {recommendations.map((rec, index) => {
                    // ⬅️ Perbaikan: Skip entri jika ID entri hilang (mencegah /manga/undefined)
                    if (!rec.entry || !rec.entry.mal_id) return null; 
                    
                    return (
                        <div 
                            // ⬅️ Perbaikan: Menggunakan kunci gabungan yang unik
                            key={`${rec.mal_id}-${index}`} 
                            className="p-5 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700 hover:shadow-xl transition flex flex-col md:flex-row gap-4"
                        >
                            {/* Entry Manga yang Direkomendasikan */}
                            <Link 
                                href={`/manga/${rec.entry.mal_id}`} 
                                className="flex-shrink-0 w-full md:w-40 group block"
                            >
                                <Image
                                    // ⬅️ Perbaikan: Optional chaining pada src
                                    src={rec.entry.images?.jpg?.image_url || PLACEHOLDER_IMAGE}
                                    // ⬅️ Perbaikan: Fallback pada alt
                                    alt={rec.entry.title || "Gambar Manga"} 
                                    width={160}
                                    height={220}
                                    className="w-full h-auto object-cover rounded-lg shadow-md transition-transform duration-300 group-hover:scale-105"
                                />
                            </Link>

                            {/* Detail Rekomendasi */}
                            <div className="flex-grow">
                                <Link href={`/manga/${rec.entry.mal_id}`}>
                                    <h2 className="text-xl font-bold text-red-600 dark:text-red-400 hover:underline">
                                        {rec.entry.title}
                                    </h2>
                                </Link>
                                
                                <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
                                    Direkomendasikan oleh: <Link href={rec.user.url} target="_blank" className="font-semibold hover:underline">{rec.user.username}</Link>
                                </p>

                                <p className="text-gray-700 dark:text-gray-300 whitespace-pre-line border-l-4 border-gray-200 dark:border-gray-600 pl-3">
                                    {rec.content}
                                </p>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}