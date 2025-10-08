/** @type {import('next').NextConfig} */
const nextConfig = {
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
        serverComponentsExternalPackages: ['puppeteer']
    },
    // Render-specific optimizations
    poweredByHeader: false,
    compress: true,
    // Disable ESLint during build for Render deployment
    eslint: {
        ignoreDuringBuilds: true,
    },
    // Ensure proper environment variable handling
    env: {
        CUSTOM_KEY: process.env.CUSTOM_KEY,
    }
};

export default nextConfig;
