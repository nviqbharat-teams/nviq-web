import type { NextConfig } from "next";
import { NO_ACTIVATION_STATES } from "./src/lib/approvals";

const nextConfig: NextConfig = {
  // Preview and production copies on *.vercel.app and *.amplifyapp.com must never be
  // indexed. The live site (www.naviqbharat.com) does not match.
  async headers() {
    return [
      // Client company profile and its PDF brochures: private, never indexed.
      { source: "/profile", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
      { source: "/brochures/:file*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
      {
        source: "/:path*",
        has: [{ type: "host", value: "(?<host>.*)\\.vercel\\.app" }],
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "(?<host>.*)\\.amplifyapp\\.com" }],
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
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
      // States where we cannot activate: /rto-partner/<state> sends everyone to /rto-partner
      // (temporary, this can change). Its district/RTO URLs go there in one hop too, not
      // through /rto-partner/<state> first. Must stay above the generic rule below.
      ...NO_ACTIVATION_STATES.map((state) => ({
        source: `/rto-partner/${state}/:rest+`,
        destination: "/rto-partner",
        statusCode: 307,
      })),
      // One page per RTO: the partner programme stops at state level. Old district and
      // RTO partner URLs (/rto-partner/{state}/{district}[/{rto}]) move to the state page.
      // /rto-partner/invite is a real page and is left alone.
      {
        source: "/rto-partner/:state((?!invite$)[^/]+)/:rest+",
        destination: "/rto-partner/:state",
        statusCode: 301,
      },
      // UP-24 is Budaun (official uptransport list), not Sambhal: keep the old URLs' equity.
      { source: "/vltd/uttar-pradesh/sambhal/up-24", destination: "/vltd/uttar-pradesh/budaun/up-24", statusCode: 301 },
      { source: "/hi/vltd/uttar-pradesh/sambhal/up-24", destination: "/hi/vltd/uttar-pradesh/budaun/up-24", statusCode: 301 },
      { source: "/truck-passing/uttar-pradesh/sambhal/:area/up-24", destination: "/vltd/uttar-pradesh/budaun/up-24", statusCode: 301 },
    ];
  },
};

export default nextConfig;
