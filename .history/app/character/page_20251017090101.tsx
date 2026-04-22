import Link from "next/link";
import Image from "next/image";

type CharacterEntry = {
  mal_id: number;
  rank: number;
  name: string;
  url: string;
  images: { jpg: { image_url: string } };
  favorites: number;
};"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";

type CharacterEntry = {
  mal_id: number;
  name: string;
  url: string;
  images: { jpg: { image_url: string } };
  favorites: number;
};

export default function TopCharactersPage() {
  const [characters, setCharacters] = useState<CharacterEntry[]>([]);
  const [filteredCharacters, setFilteredCharacters] = useState<CharacterEntry[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const itemsPerPage = 25;

  useEffect(() => {
    async function fetchCharacters() {
      try {
        setIsLoading(true);
        const res = await fetch("https://api.jikan.moe/v4/characters", {
          next: { revalidate: 3600 }
        });
        
        if (!res.ok) {
          throw new Error(`Status ${res.status}`);
        }
        
        const data = await res.json();
        setCharacters(data.data);
        setFilteredCharacters(data.data);
        setError(null);
      } catch (e: any) {
        setError("Gagal memuat daftar karakter. Silakan coba refresh.");
      } finally {
        setIsLoading(false);
      }
    }

    fetchCharacters();
  }, []);

  useEffect(() => {
    if (searchQuery.trim() === "") {
      setFilteredCharacters(characters);
    } else {
      const filtered = characters.filter(char =>
        char.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredCharacters(filtered);
    }
    setCurrentPage(1);
  }, [searchQuery, characters]);

  const totalPages = Math.ceil(filteredCharacters.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentCharacters = filteredCharacters.slice(startIndex, endIndex);

  const getPaginationNumbers = () => {
    const pages = [];
    const maxVisible = 7;
    
    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (currentPage <= 4) {
        for (let i = 1; i <= 5; i++) pages.push(i);
        pages.push('...');
        pages.push(totalPages);
      } else if (currentPage >= totalPages - 3) {
        pages.push(1);
        pages.push('...');
        for (let i = totalPages - 4; i <= totalPages; i++) pages.push(i);
      } else {
        pages.push(1);
        pages.push('...');
        for (let i = currentPage - 1; i <= currentPage + 1; i++) pages.push(i);
        pages.push('...');
        pages.push(totalPages);
      }
    }
    
    return pages;
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 via-pink-50 to-red-50 dark:from-gray-900 dark:via-purple-900/20 dark:to-pink-900/20">
        <div className="text-center">
          <div className="inline-block w-16 h-16 border-4 border-purple-600 border-t-transparent rounded-full animate-spin mb-4"></div>
          <p className="text-lg text-gray-600 dark:text-gray-400">Memuat karakter...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-purple-50 via-pink-50 to-red-50 dark:from-gray-900 dark:via-purple-900/20 dark:to-pink-900/20">
        <div className="max-w-2xl w-full bg-gradient-to-br from-red-50 to-orange-50 dark:from-red-900/30 dark:to-orange-900/30 border-2 border-red-300 dark:border-red-700 rounded-3xl p-10 shadow-2xl text-center">
          <div className="w-24 h-24 bg-gradient-to-br from-red-500 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
            <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h1 className="text-3xl font-extrabold mb-4 bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent">
            Oops! Terjadi Kesalahan
          </h1>
          <p className="text-lg text-gray-700 dark:text-gray-300">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-red-50 dark:from-gray-900 dark:via-purple-900/20 dark:to-pink-900/20 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-block mb-4">
            <h1 className="text-5xl sm:text-6xl font-extrabold bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 bg-clip-text text-transparent mb-2">
              Characters
            </h1>
            <div className="h-1.5 bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 rounded-full"></div>
          </div>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Cari karakter anime dan manga favoritmu
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-8 max-w-2xl mx-auto">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              type="text"
              placeholder="Cari karakter..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-white dark:bg-gray-800 border-2 border-purple-200 dark:border-purple-800 rounded-2xl focus:outline-none focus:ring-4 focus:ring-purple-500/20 focus:border-purple-500 transition-all text-gray-900 dark:text-white placeholder-gray-400 shadow-lg"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>
          {searchQuery && (
            <p className="mt-3 text-sm text-gray-600 dark:text-gray-400 text-center">
              Ditemukan {filteredCharacters.length} karakter
            </p>
          )}
        </div>

        {/* Characters List */}
        {currentCharacters.length === 0 ? (
          <div className="text-center py-20">
            <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700 mb-6 shadow-lg">
              <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-700 dark:text-gray-300 mb-2">
              Karakter Tidak Ditemukan
            </h2>
            <p className="text-gray-500 dark:text-gray-400">
              Coba kata kunci pencarian lain
            </p>
          </div>
        ) : (
          <>
            <div className="space-y-4 mb-8">
              {currentCharacters.map((character, index) => {
                const globalRank = startIndex + index + 1;
                const isTopThree = globalRank <= 3;
                const rankColors = {
                  1: 'from-yellow-400 to-yellow-600',
                  2: 'from-gray-300 to-gray-500',
                  3: 'from-orange-400 to-orange-600'
                };
                
                return (
                  <Link
                    key={character.mal_id}
                    href={`/character/${character.mal_id}`}
                    className="group block"
                  >
                    <div className="relative bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-200 dark:border-gray-700 overflow-hidden">
                      {isTopThree && (
                        <div className="absolute top-0 right-0 w-24 h-24 overflow-hidden">
                          <div className={`absolute top-3 right-[-30px] w-32 bg-gradient-to-r ${rankColors[globalRank as 1 | 2 | 3]} transform rotate-45 text-white text-xs font-bold text-center py-1 shadow-lg`}>
                            TOP {globalRank}
                          </div>
                        </div>
                      )}

                      <div className="flex items-center p-5 sm:p-6">
                        {/* Rank Badge */}
                        <div className={`flex-shrink-0 w-16 h-16 rounded-2xl flex items-center justify-center mr-5 shadow-lg ${
                          isTopThree 
                            ? `bg-gradient-to-br ${rankColors[globalRank as 1 | 2 | 3]}` 
                            : 'bg-gradient-to-br from-gray-400 to-gray-600'
                        }`}>
                          <span className="text-2xl font-extrabold text-white">
                            #{globalRank}
                          </span>
                        </div>

                        {/* Character Image */}
                        <div className="relative flex-shrink-0 mr-5">
                          <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full blur opacity-25 group-hover:opacity-50 transition duration-300"></div>
                          <div className="relative">
                            <Image
                              src={character.images.jpg.image_url}
                              alt={character.name}
                              width={80}
                              height={80}
                              className="w-20 h-20 object-cover rounded-full border-4 border-white dark:border-gray-700 shadow-lg"
                            />
                          </div>
                        </div>
                        
                        {/* Character Info */}
                        <div className="flex-grow min-w-0">
                          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-600 group-hover:to-pink-600 group-hover:bg-clip-text transition-all duration-300 truncate">
                            {character.name}
                          </h2>
                          <div className="flex items-center gap-2 mt-2">
                            <div className="flex items-center gap-1 px-3 py-1 bg-gradient-to-r from-red-500 to-pink-500 rounded-full shadow-md">
                              <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" />
                              </svg>
                              <span className="text-sm font-bold text-white">
                                {character.favorites.toLocaleString()}
                              </span>
                            </div>
                            <span className="text-sm text-gray-500 dark:text-gray-400">
                              favorit
                            </span>
                          </div>
                        </div>

                        {/* Arrow Icon */}
                        <div className="flex-shrink-0 ml-4 opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0 transition-all duration-300">
                          <svg className="w-8 h-8 text-purple-600 dark:text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex flex-wrap justify-center items-center gap-2 mt-12">
                <button
                  onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                  disabled={currentPage === 1}
                  className="px-4 py-2 rounded-xl bg-white dark:bg-gray-800 border-2 border-purple-200 dark:border-purple-800 text-gray-700 dark:text-gray-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-purple-50 dark:hover:bg-purple-900/30 transition-all shadow-md hover:shadow-lg"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>

                {getPaginationNumbers().map((page, index) => (
                  page === '...' ? (
                    <span key={`ellipsis-${index}`} className="px-4 py-2 text-gray-500 dark:text-gray-400">
                      ...
                    </span>
                  ) : (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page as number)}
                      className={`min-w-[44px] px-4 py-2 rounded-xl font-semibold transition-all shadow-md hover:shadow-lg ${
                        currentPage === page
                          ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white scale-110'
                          : 'bg-white dark:bg-gray-800 border-2 border-purple-200 dark:border-purple-800 text-gray-700 dark:text-gray-300 hover:bg-purple-50 dark:hover:bg-purple-900/30'
                      }`}
                    >
                      {page}
                    </button>
                  )
                ))}

                <button
                  onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                  disabled={currentPage === totalPages}
                  className="px-4 py-2 rounded-xl bg-white dark:bg-gray-800 border-2 border-purple-200 dark:border-purple-800 text-gray-700 dark:text-gray-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-purple-50 dark:hover:bg-purple-900/30 transition-all shadow-md hover:shadow-lg"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

async function getTopCharacters(): Promise<CharacterEntry[]> {
  const res = await fetch("https://api.jikan.moe/v4/top/characters", {
    next: { revalidate: 3600 }
  });
  
  if (!res.ok) {
    throw new Error(`Gagal mengambil data Top Characters: Status ${res.status}`);
  }
  
  const data = await res.json();
  return data.data;
}

export default async function TopCharactersPage() {
  let characterList: CharacterEntry[] = [];
  let error: string | null = null;
  
  try {
    characterList = await getTopCharacters();
  } catch (e: any) {
    error = "Gagal memuat daftar Top Characters. Silakan coba refresh.";
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="max-w-2xl w-full bg-gradient-to-br from-red-50 to-orange-50 dark:from-red-900/30 dark:to-orange-900/30 border-2 border-red-300 dark:border-red-700 rounded-3xl p-10 shadow-2xl text-center">
          <div className="w-24 h-24 bg-gradient-to-br from-red-500 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
            <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h1 className="text-3xl font-extrabold mb-4 bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent">
            Oops! Terjadi Kesalahan
          </h1>
          <p className="text-lg text-gray-700 dark:text-gray-300">{error}</p>
        </div>
      </div>
    );
  }

  if (characterList.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700 mb-6 shadow-lg">
            <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-700 dark:text-gray-300 mb-2">
            Belum Ada Data
          </h2>
          <p className="text-gray-500 dark:text-gray-400">
            Tidak ada karakter teratas yang tersedia saat ini
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-red-50 dark:from-gray-900 dark:via-purple-900/20 dark:to-pink-900/20 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-block mb-4">
            <h1 className="text-5xl sm:text-6xl font-extrabold bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 bg-clip-text text-transparent mb-2">
              Top Characters
            </h1>
            <div className="h-1.5 bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 rounded-full animate-pulse"></div>
          </div>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Karakter anime dan manga paling populer dengan jumlah favorit tertinggi
          </p>
        </div>

        {/* Characters List */}
        <div className="space-y-4">
          {characterList.map((character, index) => {
            const isTopThree = character.rank <= 3;
            const rankColors = {
              1: 'from-yellow-400 to-yellow-600',
              2: 'from-gray-300 to-gray-500',
              3: 'from-orange-400 to-orange-600'
            };
            
            return (
              <Link
                key={character.mal_id}
                href={`/character/${character.mal_id}`}
                className="group block animate-fade-in"
              >
                <div className="relative bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-200 dark:border-gray-700 overflow-hidden">
                  {/* Top 3 Badge */}
                  {isTopThree && (
                    <div className="absolute top-0 right-0 w-24 h-24 overflow-hidden">
                      <div className={`absolute top-3 right-[-30px] w-32 bg-gradient-to-r ${rankColors[character.rank as 1 | 2 | 3]} transform rotate-45 text-white text-xs font-bold text-center py-1 shadow-lg`}>
                        TOP {character.rank}
                      </div>
                    </div>
                  )}

                  <div className="flex items-center p-5 sm:p-6">
                    {/* Rank Badge */}
                    <div className={`flex-shrink-0 w-16 h-16 rounded-2xl flex items-center justify-center mr-5 shadow-lg ${
                      isTopThree 
                        ? `bg-gradient-to-br ${rankColors[character.rank as 1 | 2 | 3]}` 
                        : 'bg-gradient-to-br from-gray-400 to-gray-600'
                    }`}>
                      <span className="text-2xl font-extrabold text-white">
                        #{character.rank}
                      </span>
                    </div>

                    {/* Character Image */}
                    <div className="relative flex-shrink-0 mr-5">
                      <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full blur opacity-25 group-hover:opacity-50 transition duration-300"></div>
                      <div className="relative">
                        <Image
                          src={character.images.jpg.image_url}
                          alt={character.name}
                          width={80}
                          height={80}
                          className="w-20 h-20 object-cover rounded-full border-4 border-white dark:border-gray-700 shadow-lg"
                        />
                      </div>
                    </div>
                    
                    {}
                    <div className="flex-grow min-w-0">
                      <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-600 group-hover:to-pink-600 group-hover:bg-clip-text transition-all duration-300 truncate">
                        {character.name}
                      </h2>
                      <div className="flex items-center gap-2 mt-2">
                        <div className="flex items-center gap-1 px-3 py-1 bg-gradient-to-r from-red-500 to-pink-500 rounded-full shadow-md">
                          <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" />
                          </svg>
                          <span className="text-sm font-bold text-white">
                            {character.favorites.toLocaleString()}
                          </span>
                        </div>
                        <span className="text-sm text-gray-500 dark:text-gray-400">
                          favorit
                        </span>
                      </div>
                    </div>

                    {/* Arrow Icon */}
                    <div className="flex-shrink-0 ml-4 opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0 transition-all duration-300">
                      <svg className="w-8 h-8 text-purple-600 dark:text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}