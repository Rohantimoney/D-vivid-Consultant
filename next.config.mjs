/** @type {import('next').NextConfig} */
const nextConfig = {
    // Disable standalone for Windows compatibility, Render will handle it
    // output: 'standalone',
    images: {
        remotePatterns: [
            {
                protocol: "https",
                hostname: "randomuser.me"
            },
            {
                protocol: "https",
                hostname: "iili.io"
            }
        ]
    },
    experimental: {
        serverComponentsExternalPackages: ['puppeteer'],
        instrumentationHook: true, // Debug logging
    },
    // Render-specific optimizations
    poweredByHeader: false,
    compress: true,
    // Disable ESLint during build for Render deployment
    eslint: {
        ignoreDuringBuilds: true,
    },
    // Fix routing issues on Render
    trailingSlash: false,
    // Ensure proper environment variable handling
    env: {
        CUSTOM_KEY: process.env.CUSTOM_KEY,
    },
};

export default nextConfig;
