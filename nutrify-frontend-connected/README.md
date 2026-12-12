# NutriFy frontend (React + Vite + JSX + CSS)

This frontend is configured for the backend source supplied with this project. It does not contain MongoDB credentials and does not connect to MongoDB directly: React calls the Express API, and Express connects to MongoDB.

## Run locally

1. Start the backend from its folder:
   ```bash
   npm install
   npm start
   ```
   The supplied backend `server.js` reads `port` from its `.env` (the provided setup uses port 3000).
2. In this frontend folder, set `.env`:
   ```env
   VITE_API_URL=http://localhost:3000
   ```
3. Install and start the frontend:
   ```bash
   npm install
   npm run dev
   ```
4. Open the Vite URL shown in the terminal. Restart Vite after changing `.env`.

## API paths used (matching the supplied backend exactly)

The backend `app.js` mounts routers under `/api/users`, `/api/foods`, and `/api/tracks`; the router files add their own path segments. Therefore the effective paths are:

| Method | Effective API path | Purpose |
|---|---|---|
| POST | `/api/users/register` | Register a user |
| POST | `/api/users/login` | Login and receive JWT (`Token`) |
| GET | `/api/foods/foods` | List foods |
| GET | `/api/foods/foods/:name` | Search foods |
| POST | `/api/foods/addnewFood` | Admin adds food |
| POST | `/api/tracks/addtracks` | Add a food to a user's track |
| GET | `/api/tracks/mytrack/:id` | Get all track entries for a user |
| GET | `/api/tracks/mytrack/:id/:date` | Get entries for a user on a date (`YYYY-MM-DD`) |

The frontend sends the JWT as `Authorization: Bearer <token>`. The backend's track schema requires `userId`, `foodId`, `date` and `quantity`, so the frontend sends those fields.

## Important limitations in the supplied backend (backend left unchanged)

- The supplied `app.js` does not expose a `GET /users` route. The admin screen therefore shows the food-management features and clearly reports that the registered-user list is not available.
- The backend only permits `user` and `Admin` roles. The public registration form creates `user` accounts. An Admin account must already exist in MongoDB; do not expose Admin registration publicly.
- The backend's admin-only food creation checks for the exact role value `Admin`.
- The backend's `server.js` starts the API and uses `config/db.js`; keep the MongoDB URI and JWT secret only in the backend `.env`, never in this frontend `.env`.
- The frontend does not create a MongoDB connection. All persistent data is stored through the backend API.

## Deploying

After deploying the backend, replace `VITE_API_URL` with the full deployed backend origin (for example `https://your-api.onrender.com`), then rebuild/redeploy the frontend. The backend must allow the frontend origin through CORS if you later restrict CORS.
