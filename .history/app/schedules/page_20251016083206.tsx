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
};

type SchedulesResponse = {
  data: {
    [day: string]: AnimeSchedule[];
  };
};

// Daftar hari yang digunakan untuk urutan tampilan
const DAYS_ORDER = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];

const formatDay = (day: string) => {
    const translations: { [key: string]: string } = {
        'monday': 'Senin',
        'tuesday': 'Selasa',
        'wednesday': 'Rabu',
        'thursday': 'Kamis',
        'friday': 'Jumat',
        'saturday': 'Sabtu',
        'sunday': 'Minggu',
    };
    return translations[day.toLowerCase()] || day;
};

// 2. Komponen Halaman
export default function SchedulesPage() {
  const [schedules, setSchedules] = useState<SchedulesResponse["data"] | null>(null);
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
        setSchedules(data.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Fetch Error:", err);
        setError("Gagal memuat jadwal. Coba lagi nanti.");
        setLoading(false);
      });
  }, []);

  // 3. Penanganan Loading dan Error
  if (loading) {
    return <p className="text-center mt-10 text-gray-700 dark:text-gray-300">Memuat jadwal anime minggu ini...</p>;
  }

  if (error) {
      return (
          <div className="text-center p-10 bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-300 rounded-lg shadow-md">
              <p className="text-xl font-medium">{error}</p>
          </div>
      );
  }

  // Cek jika data ada tetapi kosong (misal API mengembalikan {})
  const hasContent = schedules && Object.keys(schedules).some(day => schedules[day] && schedules[day].length > 0);

  if (!hasContent) {
    return (
      <div className="text-center p-10 bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200 rounded-lg shadow-md">
        <p className="text-xl font-medium">
          Tidak ada jadwal tayang anime yang tersedia untuk minggu ini.
        </p>
      </div>
    );
  }

  // 4. Rendering Konten
  return (
    <div>
      {/* ⬅️ Pastikan h1 tidak memiliki styling blok yang menutupi konten */}
      <h1 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white">
        Jadwal Tayang Anime
      </h1>

      {DAYS_ORDER.map((dayKey) => {
        const daySchedule = schedules ? schedules[dayKey] : null;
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