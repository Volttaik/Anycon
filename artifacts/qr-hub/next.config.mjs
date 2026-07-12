/** @type {import('next').NextConfig} */
const nextConfig = {
  allowedDevOrigins: ['*.replit.dev', '*.riker.replit.dev'],
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.fillout.com' },
      { protocol: 'https', hostname: 'connect.quizmi.space' },
    ],
  },
};

export default nextConfig;
