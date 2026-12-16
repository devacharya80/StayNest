# StayNest

**Property rental web application built with Node.js, Express, MongoDB, and EJS.**

[Live application](https://airbnb-3p9y.onrender.com/listings) · [Source code](https://github.com/devacharya80/StayNest)

StayNest is a server-rendered rental listings application. Users can browse properties, create accounts, publish listings with images, and leave reviews. Authenticated listing owners can edit or delete their listings.

## Features

- **Accounts and sessions:** Passport Local authentication with Express sessions and MongoDB-backed user models.
- **Property management:** Create, view, search, update, and delete listings. Ownership middleware protects listing changes.
- **Reviews:** Post and delete property reviews, with checks for the review author.
- **Images and locations:** Upload property images to Cloudinary and geocode locations using Mapbox.
- **Input validation:** Joi validation for listing and review submissions.

## Tech stack

| Area | Technology |
| --- | --- |
| Server and views | Node.js, Express 5, EJS, ejs-mate |
| Database | MongoDB, Mongoose |
| Authentication | Passport.js, passport-local, express-session |
| File uploads | Multer, Cloudinary |
| Maps and geocoding | Mapbox SDK |
| Validation | Joi |

## Run locally

**Prerequisites:** Node.js 24, npm, a MongoDB connection string, and accounts/credentials for Cloudinary and Mapbox.

1. Clone and install dependencies:

   ```bash
   git clone https://github.com/devacharya80/StayNest.git
   cd StayNest
   npm install
   ```

2. Create a local `.env` file in the repository root (it is excluded by `.gitignore`):

   ```dotenv
   ATLASDB_URL=
   SECRET=
   CLOUD_NAME=
   CLOUD_API_KEY=
   CLOUD_API_SECRET=
   MAP_TOKEN=
   PORT=3000
   ```

   Use your own credentials. `ATLASDB_URL` is the MongoDB connection URI, `SECRET` signs sessions, and `MAP_TOKEN` must be a valid Mapbox access token. Keep the `.env` file and credentials private.

3. Start the server:

   ```bash
   npm start
   ```

4. Open [http://localhost:3000/listings](http://localhost:3000/listings).

## Project structure

- `app.js` — Express application, middleware, routes, and database connection
- `controllers/` and `routes/` — Listing, review, and account workflows
- `models/` — Mongoose models
- `views/` — EJS page templates
- `middleware.js` and `schema.js` — Access checks and Joi validation
- `cloudConfig.js` — Cloudinary upload configuration

## Notes

The project retains its original EJS and Express architecture; it has not been rewritten in React. Local development requires valid external service credentials. The repository's `npm test` script is currently a placeholder and does not provide an automated test suite.
