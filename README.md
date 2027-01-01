<p align="center"><img src="./.github/assets/header.svg" width="100%" alt="auth-service. Sign-up, login, Google sign-in and token checks for every other service in the shop."/></p>

<p align="center">
  <a href="https://github.com/Yousefa7medmaher/microservices-devops-lab"><img src="./.github/assets/nav-lab.svg" height="31" alt="DevOps lab"/></a>
  <a href="https://github.com/Yousefa7medmaher/auth-service"><img src="./.github/assets/nav-auth.svg" height="31" alt="auth-service (you are here)"/></a>
  <a href="https://github.com/Yousefa7medmaher/product-service"><img src="./.github/assets/nav-product.svg" height="31" alt="product-service"/></a>
  <a href="https://github.com/Yousefa7medmaher/cart-service"><img src="./.github/assets/nav-cart.svg" height="31" alt="cart-service"/></a>
  <a href="https://github.com/Yousefa7medmaher/order-service"><img src="./.github/assets/nav-order.svg" height="31" alt="order-service"/></a>
  <a href="https://github.com/Yousefa7medmaher/reusable-workflows"><img src="./.github/assets/nav-workflows.svg" height="31" alt="Workflows"/></a>
</p>

This is a secure authentication microservice built using **Express.js**, **MongoDB**, **Mongoose**, and **Passport.js** with **Google OAuth 2.0** support. It supports:
- User registration & login with email/password
- Login using Google account
- JWT-based authentication
- Role-based access control (admin, student, instructor)

---

## <img src="./.github/assets/icon-features.svg" width="30" align="top" alt=""/> Features

- Register with email & strong password
- Login with email/password
- Login with Google using Passport.js
- Role-based access (e.g. admin only routes)
- JWT token issued on successful login
- Secured endpoints (e.g. `/api/protected`, `/api/admin`)
- Docker support
- CI pipeline via GitHub Actions

---

## <img src="./.github/assets/icon-structure.svg" width="30" align="top" alt=""/> Project Structure

```
.
├── config/
│   └── db.js                # MongoDB connection logic
├── controllers/
│   ├── Login.js             # Login controller (JWT)
│   ├── Register.js          # Registration controller
│   ├── Profile.js           # User profile (get/update)
│   └── passport.js          # Passport Google OAuth strategy
├── models/
│   └── User.js              # Mongoose User schema/model
├── src/
│   ├── middleware/
│   │   └── auth.js          # JWT authentication & role authorization
│   ├── routes/
│   │   └── route.js         # All API routes
│   └── server.js            # Express app entry point
├── utils/
│   └── response.js          # Helper for sending responses
├── Dockerfile               # Docker build instructions
├── package.json             # Project dependencies & scripts
├── .gitignore               # Ignores .env and other files
└── .env                     # Environment variables (not committed)
```

---

## <img src="./.github/assets/icon-config.svg" width="30" align="top" alt=""/> Environment Variables

Create a `.env` file in the root with:

```
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
GOOGLE_CALLBACK_URL=http://localhost:5000/api/auth/google/callback
NODE_ENV=development
```

---

## <img src="./.github/assets/icon-api.svg" width="30" align="top" alt=""/> API Endpoints

### Auth & User

- `POST /api/register` — Register a new user (name, email, password, phone)
- `POST /api/login` — Login with email & password (returns JWT)
- `GET /api/auth/google` — Start Google OAuth login
- `GET /api/auth/google/callback` — Google OAuth callback

### Profile

- `GET /api/profile` — Get current user's profile (JWT required)
- `PUT /api/profile` — Update name/phone (JWT required)

### Protected & Role-based

- `GET /api/protected` — Any authenticated user (JWT required)
- `GET /api/admin` — Only admin users (JWT required)

---

## <img src="./.github/assets/icon-security.svg" width="30" align="top" alt=""/> Security

- Passwords are hashed with bcryptjs
- JWT tokens for stateless authentication
- Role-based access control middleware
- Google OAuth 2.0 via Passport.js

---

## <img src="./.github/assets/icon-docker.svg" width="30" align="top" alt=""/> Docker

Build and run with Docker:

```sh
docker build -t auth-service .
docker run -p 5000:5000 --env-file .env auth-service
```

---

## <img src="./.github/assets/icon-usage.svg" width="30" align="top" alt=""/> Scripts

- `npm run dev` — Start server with nodemon (development)

---

## <img src="./.github/assets/icon-tech.svg" width="30" align="top" alt=""/> Dependencies

- express, mongoose, dotenv, bcryptjs, jsonwebtoken, cors
- passport, passport-google-oauth20

---

## <img src="./.github/assets/icon-docs.svg" width="30" align="top" alt=""/> Notes

- Make sure to set up your Google OAuth credentials in the Google Cloud Console.
- The `.env` file is ignored by git for security.
- Replace `your-production-domain.com` in CORS settings for production.

## <img src="./.github/assets/icon-security.svg" width="30" align="top" alt=""/> Kubernetes

Real secrets are not stored in this repository. On AWS they live in Secrets Manager.

The service runs on Kubernetes through the Helm chart in [microservices-infra](https://github.com/Yousefa7medmaher/microservices-infra), and Argo CD applies it. After a merge, CI pushes the image and writes its tag there. The files in `k8s/` are the older, hand-written version, kept for study.
