// app/characters/page.tsx
import Link from "next/link";
import Image from "next/image";

// Tipe data disesuaikan untuk Top Characters
type CharacterEntry = {
  mal_id: number;
  rank: number;
  name: string;
  url: string;
  images: { jpg: { image_url: string } };
  favorites: number;
};

// Fungsi Fetch Data Top Characters
async function getTopCharacters(): Promise<CharacterEntry[]> {
  const res = await fetch("https://api.jikan.moe/v4/top/characters");
  
  if (!res.ok) {
    throw new Error(`Gagal mengambil data Top Characters: Status ${res.status}`);
  }
  
  const data = await res.json();
  return data.data; // Data karakter ada di properti 'data'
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
      <div className="text-center p-10 bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-300 rounded-lg shadow-md">
        <p className="text-xl font-medium">{error}</p>
      </div>
    );
  }

  if (characterList.length === 0) {
    return (
      <div className="text-center mt-10">
        <p className="text-lg">Tidak ada karakter teratas yang tersedia saat ini.</p>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">
        Karakter Anime & Manga Teratas
      </h1>
      
      <div className="space-y-4">
        {characterList.map((character) => (
          <Link
            key={character.mal_id}
            // ⬅️ Link ke halaman detail karakter yang sudah Anda buat
            href={`/character/${character.mal_id}`} 
            className="flex items-center p-4 bg-white dark:bg-gray-800 rounded-lg shadow hover:shadow-lg transition duration-300 group"
          >
            {/* Peringkat */}
            <div className="w-12 text-2xl font-extrabold text-blue-600 dark:text-blue-400 mr-4">
              #{character.rank}
            </div>

            {/* Gambar */}
            <Image
              src={character.images.jpg.image_url}
              alt={character.name}
              width={60}
              height={60}
              className="w-16 h-16 object-cover rounded-full flex-shrink-0 mr-4 border-2 border-gray-200"
            />
            
            {/* Detail */}
            <div className="flex-grow">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white group-hover:text-red-500 transition">
                {character.name}
              </h2>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                ⭐ Disukai: {character.favorites.toLocaleString()}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}