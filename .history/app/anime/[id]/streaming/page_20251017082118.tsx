// app/anime/[id]/streaming/page.tsx
import Link from "next/link";

export default async function StreamingPage({ params }: { params: { id: string } }) {
  const animeId = params.id;
  let streamingSites: any[] = [];
  let error: string | null = null;

  try {
    const res = await fetch(`https://api.jikan.moe/v4/anime/${animeId}/streaming`);
    if (!res.ok) throw new Error("Gagal mengambil data streaming.");
    const data = await res.json();
    streamingSites = data.data || [];
  } catch (e: any) {
    error = e.message;
  }

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 py-12">
      <div className="max-w-4xl mx-auto px-6">
        <h1 className="text-4xl font-extrabold text-center mb-10 text-gray-900 dark:text-white">
          Tempat Nonton Anime
        </h1>

        {error ? (
          <div className="text-center bg-red-100 dark:bg-red-900/30 border-l-4 border-red-500 text-red-600 dark:text-red-300 p-4 rounded-lg">
            Terjadi kesalahan: {error}
          </div>
        ) : streamingSites.length > 0 ? (
          <div className="grid gap-6">
            {streamingSites.map((site, i) => (
              <Link
                key={i}
                href={site.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block p-6 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-md hover:shadow-lg hover:scale-[1.02] transition-all duration-300"
              >
                <h2 className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-2">
                  {site.name}
                </h2>
                <p className="text-gray-600 dark:text-gray-300">
                  Klik untuk menonton di {site.name}.
                </p>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 text-gray-500 dark:text-gray-400">
            <p>Tidak ada situs streaming resmi yang terdaftar untuk anime ini.</p>
          </div>
        )}
      </div>
    </div>
  );
}
