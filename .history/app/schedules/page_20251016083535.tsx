// app/schedules/page.tsx
"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

// 1. Tipe Data
type AnimeSchedule = {
  mal_id: number;
  title: string;
  images: { jpg: { image_url: string } };
  score: number;
  broadcast?: { day: string | null }; 
};

type SchedulesResponse = {
  data: {
    // Properti di sini bisa berupa array anime atau objek metadata lain.
    [key: string]: AnimeSchedule[] | any; 
  };
};

// 2. Komponen Halaman
export default function SchedulesPage() {
  const [allAnime, setAllAnime] = useState<AnimeSchedule[]>([]); 
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("https://api.jikan.moe/v4/schedules")
      .then((res) => {
        if (!res.ok) {
            throw new Error(`Gagal mengambil data: Status ${res.status}`);
        }
        return res.json();
      })
      .then((data: SchedulesResponse) => {
        const schedulesByDay = data.data;
        const compiledList: AnimeSchedule[] = [];

        // Loop melalui semua kunci yang ada di objek data API
        Object.keys(schedulesByDay).forEach(dayKey => {
            const scheduleArray = schedulesByDay[dayKey];

            // ⬅️ KOREKSI UTAMA: Cek apakah nilai adalah Array sebelum memanggil .forEach()
            if (Array.isArray(scheduleArray)) {
                scheduleArray.forEach(anime => {
                    compiledList.push(anime); 
                });
            } 
            // Abaikan properti yang bukan array (misal metadata atau tipe data lain)
        });

        setAllAnime(compiledList);
        setLoading(false);
      })
      .catch((err) => {
        // Ini akan menangkap error fetch (status non-200) dan TypeError
        console.error("Fetch/Compile Error:", err);
        setError("Gagal memuat jadwal. Coba lagi nanti.");
        setLoading(false);
      });
  }, []);

  // 3. Penanganan Loading, Error, dan Data Kosong
  if (loading) {
    return <p className="text-center mt-10 text-gray-700 dark:text-gray-300">Memuat jadwal anime...</p>;
  }

  if (error) {
      return (
          <div className="text-center p-10 bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-300 rounded-lg shadow-md">
              <p className="text-xl font-medium">{error}</p>
          </div>
      );
  }

  // Cek jika daftar kosong
  if (allAnime.length === 0) {
    return (
      <div className="text-center p-10 bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200 rounded-lg shadow-md">
        <p className="text-xl font-medium">
          Tidak ada jadwal tayang anime yang tersedia untuk saat ini.
        </p>
      </div>
    );
  }

  // 4. Rendering Konten Mentah
  return (
    <div>
      <h1 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white">
        Jadwal Anime Terbaru
      </h1>
      
      {/* Render semua anime dalam satu grid besar */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
        {allAnime.map((anime) => (
          <Link
            key={anime.mal_id}
            href="#" 
            className="block group overflow-hidden rounded-lg hover:shadow-xl transition duration-300"
            title={anime.title}
          >
            <img
              src={anime.images.jpg.image_url}
              alt={anime.title}
              className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="p-2 bg-gray-50 dark:bg-gray-800">
              <p className="text-xs font-medium truncate text-gray-900 dark:text-white">{anime.title}</p>
              {/* Menampilkan hari siaran jika datanya ada */}
              {anime.broadcast?.day && (
                 <p className="text-xxs text-blue-500 dark:text-blue-300">{anime.broadcast.day}</p>
              )}
              <p className="text-xxs text-gray-500 dark:text-gray-400">⭐ {anime.score ?? "N/A"}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}