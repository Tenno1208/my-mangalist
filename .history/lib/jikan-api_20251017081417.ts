// lib/jikan-api.ts
import { Episode, Pagination } from "@/types/jikan-types";

const BASE_URL = "https://api.jikan.moe/v4";

export async function getEpisodesData(animeId: number, page: number = 1) {
  const response = await fetch(`${BASE_URL}/anime/${animeId}/videos/episodes?page=${page}`);

  if (!response.ok) {
    throw new Error(`Gagal mengambil data episode (status: ${response.status})`);
  }

  const data = await response.json();

  // pastikan struktur data dari API sesuai
  const episodes: Episode[] = data.data.map((ep: any) => ({
    mal_id: ep.mal_id,
    title: ep.title || "Judul tidak tersedia",
    title_japanese: ep.title_japanese || null,
    aired: ep.aired || null,
    score: ep.score || null,
    filler: ep.filler || false,
    recap: ep.recap || false,
    url: ep.url || "#",
  }));

  const pagination: Pagination = {
    current_page: page,
    last_visible_page: data.pagination?.last_visible_page || 1,
    has_next_page: data.pagination?.has_next_page || false,
  };

  // bisa ambil judul anime dari data tambahan, kalau mau
  const animeTitle = `Anime ID: ${animeId}`;

  return { episodes, pagination, animeTitle };
}
