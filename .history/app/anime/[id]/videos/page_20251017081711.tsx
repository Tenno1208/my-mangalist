// app/anime/[id]/videos/page.tsx
import { getAnimeVideos } from "@/lib/jikan-api";

export default async function AnimeVideosPage({ params }: { params: { id: string } }) {
  const animeId = parseInt(params.id);

  if (isNaN(animeId)) {
    return <p>ID anime tidak valid.</p>;
  }

  let videosData;
  try {
    videosData = await getAnimeVideos(animeId);
  } catch (error: any) {
    return <p className="text-red-500">Gagal memuat video: {error.message}</p>;
  }

  const { promo, music_videos } = videosData;

  return (
    <div className="min-h-screen py-12 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      <div className="max-w-6xl mx-auto px-4">
        <h1 className="text-4xl font-bold mb-8">Video Anime</h1>

        {/* Promo Videos */}
        {promo.length > 0 && (
          <section className="mb-12">
            <h2 className="text-2xl font-semibold mb-4">Trailer / Promo</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {promo.map((pv: any, index: number) => (
                <div key={index} className="bg-gray-800 rounded-xl overflow-hidden shadow-lg">
                  {pv.trailer?.embed_url ? (
                    <iframe
                      className="w-full aspect-video"
                      src={pv.trailer.embed_url}
                      title={pv.title || `Promo ${index + 1}`}
                      allowFullScreen
                    />
                  ) : (
                    <p className="p-4">Tidak ada video</p>
                  )}
                  <div className="p-4">
                    <h3 className="font-bold text-lg">{pv.title || "Promo"}</h3>
                    <p className="text-sm text-gray-400">{pv.trailer?.url}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Music Videos */}
        {music_videos.length > 0 && (
          <section>
            <h2 className="text-2xl font-semibold mb-4">Music Videos (OP/ED)</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {music_videos.map((mv: any, index: number) => (
                <div key={index} className="bg-gray-800 rounded-xl overflow-hidden shadow-lg">
                  {mv.video?.embed_url ? (
                    <iframe
                      className="w-full aspect-video"
                      src={mv.video.embed_url}
                      title={mv.meta?.title || `Music Video ${index + 1}`}
                      allowFullScreen
                    />
                  ) : (
                    <p className="p-4">Tidak ada video</p>
                  )}
                  <div className="p-4">
                    <h3 className="font-bold text-lg">{mv.meta?.title || "Music Video"}</h3>
                    <p className="text-sm text-gray-400">{mv.meta?.author || "-"}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {promo.length === 0 && music_videos.length === 0 && (
          <p className="text-center mt-12 text-gray-500">Tidak ada video yang tersedia untuk anime ini.</p>
        )}
      </div>
    </div>
  );
}
