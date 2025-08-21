import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api", // with proxy in package.json, it hits backend at localhost:5000
});

// attach token helper
export const setAuthToken = token => {
  if (token) {
    api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  } else {
    delete api.defaults.headers.common["Authorization"];
  }
};

export default api;
