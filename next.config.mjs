/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    // libsql usa bindings nativos e não deve ser empacotado pelo webpack
    serverComponentsExternalPackages: ["@libsql/client", "libsql"],
  },
};

export default nextConfig;
