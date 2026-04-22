import Image from "next/image";
import Link from "next/link";

// --- TIPE DATA ---

type AnimeDetail = {
  mal_id: number;
  title: string;
  title_english?: string;
  synopsis: string;
  episodes: number;
  status: string;
  aired: { string: string };
  duration: string;
  source: string;
  rank: number;
  popularity: number;
  score: number;
  scored_by?: number;
  rating: string;
  images: { jpg: { large_image_url: string } };
  genres: { name: string }[];
  studios: { name: string }[];
  trailer: { embed_url: string | null };
};

// --- FUNGSI FETCH DATA ---

async function getAnime(id: string): Promise<AnimeDetail> {
  const res = await fetch(`https://api.jikan.moe/v4/anime/${id}/full`, {
    next: { revalidate: 3600 } // Cache for 1 hour
  });
  
  if (!res.ok) {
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
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="max-w-2xl w-full bg-gradient-to-br from-red-50 to-orange-50 dark:from-red-900/30 dark:to-orange-900/30 border-2 border-red-300 dark:border-red-700 rounded-3xl p-10 shadow-2xl text-center">
          <div className="w-24 h-24 bg-gradient-to-br from-red-500 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
            <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h1 className="text-4xl font-extrabold mb-4 bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent">
            404 - Anime Tidak Ditemukan
          </h1>
          <p className="text-lg text-gray-700 dark:text-gray-300 mb-8">
            Anime dengan ID <span className="font-bold text-red-600 dark:text-red-400">{params.id}</span> tidak ada di database.
          </p>
          <Link 
            href="/anime" 
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-700 hover:to-orange-700 text-white font-bold rounded-2xl shadow-lg transition transform hover:scale-105"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Kembali ke Daftar Anime
          </Link>
        </div>
      </div>
    );
  }

  // Helper untuk menampilkan data dalam badge
  const InfoBadge = ({ label, value, icon }: { label: string, value: string | number, icon?: string }) => (
    <div className="group bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 p-5 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-200 dark:border-gray-700">
      <p className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">{label}</p>
      <p className="text-2xl font-extrabold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
        {icon && <span className="mr-2">{icon}</span>}
        {value}
      </p>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-black">
      {/* Hero Background with Blur Effect */}
      <div className="relative overflow-hidden">
        <div 
          className="absolute inset-0 opacity-20 blur-3xl"
          style={{
            backgroundImage: `url(${anime.images.jpg.large_image_url})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/50 to-white dark:via-gray-900/80 dark:to-gray-900" />
        
        {/* Content Container */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Back Button */}
          <Link
            href="/anime"
            className="inline-flex items-center gap-2 px-6 py-3 bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg hover:bg-white dark:hover:bg-gray-800 text-gray-900 dark:text-white font-semibold rounded-2xl shadow-lg transition transform hover:scale-105 mb-8 border border-gray-200 dark:border-gray-700"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Kembali
          </Link>

          <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl rounded-3xl shadow-2xl p-6 lg:p-10 border border-gray-200 dark:border-gray-700">
            {/* Title Section */}
            <div className="mb-8">
              <h1 className="text-4xl lg:text-5xl font-extrabold mb-3 bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 bg-clip-text text-transparent leading-tight">
                {anime.title}
              </h1>
              {anime.title_english && anime.title_english !== anime.title && (
                <p className="text-xl text-gray-600 dark:text-gray-400 mb-4 font-medium">
                  {anime.title_english}
                </p>
              )}
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full shadow-lg">
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  <span className="font-bold text-white">Rank #{anime.rank ?? 'N/A'}</span>
                </div>
                <div className="px-4 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full shadow-lg">
                  <span className="font-bold text-white">🔥 Popularity #{anime.popularity ?? 'N/A'}</span>
                </div>
              </div>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              
              {/* Bagian Kiri: Gambar & Trailer */}
              <div className="lg:col-span-1 space-y-6">
                <div className="relative group">
                  <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-pink-600 rounded-3xl blur opacity-25 group-hover:opacity-50 transition duration-300"></div>
                  <div className="relative">
                    <Image
                      src={anime.images.jpg.large_image_url}
                      alt={anime.title}
                      width={400}
                      height={560}
                      className="w-full object-cover rounded-2xl shadow-2xl"
                      priority
                    />
                  </div>
                </div>

                {/* Trailer */}
                {anime.trailer?.embed_url && (
                  <div className="relative group">
                    <div className="absolute -inset-1 bg-gradient-to-r from-red-600 to-orange-600 rounded-3xl blur opacity-25 group-hover:opacity-50 transition duration-300"></div>
                    <div className="relative aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl">
                      <iframe 
                        width="100%" 
                        height="100%" 
                        src={anime.trailer.embed_url.replace('autoplay=1', 'autoplay=0')} 
                        allowFullScreen
                        title={`Trailer: ${anime.title}`}
                        className="w-full h-full"
                      ></iframe>
                    </div>
                  </div>
                )}

                {/* Quick Stats Mobile */}
                <div className="lg:hidden grid grid-cols-2 gap-4">
                  <InfoBadge label="Skor" value={anime.score ?? 'N/A'} icon="⭐" />
                  <InfoBadge label="Episode" value={anime.episodes ?? 'N/A'} icon="📺" />
                </div>
              </div>

              {/* Bagian Kanan: Detail & Sinopsis */}
              <div className="lg:col-span-2 space-y-8">
                
                {/* Box Info Penting - Desktop */}
                <div className="hidden lg:grid grid-cols-2 md:grid-cols-4 gap-4">
                  <InfoBadge label="Skor" value={anime.score ?? 'N/A'} icon="⭐" />
                  <InfoBadge label="Episode" value={anime.episodes ?? 'N/A'} icon="📺" />
                  <InfoBadge label="Durasi" value={anime.duration ?? 'N/A'} icon="⏱️" />
                  <InfoBadge label="Status" value={anime.status ?? 'N/A'} icon="📊" />
                </div>

                {/* Genre Tags */}
                <div>
                  <h3 className="text-lg font-bold text-gray-700 dark:text-gray-300 mb-3 flex items-center gap-2">
                    <span className="w-1 h-6 bg-gradient-to-b from-purple-600 to-pink-600 rounded-full"></span>
                    Genre
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {anime.genres.map((g, idx) => (
                      <span 
                        key={g.name} 
                        style={{ animationDelay: `${idx * 50}ms` }}
                        className="animate-fade-in inline-flex items-center px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white text-sm font-bold rounded-full shadow-lg transition transform hover:scale-105 cursor-pointer"
                      >
                        {g.name}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Sinopsis */}
                <div className="bg-gradient-to-br from-gray-50 to-white dark:from-gray-800 dark:to-gray-900 p-6 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-lg">
                  <h2 className="text-2xl font-bold mb-4 flex items-center gap-3 text-gray-900 dark:text-white">
                    <span className="w-1 h-8 bg-gradient-to-b from-purple-600 to-pink-600 rounded-full"></span>
                    Sinopsis
                  </h2>
                  <p className="text-gray-700 dark:text-gray-300 whitespace-pre-line leading-relaxed text-justify">
                    {anime.synopsis || "Sinopsis belum tersedia."}
                  </p>
                </div>

                {/* Detail Teknis */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 p-6 rounded-2xl border border-blue-200 dark:border-blue-800 shadow-lg">
                    <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-gray-900 dark:text-white">
                      <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      Informasi
                    </h3>
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between">
                        <span className="font-semibold text-gray-600 dark:text-gray-400">Status:</span>
                        <span className="font-bold text-gray-900 dark:text-white">{anime.status}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="font-semibold text-gray-600 dark:text-gray-400">Tayang:</span>
                        <span className="font-bold text-gray-900 dark:text-white">{anime.aired.string}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="font-semibold text-gray-600 dark:text-gray-400">Sumber:</span>
                        <span className="font-bold text-gray-900 dark:text-white">{anime.source}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="font-semibold text-gray-600 dark:text-gray-400">Rating:</span>
                        <span className="font-bold text-gray-900 dark:text-white">{anime.rating}</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 p-6 rounded-2xl border border-purple-200 dark:border-purple-800 shadow-lg">
                    <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-gray-900 dark:text-white">
                      <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                      </svg>
                      Produksi
                    </h3>
                    <div className="space-y-3 text-sm">
                      <div>
                        <span className="font-semibold text-gray-600 dark:text-gray-400 block mb-2">Studio:</span>
                        <div className="flex flex-wrap gap-2">
                          {anime.studios.length > 0 ? (
                            anime.studios.map(s => (
                              <span key={s.name} className="px-3 py-1 bg-purple-600 text-white rounded-full font-bold text-xs">
                                {s.name}
                              </span>
                            ))
                          ) : (
                            <span className="text-gray-500 dark:text-gray-400">N/A</span>
                          )}
                        </div>
                      </div>
                      {anime.scored_by && (
                        <div className="flex justify-between pt-3 border-t border-purple-200 dark:border-purple-700">
                          <span className="font-semibold text-gray-600 dark:text-gray-400">Scored by:</span>
                          <span className="font-bold text-gray-900 dark:text-white">{anime.scored_by.toLocaleString()} users</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.5s ease-out forwards;
          opacity: 0;
        }
      `}</style>
    </div>
  );
}