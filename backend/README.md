# Kubik Backend

Express + MongoDB + Socket.IO API.

## Run

```bash
npm install
npm run dev   # restarts on change
npm start
```

Settings live in `backend/.env`; the root README lists them.

## Structure

```text
backend/
├── server.js           # creates the HTTP server, attaches Socket.IO
└── src/
    ├── app.js          # Express setup and global middleware
    ├── routes/         # URL → middleware → controller; index.js holds the prefixes
    ├── validators/     # request rules used by the routes
    ├── middlewares/    # auth, origin check, validation errors, upload, 404
    ├── controllers/    # read the request, send the response
    ├── services/       # business logic and outside APIs
    ├── models/         # Mongoose schemas
    ├── sockets/        # Socket.IO events
    ├── config/         # database, cookie, CORS, Cloudinary, Razorpay
    └── seeds/          # demo accounts and rides, added on startup
```

A new endpoint: add its rules in `validators/`, the handler in `controllers/`
(logic in `services/`), then one line in `routes/`.

## Authentication

Login and register set an httpOnly cookie named `token` (valid for one day). Clients send
requests with credentials; there is no `Authorization` header.

## Endpoints

| Prefix | Endpoints |
|---|---|
| `/users` | `POST register`, `POST login`, `GET logout`, `GET profile`, `PUT update-profile`, `POST upload-profile-image` |
| `/captains` | `POST register`, `POST login`, `GET logout`, `GET profile`, `PUT update-profile`, `POST upload-profile-image` |
| `/rides` | rider: `GET get-fare`, `POST create`, `POST cancel`, `GET user-history` · captain: `POST confirm`, `GET start-ride`, `POST end-ride`, `GET captain-history` |
| `/maps` | `GET getAddressCoordinates`, `GET getReverseGeocode`, `GET get-distance-time`, `GET get-suggestion` |
| `/payment` | `POST create-order`, `POST verify` |
| `/analytics` | `POST track`, `GET dashboard`, `GET session/:sessionId`, `DELETE clear` |
