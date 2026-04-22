// app/anime/[id]/page.tsx
import Image from "next/image";
import Link from "next/link";

// --- TIPE DATA ---

type AnimeDetail = {
  mal_id: number;
  title: string;
  synopsis: string;
  episodes: number;
  status: string;
  aired: { string: string };
  duration: string;
  source: string;
  rank: number;
  popularity: number;
  score: number;
  rating: string;
  images: { jpg: { large_image_url: string } };
  genres: { name: string }[];
  studios: { name: string }[];
  trailer: { embed_url: string | null };
};

// --- FUNGSI FETCH DATA ---

async function getAnime(id: string): Promise<AnimeDetail> {
  // Menggunakan endpoint /full untuk mendapatkan data yang komprehensif
  const res = await fetch(`https://api.jikan.moe/v4/anime/${id}/full`);
  
  if (!res.ok) {
    // Jika tidak 200, lempar error agar ditangkap dan menampilkan pesan Not Found
    throw new Error(`Gagal mengambil data anime: Status ${res.status}`);
  }
  
  const data = await res.json();
  return data.data; 
}

// --- KOMPONEN UTAMA ---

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
        <div className="text-center p-10 bg-white dark:bg-gray-700 rounded-lg shadow-md">
            <h1 className="text-3xl font-bold mb-4 text-red-600 dark:text-red-400">404 - Anime Tidak Ditemukan</h1>
            <p className="text-lg text-gray-700 dark:text-gray-300">
                Anime dengan ID {params.id} tidak ada di database.
            </p>
            <Link href="/anime" className="text-blue-600 hover:underline inline-block mt-4">
              ← Kembali ke Daftar Anime
            </Link>
        </div>
    );
  }

  // Helper untuk menampilkan data dalam badge
  const InfoBadge = ({ label, value }: { label: string, value: string | number }) => (
    <div className="bg-gray-100 dark:bg-gray-600 p-3 rounded-lg text-center shadow-sm">
        <p className="text-xs font-semibold text-gray-500 dark:text-gray-300 uppercase">{label}</p>
        <p className="text-lg font-bold text-gray-900 dark:text-white mt-1">{value}</p>
    </div>
  );

  return (
    <div className="space-y-8">
      <Link
        href="/anime"
        className="text-blue-600 hover:underline inline-block mb-4 dark:text-blue-400"
      >
        ← Kembali ke Daftar Anime
      </Link>

      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl p-6 lg:p-10">
        <h1 className="text-4xl font-extrabold mb-1 text-gray-900 dark:text-white">{anime.title}</h1>
        <p className="text-lg text-red-600 dark:text-red-400 mb-6 font-semibold">
            Rank #{anime.rank ?? 'N/A'} | Popularity #{anime.popularity ?? 'N/A'}
        </p>

        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Bagian Kiri: Gambar & Trailer */}
          <div className="flex-shrink-0 w-full lg:w-1/3 space-y-4">
            <Image
              src={anime.images.jpg.large_image_url}
              alt={anime.title}
              width={400}
              height={560}
              className="w-full object-cover rounded-xl shadow-lg"
              priority
            />

            {/* Trailer (jika ada) */}
            {anime.trailer?.embed_url && (
                <div className="aspect-video bg-black rounded-lg overflow-hidden shadow-xl">
                    <iframe 
                        width="100%" 
                        height="100%" 
                        src={anime.trailer.embed_url.replace('autoplay=1', 'autoplay=0')} 
                        allowFullScreen
                        title={`Trailer: ${anime.title}`}
                    ></iframe>
                </div>
            )}
          </div>

          {/* Bagian Kanan: Detail & Sinopsis */}
          <div className="space-y-6 lg:w-2/3">
            
            {/* Box Info Penting */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <InfoBadge label="Skor" value={`⭐ ${anime.score ?? 'N/A'}`} />
                <InfoBadge label="Episode" value={anime.episodes ?? 'N/A'} />
                <InfoBadge label="Durasi" value={anime.duration ?? 'N/A'} />
                <InfoBadge label="Rating" value={anime.rating ?? 'N/A'} />
            </div>

            {/* Sinopsis */}
            <div>
              <h2 className="text-2xl font-bold border-b pb-1 mb-3 text-gray-900 dark:text-white">Sinopsis</h2>
              <p className="text-gray-700 dark:text-gray-300 whitespace-pre-line leading-relaxed">
                {anime.synopsis || "Sinopsis belum tersedia."}
              </p>
            </div>

            {/* Detail Teknis */}
            <div className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                <p><strong>Status:</strong> {anime.status}</p>
                <p><strong>Tayang:</strong> {anime.aired.string}</p>
                <p><strong>Sumber:</strong> {anime.source}</p>
                <p><strong>Studio:</strong> {anime.studios.map(s => s.name).join(', ') || 'N/A'}</p>
                <p>
                    <strong>Genre:</strong>{" "}
                    {anime.genres.map(g => (
                        <span key={g.name} className="inline-block bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-300 text-xs px-2 py-0.5 rounded-full mr-2">
                            {g.name}
                        </span>
                    ))}
                </p>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}