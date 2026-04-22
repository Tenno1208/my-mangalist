// app/character/[id]/page.tsx
import Image from "next/image";
import Link from "next/link";

// --- TIPE DATA ---

type CharacterDetail = {
  mal_id: number;
  name: string;
  name_kanji: string | null;
  nicknames: string[];
  favorites: number;
  about: string | null;
  images: { jpg: { image_url: string } };
};

type AnimeMangaEntry = {
  role: string;
  anime?: { mal_id: number; title: string; images: { jpg: { image_url: string } } }; // Untuk /anime
  manga?: { mal_id: number; title: string; images: { jpg: { image_url: string } } }; // Untuk /manga
};

// --- FUNGSI FETCH DATA ---

async function fetchData(url: string) {
  const res = await fetch(url, { next: { revalidate: 3600 } }); // Cache 1 jam
  if (!res.ok) {
    // Jika endpoint karakter /full gagal (404), throw error agar Next.js menampilkan not-found.
    if (url.includes('/full')) {
        throw new Error("Karakter tidak ditemukan.");
    }
    // Untuk endpoint tambahan, kembalikan array kosong jika gagal
    return { data: [] }; 
  }
  return res.json();
}

async function getCharacterData(id: string) {
  // Gunakan Promise.all untuk mengambil ketiga data secara bersamaan
  const [detailRes, animeRes, mangaRes] = await Promise.all([
    fetchData(`https://api.jikan.moe/v4/characters/${id}/full`),
    fetchData(`https://api.jikan.moe/v4/characters/${id}/anime`),
    fetchData(`https://api.jikan.moe/v4/characters/${id}/manga`),
  ]);

  return {
    detail: detailRes.data as CharacterDetail,
    animeography: animeRes.data as AnimeMangaEntry[],
    mangaography: mangaRes.data as AnimeMangaEntry[],
  };
}

// --- KOMPONEN UTAMA ---

export default async function CharacterPage({
  params,
}: {
  params: { id: string };
}) {
  let data;
  try {
    data = await getCharacterData(params.id);
  } catch (e) {
    // Tangani error jika karakter tidak ditemukan
    return (
        <div className="text-center p-10 bg-white dark:bg-gray-700 rounded-lg shadow-md">
            <h1 className="text-3xl font-bold mb-4 text-red-600 dark:text-red-400">404 - Karakter Tidak Ditemukan</h1>
            <p className="text-lg text-gray-700 dark:text-gray-300">
                Karakter dengan ID {params.id} tidak ada di database.
            </p>
        </div>
    );
  }

  const { detail, animeography, mangaography } = data;
  const isDark = true; // Asumsi untuk styling dark mode

  // Helper untuk merender daftar Anime/Manga
  const renderList = (list: AnimeMangaEntry[], type: 'anime' | 'manga') => {
    // Filter item yang memiliki properti 'anime' atau 'manga' yang valid
    const filteredList = list.filter(item => 
        (type === 'anime' && item.anime) || (type === 'manga' && item.manga)
    );
    
    if (filteredList.length === 0) {
      return (
        <p className="text-gray-500 dark:text-gray-400 italic">
            Tidak ada {type} yang tercatat.
        </p>
      );
    }

    return (
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {filteredList.map((item) => {
          const entry = type === 'anime' ? item.anime : item.manga;
          if (!entry) return null;
          
          return (
            <Link 
                key={entry.mal_id} 
                href={`/${type}/${entry.mal_id}`} 
                className={`flex flex-col rounded-lg overflow-hidden shadow transition hover:shadow-lg ${isDark ? 'bg-gray-700' : 'bg-gray-50'}`}
            >
              <Image
                src={entry.images.jpg.image_url}
                alt={entry.title}
                width={150}
                height={200}
                className="w-full h-32 object-cover"
              />
              <div className="p-2">
                <p className="text-xs font-semibold truncate">{entry.title}</p>
                <p className={`text-xs italic ${isDark ? 'text-blue-400' : 'text-blue-600'}`}>{item.role}</p>
              </div>
            </Link>
          );
        })}
      </div>
    );
  };

  return (
    <div className="bg-white dark:bg-gray-700 rounded-lg shadow-xl p-6 space-y-8">
      
      {/* BAGIAN 1: DETAIL UTAMA KARAKTER */}
      <section>
        <div className="flex flex-col md:flex-row gap-6">
          <Image
            src={detail.images.jpg.image_url}
            alt={detail.name}
            width={300}
            height={400}
            className="rounded-lg object-cover shadow-md flex-shrink-0"
            priority
          />
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-1">{detail.name}</h1>
            {detail.name_kanji && (
                <p className="text-xl italic text-gray-500 dark:text-gray-400 mb-3">{detail.name_kanji}</p>
            )}
            
            <p className="text-sm font-medium mb-4">
                ⭐ Favorit: <span className="text-red-500">{detail.favorites.toLocaleString()}</span>
            </p>

            <h2 className="text-lg font-semibold border-b pb-1 mb-2 text-gray-800 dark:text-gray-200">Tentang</h2>
            <p className="text-gray-700 dark:text-gray-300 whitespace-pre-line max-h-60 overflow-y-auto">
              {detail.about ?? "Informasi karakter belum tersedia."}
            </p>
          </div>
        </div>
      </section>

      {/* --- BAGIAN 2: ANIMEOGRAFI --- */}
      <section>
        <h2 className="text-2xl font-bold border-b-2 border-blue-500 pb-2 mb-4 text-gray-900 dark:text-white">
          Penampilan di Anime
        </h2>
        {renderList(animeography, 'anime')}
      </section>

      {/* --- BAGIAN 3: MANGAOGRAFI --- */}
      <section>
        <h2 className="text-2xl font-bold border-b-2 border-red-500 pb-2 mb-4 text-gray-900 dark:text-white">
          Penampilan di Manga
        </h2>
        {renderList(mangaography, 'manga')}
      </section>
      
    </div>
  );
}