// Saari errors yahan aati hain (asyncHandler -> next(error) -> yahan)
// JSON me bhejta hai, HTML nahi
module.exports = (err, req, res, next) => {
  if (res.headersSent) return next(err);

  const status = err.status || 500;

  // 500+ unexpected errors: andar ki detail mat dikhao
  if (status >= 500) console.error(err);

  res.status(status).json({ message: err.message || "Something went wrong" });
};
