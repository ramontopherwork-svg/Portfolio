# AI Creative Portfolio

A premium, conversion-focused portfolio for an AI Video Editor & AI Content Creator.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Replace first

1. Update `data/site.ts` with your name, email, social links, and booking URL.
2. Replace sample metrics in `components/stats.tsx` with verified numbers.
3. Update projects in `data/projects.ts`; cards and case-study routes are generated automatically.
4. Replace SVG placeholders in `public/images/` with optimized AVIF/WebP thumbnails.
5. Add a compressed `public/videos/hero-montage.mp4` and project videos.
6. Replace the placeholder resume and capability statement in `public/downloads/`.
7. Replace `https://example.com` in metadata, robots, sitemap, and structured data.
8. Connect `components/contact-form.tsx` to Resend, Formspree, HubSpot, or another endpoint.

## Content model

Portfolio projects are CMS-friendly objects in `data/projects.ts`. The same data powers `/work` and `/work/[slug]`.

## Production notes

- Use Vercel Analytics or your preferred analytics platform.
- Compress videos with H.264/WebM, mute autoplay media, and include poster images.
- Keep only verified performance claims and testimonials.
- Run Lighthouse and keyboard-navigation checks before launch.
