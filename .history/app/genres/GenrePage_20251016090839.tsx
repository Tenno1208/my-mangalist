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
    const [searchTerm, setSearchTerm] = useState('');
    
    const title = type === 'anime' ? 'Genre Anime' : 'Genre Manga';
    const gradientClass = type === 'anime' 
        ? 'from-purple-600 via-pink-500 to-red-500' 
        : 'from-blue-600 via-cyan-500 to-teal-500';

    useEffect(() => {
        setLoading(true);
        setError(null);
        
        fetch(`https://api.jikan.moe/v4/genres/${type}`)
            .then(res => {
                if (!res.ok) throw new Error(`Gagal mengambil data genre ${type}.`);
                return res.json();
            })
            .then(data => {
                setGenres(data.data || []);
            })
            .catch(err => {
                console.error(err);
                setError(`Gagal memuat daftar genre ${type}.`);
                setGenres([]);
            })
            .finally(() => setLoading(false));
    }, [type]);

    const filteredGenres = genres.filter(genre =>
        genre.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <div className="inline-block relative">
                        <div className={`w-20 h-20 border-4 border-t-transparent rounded-full animate-spin bg-gradient-to-r ${gradientClass}`}></div>
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-16 h-16 bg-white dark:bg-gray-900 rounded-full"></div>
                        </div>
                    </div>
                    <p className="mt-6 text-xl font-semibold text-gray-700 dark:text-gray-300">
                        Memuat {title}...
                    </p>
                </div>
            </div>
        );
    }
    
    if (error) {
        return (
            <div className="min-h-screen flex items-center justify-center p-4">
                <div className="max-w-md w-full bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/30 dark:to-red-800/30 border-2 border-red-300 dark:border-red-700 rounded-2xl p-8 shadow-xl">
                    <div className="flex items-center justify-center mb-4">
                        <div className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center">
                            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </div>
                    </div>
                    <p className="text-xl font-bold text-center text-red-700 dark:text-red-300 mb-2">
                        Oops! Terjadi Kesalahan
                    </p>
                    <p className="text-center text-red-600 dark:text-red-400">{error}</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                {/* Header Section */}
                <div className="text-center mb-12">
                    <div className="inline-block mb-4">
                        <h1 className={`text-5xl sm:text-6xl font-extrabold bg-gradient-to-r ${gradientClass} bg-clip-text text-transparent`}>
                            {title}
                        </h1>
                        <div className={`h-1.5 mt-2 rounded-full bg-gradient-to-r ${gradientClass} animate-pulse`}></div>
                    </div>
                    <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                        Jelajahi {genres.length.toLocaleString()} genre {type} favorit Anda dan temukan konten baru yang menarik
                    </p>
                </div>

                {/* Search Bar */}
                <div className="max-w-2xl mx-auto mb-10">
                    <div className="relative">
                        <input
                            type="text"
                            placeholder="Cari genre..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full px-6 py-4 pr-12 text-lg rounded-2xl border-2 border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-4 focus:ring-purple-500/50 focus:border-transparent transition shadow-lg"
                        />
                        <svg 
                            className="absolute right-5 top-1/2 transform -translate-y-1/2 w-6 h-6 text-gray-400"
                            fill="none" 
                            stroke="currentColor" 
                            viewBox="0 0 24 24"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    </div>
                    {searchTerm && (
                        <p className="mt-3 text-sm text-gray-600 dark:text-gray-400 text-center">
                            Ditemukan {filteredGenres.length} genre dari pencarian "{searchTerm}"
                        </p>
                    )}
                </div>

                {/* Genre Grid */}
                {filteredGenres.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                        {filteredGenres.map((genre, index) => (
                            <Link 
                                key={`${genre.mal_id}-${index}`}
                                href={`#`}
                                style={{ animationDelay: `${index * 30}ms` }}
                                className="group relative bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-200 dark:border-gray-700 overflow-hidden animate-fade-in"
                            >
                                {/* Gradient Overlay on Hover */}
                                <div className={`absolute inset-0 bg-gradient-to-br ${gradientClass} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
                                
                                {/* Content */}
                                <div className="relative z-10">
                                    <div className="flex items-start justify-between mb-3">
                                        <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text group-hover:from-purple-600 group-hover:to-pink-600 transition-all duration-300">
                                            {genre.name}
                                        </h3>
                                        <div className={`px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r ${gradientClass} text-white shadow-md`}>
                                            {genre.count.toLocaleString()}
                                        </div>
                                    </div>
                                    
                                    <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                                        <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                                            <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
                                        </svg>
                                        <span>{genre.count.toLocaleString()} {type}</span>
                                    </div>
                                </div>

                                {/* Arrow Icon */}
                                <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0 transition-all duration-300">
                                    <svg className="w-6 h-6 text-purple-600 dark:text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                    </svg>
                                </div>
                            </Link>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20">
                        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gray-100 dark:bg-gray-800 mb-4">
                            <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                        <p className="text-xl font-semibold text-gray-700 dark:text-gray-300 mb-2">
                            Tidak ada genre yang ditemukan
                        </p>
                        <p className="text-gray-500 dark:text-gray-400">
                            Coba kata kunci pencarian yang berbeda
                        </p>
                    </div>
                )}
            </div>

            <style jsx>{`
                @keyframes fade-in {
                    from {
                        opacity: 0;
                        transform: translateY(10px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                .animate-fade-in {
                    animation: fade-in 0.5s ease-out forwards;
                    opacity: 0;
                }
            `}</style>
        </div>
    );
}