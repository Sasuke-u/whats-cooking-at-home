# What's Cooking At Home?

Pick the ingredients you have at home and discover Telugu home-style dishes you can cook. Built with React, TypeScript, Vite, Tailwind CSS, React Router, React Three Fiber (`three` + `@react-three/drei`), GSAP ScrollTrigger, and Lenis. No backend or login required — recipes live in local JSON and favourites/fridge selections are saved in `localStorage`.

## Scripts

```bash
npm install
npm run dev        # Start local dev server
npm run typecheck  # TypeScript check
npm run build      # Production build into dist/
npm run preview    # Preview the production dist/ build
```

## Adding Your Own Photos

Drop dish photos into `public/images/` (see `public/images/README.md` for all 30 filenames and the hero slot):
- Hero photo: `public/images/hero-dish.jpg` → set `HERO_DISH_PHOTO` in `src/data/popularDishes.ts`
- Dish photos: `public/images/dishes/<id>.jpg` → set `"image"` in `src/data/recipes.json`

## Deployment

The production build outputs static files into `dist/`. SPA routing fallbacks are already included:
- **Vercel:** `vercel.json` is preconfigured (import the repo and deploy).
- **Netlify / Cloudflare Pages:** `public/_redirects` is copied into `dist/_redirects` automatically. Build command: `npm run build`, output directory: `dist`.
