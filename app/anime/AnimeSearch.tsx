// app/anime/AnimeSearch.tsx
"use client";
import React, { useEffect, useState, useCallback } from 'react';
import AnimeCard from './AnimeCard'; // Impor komponen kartu

type Anime = {
  mal_id: number;
  title: string;
  images: { jpg: { image_url: string } };
  score: number;
};

// Fungsi Debounce sederhana
const useDebounce = (value: string, delay: number) => {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
};

export default function AnimeSearch() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Anime[]>([]);
  const [loading, setLoading] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const debouncedQuery = useDebounce(query, 500); // Tunda fetch 500ms

  const fetchAnime = useCallback(async (searchQuery: string) => {
    if (!searchQuery.trim()) {
      setResults([]);
      return;
    }
    
    setLoading(true);
    try {
      // ⬅️ Endpoint Pencarian Anime
      const res = await fetch(`https://api.jikan.moe/v4/anime?q=${encodeURIComponent(searchQuery)}`);
      if (!res.ok) throw new Error("Gagal melakukan pencarian.");
      
      const data = await res.json();
      setResults(data.data || []);
    } catch (error) {
      console.error(error);
      setResults([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (debouncedQuery) {
      setIsSearching(true);
      fetchAnime(debouncedQuery);
    } else {
      setIsSearching(false);
      setResults([]);
    }
  }, [debouncedQuery, fetchAnime]);


  return (
    <div>
      <div className="mb-6">
        <input
          type="text"
          placeholder="Cari anime (misalnya: Attack on Titan, Naruto)..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
        />
      </div>

      {loading && <p className="text-center mt-10">Mencari anime...</p>}
      
      {!loading && isSearching && results.length > 0 && (
        <>
          <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Hasil Pencarian untuk "{query}"</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {results.map((anime) => (
              <AnimeCard key={anime.mal_id} anime={anime} />
            ))}
          </div>
        </>
      )}

      {!loading && isSearching && results.length === 0 && (
        <p className="text-center mt-10 text-gray-700 dark:text-gray-300">Tidak ada hasil ditemukan untuk "{query}".</p>
      )}

      {/* Catatan: Daftar Top Anime Awal akan dirender di app/anime/page.tsx, bukan di sini */}
    </div>
  );
}