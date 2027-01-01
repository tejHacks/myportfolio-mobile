// Projects that are no longer on the site.
const retired = ["stacklab", "flow", "pawfit", "dogwalk", "watch-face", "cribnest", "selah", "terminalmaster", "scribe", "smoothspeex", "faithquotes", "beatpd", "mocho", "speaker-diarization"];

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { unoptimized: true },
  redirects: async () => [
    // Screenshots are WebP now; the blog and READMEs still link to the old names.
    { source: "/projects/:slug/:file([^/]+)\\.(png|jpg|jpeg)", destination: "/projects/:slug/:file.webp", permanent: false },
    { source: `/projects/:slug(${retired.join("|")})`, destination: "/projects", permanent: false },
  ],
};

export default nextConfig;
