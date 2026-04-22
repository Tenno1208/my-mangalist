import Link from "next/link";
import Image from "next/image";


type Review = {
mal_id: number;
url: string;
type: 'anime' | 'manga';
review: string;
date: string;
votes: number;
score: number;
user: {
username: string;
url: string;
images: { jpg: { image_url: string } };
};
entry: {
mal_id: number;
url: string;
title: string;
images: { jpg: { image_url: string } };
};
};

// --- FUNGSI FETCH DATA ---

async function getTopReviews(): Promise<Review[]> {
    // ⬅️ Endpoint Top Reviews
    const res = await fetch("https://api.jikan.moe/v4/top/reviews", { next: { revalidate: 3600 } });

    if (!res.ok) {
    throw new Error(`Gagal mengambil data Top Reviews: Status ${res.status}`);
    }

    const data = await res.json();
    return data.data;
    }

    // --- KOMPONEN UTAMA ---

    export default async function TopReviewsPage() {
    let reviews: Review[] = [];
    let error: string | null = null;

    try {
    reviews = await getTopReviews();
    } catch (e: any) {
    console.error(e);
    error = "Gagal memuat daftar review teratas.";
    }

    if (error) {
    return (
    <div className="text-center p-10 bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-300 rounded-lg shadow-md">
        <p className="text-xl font-medium">{error}</p>
    </div>
    );
    }

    if (reviews.length === 0) {
    return (
    <div className="text-center mt-10">
        <p className="text-lg">Tidak ada review teratas yang tersedia saat ini.</p>
    </div>
    );
    }

    return (
    <div>
        <h1 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white">
            Review Anime & Manga Teratas
        </h1>

        <div className="space-y-6">
            {reviews.map((review) => (
            <div key={review.mal_id}
                className="p-5 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700 hover:shadow-xl transition">
                {/* Header Review: User dan Entry */}
                <div className="flex justify-between items-start border-b pb-3 mb-4">
                    {/* User Info */}
                    <Link href={review.user.url} target="_blank" className="flex items-center space-x-3 group">
                    <Image src={review.user.images.jpg.image_url} alt={review.user.username} width={40} height={40}
                        className="rounded-full object-cover" />
                    <div>
                        <p className="font-semibold text-blue-600 dark:text-blue-400 group-hover:underline">
                            {review.user.username}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                            {new Date(review.date).toLocaleDateString()}
                        </p>
                    </div>
                    </Link>

                    {/* Entry Info (Anime/Manga) */}
                    <div className="text-right">
                        <p className="text-xs font-medium uppercase text-red-600 dark:text-red-400">
                            {review.type}
                        </p>
                        <Link href={review.entry.url} target="_blank"
                            className="text-lg font-bold text-gray-900 dark:text-white hover:text-blue-500 transition">
                        {review.entry.title}
                        </Link>
                    </div>
                </div>


                <div
                    className="text-gray-700 dark:text-gray-300 mb-4 whitespace-pre-line overflow-hidden max-h-40 relative">
                    {review.review}
                    <div
                        className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-white dark:from-gray-800 to-transparent">
                    </div>
                </div>

                {/* Footer Review: Score dan Votes */}
                <div className="flex justify-between items-center pt-3 border-t border-gray-100 dark:border-gray-700">
                    <div className="flex items-center space-x-4">
                        <span className="text-xl font-extrabold text-green-600 dark:text-green-400">
                            ⭐ {review.score}
                        </span>
                        <span className="text-sm text-gray-500 dark:text-gray-400">
                            👍 {(review.votes ?? 0).toLocaleString()} Votes
                        </span>
                    </div>
                    {/* Link ke halaman detail review jika Jikan API menyediakannya */}
                    <Link href={review.url} target="_blank"
                        className="text-sm text-blue-600 dark:text-blue-400 hover:underline">
                    Baca Selengkapnya →
                    </Link>
                </div>
            </div>
            ))}
        </div>
    </div>
    );
    }
