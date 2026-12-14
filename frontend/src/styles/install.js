import foundation from "./foundation";
import day from "./day";
import city from "./city";
import recovery from "./recovery";

// Apply shared descendant utilities to one stable root, including portal content.
const utilities = [foundation, day, city, recovery].join(" ").split(/\s+/).filter(Boolean);
document.documentElement.classList.add(...utilities);
if (import.meta.hot) import.meta.hot.dispose(() => document.documentElement.classList.remove(...utilities));
