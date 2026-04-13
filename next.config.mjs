/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',   // 👈 THIS is the key fix

  images: {
    unoptimized: true, // 👈 required for static export
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'avatars.githubusercontent.com',
      },
    ],
  },
}

export default nextConfig