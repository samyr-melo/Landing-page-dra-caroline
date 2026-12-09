import type { NextConfig } from "next";

// Política de segurança de conteúdo (CSP) sem restringir scripts/estilos:
// o site usa scripts do Instagram, mapa do Google e scripts inline do Next.js.
// Estas diretivas bloqueiam clickjacking, plugins e envio de formulários para fora.
const contentSecurityPolicy = [
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'none'",
  "form-action 'self'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  // Força HTTPS por 2 anos (só tem efeito quando servido via HTTPS)
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  // Impede que o site seja exibido dentro de iframes de outros domínios
  { key: "X-Frame-Options", value: "DENY" },
  // Impede o navegador de "adivinhar" o tipo de arquivo
  { key: "X-Content-Type-Options", value: "nosniff" },
  // Envia só a origem (sem o caminho) ao abrir links externos
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // Desliga recursos do navegador que o site não usa
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  },
];

const nextConfig: NextConfig = {
  /* config options here */
  poweredByHeader: false,
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
