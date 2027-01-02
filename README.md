<p align="center">
  <img src="./public/The-HIT-Times1.png" alt="The HIT Times" width="280" />
</p>

<h1 align="center">The HIT Times</h1>

<p align="center">
  Campus stories, sport, and culture from Haldia Institute of Technology — written by students, for students.
</p>

<p align="center">
  <a href="https://www.thehittimes.com/">Live site</a>
  ·
  <a href="https://www.instagram.com/thehittimes/">Instagram</a>
  ·
  <a href="https://www.youtube.com/@thehittimes_">YouTube</a>
  ·
  <a href="./.github/CONTRIBUTING.md">Contribute</a>
</p>

---

Founded in 2013, The HIT Times is the official media group of [Haldia Institute of Technology](https://hithaldia.ac.in/) and one of the earliest student-run tabloids in eastern India. This repository is the newsroom on the web: the homepage, the archive, live match coverage, recruitment, and the admin desk that keeps all of it moving.

If you are here to read, start at [thehittimes.com](https://www.thehittimes.com/). If you are here to ship, keep going.

## What lives here

| Desk | What it does |
| --- | --- |
| **The paper** | Eleven editorial sections, from Monday Hues to Reportopolis, plus article pages and local bookmarks |
| **Match day** | Live and past scoreboards, timelines, and squads |
| **The archive** | Print tabloids as a digital flipbook |
| **Open calls** | Recruitment tracks and seasonal TSP registration |
| **The club** | Alumni directory, about page, and socials |
| **The newsroom** | Admin portal for posts, matches, teams, notices, and push alerts |
| **After hours** | A Phaser campus game for fresher week and anyone who still wants to wander HIT |

## The sections

The homepage leads with **Monday Hues**, **Gazette**, and **Reportopolis**, then the rest of the paper:

`Monday Hues` · `Campus Raid` · `Thursday Article` · `Funny Friday` · `Viral Corner` · `Word Worth Millions` · `College Heracles` · `Nanotips` · `Vernacular` · `Gazette` · `Reportopolis`

## Stack

Next.js 14 App Router, React 18, TypeScript, Tailwind, MongoDB, NextAuth with Google, Firebase for live sessions and notifications, ImageKit for media, and Vercel for hosting.

The homepage is server-rendered: featured stories, notices, and section teasers are loaded before the first HTML response.

## Run it locally

You need **Node.js 22.x** and a MongoDB URI. Atlas must allow your current IP, or the homepage and APIs will fail to connect.

```bash
git clone https://github.com/the-hit-times/The-HIT-Times-Web.git
cd The-HIT-Times-Web
npm install
```

Create `.env.local` in the project root:

```bash
MONGODB_URI=
NEXTAUTH_SECRET=
NEXTAUTH_URL=http://localhost:3000
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=

NEXT_PUBLIC_IMAGEKIT_PUBLIC_KEY=
NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT=
IMAGEKIT_PRIVATE_KEY=

FIREBASE_PROJECT_ID=
FIREBASE_CLIENT_EMAIL=
FIREBASE_PRIVATE_KEY=

EMAIL_USER=
EMAIL_APP_PASS=
```

| Variable | Needed for |
| --- | --- |
| `MONGODB_URI` | Posts, matches, users, forms |
| `NEXTAUTH_*` and `GOOGLE_*` | Sign-in |
| ImageKit keys | Admin and recruitment uploads |
| Firebase admin keys | Live matches and push notifications |
| `EMAIL_*` | Recruitment confirmation mail |

Then:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Other scripts: `npm run build`, `npm start`, `npm run lint`.

`postinstall` patches Next.js font loading so production builds survive extensionless Google Fonts URLs.

## Where things sit

```
src/app/            pages and API routes
src/components/     homepage, matches, forms, admin, game
src/lib/            database, auth helpers, homepage data
src/models/         Mongoose schemas
public/             logos, banners, game art
```

Public routes worth knowing: `/`, `/posts/[postId]`, `/matches`, `/tabloids`, `/alumni`, `/recruitment`, `/tsp`, `/game`, `/admin-portal`.

## Contribute

Read the [contribution guide](./.github/CONTRIBUTING.md) before opening a pull request. Branch names follow `feat/…`, `fix/…`, `docs/…`, and `chore/…`. Commit messages use `type(scope): subject`.

Questions, tips, or a story the site missed: [thehittimes@gmail.com](mailto:thehittimes@gmail.com).
