// Text shown on the Architecture page. Keep it in step with the backend when routes,
// socket events or models change.
import { Folder, Map, Share2, SunMoon } from "lucide-react";

export const TECH_STACK = [
  ["Frontend", "React 18, Vite, React Router, Tailwind CSS, Context API, GSAP, Framer Motion"],
  ["Backend", "Node.js, Express, Mongoose, express-validator"],
  ["Real time", "Socket.IO"],
  ["Database", "MongoDB"],
  ["Services", "Google Maps with an OpenStreetMap fallback, Razorpay, Cloudinary"],
];

export const FLOW_CARDS = [
  {
    title: "Rider app",
    text: "React screens that search addresses, show fares, book a ride and follow the trip on a map. Shared state lives in React context.",
  },
  {
    title: "API and socket server",
    text: "Express answers REST requests and Socket.IO pushes live events. Both run on the same HTTP server and share the MongoDB models.",
  },
  {
    title: "Captain app",
    text: "Receives ride requests, accepts them, starts the trip with the rider's 6 digit OTP, sends its location and ends the ride.",
  },
];

export const LAYERS = [
  ["routes", "Maps each URL to its validators, auth check and controller."],
  ["validators", "Checks the shape of the input with express-validator."],
  ["middlewares", "Cookie authentication, origin check, file upload and validation errors."],
  ["controllers", "Read the request, call a service and send the response or a socket event."],
  ["services", "Business logic: fares, OTP, ride status changes, maps and payments."],
  ["models", "Mongoose schemas for users, captains, rides and blacklisted tokens."],
  ["sockets", "Keeps each signed in client's socket id and relays location updates."],
];

export const RIDE_STEPS = [
  {
    title: "Search",
    hops: [
      ["rider", "server", "the letters typed so far"],
      ["server", "services", "ask the maps service"],
      ["server", "rider", "matching addresses"],
    ],
    call: "GET /maps/get-suggestion",
    text: "Address suggestions load 300 ms after the rider stops typing. The current location can also be turned into an address.",
  },
  {
    title: "Fare estimate",
    hops: [
      ["rider", "server", "pickup and drop"],
      ["server", "services", "distance and travel time"],
      ["server", "rider", "a fare for each vehicle"],
    ],
    call: "GET /rides/get-fare",
    text: "The server finds the distance and time, then prices each vehicle type as base fare plus ₹10 per kilometre.",
  },
  {
    title: "Booking",
    status: "pending",
    hops: [
      ["rider", "server", "book this ride"],
      ["server", "database", "save the ride with its OTP"],
      ["server", "rider", "ride created, now searching"],
    ],
    call: "POST /rides/create",
    text: "A ride is saved with status pending and a random 6 digit OTP.",
  },
  {
    title: "Dispatch",
    status: "pending",
    hops: [
      ["server", "database", "which captains are connected?"],
      ["server", "captain", "new-ride"],
    ],
    call: "socket: new-ride",
    text: "The request is sent to every captain who is currently connected. The rider's screen counts down 120 seconds.",
  },
  {
    title: "Accept",
    status: "accepted",
    hops: [
      ["captain", "server", "accept the request"],
      ["server", "database", "pending to accepted, once only"],
      ["server", "rider", "ride-confirmed: captain, vehicle and OTP"],
      ["server", "captain", "ride details"],
    ],
    call: "POST /rides/confirm",
    text: "A single conditional database update moves the ride from pending to accepted, so two captains cannot both take it. Requests older than 120 seconds are refused.",
  },
  {
    title: "Start",
    status: "ongoing",
    hops: [
      ["rider", "captain", "the rider tells the OTP in person"],
      ["captain", "server", "ride id and OTP"],
      ["server", "database", "OTP matches, status ongoing"],
      ["server", "rider", "ride-start"],
    ],
    call: "GET /rides/start-ride",
    text: "The captain enters the rider's OTP. When it matches, the ride becomes ongoing.",
  },
  {
    title: "Payment",
    status: "ongoing",
    hops: [
      ["rider", "server", "create a payment order"],
      ["server", "services", "order with Razorpay"],
      ["rider", "services", "pay in the Razorpay window"],
      ["rider", "server", "payment id and signature"],
      ["server", "captain", "PAYMENT_SUCCESS"],
    ],
    call: "POST /payment/create-order, /payment/verify",
    text: "The rider pays in the Razorpay window. The server checks the payment signature and notifies the captain.",
  },
  {
    title: "Finish",
    status: "complete",
    hops: [
      ["captain", "server", "end the ride"],
      ["server", "database", "status complete"],
      ["server", "rider", "ride-ended"],
    ],
    call: "POST /rides/end-ride",
    text: "The captain ends the trip and the ride becomes complete.",
  },
];

export const AUTH_POINTS = [
  ["Passwords", "Hashed with bcrypt before they are saved."],
  ["Token", "Register and login create a JWT that lasts one day."],
  ["Cookie", "The token is stored in an httpOnly cookie, so page scripts cannot read it. Production uses Secure and SameSite=None."],
  ["Request check", "Protected routes check the cookie, the blacklist of logged out tokens and the JWT signature, then load the user or captain."],
  ["Cross site requests", "CORS allows only the configured frontend, and requests that change data from any other origin are rejected."],
  ["Route guards", "On the frontend, RequireAuth loads the profile before showing a private screen and RequireRide protects the trip screens."],
];

