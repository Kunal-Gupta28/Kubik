<div align="center">

  <h1>Kubik</h1>
  <p><b>Full-Stack Real-Time Ride Booking Platform</b></p>

  <p>
    <a href="https://kuber-tau.vercel.app"><img src="https://img.shields.io/badge/Live_Demo-Vercel-black?style=for-the-badge&logo=vercel" alt="Live Demo"/></a>
    <img src="https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React 18"/>
    <img src="https://img.shields.io/badge/Node.js-18+-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js"/>
    <img src="https://img.shields.io/badge/Socket.IO-Real_Time-010101?style=for-the-badge&logo=socketdotio" alt="Socket.IO"/>
    <img src="https://img.shields.io/badge/MongoDB-Atlas-47A248?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB"/>
    <img src="https://img.shields.io/badge/Google_Maps-API-4285F4?style=for-the-badge&logo=googlemaps&logoColor=white" alt="Google Maps"/>
  </p>

</div>

---

## 🔑 Recruiter & Reviewer Quick Demo Credentials

For quick evaluation without manually creating new accounts, you can enter these test credentials manually:

| Account Type | Email | Password | Role |
| :--- | :--- | :--- | :--- |
| **User / Rider** | `rider@kubik.com` | `password123` | Book rides, view fare estimates & live map tracking |
| **Captain Partner** | `captain@kubik.com` | `password123` | Accept ride requests, manage earnings & driver status |

---

## Overview

**Kubik** is a high-performance full-stack ride booking platform built on the **MERN stack** and powered by **Socket.IO** for ultra-low latency real-time communication. The platform bridges riders and captains (drivers) with instantaneous dispatching, live turn-by-turn map updates, transparent fare calculations, and interactive trip status flows.

---

## Key Features

### Rider Experience
- **Smart Geolocation & Routing**: Pickup and drop-off location autocomplete with Google Maps API.
- **Dynamic Fare Estimates**: Instant calculation of route distance, travel time, and multi-vehicle pricing (Auto, Car, Moto).
- **Live Driver Tracking**: Real-time vehicle location streaming onto the map using Socket.IO.
- **OTP-Verified Ride Start**: Secure ride verification with 4-digit generated OTP.
- **Trip History & Digital Invoicing**: Access historical rides, timestamps, and receipt details.

### Captain (Driver) Experience
- **Real-Time Ride Broadcasts**: Instant ride request cards with pickup distance and payout amount.
- **Accept/Reject Workflows**: Synchronized state management preventing duplicate ride claims.
- **Live Location Broadcasting**: Continuous GPS coordinate emissions to matched riders.
- **Captain Earnings Dashboard**: Daily ride counts, completed trips, and earnings summary.

---

## Architecture & Tech Stack

```mermaid
sequenceDiagram
    autonumber
    actor Rider
    participant Server as Node.js / Socket.IO Server
    participant DB as MongoDB Atlas
    actor Captain

    Rider->>Server: Request Ride (Pickup, Destination, Fare)
    Server->>DB: Create Ride Document (Status: Pending)
    Server->>Captain: Broadcast "new-ride" with Coordinates
    Captain->>Server: Accept Ride with Captain Details
    Server->>DB: Update Ride (Status: Accepted, Captain assigned)
    Server->>Rider: Emit "ride-confirmed" + OTP
    Captain->>Server: Emit "update-location-captain" (GPS stream)
    Server->>Rider: Stream Live Driver Marker on Map
    Captain->>Server: Submit OTP -> Start Ride
    Captain->>Server: Finish Trip -> Emit "ride-ended"
```

### **Frontend**
* **Framework**: React 18, Vite
* **Styling & Animations**: Tailwind CSS, Framer Motion, GSAP (`@gsap/react`)
* **Maps & Geolocation**: `@react-google-maps/api`
* **Real-Time Client**: `socket.io-client`
* **HTTP Client**: Axios

### **Backend**
* **Runtime**: Node.js, Express.js
* **Database**: MongoDB (Mongoose ODM)
* **Real-Time Engine**: Socket.IO
* **Security & Auth**: JWT (JSON Web Tokens), bcrypt
* **Media & Cloud**: Cloudinary (profile & vehicle uploads)

---

## 📁 Project Structure

```text
kubik/
├── frontend/
│   ├── src/
│   │   ├── components/        # RidePopUp, ConfirmRide, LocationSearchPanel, FinishRide
│   │   ├── context/           # UserContext, CaptainContext, SocketContext
│   │   ├── pages/             # Home, UserLogin, CaptainLogin, Riding, CaptainRiding
│   │   └── App.jsx
│   └── package.json
├── backend/
│   ├── controllers/           # user.controller, captain.controller, ride.controller, map.controller
│   ├── models/                # user.model, captain.model, ride.model, blacklistToken.model
│   ├── routes/                # user, captain, ride, map routes
│   ├── services/              # ride.service, maps.service
│   ├── socket.js              # Socket.IO connection & event handlers
│   └── server.js              # Express app entry point
└── README.md
```

---

## Quickstart & Local Setup

### 1. Prerequisites
- **Node.js**: v18.0 or higher
- **MongoDB**: Running instance or MongoDB Atlas connection string
- **Google Maps API Key**: Enabled with Places API, Directions API, and Distance Matrix API

### 2. Clone the Repository
```bash
git clone https://github.com/Kunal-Gupta28/Kubik.git
cd Kubik
```

### 3. Backend Setup
```bash
cd backend
npm install
```
Create a `.env` file in `backend/`:
```env
PORT=4000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
# Frontend URL(s) allowed to send the auth cookie, comma separated (required in production)
CLIENT_URL=http://localhost:5173
GOOGLE_MAPS_API_KEY=your_google_maps_api_key
```
Start backend:
```bash
npm start
```

### 4. Frontend Setup
```bash
cd ../frontend
npm install
```
Create a `.env` file in `frontend/`:
```env
VITE_BASE_URL=http://localhost:4000
VITE_GOOGLE_MAPS_API_KEY=your_google_maps_api_key
```
Start frontend:
```bash
npm run dev
```
Open **[http://localhost:5173](http://localhost:5173)** in your browser.

---

## Live Demo

* **Live Frontend**: [https://kuber-tau.vercel.app](https://kuber-tau.vercel.app)

---

## Author

**Kunal Gupta**
* Website: [Portfolio](https://portfolio-website-chi-gilt.vercel.app)
* GitHub: [@Kunal-Gupta28](https://github.com/Kunal-Gupta28)
* Email: [kunal.gmail.91165@gmail.com](mailto:kunal.gmail.91165@gmail.com)
