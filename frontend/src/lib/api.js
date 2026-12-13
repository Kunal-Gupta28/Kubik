export const apiUrl = (path) => `${import.meta.env.VITE_BASE_URL}${path}`;

// Authorization header for the signed in user or captain
export const authHeader = (token = localStorage.getItem("token")) => ({
  Authorization: `Bearer ${token}`,
});
