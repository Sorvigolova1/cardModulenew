import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    distDir: '.next',

    images: {
        domains: ['picsum.photos', 'localhost'],
        remotePatterns: [
            {
                protocol: 'https',
                hostname: '**',
            },
        ],
    },

    reactStrictMode: true,
};


module.exports = nextConfig;