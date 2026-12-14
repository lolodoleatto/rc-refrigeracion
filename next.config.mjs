/** @type {import('next').NextConfig} */
const nextConfig = {
  // Genera un sitio 100% estático en /out (sirve en Vercel, Hostinger o cualquier hosting)
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
};
export default nextConfig;
