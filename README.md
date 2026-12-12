# smedja-site

Site του Smedja studio. Next.js (App Router) + Tailwind 4 + next-intl, deploy στο Vercel.

- Ελληνικά στο `/`, αγγλικά στο `/en`. Κείμενα: `messages/el.json`, `messages/en.json`.
- Έργα: `src/content/projects.ts`. Screenshot ανά έργο: `public/work/<slug>.jpg` (16:9 ή 4:3). Χωρίς εικόνα εμφανίζεται τυπογραφικό placeholder.
- Blog: `src/content/blog/<el|en>/<slug>.mdx` (ίδιο slug και στις δύο γλώσσες).
- Φόρμα: Formspree. Βάλε `NEXT_PUBLIC_FORMSPREE_ID` στο Vercel (το id από `https://formspree.io/f/<id>`).

```bash
npm install
npm run dev
```

## Coming soon

Στο `smedja.gr` (και `www`) όλες οι σελίδες δείχνουν τη σελίδα coming soon. Τα URL `*.vercel.app` δείχνουν ολόκληρο το site για preview.
Για να ανοίξει το κανονικό site: Vercel → Settings → Environment Variables → `SITE_LIVE` = `1` (Production), και μετά Redeploy.

## Κρυφά έργα

Ένα έργο με `hidden: true` στο `src/content/projects.ts` δεν εμφανίζεται πουθενά (τώρα: Meteora e-Bike).
