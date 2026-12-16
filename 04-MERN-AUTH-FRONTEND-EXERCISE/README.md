# MERN Authentication Frontend

A React authentication exercise that provides registration, login, protected dashboard access, session restoration, profile refresh, and logout functionality.

## Live Deployment

[https://mern-fsd-vert.vercel.app](https://mern-fsd-vert.vercel.app)

## Features

- User registration with form validation
- User login and logout
- Persistent session restoration
- Protected dashboard routes
- Guest-only login and registration routes
- Profile refresh from the dashboard
- Automatic redirect on expired or unauthorized sessions
- Customer and admin dashboard views
- Responsive authentication UI

## Tech Stack

- React 19
- Vite 8
- React Router 7
- Axios
- CSS
- Oxlint

## API Integration

The frontend uses `/api` as its base path and connects to these backend endpoints:

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `POST /api/auth/logout`

During local development, Vite proxies `/api` requests to:

`https://mern-fsd-xxod.onrender.com`

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

```bash
npm install
```

### Run Locally

```bash
npm run dev
```

The application will be available at the local URL shown by Vite.

### Build for Production

```bash
npm run build
```

### Run Lint

```bash
npm run lint
```

## Project Structure

- `src/pages` - Login, registration, dashboard, and 404 pages
- `src/components` - Protected and public-only route guards
- `src/context` - Authentication state and session management
- `src/api` - Axios client and authentication API functions
- `src/utils` - Form and registration validation helpers
