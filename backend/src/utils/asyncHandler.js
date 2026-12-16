// Har async controller me try/catch repeat hota tha.
// Ye wrapper woh kaam ek jagah karta hai.
//
// Pehle:
//   module.exports.loginUser = async (req, res, next) => {
//     try { ... } catch (error) { next(error); }
//   };
//
// Ab:
//   module.exports.loginUser = asyncHandler(async (req, res) => {
//     ...  // next likhne ki zaroorat nahi
//   });

module.exports = (fn) => async (req, res, next) => {
  try {
    await fn(req, res, next);
  } catch (error) {
    next(error);
  }
};
