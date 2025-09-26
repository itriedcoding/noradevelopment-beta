## Nora Development — Discord Bot & Website Development

Advanced, aesthetic black-and-blue themed site built with Next.js App Router, TypeScript, and Tailwind CSS. Includes Vercel Analytics and Speed Insights.

## Getting Started

First, run the development server:

```bash
pnpm dev
pnpm install
```

Open [http://localhost:3000](http://localhost:3000) to see the site.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to load Geist.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy to Vercel

1. Create a new GitHub repository and push this folder.
2. On Vercel, click "Add New Project" and import your repo.
3. Framework preset: Next.js. Build command: `pnpm build`. Output: `.next`.
4. Deploy. Analytics and Speed Insights are already integrated.

Optional: update `metadataBase` in `app/layout.tsx`, and domain in `app/sitemap.ts` and `app/robots.txt/route.ts`.
