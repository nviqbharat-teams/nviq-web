import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "naviqbharat.com",
          },
        ],
        destination: "https://www.naviqbharat.com/:path*",
        statusCode: 301,
      },
      {
        source: "/:path*",
        has: [
          {
            type: "header",
            key: "x-forwarded-proto",
            value: "http",
          },
          {
            type: "host",
            value: "www.naviqbharat.com",
          },
        ],
        destination: "https://www.naviqbharat.com/:path*",
        statusCode: 301,
      },
      // One page per RTO: the partner programme stops at state level. Old district and
      // RTO partner URLs (/rto-partner/{state}/{district}[/{rto}]) move to the state page.
      // /rto-partner/invite is a real page and is left alone.
      {
        source: "/rto-partner/:state((?!invite$)[^/]+)/:rest+",
        destination: "/rto-partner/:state",
        statusCode: 301,
      },
    ];
  },
};

export default nextConfig;
