// app/anime/[id]/videos/page.tsx

import Link from "next/link";
import Image from "next/image";

type TrailerData = {
  youtube_id: string | null;
  url: string | null;
  embed_url: string | null;
  images: {
    image_url: string | null;
    small_image_url: string | null;
    medium_image_url: string | null;
    large_image_url: string | null;
    maximum_image_url: string | null;
  };
};

type PromoVideo = {
  title: string;
  trailer: TrailerData;
};

type MusicVideo = {
  title: string;
  video: TrailerData;
  meta: {
    title: string;
    author: string;
  };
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

async function getAnimeVideos(id: number) {
  const videosUrl = `https://api.jikan.moe/v4/anime/${id}/videos`;
  const animeUrl = `https://api.jikan.moe/v4/anime/${id}`;

  const [videosRes, animeRes] = await Promise.all([
    fetch(videosUrl, { next: { revalidate: 3600 } }),
    fetch(animeUrl, { next: { revalidate: 3600 } })
  ]);

  if (!videosRes.ok) {
    throw new Error("Gagal mengambil data video.");
  }

  const videosData = await videosRes.json();
  
  let animeInfo: AnimeBasicInfo | null = null;
  if (animeRes.ok) {
    const animeData = await animeRes.json();
    animeInfo = animeData.data;
  }

  return {
    promo: videosData.data?.promo || [],
    music_videos: videosData.data?.music_videos || [],
    animeInfo
  };
}

export default async function AnimeVideosPage({ 
  params 
}: { 
  params: { id: string } 
}) {
  const animeId = parseInt(params.id);

  if (isNaN(animeId)) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950">
        <div className="max-w-md w-full bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 text-center">
          <h1 className="text-2xl font-bold text-white">ID Anime tidak valid.</h1>
        </div>
      </div>
    );
  }

  let promo: PromoVideo[] = [];
  let music_videos: MusicVideo[] = [];
  let animeInfo: AnimeBasicInfo | null = null;
  let error: string | null = null;

  try {
    const data = await getAnimeVideos(animeId);
    promo = data.promo;
    music_videos = data.music_videos;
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
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-red-600 to-pink-600 rounded-full mb-4">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                <span className="text-white font-bold text-sm">Video Gallery</span>
              </div>
              <h1 className="text-3xl lg:text-5xl font-bold text-white mb-3">
                Koleksi Video
              </h1>
              <h2 className="text-xl lg:text-2xl font-semibold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
                {animeTitle}
              </h2>
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 mt-4">
                {promo.length > 0 && (
                  <div className="flex items-center gap-2 px-4 py-2 bg-red-600/20 rounded-full backdrop-blur-sm border border-red-500/30">
                    <svg className="w-4 h-4 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.878v4.244a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="text-white font-semibold text-sm">{promo.length} Trailer</span>
                  </div>
                )}
                {music_videos.length > 0 && (
                  <div className="flex items-center gap-2 px-4 py-2 bg-blue-600/20 rounded-full backdrop-blur-sm border border-blue-500/30">
                    <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
                    </svg>
                    <span className="text-white font-semibold text-sm">{music_videos.length} Music Video</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Error State */}
        {error && (
          <div className="max-w-2xl mx-auto bg-red-500/10 backdrop-blur-xl border border-red-500/30 rounded-2xl p-6 shadow-xl mb-8">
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

        {/* Promo Videos Section */}
        {!error && promo.length > 0 && (
          <section className="mb-12">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-1 h-8 bg-gradient-to-b from-red-500 to-pink-500 rounded-full"></div>
              <h2 className="text-3xl font-bold text-white">Trailer & Promo</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {promo.map((pv, index) => (
                <div 
                  key={index} 
                  className="group bg-white/5 backdrop-blur-sm rounded-2xl overflow-hidden border border-white/10 hover:border-red-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-red-500/20"
                >
                  {pv.trailer?.embed_url ? (
                    <div className="relative aspect-video bg-black">
                      <iframe
                        className="w-full h-full"
                        src={pv.trailer.embed_url.replace('autoplay=1', 'autoplay=0')}
                        title={pv.title || `Promo ${index + 1}`}
                        allowFullScreen
                      />
                    </div>
                  ) : (
                    <div className="aspect-video bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
                      <div className="text-center">
                        <svg className="w-12 h-12 text-gray-600 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                        </svg>
                        <p className="text-gray-500 text-sm">Video tidak tersedia</p>
                      </div>
                    </div>
                  )}
                  <div className="p-5">
                    <div className="flex items-start gap-3">
                      <div className="flex-shrink-0">
                        <div className="w-10 h-10 bg-gradient-to-br from-red-600 to-pink-600 rounded-lg flex items-center justify-center">
                          <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                          </svg>
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-bold text-white text-lg mb-1 group-hover:text-red-300 transition-colors line-clamp-2">
                          {pv.title || `Promo ${index + 1}`}
                        </h3>
                        {pv.trailer?.url && (
                          <a 
                            href={pv.trailer.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm text-gray-400 hover:text-red-400 transition-colors flex items-center gap-1"
                          >
                            <span className="truncate">Buka di YouTube</span>
                            <svg className="w-3 h-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                            </svg>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Music Videos Section */}
        {!error && music_videos.length > 0 && (
          <section>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-1 h-8 bg-gradient-to-b from-blue-500 to-cyan-500 rounded-full"></div>
              <h2 className="text-3xl font-bold text-white">Music Videos (OP/ED)</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {music_videos.map((mv, index) => (
                <div 
                  key={index} 
                  className="group bg-white/5 backdrop-blur-sm rounded-2xl overflow-hidden border border-white/10 hover:border-blue-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/20"
                >
                  {mv.video?.embed_url ? (
                    <div className="relative aspect-video bg-black">
                      <iframe
                        className="w-full h-full"
                        src={mv.video.embed_url.replace('autoplay=1', 'autoplay=0')}
                        title={mv.meta?.title || `Music Video ${index + 1}`}
                        allowFullScreen
                      />
                    </div>
                  ) : (
                    <div className="aspect-video bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
                      <div className="text-center">
                        <svg className="w-12 h-12 text-gray-600 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
                        </svg>
                        <p className="text-gray-500 text-sm">Video tidak tersedia</p>
                      </div>
                    </div>
                  )}
                  <div className="p-5">
                    <div className="flex items-start gap-3">
                      <div className="flex-shrink-0">
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-lg flex items-center justify-center">
                          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
                          </svg>
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-bold text-white text-lg mb-1 group-hover:text-blue-300 transition-colors line-clamp-2">
                          {mv.meta?.title || mv.title || `Music Video ${index + 1}`}
                        </h3>
                        {mv.meta?.author && (
                          <p className="text-sm text-gray-400 mb-2">by {mv.meta.author}</p>
                        )}
                        {mv.video?.url && (
                          <a 
                            href={mv.video.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm text-gray-400 hover:text-blue-400 transition-colors flex items-center gap-1"
                          >
                            <span className="truncate">Buka di YouTube</span>
                            <svg className="w-3 h-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                            </svg>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Empty State */}
        {!error && promo.length === 0 && music_videos.length === 0 && (
          <div className="max-w-2xl mx-auto">
            <div className="text-center py-20 bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10">
              <div className="w-24 h-24 bg-gradient-to-br from-gray-600 to-gray-700 rounded-full flex items-center justify-center mx-auto mb-6 opacity-50">
                <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">
                Tidak Ada Video
              </h3>
              <p className="text-gray-400 mb-6 max-w-md mx-auto">
                Tidak ada video trailer atau music video yang tersedia untuk anime ini saat ini.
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
      </div>
    </div>
  );
}