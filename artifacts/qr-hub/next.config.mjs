/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.fillout.com' },
      { protocol: 'https', hostname: 'connect.quizmi.space' },
    ],
  },
};

export default nextConfig;
