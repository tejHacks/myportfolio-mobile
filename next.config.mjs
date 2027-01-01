// Projects that are no longer on the site.
const retired = ["stacklab", "flow", "pawfit", "dogwalk", "watch-face", "cribnest", "selah", "terminalmaster", "scribe", "smoothspeex", "faithquotes", "beatpd", "mocho"];

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { unoptimized: true },
  redirects: async () => [{ source: `/projects/:slug(${retired.join("|")})`, destination: "/projects", permanent: false }],
};

export default nextConfig;
