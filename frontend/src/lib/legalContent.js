import { PER_KM, vehiclesInOrder } from "./vehicles";
import { AlertCircle, Gauge, Keyboard, Languages, Smartphone, SunMoon, Tag, Type } from "lucide-react";

// Text of the privacy, terms and accessibility pages.
// A section can hold: intro, points (a string, or [bold label, text]), cards, table and outro.

const FLEET = vehiclesInOrder("moto", "auto", "go", "premier");

export const PRIVACY = {
  eyebrow: "Legal Policy",
  title: "Privacy Policy",
  subtitle: "What Kubik collects, why it is collected and the choices you have.",
  updated: "December 15, 2026",
  summary: [
    "We collect what a ride needs: your account, your trips and your location.",
    "Card and UPI details are entered in Razorpay's window. Kubik does not store them.",
    "We do not sell your personal data.",
  ],
  sections: [
    {
      id: "collect",
      title: "Information we collect",
      intro: "We collect only what is needed to run rides and to keep the service working.",
      points: [
        ["Account details", "Your name, email address and password (stored only as a hash). A profile photo is optional and is kept with our image host, Cloudinary."],
        ["Captain details", "Captains also give a vehicle type, colour, number plate, seating capacity and, optionally, a vehicle model and phone number."],
        ["Trip details", "Pickup and drop addresses, distance, duration, fare, status and the time of each ride, linked to the rider and the captain."],
        ["Location", "Your location is read only when your browser allows it, to fill in your pickup. While a captain's home screen is open, the captain's position is saved every 10 seconds and sent through a live connection so maps can show the captain."],
        ["Payment references", "When you pay online we receive an order id, a payment id and a signature from Razorpay to confirm the payment. We never see your card number or UPI PIN."],
      ],
    },
    {
      id: "storage",
      title: "What is stored in your browser",
      intro: "Kubik keeps a few small items on your device.",
      table: {
        head: ["Name", "Kind", "Purpose"],
        rows: [
          ["token", "Cookie (httpOnly, 1 day)", "Keeps you signed in. Page scripts cannot read it."],
          ["theme", "Local storage", "Remembers light or dark mode."],
          ["recentSearches", "Local storage", "Your last 4 searched addresses, shown as suggestions. They stay on your device."],
          ["coordinates", "Local storage", "The coordinates of your current trip, used to draw the route."],
          ["kubik:last-page", "Session storage", "The last page you opened in this tab."],
        ],
      },
    },
    {
      id: "use",
      title: "How we use your information",
      points: [
        "To create your account and keep you signed in.",
        "To work out fares and show your trip on a map.",
        "To send ride requests to captains and share trip updates with the rider and the captain.",
        "To start a trip only when the captain enters the rider's 6 digit OTP.",
        "To confirm online payments with Razorpay.",
      ],
    },
    {
      id: "sharing",
      title: "Who we share it with",
      intro: "We do not sell personal data. We share it only as the service needs:",
      points: [
        ["The other person on your ride", "A captain sees the rider's name, photo, pickup and drop. A rider sees the captain's name, photo, vehicle type, colour and number plate."],
        ["Map services", "Addresses and coordinates go to Google Maps, or to OpenStreetMap services when Google is not available, to search places and draw routes."],
        ["Razorpay", "Handles online payments."],
        ["Cloudinary", "Stores profile photos."],
        ["Database hosting", "Our data is kept in a MongoDB database."],
      ],
    },
    {
      id: "retention",
      title: "How long we keep it",
      points: [
        "Your account and trips are kept until the account is deleted.",
        "A sign-in token that was logged out is remembered for one day, so it cannot be used again, then it is removed.",
      ],
    },
    {
      id: "security",
      title: "How we protect it",
      points: [
        "Passwords are hashed with bcrypt before they are saved.",
        "The sign-in cookie is httpOnly and ends after one day.",
        "Requests that change data from other websites are rejected.",
        "Payments are handled by Razorpay, and each one is verified on our server.",
      ],
      outro: "No online service is completely secure, so please use a strong password and log out on shared devices.",
    },
    {
      id: "choices",
      title: "Your choices",
      points: [
        "Allow or block location access at any time in your browser settings.",
        "Update your profile photo from your profile. Captains can also edit their name, phone number and vehicle details.",
        "Clear your browser's site data to remove the items listed above.",
        "Log out to end your session and have its token blocked.",
        "To see, correct or delete your data, write to privacy@kubik.com. The app does not yet have a delete account button.",
      ],
    },
    {
      id: "changes",
      title: "Changes to this policy",
      intro: "When we change this policy, we will update the date at the top of this page.",
    },
  ],
};

