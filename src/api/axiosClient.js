import axios from "axios";
import { useLoader } from "../context/LoaderContext";

// Create axios instance
const api = axios.create({
  baseURL: "http://localhost:5000",
});

// Loader control
let loaderSetter = null;

export const setLoaderSetter = (setter) => {
  loaderSetter = setter;
};

// Show loader on request
api.interceptors.request.use((config) => {
  loaderSetter && loaderSetter(true);
  return config;
});

// Hide loader on response/error
api.interceptors.response.use(
  (response) => {
    loaderSetter && loaderSetter(false);
    return response;
  },
  (error) => {
    loaderSetter && loaderSetter(false);
    return Promise.reject(error);
  }
);

export default api;
