const getDefaultApiBaseUrl = () => {
  if (typeof window === "undefined") {
    return "http://localhost:4002/api";
  }

  return `${window.location.protocol}//${window.location.hostname}:4002/api`;
};

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || getDefaultApiBaseUrl();

export const API_ENDPOINTS = {
  about: `${API_BASE_URL}/about`,
  authLogin: `${API_BASE_URL}/auth/login`,
  contact: `${API_BASE_URL}/contact`,
  experience: `${API_BASE_URL}/experience`,
  home: `${API_BASE_URL}/home`,
  portfolio: `${API_BASE_URL}/portfolio`,
};
