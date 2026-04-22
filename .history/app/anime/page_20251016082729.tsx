// app/anime/page.tsx
"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

type Anime = {
  mal_id: number;
  title: string;
  images: { jpg: { image_url: string } };
  score: number;
};

export default function TopAnimePage() {
  const [animeList, setAnimeList] = useState<Anime[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // ⬅️ Mengambil data top anime dari Jikan API
    fetch("https://api.jikan.moe/v4/top/anime")
      .then((res) => res.json())
      .then((data) => {
        setAnimeList(data.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Gagal mengambil data Top Anime:", error);
        setLoading(false);
      });
  }, []);

  if (loading) return <p className="text-center mt-10">Memuat anime teratas...</p>;

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">Anime Teratas</h1>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
        {animeList.map((anime) => (
          <Link
            key={anime.mal_id}
            // Anda bisa membuat halaman detail anime jika diperlukan: href={`/anime/${anime.mal_id}`}
            href="#" 
            className="bg-white dark:bg-gray-800 rounded-lg shadow hover:shadow-xl transition overflow-hidden"
          >
            <img
              src={anime.images.jpg.image_url}
              alt={anime.title}
              className="w-full h-72 object-cover"
              // Catatan: Jika menggunakan <Image> Next.js, Anda perlu mengkonfigurasi domain anime di next.config.js juga.
            />
            <div className="p-3">
              <h2 className="font-semibold text-sm mb-2 truncate">{anime.title}</h2>
              <p className="text-xs text-gray-600 dark:text-gray-400">⭐ {anime.score ?? "N/A"}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}