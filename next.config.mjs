const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

/** @type {import('next').NextConfig} */
const nextConfig = basePath
  ? {
      output: "export",
      basePath,
      images: { unoptimized: true },
    }
  : {};

export default nextConfig;
