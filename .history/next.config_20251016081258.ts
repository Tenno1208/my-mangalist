/** @type {import('next').NextConfig} */
const nextConfig = {
  // Tambahkan objek ini untuk mengizinkan gambar dari domain MyAnimeList
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.myanimelist.net',
        port: '',
        pathname: '/images/manga/**', // Opsi: Batasi path jika diperlukan
      },
    ],
  },
};

module.exports = nextConfig;