// Frontends that may call the API with cookies. CLIENT_URL can hold a comma separated list.
const clientUrls = (process.env.CLIENT_URL || "")
  .split(",")
  .map((url) => url.trim().replace(/\/$/, ""))
  .filter(Boolean);

const isAllowedOrigin = (origin) =>
  clientUrls.includes(origin) ||
  (process.env.NODE_ENV !== "production" && /^http:\/\/localhost:\d+$/.test(origin));

// Requests without an Origin header (curl, server to server) are not cross-site browser requests
module.exports.corsOptions = {
  origin: (origin, callback) => callback(null, !origin || isAllowedOrigin(origin)),
  credentials: true,
};

module.exports.isAllowedOrigin = isAllowedOrigin;
