import axios from "axios";

export const TOKEN_STORAGE_KEY = "xyra_jwt_token";

const api = axios.create({
  baseURL: "https://xyra-backend-production.up.railway.app",
});

api.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const token = localStorage.getItem(TOKEN_STORAGE_KEY);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

export type LoginRequest = {
  email: string;
  password: string;
};

export type SignupRequest = LoginRequest & {
  name: string;
};

export type AuthResponse = {
  access_token: string;
  token_type: string;
};

export type WalletBalanceResponse = {
  balance: number;
};

export async function loginUser(payload: LoginRequest): Promise<AuthResponse> {
  const formData = new URLSearchParams();
  formData.append("username", payload.email);
  formData.append("password", payload.password);

  const { data } = await api.post<AuthResponse>("/auth/login", formData, {
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
  });
  return data;
}

export async function signupUser(payload: SignupRequest): Promise<AuthResponse> {
  await api.post("/auth/signup", {
    email: payload.email,
    password: payload.password,
    full_name: payload.name,
  });
  return loginUser({
    email: payload.email,
    password: payload.password,
  });
}

export async function getWalletBalance(): Promise<WalletBalanceResponse> {
  const { data } = await api.get<WalletBalanceResponse>("/wallet/balance");
  return data;
}

export default api;
