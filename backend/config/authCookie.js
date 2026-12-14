// Auth token lives only in an httpOnly cookie, so frontend JavaScript cannot read it.
const isProduction = process.env.NODE_ENV === "production";

// Production frontend and backend are on different sites, which needs SameSite=None + Secure
const sameSite = process.env.COOKIE_SAMESITE || (isProduction ? "none" : "lax");

const cookieOptions = {
  httpOnly: true,
  sameSite,
  secure: isProduction || sameSite === "none",
};

module.exports.setAuthCookie = (res, token) =>
  res.cookie("token", token, { ...cookieOptions, maxAge: 24 * 60 * 60 * 1000 }); // same as JWT expiry

module.exports.clearAuthCookie = (res) => res.clearCookie("token", cookieOptions);
