import axios from "axios";

const API_URL = "http://localhost:5000/api/auth";

export const authService = {
  login: async (data: { email: string; password: string }) => {
    const res = await axios.post(`${API_URL}/login`, data);
    return res.data;
  },
  register: async (data: { email: string; password: string }) => {
    const res = await axios.post(`${API_URL}/register`, data);
    return res.data;
  }
};
