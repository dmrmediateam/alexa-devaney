/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    /*
     * Listing photos resize at wsrv.nl (lib/image-loader.ts), not Vercel:
     * MLS feeds churn, so Vercel's optimizer billed heavily for images seen
     * once. Same sized WebP for the visitor, zero Vercel image billing.
     */
    loader: "custom",
    loaderFile: "./lib/image-loader.ts",
  },
};

nextConfig.redirects = async () => [
  // One search page. /search was a stub form that only handed off to
  // /listings; old links and printed material still land in the right place.
  { source: "/search", destination: "/listings", permanent: true },
  // The client's way in: /studio lands on the branded portal, which hands off
  // to Sanity's sign-in. Point it straight at the Studio instead if the team
  // would rather skip the front door.
  { source: "/studio", destination: "/client-portal", permanent: false },
];

export default nextConfig;
