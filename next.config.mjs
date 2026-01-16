/** @type {import('next').NextConfig} */
const nextConfig = {
    // output: 'export',
    images: {
        // unoptimized: true,
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'eazotel-client-webp-image.s3.ap-south-1.amazonaws.com',
                // port: '',
                // pathname: '/**',
            },
        ],
    },
    trailingSlash: true,
};

export default nextConfig;