// types/jikan-types.ts

/**
 * Mendefinisikan struktur data untuk setiap episode dari endpoint /episodes.
 */
export type Episode = {
    mal_id: number;
    url: string;
    title: string;
    title_japanese: string | null;
    aired: string;
    score: number | null;
    filler: boolean;
    recap: boolean;
};

/**
 * Mendefinisikan struktur data untuk informasi paginasi.
 */
export type Pagination = {
    last_visible_page: number;
    has_next_page: boolean;
    current_page: number;
};

/**
 * Mendefinisikan struktur data hasil dari fungsi getEpisodesData.
 */
export type EpisodesResult = {
    episodes: Episode[];
    pagination: Pagination;
    animeTitle: string;
};

/**
 * Mendefinisikan struktur data untuk video episode dari endpoint /videos/episodes.
 */
export type EpisodeVideo = {
    title: string;
    episode: string; // Nomor episode sebagai string (misalnya "1", "2")
    url: string; // Tautan ke sumber video (misalnya YouTube)
    image_url: string;
};

export type EpisodeVideosResponse = {
    data: EpisodeVideo[];
};
