const { validationResult } = require("express-validator");

// Answers 400 with the validator errors under `key`, otherwise continues
module.exports = (key = "errors") => (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ [key]: errors.array() });
  }
  next();
};
