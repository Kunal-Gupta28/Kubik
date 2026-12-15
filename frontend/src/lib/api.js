import axios from "axios";

export const apiUrl = (path) => `${import.meta.env.VITE_BASE_URL}${path}`;

// The auth token is an httpOnly cookie set by the backend; send it with every API call
axios.defaults.withCredentials = true;

// // Older builds kept the token in localStorage
// localStorage.removeItem("token");

// Resolves true when the session is over, so the caller can leave the page
export const logout = async (role) => {
  try {
    await axios.get(apiUrl(`/${role}s/logout`));
  } catch (error) {
    if (error.response?.status !== 401) {
      console.error("Logout failed:", error);
      return false;
    }
  }
  return true;
};
