// app/page.tsx
import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] text-center p-8">
      
      <h1 className="text-5xl md:text-6xl font-extrabold mb-4 text-gray-900 dark:text-white">
        Selamat Datang di
        <span className="text-blue-600 dark:text-blue-400 block mt-2">
          Manga & Anime Tracker
        </span>
      </h1>
      
      <p className="text-xl md:text-2xl text-gray-700 dark:text-gray-300 mb-10 max-w-2xl">
        Temukan peringkat manga teratas, anime terbaru, dan jadwal tayang mingguan, didukung oleh Jikan API.
      </p>

      {/* Tombol yang Mengarahkan ke Halaman Daftar Manga (Root) */}
      <Link 
        href="/" // Karena halaman utama Anda sebelumnya (Home/Top Manga) ada di root (/)
        className="px-8 py-3 text-lg font-semibold text-white bg-red-500 rounded-lg shadow-xl hover:bg-red-600 transform hover:scale-105 transition duration-300"
      >
        Mulai Jelajahi Manga
      </Link>

    </div>
  );
}