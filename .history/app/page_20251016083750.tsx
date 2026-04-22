// app/page.tsx
import Link from "next/link";
import Image from "next/image"; // Penting untuk optimasi gambar

// 1. Definisikan Tipe Data
type Manga = {
  mal_id: number;
  title: string;
  images: { jpg: { image_url: string } };
  score: number;
};

// 2. Fungsi Fetch Data (Server-Side)
async function getTopManga(): Promise<Manga[]> {
  // Fetch data top manga. Next.js secara default akan melakukan cache pada Server Components.
  const res = await fetch("https://api.jikan.moe/v4/top/manga");
  
  if (!res.ok) {
    throw new Error(`Failed to fetch manga data: Status ${res.status}`);
  }
  
  const data = await res.json();
  return data.data; // Data manga ada di properti 'data'
}

// 3. Komponen Halaman Utama (Server Component)
export default async function HomePage() {
  let mangaList: Manga[] = [];
  let error: string | null = null;
  
  try {
    mangaList = await getTopManga();
  } catch (e: any) {
    // Tangani kegagalan fetch
    console.error(e);
    error = "Gagal memuat daftar manga teratas. Silakan coba refresh.";
  }

  // Tampilkan pesan error jika fetch gagal
  if (error) {
    return (
      <div className="text-center p-10 bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-300 rounded-lg shadow-md">
        <p className="text-xl font-medium">{error}</p>
      </div>
    );
  }

  // Tampilkan pesan jika tidak ada data
  if (mangaList.length === 0) {
    return (
      <div className="text-center mt-10">
        <p className="text-lg">Tidak ada manga teratas yang tersedia saat ini.</p>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">
        Manga Teratas
      </h1>
      
      {/* Grid untuk menampilkan daftar manga */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {mangaList.map((manga) => (
          <Link
            key={manga.mal_id}
            href={`/manga/${manga.mal_id}`} // Link ke halaman detail manga yang sudah Anda buat
            className="bg-white dark:bg-gray-800 rounded-lg shadow-lg hover:shadow-2xl transition duration-300 overflow-hidden group"
          >
            {/* Menggunakan komponen Image Next.js */}
            <Image
              src={manga.images.jpg.image_url}
              alt={manga.title}
              width={250}
              height={350}
              className="w-full h-72 object-cover transition-transform duration-500 group-hover:scale-105"
              // Catatan: Pastikan hostname 'cdn.myanimelist.net' sudah dikonfigurasi di next.config.js
            />
            <div className="p-3">
              <h2 className="font-semibold text-sm mb-2 truncate text-gray-900 dark:text-white">{manga.title}</h2>
              <p className="text-xs text-gray-600 dark:text-gray-400">⭐ {manga.score ?? "N/A"}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}