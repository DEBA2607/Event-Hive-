import axios from "axios";

const api = axios.create();
api.interceptors.request.use(config => {
  const token = localStorage.getItem("token");
  if (token && config.url.startsWith("/api/")) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
api.interceptors.response.use(response => response, error => {
  const token = localStorage.getItem("token");
  const request = error.config;
  if (error.response?.status === 401 && token &&
      request?.headers?.Authorization === "Bearer " + token &&
      !["/api/login", "/api/register"].includes(request.url)) {
    for (const key of ["token", "role", "userName"]) localStorage.removeItem(key);
    window.location.replace("/login?session=expired");
  }
  return Promise.reject(error);
});
export default api;
