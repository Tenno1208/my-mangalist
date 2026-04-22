import Image from "next/image";
import Link from "next/link";

type MangaDetail = {
  mal_id: number;
  title: string;
  synopsis: string;
  images: { jpg: { large_image_url: string } };
  chapters: number;
  volumes: number;
  score: number;
  authors: { name: string }[];
  genres: { name: string }[];
};

async function getManga(id: string): Promise<MangaDetail> {
  const res = await fetch(`https://api.jikan.moe/v4/manga/${id}/full`);
  const data = await res.json();
  return data.data;
}

export default async function MangaPage({
  params,
}: {
  params: { id: string };
}) {
  const manga = await getManga(params.id);

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <Link
        href="/"
        className="text-blue-600 hover:underline inline-block mb-4"
      >
        ← Kembali
      </Link>

      <div className="flex flex-col md:flex-row gap-6">
        <Image
          src={manga.images.jpg.large_image_url}
          alt={manga.title}
          width={250}
          height={350}
          className="rounded-lg object-cover"
        />
        <div>
          <h1 className="text-2xl font-bold mb-2">{manga.title}</h1>
          <p className="text-gray-700 mb-4 whitespace-pre-line">
            {manga.synopsis}
          </p>

          <div className="space-y-1 text-sm">
            <p><strong>Chapters:</strong> {manga.chapters ?? "?"}</p>
            <p><strong>Volumes:</strong> {manga.volumes ?? "?"}</p>
            <p><strong>Score:</strong> ⭐ {manga.score ?? "N/A"}</p>
            <p>
              <strong>Authors:</strong>{" "}
              {manga.authors.map((a) => a.name).join(", ")}
            </p>
            <p>
              <strong>Genres:</strong>{" "}
              {manga.genres.map((g) => g.name).join(", ")}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