export const TERMS = {
  eyebrow: "User Agreement",
  title: "Terms of Service",
  subtitle: "The rules for riding and driving with Kubik. Please read them before you request or accept a ride.",
  updated: "December 15, 2026",
  summary: [
    "The fare you see when you book is the fare recorded for the ride.",
    "A rider can cancel only while no captain has accepted.",
    "Share your OTP only with the captain who has arrived.",
    "Be respectful. Unsafe behaviour can lead to a suspended account.",
  ],
  sections: [
    {
      id: "agreement",
      title: "Agreement to these terms",
      intro: "By creating an account or requesting a ride through Kubik Technologies Inc., you agree to these Terms of Service. If you do not agree, please do not use the platform.",
    },
    {
      id: "accounts",
      title: "Accounts",
      points: [
        "You need an email address and a password of at least 6 characters.",
        "Riders and captains have separate accounts. Each email can be used once for each.",
        "Captains must give correct vehicle details, and keep them up to date.",
        "You are responsible for what happens under your account, so keep your password to yourself.",
        "A sign-in lasts one day. After that you need to sign in again.",
      ],
    },
    {
      id: "fares",
      title: "Booking and fares",
      intro: `Fares depend on the vehicle and the route. The fare is a base fare for the vehicle plus ₹${PER_KM} for every kilometre of the route, rounded to the nearest rupee.`,
      table: {
        head: ["Vehicle", "Seats", "Base fare"],
        rows: FLEET.map((vehicle) => [vehicle.name, String(vehicle.seats), `₹${vehicle.baseFare}`]),
      },
      points: [
        "You see the fare of each vehicle before you book.",
        "The fare shown when you confirm is the fare recorded for your ride.",
        "Distances and times come from map services, so they are estimates.",
      ],
    },
    {
      id: "ride",
      title: "How a ride works",
      points: [
        ["Request", "After you book, your request stays open for 2 minutes. Captains who are online can accept it. If nobody does, the search ends."],
        ["Accept", "The first captain to accept gets the ride."],
        ["OTP", "You get a 6 digit OTP. Give it to the captain only when they reach you. The trip starts when the captain enters it."],
        ["Finish", "The captain ends the trip when you reach your drop."],
      ],
    },
    {
      id: "cancel",
      title: "Cancelling",
      points: [
        "A rider can cancel while the request is still waiting for a captain.",
        "After a captain accepts, the ride cannot be cancelled in the app.",
        "A captain may decline a request. Declining does not affect other captains.",
        "Kubik does not charge a cancellation fee at present.",
      ],
    },
    {
      id: "payments",
      title: "Payments",
      points: [
        "Online payments are made through Razorpay and are verified on our server.",
        "Kubik does not store your card or UPI details.",
        "If a payment has a problem, contact Razorpay or write to us with your payment id.",
      ],
    },
    {
      id: "conduct",
      title: "Conduct",
      intro: "Kubik has zero tolerance for harassment, discrimination or unsafe behaviour. Accounts that break these rules can be suspended at once.",
      points: [
        "Riders and captains treat each other with respect.",
        "Captains drive a legal vehicle, hold a valid licence and follow traffic rules.",
        "Do not tamper with fares, OTPs or other users' accounts, or use the service to attack it.",
        "Do not share your account with others.",
      ],
    },
    {
      id: "safety",
      title: "Safety",
      intro: "Read our Safety page for tips. In an emergency, call 112, India's emergency number. Kubik does not have its own emergency response team.",
    },
    {
      id: "liability",
      title: "Availability and responsibility",
      points: [
        "The service is provided as it is. We cannot promise that a captain will always be available or that the service will never be interrupted.",
        "Map results, distances and times can be wrong.",
        "Kubik provides the platform that connects riders and captains. Each captain is responsible for their own vehicle and driving.",
      ],
    },
    {
      id: "updates",
      title: "Changes to these terms",
      intro: "We may update these terms. The date at the top of this page shows when they last changed, and using Kubik after a change means you accept it.",
    },
  ],
};

