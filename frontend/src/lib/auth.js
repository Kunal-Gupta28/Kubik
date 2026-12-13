export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const DEMO_ACCOUNTS = {
  rider: { email: "demo.rider@kubik.com", password: "password123" },
  captain: { email: "demo.captain@kubik.com", password: "password123" },
};

export const getPasswordError = (password) => {
  if (!password) return "Password is required.";
  if (password.length < 6) return "Password must be at least 6 characters.";
  return null;
};
