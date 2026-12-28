# Parking Management System

A full-stack parking management application built with React, Express, and MongoDB.

## Run locally

Prerequisites: Node.js 20.19 or newer, npm, and a running MongoDB instance.

Install dependencies from the repository root:

```powershell
npm run setup
```

Create local environment files from the examples if they do not already exist:

```powershell
Copy-Item Park-Ease\backend\.env.example Park-Ease\backend\.env
Copy-Item Park-Ease\frontend\.env.example Park-Ease\frontend\.env
```

Set `MONGODB_URI` and a private `JWT_SECRET` in `Park-Ease\backend\.env`. Add Razorpay test credentials to enable prepaid checkout. Keep real credentials in `.env` files; never commit them.

Start the API and frontend:

```powershell
npm run dev
```

Open <http://localhost:3000>. The API runs at <http://localhost:5000>.

See [Park-Ease/README.md](Park-Ease/README.md) for setup details and API documentation.

## Deploy on Render

The project includes a Render Blueprint in `render.yaml` for the API and React frontend. During Render setup, enter your MongoDB Atlas connection string for `MONGODB_URI`; Render generates `JWT_SECRET`. Keep payment credentials unset to leave Razorpay checkout disabled.

The frontend API URL is connected to the deployed API automatically. Make sure your Atlas network access rules allow connections from the API service. Render's free services may sleep when idle and take a short time to wake up.

## Deploy the frontend on GitHub Pages

The GitHub Actions workflow builds and deploys the React frontend to [GitHub Pages](https://durgeshgola.github.io/Parking-Management-System/). In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**. Each push to `main` deploys the frontend.

GitHub Pages only hosts static files; it does not run the Express API or MongoDB. To deploy only the API on Render, create a Blueprint from `render.backend.yaml` and provide your MongoDB Atlas connection string for `MONGODB_URI`. Render generates `JWT_SECRET`. Then set the repository Actions variable `REACT_APP_API_URL` to the API's public URL under **Settings → Secrets and variables → Actions → Variables**, and rerun the Pages workflow.
