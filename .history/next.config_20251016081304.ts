/** @type {import('next').NextConfig} */
const nextConfig = {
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