// app/anime/[id]/streaming/page.tsx

import Link from "next/link";
import Image from "next/image";

type StreamingSite = {
  name: string;
  url: string;
};

type AnimeBasicInfo = {
  title: string;
  title_english?: string;
  images: {
    jpg: {
      large_image_url: string;
    };
  };
};

async function getStreamingData(id: string) {
  const streamingUrl = `https://api.jikan.moe/v4/anime/${id}/streaming`;
  const animeUrl = `https://api.jikan.moe/v4/anime/${id}`;

  const [streamingRes, animeRes] = await Promise.all([
    fetch(streamingUrl, { next: { revalidate: 3600 } }),
    fetch(animeUrl, { next: { revalidate: 3600 } })
  ]);

  if (!streamingRes.ok) {
    throw new Error("Gagal mengambil data streaming.");
  }

  const streamingData = await streamingRes.json();
  
  let animeInfo: AnimeBasicInfo | null = null;
  if (animeRes.ok) {
    const animeData = await animeRes.json();
    animeInfo = animeData.data;
  }

  return {
    sites: streamingData.data || [],
    animeInfo
  };
}

// Platform logo mapping with actual logos from CDN
const platformLogos: Record<string, string> = {
  'Crunchyroll': 'https://cdn.worldvectorlogo.com/logos/crunchyroll-1.svg',
  'Funimation': 'https://upload.wikimedia.org/wikipedia/commons/4/43/Funimation_2016.svg',
  'Netflix': 'https://cdn.worldvectorlogo.com/logos/netflix-3.svg',
  'Hulu': 'https://cdn.worldvectorlogo.com/logos/hulu-2.svg',
  'Amazon Prime Video': 'https://cdn.worldvectorlogo.com/logos/amazon-prime-video-1.svg',
  'Disney Plus': 'https://cdn.worldvectorlogo.com/logos/disney.svg',
  'VRV': 'https://static.vrv.co/vrv-web/assets/vrv-logo.png',
  'HIDIVE': 'https://www.hidive.com/favicon-96x96.png',
  'YouTube': 'https://cdn.worldvectorlogo.com/logos/youtube-icon-2.svg',
  'Bilibili': 'https://www.bilibili.com/favicon.ico',
};

const getPlatformLogo = (name: string): string | null => {
  for (const [key, logo] of Object.entries(platformLogos)) {
    if (name.toLowerCase().includes(key.toLowerCase())) {
      return logo;
    }
  }
  return null;
};

