// app/anime/AnimeCard.tsx
import Link from "next/link";

type Anime = {
  mal_id: number;
  title: string;
  images: { jpg: { image_url: string } };
  score: number;
};

export default function AnimeCard({ anime }: { anime: Anime }) {
  return (
    <Link
      key={anime.mal_id}
      href={`/anime/${anime.mal_id}`}
      className="bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-2xl transition duration-300 overflow-hidden group"
    >
      <img
        src={anime.images.jpg.image_url}
        alt={anime.title}
        className="w-full h-72 object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="p-3">
        <h2 className="font-semibold text-sm mb-2 truncate text-gray-900 dark:text-white">{anime.title}</h2>
        <p className="text-xs text-gray-600 dark:text-gray-400">⭐ {anime.score ?? "N/A"}</p>
      </div>
    </Link>
  );
}