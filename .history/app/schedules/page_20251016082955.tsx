// app/schedules/page.tsx
"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

type AnimeSchedule = {
  mal_id: number;
  title: string;
  images: { jpg: { image_url: string } };
  score: number;
};

// Jikan Schedules API mengembalikan objek dengan properti hari (Monday, Tuesday, dst.)
type SchedulesResponse = {
  data: {
    [day: string]: AnimeSchedule[]; // Kunci adalah nama hari
  };
};

export default function SchedulesPage() {
  const [schedules, setSchedules] = useState<SchedulesResponse["data"]>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // ⬅️ Mengambil data jadwal anime
    fetch("https://api.jikan.moe/v4/schedules")
      .then((res) => res.json())
      .then((data: SchedulesResponse) => {
        // Data jadwal disimpan langsung dalam objek data
        setSchedules(data.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Gagal mengambil data Schedules:", error);
        setLoading(false);
      });
  }, []);

  if (loading) return <p className="text-center mt-10">Memuat jadwal anime minggu ini...</p>;

  // Daftar nama hari yang benar sesuai urutan API (atau disesuaikan jika perlu)
  const daysOrder = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday', 'unknown'];

  // Fungsi untuk mengubah string hari menjadi format yang lebih mudah dibaca (misalnya "senin")
  const formatDay = (day: string) => {
      const translations: { [key: string]: string } = {
          'monday': 'Senin',
          'tuesday': 'Selasa',
          'wednesday': 'Rabu',
          'thursday': 'Kamis',
          'friday': 'Jumat',
          'saturday': 'Sabtu',
          'sunday': 'Minggu',
          'unknown': 'Lain-lain'
      };
      return translations[day.toLowerCase()] || day;
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white">Jadwal Tayang Anime</h1>

      {daysOrder.map((dayKey) => {
        const daySchedule = schedules[dayKey];
        if (!daySchedule || daySchedule.length === 0) return null;

        return (
          <div key={dayKey} className="mb-10 p-4 bg-white dark:bg-gray-700 rounded-lg shadow-md">
            <h2 className="text-2xl font-semibold mb-4 border-b pb-2 text-blue-600 dark:text-blue-400">
              🗓️ {formatDay(dayKey)}
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
              {daySchedule.map((anime) => (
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
                    <p className="text-xxs text-gray-500 dark:text-gray-400">⭐ {anime.score ?? "N/A"}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}