export default async function StreamingPage({ 
  params 
}: { 
  params: { id: string } 
}) {
  const animeId = params.id;
  let streamingSites: StreamingSite[] = [];
  let animeInfo: AnimeBasicInfo | null = null;
  let error: string | null = null;

  try {
    const data = await getStreamingData(animeId);
    streamingSites = data.sites;
    animeInfo = data.animeInfo;
  } catch (e: any) {
    error = e.message;
  }

  const animeTitle = animeInfo?.title_english || animeInfo?.title || `Anime ID: ${animeId}`;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnptMCAxMmMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnoiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjAyKSIvPjwvZz48L3N2Zz4=')] opacity-30"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Back Button */}
        <Link
          href={`/anime/${animeId}`}
          className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 backdrop-blur-lg hover:bg-white/20 text-white font-semibold rounded-xl shadow-lg transition-all duration-300 hover:scale-105 mb-8 border border-white/20"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Kembali ke Detail
        </Link>

        {/* Header Section */}
        <div className="bg-white/5 backdrop-blur-2xl rounded-3xl shadow-2xl p-6 lg:p-10 border border-white/10 mb-8">
          <div className="flex flex-col md:flex-row gap-6 items-center md:items-start">
            {animeInfo?.images && (
              <div className="relative group flex-shrink-0">
                <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl blur-lg opacity-50"></div>
                <div className="relative overflow-hidden rounded-2xl border border-white/20">
                  <Image 
                    src={animeInfo.images.jpg.large_image_url}
                    alt={animeTitle}
                    width={128}
                    height={180}
                    className="object-cover"
                    priority
                  />
                </div>
              </div>
            )}
            <div className="flex-1 text-center md:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full mb-4">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.878v4.244a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-white font-bold text-sm">Platform Streaming</span>
              </div>
              <h1 className="text-3xl lg:text-5xl font-bold text-white mb-3">
                Dimana Nonton?
              </h1>
              <h2 className="text-xl lg:text-2xl font-semibold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
                {animeTitle}
              </h2>
              <p className="text-gray-300 text-sm">
                Temukan platform streaming resmi untuk menonton anime ini
              </p>
            </div>
          </div>
        </div>

        {/* Error State */}
        {error && (
          <div className="max-w-2xl mx-auto bg-red-500/10 backdrop-blur-xl border border-red-500/30 rounded-2xl p-6 shadow-xl">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0">
                <svg className="w-8 h-8 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <p className="font-bold text-red-300 text-lg mb-1">Terjadi Kesalahan</p>
                <p className="text-red-200">{error}</p>
              </div>
            </div>
          </div>
        )}

        {/* Streaming Sites Grid */}
        {!error && streamingSites.length > 0 && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {streamingSites.map((site, i) => {
              const logoUrl = getPlatformLogo(site.name);
              
              return (
                <Link
                  key={i}
                  href={site.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block bg-white/5 backdrop-blur-sm hover:bg-white/10 rounded-2xl p-6 border border-white/10 hover:border-purple-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/20 hover:scale-[1.02]"
                >
                  <div className="flex items-start gap-4">
                    {/* Platform Logo */}
                    <div className="flex-shrink-0">
                      <div className="w-16 h-16 bg-white/10 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300 overflow-hidden">
                        {logoUrl ? (
                          <img 
                            src={logoUrl} 
                            alt={site.name}
                            className="w-12 h-12 object-contain"
                            onError={(e) => {
                              // Fallback jika logo gagal dimuat
                              e.currentTarget.style.display = 'none';
                              e.currentTarget.parentElement!.innerHTML = '<span class="text-3xl">🌐</span>';
                            }}
                          />
                        ) : (
                          <span className="text-3xl">🌐</span>
                        )}
                      </div>
                    </div>

                    {/* Platform Info */}
                    <div className="flex-1 min-w-0">
                      <h3 className="text-xl font-bold text-white mb-2 group-hover:text-purple-300 transition-colors">
                        {site.name}
                      </h3>
                      <p className="text-sm text-gray-400 mb-3">
                        Platform streaming resmi
                      </p>
                      <div className="inline-flex items-center gap-2 text-sm font-semibold text-purple-400 group-hover:text-pink-400 transition-colors">
                        <span>Tonton Sekarang</span>
                        <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    </div>
                  </div>

                  {/* Hover Effect Border */}
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-purple-600 to-pink-600 opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-300 -z-10"></div>
                </Link>
              );
            })}
          </div>
        )}

        {/* Empty State */}
        {!error && streamingSites.length === 0 && (
          <div className="max-w-2xl mx-auto">
            <div className="text-center py-20 bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10">
              <div className="w-24 h-24 bg-gradient-to-br from-gray-600 to-gray-700 rounded-full flex items-center justify-center mx-auto mb-6 opacity-50">
                <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">
                Tidak Ada Platform Streaming
              </h3>
              <p className="text-gray-400 mb-6 max-w-md mx-auto">
                Tidak ada situs streaming resmi yang terdaftar untuk anime ini saat ini.
              </p>
              <Link
                href={`/anime/${animeId}`}
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold rounded-xl shadow-lg transition-all duration-300 hover:scale-105"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                Kembali ke Detail Anime
              </Link>
            </div>
          </div>
        )}

        {/* Info Banner */}
        {!error && streamingSites.length > 0 && (
          <div className="mt-8 bg-blue-500/10 backdrop-blur-xl border border-blue-500/30 rounded-2xl p-6">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0">
                <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-blue-300 mb-1">Informasi Penting</h4>
                <p className="text-sm text-blue-200">
                  Platform streaming di atas adalah situs resmi yang terdaftar di MyAnimeList. 
                  Ketersediaan konten dapat berbeda tergantung region Anda.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}