export const ACCESSIBILITY = {
  eyebrow: "Inclusive Transit",
  title: "Accessibility Commitment",
  subtitle: "What we have done so that Kubik is usable by as many people as possible, and where we still have work to do.",
  updated: "December 15, 2026",
  summary: [
    "We aim to meet WCAG 2.1 Level AA. The site has not had a formal audit yet.",
    "Light and dark themes, and layouts that work from phones to desktops.",
    "Animation on newer pages stops when your device asks for reduced motion.",
    "Some areas, such as the live map, still need work. They are listed below.",
  ],
  sections: [
    {
      id: "standards",
      title: "Our goal",
      intro: "Kubik aims to follow the Web Content Accessibility Guidelines (WCAG) 2.1 Level AA. We check our pages as we build them, but we have not yet had an independent audit, so some gaps remain.",
    },
    {
      id: "features",
      title: "What we have in place",
      cards: [
        { icon: SunMoon, title: "Light and dark themes", text: "Choose the one that is easier on your eyes. Kubik remembers your choice, and starts with your device's setting." },
        { icon: Type, title: "Resizable text", text: "Text sizes are set in relative units, so your browser's font size and zoom settings work." },
        { icon: Smartphone, title: "Works on any screen", text: "Pages adapt from small phones to wide desktop screens without sideways scrolling." },
        { icon: Keyboard, title: "Keyboard friendly controls", text: "Buttons, links, tabs and form fields are real HTML controls, so they can be reached with the keyboard." },
        { icon: Languages, title: "Page language", text: "Pages declare their language, which helps screen readers pronounce the text correctly." },
        { icon: Tag, title: "Labelled forms", text: "Form fields have text labels, and errors are shown as text." },
        { icon: Gauge, title: "Reduced motion", text: "Animation on the Architecture, Privacy, Terms and Accessibility pages stops when your device is set to reduce motion." },
        { icon: AlertCircle, title: "Information in text", text: "Fares, addresses, trip status and OTPs are written out, not only shown by colour or on the map." },
      ],
    },
    {
      id: "limits",
      title: "Known limitations",
      intro: "We would rather tell you where we fall short:",
      points: [
        "The live map can be hard to use with a keyboard or a screen reader. The pickup and drop are also given as text addresses.",
        "Animation on some older screens, such as the booking panels, does not yet follow the reduced motion setting.",
        "Some icon buttons may not have a text name for screen readers yet.",
        "We have not tested Kubik with every screen reader.",
        "We do not offer a wheelchair accessible vehicle option at present.",
      ],
    },
    {
      id: "tips",
      title: "Tips for using Kubik",
      points: [
        "Use your browser's zoom (Ctrl or Cmd with + and −) to enlarge the page.",
        "Type your pickup and drop addresses instead of using the map.",
        "Switch between light and dark themes from the header.",
        "Turn on reduced motion in your device settings to calm animations.",
      ],
    },
    {
      id: "feedback",
      title: "Feedback and support",
      intro: "If you run into a barrier while using Kubik, please write to accessibility@kubik.com with the page, what happened and the device or assistive technology you use. We will do our best to fix it.",
    },
  ],
};
