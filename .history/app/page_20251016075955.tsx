"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

type Manga = {
  mal_id: number;
  title: string;
  images: { jpg: { image_url: string } };
  score: number;
};

export default function Home() {
  const [mangaList, setMangaList] = useState<Manga[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://api.jikan.moe/v4/top/manga")
      .then((res) => res.json())
      .then((data) => {
        setMangaList(data.data);
        setLoading(false);
      });
  }, []);

  if (loading) return <p className="text-center mt-10">Loading manga...</p>;

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
      {mangaList.map((manga) => (
        <Link
          key={manga.mal_id}
          href={`/manga/${manga.mal_id}`} // 👉 klik ke halaman detail
          className="bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden"
        >
          <img
            src={manga.images.jpg.image_url}
            alt={manga.title}
            className="w-full h-72 object-cover"
          />
          <div className="p-3">
            <h2 className="font-semibold text-sm mb-2">{manga.title}</h2>
            <p className="text-xs text-gray-600">⭐ {manga.score ?? "N/A"}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}
