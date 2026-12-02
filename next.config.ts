import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 기본 보안 헤더. HSTS는 Vercel이 붙인다. 광고(AdSense)에 영향을 주지 않는 항목만 둔다.
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
