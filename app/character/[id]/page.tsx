import Image from "next/image";
import Link from "next/link";

type CharacterDetail = {
mal_id: number;
name: string;
name_kanji: string | null;
nicknames: string[];
favorites: number;
about: string | null;
images: { jpg: { image_url: string } };
};

type AnimeMangaEntry = {
role: string;
anime?: { mal_id: number; title: string; images: { jpg: { image_url: string } } };
manga?: { mal_id: number; title: string; images: { jpg: { image_url: string } } };
};

type VoiceActor = {
person: {
mal_id: number;
name: string;
images: { jpg: { image_url: string } };
};
language: string;
};


async function fetchData(url: string) {
const res = await fetch(url, { next: { revalidate: 3600 } });
if (!res.ok) {
if (url.includes('/full')) {
throw new Error("Karakter tidak ditemukan.");
}
return { data: [] };
}
return res.json();
}

async function getCharacterData(id: string) {
const [detailRes, animeRes, mangaRes, voiceRes] = await Promise.all([
  fetchData(`https://api.jikan.moe/v4/characters/${id}/full`),
  fetchData(`https://api.jikan.moe/v4/characters/${id}/anime`),
  fetchData(`https://api.jikan.moe/v4/characters/${id}/manga`),
  fetchData(`https://api.jikan.moe/v4/characters/${id}/voices`),
]);


return {
detail: detailRes.data as CharacterDetail,
animeography: animeRes.data as AnimeMangaEntry[],
mangaography: mangaRes.data as AnimeMangaEntry[],
voices: Array.isArray(voiceRes.data) ? voiceRes.data : [],
};
}

