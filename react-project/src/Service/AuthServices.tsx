import axios from "axios";

const API_URL = `${import.meta.env.VITE_API_BASE_URL}/user/login`;

export const authService = {
  login: async (email: string, password: string) => {
    const res = await axios.post(API_URL, { email, password });
    return res.data?.user ?? res.data;
  },
};
