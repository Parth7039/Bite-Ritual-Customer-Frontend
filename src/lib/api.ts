import axios from "axios";

const api = axios.create({
  baseURL:
    process.env.NEXT_API_URL ||
    "http://localhost:5000/api",

  withCredentials: true,

  headers: {
    "Content-Type": "application/json",
    "X-Client-Role": "customer",
  },
});

export default api;