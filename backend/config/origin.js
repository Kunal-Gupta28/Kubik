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

// Cookies are sent automatically, so block state changing requests from other websites (CSRF)
module.exports.blockForeignOrigins = (req, res, next) => {
  const { origin } = req.headers;
  if (["GET", "HEAD", "OPTIONS"].includes(req.method) || !origin || isAllowedOrigin(origin)) {
    return next();
  }
  return res.status(403).json({ message: "Origin not allowed" });
};
