import Link from "next/link";
import Image from "next/image";

type CharacterEntry = {
  mal_id: number;
  rank: number;
  name: string;
  url: string;
  images: { jpg: { image_url: string } };
  favorites: number;
};

async function getTopCharacters(): Promise<CharacterEntry[]> {
  const res = await fetch("https://api.jikan.moe/v4/top/characters", {
    next: { revalidate: 3600 }
  });
  
  if (!res.ok) {
    throw new Error(`Gagal mengambil data Top Characters: Status ${res.status}`);
  }
  
  const data = await res.json();
  return data.data;
}

export default async function TopCharactersPage() {
  let characterList: CharacterEntry[] = [];
  let error: string | null = null;
  
  try {
    characterList = await getTopCharacters();
  } catch (e: any) {
    error = "Gagal memuat daftar Top Characters. Silakan coba refresh.";
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="max-w-2xl w-full bg-gradient-to-br from-red-50 to-orange-50 dark:from-red-900/30 dark:to-orange-900/30 border-2 border-red-300 dark:border-red-700 rounded-3xl p-10 shadow-2xl text-center">
          <div className="w-24 h-24 bg-gradient-to-br from-red-500 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
            <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h1 className="text-3xl font-extrabold mb-4 bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent">
            Oops! Terjadi Kesalahan
          </h1>
          <p className="text-lg text-gray-700 dark:text-gray-300">{error}</p>
        </div>
      </div>
    );
  }

  if (characterList.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700 mb-6 shadow-lg">
            <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-700 dark:text-gray-300 mb-2">
            Belum Ada Data
          </h2>
          <p className="text-gray-500 dark:text-gray-400">
            Tidak ada karakter teratas yang tersedia saat ini
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-red-50 dark:from-gray-900 dark:via-purple-900/20 dark:to-pink-900/20 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-block mb-4">
            <h1 className="text-5xl sm:text-6xl font-extrabold bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 bg-clip-text text-transparent mb-2">
              Top Characters
            </h1>
            <div className="h-1.5 bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 rounded-full animate-pulse"></div>
          </div>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Karakter anime dan manga paling populer dengan jumlah favorit tertinggi
          </p>
        </div>

        {/* Characters List */}
        <div className="space-y-4">
          {characterList.map((character, index) => {
            const isTopThree = character.rank <= 3;
            const rankColors = {
              1: 'from-yellow-400 to-yellow-600',
              2: 'from-gray-300 to-gray-500',
              3: 'from-orange-400 to-orange-600'
            };
            
            return (
              <Link
                key={character.mal_id}
                href={`/character/${character.mal_id}`}
                className="group block animate-fade-in"
              >
                <div className="relative bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-200 dark:border-gray-700 overflow-hidden">
                  {/* Top 3 Badge */}
                  {isTopThree && (
                    <div className="absolute top-0 right-0 w-24 h-24 overflow-hidden">
                      <div className={`absolute top-3 right-[-30px] w-32 bg-gradient-to-r ${rankColors[character.rank as 1 | 2 | 3]} transform rotate-45 text-white text-xs font-bold text-center py-1 shadow-lg`}>
                        TOP {character.rank}
                      </div>
                    </div>
                  )}

                  <div className="flex items-center p-5 sm:p-6">
                    {/* Rank Badge */}
                    <div className={`flex-shrink-0 w-16 h-16 rounded-2xl flex items-center justify-center mr-5 shadow-lg ${
                      isTopThree 
                        ? `bg-gradient-to-br ${rankColors[character.rank as 1 | 2 | 3]}` 
                        : 'bg-gradient-to-br from-gray-400 to-gray-600'
                    }`}>
                      <span className="text-2xl font-extrabold text-white">
                        #{character.rank}
                      </span>
                    </div>

                    {/* Character Image */}
                    <div className="relative flex-shrink-0 mr-5">
                      <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full blur opacity-25 group-hover:opacity-50 transition duration-300"></div>
                      <div className="relative">
                        <Image
                          src={character.images.jpg.image_url}
                          alt={character.name}
                          width={80}
                          height={80}
                          className="w-20 h-20 object-cover rounded-full border-4 border-white dark:border-gray-700 shadow-lg"
                        />
                      </div>
                    </div>
                    
                    {/* Character Info */}
                    <div className="flex-grow min-w-0">
                      <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-600 group-hover:to-pink-600 group-hover:bg-clip-text transition-all duration-300 truncate">
                        {character.name}
                      </h2>
                      <div className="flex items-center gap-2 mt-2">
                        <div className="flex items-center gap-1 px-3 py-1 bg-gradient-to-r from-red-500 to-pink-500 rounded-full shadow-md">
                          <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" />
                          </svg>
                          <span className="text-sm font-bold text-white">
                            {character.favorites.toLocaleString()}
                          </span>
                        </div>
                        <span className="text-sm text-gray-500 dark:text-gray-400">
                          favorit
                        </span>
                      </div>
                    </div>

                    {/* Arrow Icon */}
                    <div className="flex-shrink-0 ml-4 opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0 transition-all duration-300">
                      <svg className="w-8 h-8 text-purple-600 dark:text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}