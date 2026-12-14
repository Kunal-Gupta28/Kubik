const { isAllowedOrigin } = require("../config/cors.config");

// Cookies are sent automatically, so block state changing requests from other websites (CSRF)
module.exports = (req, res, next) => {
  const { origin } = req.headers;
  if (["GET", "HEAD", "OPTIONS"].includes(req.method) || !origin || isAllowedOrigin(origin)) {
    return next();
  }
  return res.status(403).json({ message: "Origin not allowed" });
};
