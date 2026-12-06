# Portfolio

Personal site for Anuradha Chintala, frontend developer. Built with Next.js 16 (App Router, Cache Components), React 19, TypeScript and Tailwind CSS 4.

## Run it

You need [Node.js](https://nodejs.org) 20.9 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

To run the production version (the same build Vercel makes):

```bash
npm run build
npm start
```

## Change the content

Everything personal lives in `src/content/`:

- `profile.ts`: headline, intro, About text, links, stats, experience (with an Impact line per job), education, skills and the scrolling stack strip.
- `case-studies.ts`: the six project write-ups. Each one becomes a page at `/work/<slug>`.

To update the resume, replace `public/resume.pdf` and keep the file name.

**Your photo:** put it in `public/` (for example `public/photo.jpg`, ideally a square or 4:5 crop at least 800 px wide) and set `photo: "/photo.jpg"` in `profile.ts`. It then appears in the About section and as a small avatar next to "Open to frontend roles". Until then, the About section shows your initials.

**Screenshots on case-study cards:** put the image in `public/work/` (16:10, for example 1600 × 1000) and add an `image` entry to that case study in `case-studies.ts`, like the one on `crm-dashboards`. Cards without an image show their key result in large type instead. Only use images you're allowed to show publicly.

## Check before you publish

- [ ] **Chetu start date** in `profile.ts`. Your resume says Dec 2023 and Naukri says Apr 2024. Use the date on your offer letter, everywhere.
- [ ] **Degree name** in `profile.ts`. Your resume says B.E. and Naukri says B.Tech. Use what your certificate says.
- [ ] **LinkedIn URL.** Your resume links to `linkedin.com/in/anuradha-chintala`, while Naukri links to `linkedin.com/in/anuradha-chintala-14744524a`. Keep the one that is really yours.
- [ ] **GitHub links.** Set `github` (your profile) and `sourceUrl` (this repository) in `profile.ts`. The GitHub button and the "View source" links appear once they're filled in.
- [ ] **`public/resume.pdf`** is a copy of your current resume. It still has the yellow highlights, and it includes your phone number, which will be public.
- [ ] **Client names.** The site names Macmillan. Check that your contract allows naming them on a public site.
- [ ] **About text.** It's a first draft written in your voice. Edit it until it sounds like you.
- [ ] **Photo.** Add one (see above). Recruiters respond better to a face.
- [ ] **Know the code.** Interviewers will ask about the customers demo and the "How I’d build it with Next.js today" part of each case study. Read them until you can explain every line.

## Put it online (free)

1. Create an empty repository on your personal GitHub account, for example `portfolio`.
2. In this folder:

   ```bash
   git init -b main
   git add -A
   git commit -m "Portfolio site"
   git remote add origin https://github.com/<your-username>/portfolio.git
   git push -u origin main
   ```

3. On [vercel.com](https://vercel.com), sign in with GitHub, choose **Add New → Project**, import the repository and click **Deploy**. No settings are needed.
4. If you use a custom domain, set `NEXT_PUBLIC_SITE_URL` (for example `https://yourname.dev`) in the Vercel project so link previews use it.

## What's where

| Path | What it is |
| --- | --- |
| `src/content/` | All the text: profile, experience, skills and case studies |
| `src/app/page.tsx` | The home page |
| `src/app/work/[slug]/` | Case-study pages, statically generated with `generateStaticParams`, each with its own share image |
| `src/app/lab/customers/` | The Next.js demo: server-side search, filters, sorting and pagination kept in the URL, streamed with Suspense |
| `src/components/` | Home-page sections, header and footer |
| `src/components/HeroShowcase.tsx` | The animated dashboard preview in the hero, with a tab showing the code behind it |
| `src/components/CommandMenu.tsx` | The ⌘K / Ctrl K command menu (also opens with `/`) |

## Checks

```bash
npx tsc --noEmit
npm run lint
npm run build
```

The build should list `/lab/customers` as partially prerendered (◐) and every case study as a prerendered page.
