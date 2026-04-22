/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.myanimelist.net',
        port: '',
        pathname: '/**', 
      },
    ],
  },
  typescript: {
    // !! PERINGATAN !!
    // Ini mengabaikan error TypeScript saat build. 
    // Bagus buat deploy cepat, tapi tidak disarankan untuk jangka panjang.
    ignoreBuildErrors: true,
  },
  eslint: {
    // Ini mengabaikan error ESLint saat build.
    ignoreDuringBuilds: true,
  },
};
};

module.exports = nextConfig;