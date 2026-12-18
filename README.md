# LAZYNOX MUSIC

**Your sound. Your space.**

LAZYNOX MUSIC is a music discovery and streaming web app built with **Next.js** and **React**. Search for tracks, explore music, build playlists, save favourites, and listen through a responsive player.

> This project is based on [Hayasaka](https://github.com/himanshu8443/hayasaka), an open-source music streaming project. Original licensing and attribution are retained.

## Features

- Search and discover songs.
- Stream music with play, pause, seek, next, and previous controls.
- Browse song, album, and artist details.
- Create and manage playlists.
- Save favourite tracks.
- Queue tracks and continue listening.
- Responsive layout for mobile and desktop.
- Account sign-in and registration.
- Dark LAZYNOX visual theme.

Music catalogue and playback data are provided through the Saavn API configured for the project.

## Tech stack

- Next.js
- React
- Tailwind CSS
- Redux Toolkit
- NextAuth
- MongoDB / Mongoose

## Run locally

### 1. Clone the repository

```bash
git clone https://github.com/itzlazy-main/Noxplayer.git
cd Noxplayer
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a file named `.env.local` in the project root.

```env
MONGODB_URL=your_mongodb_connection_string
DB_NAME=lazynox_music
JWT_SECRET=your_long_random_secret
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your_long_random_secret
NEXT_PUBLIC_SAAVN_API=https://saavn.dev
```

For Google sign-in, configure these optional variables:

```env
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
```

For email features such as password reset, configure your SMTP credentials:

```env
MAIL_HOST=smtp.gmail.com
MAIL_USER=your_email_address
MAIL_PASS=your_email_app_password
```

Keep `.env.local` private. Never commit database credentials, OAuth secrets, email passwords, or other private keys to GitHub.

### 4. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 5. Create a production build

```bash
npm run build
npm run start
```

## Deployment

The project can be deployed on [Vercel](https://vercel.com/).

1. Import `itzlazy-main/Noxplayer` into Vercel.
2. Add the environment variables from the setup section in **Project Settings → Environment Variables**.
3. Set `NEXTAUTH_URL` to your deployed website's canonical URL.
4. Deploy the project.

A successful deployment still requires valid database, authentication, and API configuration.

## Project

- **Repository:** https://github.com/itzlazy-main/Noxplayer
- **Original project:** https://github.com/himanshu8443/hayasaka
- **Original author:** Hayasaka contributors

## License

This project retains the original **MIT License**. See [LICENSE](./LICENSE) for the license terms and attribution.
