// app/genres/GenrePage.tsx
"use client";
import React, { useEffect, useState } from 'react';
import Link from 'next/link';

type Genre = {
    mal_id: number;
    name: string;
    count: number;
};

type GenreType = 'anime' | 'manga';

export default function GenrePage({ type }: { type: GenreType }) {
    const [genres, setGenres] = useState<Genre[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const title = type === 'anime' ? 'Genre Anime' : 'Genre Manga';

    useEffect(() => {
        setLoading(true);
        setError(null);
        
        // ⬅️ Endpoint disesuaikan berdasarkan properti 'type'
        fetch(`https://api.jikan.moe/v4/genres/${type}`)
            .then(res => {
                if (!res.ok) throw new Error(`Gagal mengambil data genre ${type}.`);
                return res.json();
            })
            .then(data => {
                // Jikan API v4 mengembalikan data genre di 'data', yang berisi array 'genres'
                setGenres(data.data || []);
            })
            .catch(err => {
                console.error(err);
                setError(`Gagal memuat daftar genre ${type}.`);
                setGenres([]);
            })
            .finally(() => setLoading(false));
    }, [type]); // Dependency pada 'type' agar fetch ulang saat URL berubah

    if (loading) return <p className="text-center mt-10">Memuat {title}...</p>;
    
    if (error) {
        return (
            <div className="text-center p-10 bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-300 rounded-lg shadow-md">
                <p className="text-xl font-medium">{error}</p>
            </div>
        );
    }

    return (
        <div>
            <h1 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white">
                Daftar {title}
            </h1>
            
            <div className="flex flex-wrap gap-4 justify-center">
                {genres.map(genre => (
                    // ⬅️ Link ini akan mengarah ke halaman pencarian untuk genre tersebut
                    <Link 
                        key={genre.mal_id}
                        // Anda dapat mengarahkan ke halaman pencarian umum (e.g., /search?type=anime&genres=1)
                        // Untuk saat ini, kita gunakan # atau placeholder
                        href={`#`} 
                        className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-full shadow-lg transition transform hover:scale-105"
                    >
                        {genre.name} ({genre.count.toLocaleString()})
                    </Link>
                ))}
            </div>

            {genres.length === 0 && (
                <p className="text-center mt-10">Tidak ada genre yang ditemukan.</p>
            )}
        </div>
    );
}