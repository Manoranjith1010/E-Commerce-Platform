import axios from "axios";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001",
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  if (typeof window === "undefined") {
    return config;
  }

  const token = window.localStorage.getItem("accessToken");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (!originalRequest || error.response?.status !== 401 || originalRequest._retry) {
      return Promise.reject(error);
    }

    originalRequest._retry = true;

    const refreshToken = typeof window !== "undefined" ? window.localStorage.getItem("refreshToken") : null;

    if (!refreshToken) {
      return Promise.reject(error);
    }

    try {
      const response = await axios.post(`${api.defaults.baseURL}/api/auth/refresh`, {
        refreshToken,
      });

      const { accessToken: nextAccessToken, refreshToken: nextRefreshToken, user } = response.data as {
        accessToken: string;
        refreshToken: string;
        user: { id: string; email: string; firstName: string; lastName: string; role: string };
      };

      window.localStorage.setItem("accessToken", nextAccessToken);
      window.localStorage.setItem("refreshToken", nextRefreshToken);
      window.localStorage.setItem("user", JSON.stringify(user));

      originalRequest.headers.Authorization = `Bearer ${nextAccessToken}`;
      return api(originalRequest);
    } catch {
      window.localStorage.removeItem("accessToken");
      window.localStorage.removeItem("refreshToken");
      window.localStorage.removeItem("user");
      return Promise.reject(error);
    }
  },
);

export type AuthResponse = {
  user: {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    role: string;
    createdAt: string;
    updatedAt: string;
  };
  accessToken: string;
  refreshToken: string;
};

export type Product = {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: string | number;
  stock: number;
  imageUrl: string | null;
  category: string;
  isActive: boolean;
};

export const authApi = {
  register: (payload: { email: string; password: string; firstName: string; lastName: string }) =>
    api.post<AuthResponse>("/api/auth/register", payload),
  login: (payload: { email: string; password: string }) => api.post<AuthResponse>("/api/auth/login", payload),
  me: () => api.get<{ user: AuthResponse["user"] }>("/api/auth/me"),
};

export const commerceApi = {
  products: (search = "") => api.get<{ products: Product[] }>("/api/products", { params: search ? { search } : undefined }),
  createOrder: (payload: { shippingName: string; shippingAddress: string; items: Array<{ productId: string; quantity: number }> }) =>
    api.post("/api/orders", payload),
  orders: () => api.get("/api/orders"),
};

export default api;