// app/manga/[id]/page.tsx
import Image from "next/image";
import Link from "next/link";

// 1. Tipe Data untuk Detail Manga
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

// 2. Fungsi Fetch Data dengan Penanganan Error (404)
async function getManga(id: string): Promise<MangaDetail | null> {
  const res = await fetch(`https://api.jikan.moe/v4/manga/${id}`);
  
  // Jika respons TIDAK OK (misalnya status 404, 500), kembalikan null
  if (!res.ok) {
    console.error(`Gagal mengambil data manga untuk ID ${id}: Status ${res.status}`);
    // Next.js akan menggunakan ini untuk menampilkan pesan "Manga Tidak Ditemukan"
    return null; 
  }
  
  const data = await res.json();
  return data.data; // Jikan API v4 membungkus data di properti 'data'
}

// 3. Komponen Halaman Detail Manga
export default async function MangaPage({
  params,
}: {
  params: { id: string };
}) {
  const manga = await getManga(params.id);

  // ⬅️ TANGANI KASUS MANGA TIDAK DITEMUKAN (null)
  if (!manga) {
    return (
      <div className="text-center p-10 bg-white rounded-lg shadow">
        <h1 className="text-3xl font-bold mb-4 text-red-600">404 - Manga Tidak Ditemukan</h1>
        <p className="text-lg">
          ID Manga **{params.id}** tidak valid atau tidak ada di database Jikan.
        </p>
        <Link 
          href="/" 
          className="text-blue-600 hover:underline inline-block mt-4"
        >
          ← Kembali ke Daftar Manga
        </Link>
      </div>
    );
  }

  // 4. Tampilan Detail Manga (Jika data ditemukan)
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