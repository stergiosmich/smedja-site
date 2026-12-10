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