export const SOCKET_EVENTS = [
  {
    name: "join",
    from: "rider",
    to: "server",
    direction: "Client to server",
    desc: "Sent after sign in, so the server can store this socket id against the rider or captain.",
    payload: `{ "userType": "user", "userId": "<id>" }`,
  },
  {
    name: "new-ride",
    from: "server",
    to: "captain",
    direction: "Server to captains",
    desc: "A new ride request, sent to every connected captain.",
    payload: `{
  "_id": "<rideId>",
  "user": { "fullname": { "firstname": "Asha" } },
  "pickup": "Connaught Place, New Delhi",
  "destination": "Rohini, Delhi",
  "distance": "14.2 km",
  "duration": "28 mins",
  "fare": 242,
  "status": "pending"
}`,
  },
  {
    name: "ride-confirmed",
    from: "server",
    to: "rider",
    direction: "Server to rider",
    desc: "A captain accepted. The rider now sees the captain, the vehicle and the OTP.",
    payload: `{
  "_id": "<rideId>",
  "status": "accepted",
  "otp": "<6 digits>",
  "captain": {
    "fullname": { "firstname": "Vikram" },
    "vehicle": { "vehicleType": "KUberGo", "color": "White", "plate": "DL01AB1234" }
  }
}`,
  },
  {
    name: "ride-start",
    from: "server",
    to: "rider",
    direction: "Server to rider",
    desc: "The OTP matched and the trip has started.",
    payload: `{ "_id": "<rideId>", "status": "ongoing" }`,
  },
  {
    name: "update-location-captain",
    from: "captain",
    to: "server",
    direction: "Captain to server",
    desc: "Sent every 10 seconds while the captain home screen is open. The server saves the position.",
    payload: `{ "userId": "<captainId>", "ltd": 28.6315, "lng": 77.2167 }`,
  },
  {
    name: "captain-location-updated",
    from: "server",
    to: "rider",
    direction: "Server to other clients",
    desc: "Relays the new position so the map can move the captain's marker.",
    payload: `{ "captainId": "<captainId>", "location": { "ltd": 28.6315, "lng": 77.2167 } }`,
  },
  {
    name: "PAYMENT_SUCCESS",
    from: "server",
    to: "captain",
    direction: "Server to captain",
    desc: "The payment signature was verified.",
    payload: `{ "message": "Payment successfully", "paymentId": "<id>", "orderId": "<id>" }`,
  },
  {
    name: "ride-ended",
    from: "server",
    to: "rider",
    direction: "Server to rider",
    desc: "The captain ended the trip and the rider's screen returns home.",
    payload: `{ "_id": "<rideId>", "status": "complete" }`,
  },
];

export const DB_MODELS = [
  {
    name: "User",
    note: "A rider account.",
    code: `fullname: { firstname, lastname }
email:    String, unique
password: String (bcrypt hash, not returned by default)
image:    String
socketId: String`,
  },
  {
    name: "Captain",
    note: "A driver account with one vehicle.",
    code: `fullname: { firstname, lastname }
email, password, image, phone, socketId
status:   "active" | "inactive"
vehicle:  {
  vehicleType: "KUberAuto" | "KUberGo" | "Premier" | "MOTO",
  color, plate, capacity, model
}
location: { ltd: Number, lng: Number }`,
  },
  {
    name: "Ride",
    note: "Links a rider and a captain.",
    code: `user:        ObjectId -> User
captain:     ObjectId -> Captain
pickup:      String
destination: String
distance:    String
duration:    String
fare:        Number
status:      "pending" | "accepted" | "ongoing" | "complete" | "cancel"
otp:         String (not returned by default)
createdAt, updatedAt`,
  },
  {
    name: "BlacklistToken",
    note: "Tokens that were logged out.",
    code: `token:     String, unique
createdAt: Date (deleted automatically after 1 day)`,
  },
];

export const FRONTEND_NOTES = [
  {
    title: "Folder structure",
    desc: "pages hold screens, components hold UI pieces, and context, hooks, lib, routes and styles hold everything they share.",
    icon: Folder,
  },
  {
    title: "Shared state",
    desc: "Separate contexts hold the rider, the captain, the socket, the current ride, and the theme.",
    icon: Share2,
  },
  {
    title: "Maps with a fallback",
    desc: "Google Maps is used when its key works. If the key is missing or rejected, the app switches to OpenStreetMap.",
    icon: Map,
  },
  {
    title: "Light and dark themes",
    desc: "Tailwind utilities with class based dark mode. Shared theme rules are kept as utility presets in the styles folder.",
    icon: SunMoon,
  },
];

export const NEXT_STEPS = [
  "Send requests only to nearby captains with the matching vehicle type.",
  "Show each rider only their own captain's live location.",
  "Add automated tests for the backend ride flow.",
  "Support more than one server instance for Socket.IO.",
];
