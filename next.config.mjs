/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async headers() {
    // The 3D lobby files are large and rarely change: reuse them for a day, then refresh quietly
    return [{ source: "/hero/lobby/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }] }];
  },
  async redirects() {
    return [
      // The 35-70 TR series is GAMI's GPUV; the old URL carried the wrong model name.
      {
        source: "/catalogue/gpuj-double-tier-rooftop-units",
        destination: "/catalogue/gpuv-large-rooftop-units",
        permanent: true,
      },
    ];
  },
};
export default nextConfig;
