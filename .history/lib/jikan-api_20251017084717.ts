import { Episode, Pagination } from "@/types/jikan-types";

const BASE_URL = "https://api.jikan.moe/v4";

export async function getAnimeVideos(animeId: number) {
  const res = await fetch(`${BASE_URL}/anime/${animeId}/videos`);

  if (!res.ok) {
    throw new Error(`Gagal mengambil data video anime (status: ${res.status})`);
  }

  const data = await res.json();

  const videos = {
    promo: data.data.promo || [],
    episodes: data.data.episodes || [],
    music_videos: data.data.music_videos || [],
  };

  return videos;

  export async function getPersonData(id: number) {
  const res = await fetch(`https://api.jikan.moe/v4/people/${id}/full`, {
    next: { revalidate: 3600 }, // cache 1 jam
  });

  if (!res.ok) {
    throw new Error(`Gagal memuat data orang dengan ID ${id}`);
  }

  const data = await res.json();
  return data.data;
}
}
