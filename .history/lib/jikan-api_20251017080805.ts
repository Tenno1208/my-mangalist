// lib/jikan-api.ts

import { Episode, Pagination, EpisodesResult } from "@/types/jikan-types";

/**
 * Mengambil daftar episode dan judul anime berdasarkan ID dan halaman.
 * @param id ID MyAnimeList dari anime.
 * @param page Nomor halaman episode yang akan diambil.
 * @returns Objek yang berisi daftar episode, data paginasi, dan judul anime.
 * @throws Error jika gagal mengambil data.
 */
export async function getEpisodesData(id: number, page: number = 1): Promise<EpisodesResult> {
    const currentPage = Math.max(1, page);
    const episodesUrl = `https://api.jikan.moe/v4/anime/${id}/episodes?page=${currentPage}`;
    const animeDetailUrl = `https://api.jikan.moe/v4/anime/${id}`;

    // Jalankan 2 fetch secara paralel untuk data episode dan detail anime (untuk judul)
    const [episodesRes, animeDetailRes] = await Promise.all([
        fetch(episodesUrl, { next: { revalidate: 3600 } }),
        fetch(animeDetailUrl, { next: { revalidate: 3600 } })
    ]);
    
    // Penanganan error utama
    if (episodesRes.status === 404) {
        throw new Error("Anime atau daftar episode tidak ditemukan.");
    }
    if (!episodesRes.ok) {
        throw new Error(`Gagal mengambil data episode. Status: ${episodesRes.status}`);
    }
    
    const episodesData = await episodesRes.json();
    
    let animeTitle = `Anime ID: ${id}`;
    if (animeDetailRes.ok) {
        const animeData = await animeDetailRes.json();
        // Ambil judul berbahasa Inggris, jika tidak ada gunakan judul utama
        animeTitle = animeData.data.title_english || animeData.data.title || animeTitle;
    }
    
    return {
        episodes: episodesData.data as Episode[],
        pagination: episodesData.pagination as Pagination,
        animeTitle: animeTitle
    };
}
