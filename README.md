# LinkPeaks

Samarth Muktamath's personal link page: one fast, static page that says what I do and how to reach me.

Live at https://linkpeaks.netlify.app/

Built with React, TypeScript, Vite and Tailwind CSS. The fonts are Anek Latin and Yellowtail, self-hosted.

## Run it

Needs Node.js 22.12 or newer.

```sh
npm install
npm run dev      # http://localhost:8080
npm run build    # output in dist/
npm run lint
```

## Edit the content

- Name, hook, role, offer, email and links: `src/profile.ts`
- Page title and link-preview text: `index.html`
- Avatar: `public/avatar.webp` (cut out from `src/assets/prof.jpg`)
- Link-preview banner: `public/share.png`
- Colours and font: `tailwind.config.ts`
