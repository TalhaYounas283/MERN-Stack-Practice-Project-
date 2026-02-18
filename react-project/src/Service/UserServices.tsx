import axios from "axios";
const URL = `${import.meta.env.VITE_API_BASE_URL}/user`;

const getHeaders = () => {
  const stored = localStorage.getItem("token");
  let token = "";
  
  if (stored) {
    try {
      const tokenData = JSON.parse(stored);
      token = tokenData?.token || "";
    } catch (error) {
      console.error("Failed to parse token in UserServices", error);
      
    }
  }
  
  return {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
};

export const userService = {
  getAll: async () => {
    const res = await axios.get(`${URL}`, getHeaders());
    return res.data;
  },

  getById: async (id: string | undefined) => {
    const res = await axios.get(`${URL}/${id}`, getHeaders());
    return res.data;
  },
  
  create: async (data: any) => {
    const res = await axios.post(`${URL}/create`, data, getHeaders());
    return res.data;
  },

  update: async (id: string | undefined, data: any) => {
    const res = await axios.put(`${URL}/update/${id}`, data, getHeaders());
    return res.data;
  },

  delete: async (id: number) => {
    await axios.delete(`${URL}/delete/${id}`, getHeaders());
  },
};
