# Sayfullah Baruna Prayoga, portfolio

Personal website built with Next.js, React, TypeScript, Tailwind CSS and Motion.

## Run it on your computer

You need [Node.js](https://nodejs.org) 20.9 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000. To test the real build: `npm run build`, then `npm start`.

## Put it online with Vercel (free)

1. Create an empty repository on GitHub, for example `portfolio`. Then, in this folder:
   ```bash
   git init
   git add .
   git commit -m "Portfolio website"
   git branch -M main
   git remote add origin https://github.com/praygaa01/portfolio.git
   git push -u origin main
   ```
2. Go to https://vercel.com/new, sign in with GitHub and import the repository. Keep all default settings.
3. Add the environment variables below, then press **Deploy**.

Every later `git push` updates the website by itself.

### Environment variables

Set these in Vercel under **Settings > Environment Variables**, then redeploy. For local work, copy `.env.example` to `.env.local`. Never commit `.env.local`.

| Name | Needed | What it does |
|---|---|---|
| `RESEND_API_KEY` | For the contact form | Key from https://resend.com (free plan) |
| `CONTACT_TO_EMAIL` | For the contact form | Where messages arrive |
| `CONTACT_FROM_EMAIL` | No | Sender, after you verify your own domain in Resend |
| `NEXT_PUBLIC_SITE_URL` | With your own domain | For example `https://sayfullah.dev`. Without it, the Vercel address is used |

Until you verify a domain, Resend only delivers to the email address of your own Resend account, so use that address for `CONTACT_TO_EMAIL`. If the form is not connected, visitors see an error and a link to LinkedIn. It never pretends that a message was sent.

### Your own domain

1. In Vercel, open **Settings > Domains** and add the domain.
2. Copy the DNS records that Vercel shows to the company where you bought it.
3. Set `NEXT_PUBLIC_SITE_URL` to the new address and redeploy.

## Change the content

All content is in `src/content`. Save, push, and the site updates.

| I want to change | File |
|---|---|
| Headline, intro, CV, email, availability | `site-config.ts` |
| Projects and case studies | `projects.ts` |
| Skills | `skills.ts` |
| Education and internship | `experience.ts` |
| Social links | `social-links.ts` |
| Music, videos and public numbers | `music.ts` |
| The "About" text | `src/components/about.tsx` |

**Add a project.** Put screenshots in `public/projects`, copy an entry in `projects.ts` and change its fields. The card, filters, case study page, skill evidence and sitemap update by themselves. Empty optional fields are hidden.

**Hide a project.** Add `hidden: true,` to its entry in `projects.ts`. Delete the line to show it again.

**Add a release.** Copy an entry in `music.ts`. On Spotify choose **Share > Embed** to get the embed address.

**Add a video.** Add its ID, the part after `v=` in the YouTube address, to `videos` in `music.ts`.

**Update the listener numbers.** Change `stats` and `checkedOn` together in `music.ts`.

**Change your photo.** Replace `public/sayfullah.jpg` with a portrait in the same 4:5 shape.

**Update your CV.** Replace `public/Sayfullah-Baruna-Prayoga-CV.pdf` and keep the file name. If dates or roles changed, update `experience.ts` too.

**New GitHub repositories** without a case study appear under "Also on GitHub" within a day if they are public and have a description. To hide one, add its name to `hiddenRepos` in `projects.ts`.

## The travelling bars

The 340 bars are real results from the Indonesia Food Price Intelligence project: weekly price volatility for 10 foods in 34 provinces, stored in `src/content/signal.json`. They stay on the home page from top to bottom and change shape as you scroll:

| Where | Shape |
|---|---|
| Hero | A bar chart or waveform. "Hear the data" plays every value as a note |
| About | Three rows that show how the voucher effect disappears |
| Between sections | A ruler on the right edge that shows your scroll position |
| Music | A waveform you can strum |
| Contact | A picture of the message being typed |

`src/components/signal-field.tsx` draws them. An element with `data-stage` marks where they land. Headings use `kinetic.tsx`, and pictures open with `bar-reveal.tsx`. Visitors who ask their device for reduced motion get the shapes without the movement.

## More

- [What still needs your confirmation](docs/missing-information.md)
- [Project and content inventory](docs/inventory.md)
