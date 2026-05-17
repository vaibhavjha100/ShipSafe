/** @type {import('next').NextConfig} */
const nextConfig = {
  // Removed 'output: standalone' to allow 'next start' to work properly
  // For Vercel deployment, standalone mode is automatically handled
  experimental: {
    serverActions: {
      bodySizeLimit: '2mb',
    },
  },
  webpack: (config) => {
    // Exclude Python files from webpack
    config.externals = config.externals || [];
    config.externals.push({
      'python': 'commonjs python'
    });
    return config;
  },
};

module.exports = nextConfig;

// Made with Bob
