import { api } from "@/lib/axios.interceptor";
import { LoginRequest, LoginResponse, RegisterRequest } from "./auth.type";


export const authService = {
  login: async (data: LoginRequest) => {
    console.log(api)
    const res = await api.post<LoginResponse>("/auth/login", data);
    return res.data
  },

  register: async (data: RegisterRequest) => {
   const res = await api.post("/auth/register", data);
   return res.data
  }

};
