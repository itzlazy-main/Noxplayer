# NOXPLAYER

**Your sound. Your space.**

NOXPLAYER is an independently branded music discovery and streaming web application built with Next.js and React. It provides song search, artist and album browsing, streaming playback, playlists, favourites, and account features.

## Product direction

NOXPLAYER is being redesigned with its own visual identity, navigation, player experience, and responsive layouts. Existing features are being reviewed and rebuilt in stages; not every listed feature is guaranteed to be production-ready yet.

## Features

- Search and discover music.
- Stream tracks with playback controls.
- Browse albums and artists.
- Create playlists and save favourites.
- Manage a listening queue.
- Responsive mobile and desktop experience.
- Account sign-in and registration.

## Technology

- Next.js and React
- Tailwind CSS
- Redux Toolkit
- NextAuth
- MongoDB / Mongoose

## Local development

1. Install dependencies with `npm install`.
2. Create `.env.local` using the variables in `.env.example`.
3. Start the app with `npm run dev`.
4. Open `http://localhost:3000`.

For a production build, run `npm run build` and then `npm run start`.

## Deployment

The production site is hosted on Vercel at [noxplayer.dyn.la](https://noxplayer.dyn.la). Configure database, authentication, email, and music-catalogue environment variables in the deployment settings before deploying.

## Upstream licensing notice

This codebase contains portions adapted from the open-source Hayasaka project. The upstream MIT copyright and license notice are retained in [LICENSE](./LICENSE), as required by that license. NOXPLAYER branding and ongoing redesign work are maintained separately.

## License

See [LICENSE](./LICENSE).