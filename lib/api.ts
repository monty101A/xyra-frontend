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

export type WalletEarnRequest = {
  order_amount: number;
  platform: "amazon" | "flipkart";
};

export type WalletEarnResponse = {
  points_earned?: number;
  earned_points?: number;
  points?: number;
  balance?: number;
  new_balance?: number;
};

export type WalletTransaction = {
  id?: string | number;
  created_at?: string;
  platform?: string;
  order_amount?: number;
  points?: number;
  description?: string;
};

export type WalletTransactionsResponse = WalletTransaction[];

export async function loginUser(payload: LoginRequest): Promise<AuthResponse> {
  const { data } = await api.post<AuthResponse>("/auth/login", {
    email: payload.email,
    password: payload.password,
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

export async function earnWalletPoints(
  payload: WalletEarnRequest
): Promise<WalletEarnResponse> {
  const { data } = await api.post<WalletEarnResponse>("/wallet/earn", payload);
  return data;
}

export async function getWalletTransactions(): Promise<WalletTransactionsResponse> {
  const { data } = await api.get<WalletTransactionsResponse>(
    "/wallet/transactions"
  );
  return data;
}

export async function fetchProductSearchResponse(q: string): Promise<unknown> {
  const { data } = await api.get<unknown>("/products/search", {
    params: { q: q.trim() },
  });
  return data;
}

export default api;
