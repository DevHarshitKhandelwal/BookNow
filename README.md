# BookNow

BookNow is a movie ticket booking application for discovering movies, viewing showtimes, selecting seats, and managing bookings. It includes a customer-facing React app and an Express API with MongoDB persistence.

**GitHub repository:** [DevHarshitKhandelwal/BookNow](https://github.com/DevHarshitKhandelwal/BookNow)

**Live demo:** [BookNow](https://booknow-frontend-uib2.onrender.com/)

## Screenshots

### Customer home page

![BookNow customer home page](./legacy-home-demo.png)

### Admin dashboard

![BookNow admin dashboard](./legacy-admin-demo.png)

## Features

- Movie catalogue, details, and upcoming showtimes
- Seat selection and booking checkout with Stripe
- Clerk authentication and user favorites
- User booking history
- Admin dashboard for show and booking management
- Trailer listings, email notifications, and scheduled background jobs

## Tech stack

- **Client:** React, Vite, React Router, Tailwind CSS
- **Server:** Node.js, Express
- **Database:** MongoDB with Mongoose
- **Authentication:** Clerk
- **Payments:** Stripe
- **Movies:** TMDB API
- **Background jobs:** Inngest
- **Media and email:** Cloudinary and SMTP/Nodemailer

## Requirements

- Node.js 18 or newer
- npm
- MongoDB (local or hosted)
- Clerk application keys
- TMDB API key
- Stripe keys (use test keys for local development)
- Inngest and SMTP credentials for background jobs and email

## Getting started

### 1. Install dependencies

From the project root:

```console
cd server
npm install
cd ../client
npm install
cd ..
```

### 2. Configure the backend

Create `server/.env`:

```env
MONGODB_URI=mongodb://127.0.0.1:27017/BookNow
CLERK_PUBLISHABLE_KEY=pk_test_your-clerk-publishable-key
CLERK_SECRET_KEY=sk_test_your-clerk-secret-key
TMDB_API_KEY=your-tmdb-api-key
STRIPE_PUBLISHABLE_KEY=pk_test_your-stripe-publishable-key
STRIPE_SECRET_KEY=sk_test_your-stripe-secret-key
STRIPE_WEBHOOK_SECRET=whsec_your-stripe-webhook-secret
INNGEST_EVENT_KEY=your-inngest-event-key
INNGEST_SIGNING_KEY=your-inngest-signing-key
SENDER_EMAIL=bookings@example.com
SMTP_USER=your-smtp-username
SMTP_PASS=your-smtp-password
CLIENT_URL=http://localhost:5173
```

Use the Clerk publishable and secret keys from the same Clerk application. `MONGODB_URI` should include the database name; the server connects to the URI as provided.

### 3. Configure the client

Create `client/.env`:

```env
VITE_CURRENCY=$
VITE_CLERK_PUBLISHABLE_KEY=pk_test_your-clerk-publishable-key
VITE_BASE_URL=http://localhost:3000
VITE_TMDB_IMAGE_BASE_URL=https://image.tmdb.org/t/p/original
```

Only the Clerk **publishable** key belongs in the client. Never put secret keys in `client/.env` or expose them in frontend code. Restart Vite after changing environment variables.

### 4. Seed sample movies and trailers (optional)

The seed command inserts the sample movies and trailers and creates one upcoming showtime for each movie that has no shows yet:

```console
cd server
npm run seed:demo
```

Show dates and times are randomly generated within the next week. Ticket prices are selected from the sample values in the seed data. The command does not create users or bookings and skips existing movies and movies that already have shows. Use Stripe test keys when trying sample bookings.

### 5. Start the app

Run the backend in one terminal:

```console
cd server
npm run server
```

Run the frontend in another terminal:

```console
cd client
npm run dev
```

Open [http://localhost:5173](http://localhost:5173). The API listens on [http://localhost:3000](http://localhost:3000).

## Useful commands

| Location | Command | Purpose |
| --- | --- | --- |
| `client` | `npm run dev` | Start the Vite development server |
| `client` | `npm run build` | Create the production client build |
| `client` | `npm run preview` | Preview the production build |
| `client` | `npm run lint` | Run ESLint |
| `server` | `npm run server` | Start the API with Nodemon |
| `server` | `npm start` | Start the API with Node |
| `server` | `npm run seed:demo` | Seed sample movies, shows, and trailers |

## API overview

Public endpoints:

- `GET /api/show/all` — list movies with upcoming shows
- `GET /api/show/:movieId` — movie details and upcoming showtimes
- `GET /api/trailer/all` — list trailers
- `GET /api/booking/seats/:showId` — get occupied seats for a show

Authenticated or admin endpoints:

- `POST /api/booking/create` — create a booking and Stripe checkout session
- `GET /api/user/bookings` — get the signed-in user's bookings
- `GET /api/user/favorites` — get the signed-in user's favorites
- `POST /api/user/update-favorite` — update a favorite
- `GET /api/admin/dashboard` — get admin dashboard data
- `GET /api/admin/all-shows` — list upcoming shows for admins
- `GET /api/admin/all-bookings` — list bookings for admins

The Inngest handler is mounted at `/api/inngest`; the Stripe webhook is mounted at `/api/stripe`.

## Project structure

```text
BookNow/
├── client/
│   ├── public/
│   └── src/
│       ├── assets/       # Static assets
│       ├── components/   # Shared and admin UI components
│       ├── context/      # Shared application state
│       └── pages/        # Customer and admin pages
└── server/
    ├── configs/          # Database, email, and service configuration
    ├── controllers/      # API request handlers
    ├── inngest/          # Background jobs
    ├── middleware/       # Authentication and authorization
    ├── models/           # MongoDB models
    ├── routes/           # Express routes
    ├── scripts/          # Seed and maintenance scripts
    └── seeds/            # Sample seed data
```

## Security notes

- `.env` files are excluded by the root `.gitignore`; commit only placeholder examples.
- Do not commit Clerk, Stripe, MongoDB, SMTP, or other service secrets.
- Use test-mode payment keys locally and configure production secrets in your hosting provider.
- Verify `git status` before pushing to ensure local environment files are not staged.

## Deploy to Render

The root `render.yaml` is a Render Blueprint that creates both the Express API and the Vite static site. It also runs the idempotent demo seed once after the API's first successful deploy.

1. Push the repository to GitHub.
2. In Render, choose **New → Blueprint**, connect the repository, and deploy the Blueprint.
3. Enter the requested secrets when prompted. Use a hosted MongoDB URI (for example, MongoDB Atlas); Render does not create a MongoDB database for this project.
4. Add the deployed frontend URL to Clerk's allowed origins and redirect URLs, and configure Stripe's webhook to `https://booknow-api.onrender.com/api/stripe`.

The Blueprint connects the frontend to the API and configures client-side route rewrites. The frontend URL is `https://booknow-frontend-uib2.onrender.com`; if you rename the frontend service or use a custom domain, update `CLIENT_URL` on the API service to match. Free API services may sleep when idle and take longer to respond to the first request.

## GitHub setup

After creating an empty repository on GitHub, initialize and push this project from its root folder:

```console
git init
git add .
git status
git commit -m "Initial BookNow release"
git branch -M main
git remote add origin https://github.com/DevHarshitKhandelwal/BookNow.git
git push -u origin main
```

If a Git remote is already configured, do not add a second `origin`.

## License

No license file is currently included. Add a license before granting others permission to reuse or distribute this project.