export default async function CharacterPage({
params,
}: {
params: { id: string };
}) {
let data;
try {
data = await getCharacterData(params.id);
} catch (e) {
return (
<div className="min-h-screen flex items-center justify-center p-4">
    <div
        className="max-w-2xl w-full bg-gradient-to-br from-red-50 to-orange-50 dark:from-red-900/30 dark:to-orange-900/30 border-2 border-red-300 dark:border-red-700 rounded-3xl p-10 shadow-2xl text-center">
        <div
            className="w-24 h-24 bg-gradient-to-br from-red-500 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
            <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        </div>
        <h1
            className="text-4xl font-extrabold mb-4 bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent">
            404 - Karakter Tidak Ditemukan
        </h1>
        <p className="text-lg text-gray-700 dark:text-gray-300 mb-8">
            Karakter dengan ID <span className="font-bold text-red-600 dark:text-red-400">{params.id}</span> tidak ada
            di database.
        </p>
        <Link href="/character"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-700 hover:to-orange-700 text-white font-bold rounded-2xl shadow-lg transition transform hover:scale-105">
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        Kembali ke Daftar
        </Link>
    </div>
</div>
);
}

const { detail, animeography, mangaography } = data;

const renderList = (list: AnimeMangaEntry[], type: 'anime' | 'manga') => {
const filteredList = list.filter(item =>
(type === 'anime' && item.anime) || (type === 'manga' && item.manga)
);

if (filteredList.length === 0) {
return (
<div
    className="text-center py-12 bg-gradient-to-br from-gray-50 to-white dark:from-gray-800 dark:to-gray-900 rounded-2xl border border-gray-200 dark:border-gray-700">
    <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
    </svg>
    <p className="text-gray-500 dark:text-gray-400 font-medium">
        Tidak ada {type} yang tercatat
    </p>
</div>
);
}

return (
<div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
    {filteredList.map((item) => {
    const entry = type === 'anime' ? item.anime : item.manga;
    if (!entry) return null;

    return (
    <Link key={entry.mal_id} href={`/${type}/${entry.mal_id}`}
        className="group relative bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-200 dark:border-gray-700">
    <div className="relative aspect-[3/4] overflow-hidden">
        <Image src={entry.images.jpg.image_url} alt={entry.title} width={200} height={280}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
        <div
            className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        </div>
    </div>

    <div className="p-3">
        <p
            className="text-sm font-bold text-gray-900 dark:text-white truncate mb-1 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition">
            {entry.title}
        </p>
        <span
            className="inline-block px-2 py-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs font-semibold rounded-full">
            {item.role}
        </span>
    </div>
    </Link>
    );
    })}
</div>
);
};

return (
<div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-black py-8">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Link href="/character"
            className="inline-flex items-center gap-2 px-6 py-3 bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg hover:bg-white dark:hover:bg-gray-800 text-gray-900 dark:text-white font-semibold rounded-2xl shadow-lg transition transform hover:scale-105 mb-8 border border-gray-200 dark:border-gray-700">
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        Kembali
        </Link>

        {/* Main Content */}
        <div
            className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl rounded-3xl shadow-2xl p-6 lg:p-10 border border-gray-200 dark:border-gray-700 space-y-10">

            {/* Character Detail Section */}
            <section>
                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Character Image */}
                    <div className="lg:col-span-1">
                        <div className="relative group">
                            <div
                                className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-pink-600 rounded-3xl blur opacity-25 group-hover:opacity-50 transition duration-300">
                            </div>
                            <div className="relative">
                                <Image src={detail.images.jpg.image_url} alt={detail.name} width={400} height={560}
                                    className="w-full object-cover rounded-2xl shadow-2xl" priority />
                            </div>
                        </div>
                    </div>

                    {/* Character Info */}
                    <div className="lg:col-span-2 space-y-6">
                        <div>
                            <h1
                                className="text-4xl lg:text-5xl font-extrabold mb-3 bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 bg-clip-text text-transparent leading-tight">
                                {detail.name}
                            </h1>
                            {detail.name_kanji && (
                            <p className="text-2xl text-gray-600 dark:text-gray-400 mb-4 font-medium">
                                {detail.name_kanji}
                            </p>
                            )}

                            {/* Favorites Badge */}
                            <div
                                className="inline-flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-red-500 to-pink-500 rounded-full shadow-lg">
                                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                                    <path
                                        d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" />
                                </svg>
                                <span className="text-lg font-bold text-white">
                                    {detail.favorites.toLocaleString()} favorit
                                </span>
                            </div>

                            {/* Nicknames */}
                            {detail.nicknames.length > 0 && (
                            <div className="mt-4">
                                <h3 className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-2">Alias:</h3>
                                <div className="flex flex-wrap gap-2">
                                    {detail.nicknames.map((nickname, idx) => (
                                    <span key={idx}
                                        className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full text-sm font-medium">
                                        {nickname}
                                    </span>
                                    ))}
                                </div>
                            </div>
                            )}
                        </div>

                        {/* About Section */}
                        <div
                            className="bg-gradient-to-br from-gray-50 to-white dark:from-gray-800 dark:to-gray-900 p-6 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-lg">
                            <h2
                                className="text-2xl font-bold mb-4 flex items-center gap-3 text-gray-900 dark:text-white">
                                <span
                                    className="w-1 h-8 bg-gradient-to-b from-purple-600 to-pink-600 rounded-full"></span>
                                Tentang
                            </h2>
                            <div className="max-h-80 overflow-y-auto pr-2 custom-scrollbar">
                                <p className="text-gray-700 dark:text-gray-300 whitespace-pre-line leading-relaxed">
                                    {detail.about ?? "Informasi karakter belum tersedia."}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Voice Actors Section */}
            <section>
                <div className="flex items-center gap-3 mb-6">
                    <span className="w-1 h-10 bg-gradient-to-b from-green-600 to-emerald-600 rounded-full"></span>
                    <div>
                        <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white">
                            Pengisi Suara
                        </h2>
                        <p className="text-gray-600 dark:text-gray-400 text-sm">
                            Aktor yang mengisi suara karakter ini di berbagai bahasa
                        </p>
                    </div>
                </div>

                {(data.voices?.length ?? 0) > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                    {data.voices.map((voice) => (
                    <Link key={voice.person.mal_id} href={`/people/${voice.person.mal_id}`}
                        className="group relative bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-200 dark:border-gray-700">
                    <div className="relative aspect-[3/4] overflow-hidden">
                        <Image src={voice.person.images.jpg.image_url} alt={voice.person.name} width={200} height={280}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                        <div
                            className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        </div>
                    </div>

                    <div className="p-3">
                        <p
                            className="text-sm font-bold text-gray-900 dark:text-white truncate mb-1 group-hover:text-green-600 dark:group-hover:text-green-400 transition">
                            {voice.person.name}
                        </p>
                        <span
                            className="inline-block px-2 py-1 bg-gradient-to-r from-green-500 to-emerald-500 text-white text-xs font-semibold rounded-full">
                            {voice.language}
                        </span>
                    </div>
                    </Link>
                    ))}
                </div>
                ) : (
                <div
                    className="text-center py-12 bg-gradient-to-br from-gray-50 to-white dark:from-gray-800 dark:to-gray-900 rounded-2xl border border-gray-200 dark:border-gray-700">
                    <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor"
                        viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                            d="M9 12h6m2 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <p className="text-gray-500 dark:text-gray-400 font-medium">
                        Tidak ada data pengisi suara yang tersedia.
                    </p>
                </div>
                )}
            </section>


            {/* Animeography Section */}
            <section>
                <div className="flex items-center gap-3 mb-6">
                    <span className="w-1 h-10 bg-gradient-to-b from-blue-600 to-cyan-600 rounded-full"></span>
                    <div>
                        <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white">
                            Penampilan di Anime
                        </h2>
                        <p className="text-gray-600 dark:text-gray-400 text-sm">
                            Semua anime yang menampilkan karakter ini
                        </p>
                    </div>
                </div>
                {renderList(animeography, 'anime')}
            </section>

            {/* Mangaography Section */}
            <section>
                <div className="flex items-center gap-3 mb-6">
                    <span className="w-1 h-10 bg-gradient-to-b from-orange-600 to-red-600 rounded-full"></span>
                    <div>
                        <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white">
                            Penampilan di Manga
                        </h2>
                        <p className="text-gray-600 dark:text-gray-400 text-sm">
                            Semua manga yang menampilkan karakter ini
                        </p>
                    </div>
                </div>
                {renderList(mangaography, 'manga')}
            </section>
        </div>
    </div>
</div>
);
}
