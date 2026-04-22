// lib/jikan-api.ts
import { Episode, Pagination } from "@/types/jikan-types";

// (fungsi sebelumnya tetap)
const BASE_URL = "https://api.jikan.moe/v4";

// 🔹 Ambil semua video (PV, musik, episode preview)
export async function getAnimeVideos(animeId: number) {
  const res = await fetch(`${BASE_URL}/anime/${animeId}/videos`);

  if (!res.ok) {
    throw new Error(`Gagal mengambil data video anime (status: ${res.status})`);
  }

  const data = await res.json();

  // Struktur data yang disediakan oleh endpoint ini
  const videos = {
    promo: data.data.promo || [],
    episodes: data.data.episodes || [],
    music_videos: data.data.music_videos || [],
  };

  return videos;
}
