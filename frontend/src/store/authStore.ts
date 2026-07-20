import { create } from "zustand";

type AuthUser = {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: string;
};

type AuthState = {
  user: AuthUser | null;
  accessToken: string | null;
  refreshToken: string | null;
  isHydrated: boolean;
  setSession: (session: { user: AuthUser; accessToken: string; refreshToken: string }) => void;
  clearSession: () => void;
  hydrateSession: () => void;
};

function persistSession(session: { user: AuthUser; accessToken: string; refreshToken: string } | null) {
  if (typeof window === "undefined") {
    return;
  }

  if (!session) {
    window.localStorage.removeItem("user");
    window.localStorage.removeItem("accessToken");
    window.localStorage.removeItem("refreshToken");
    return;
  }

  window.localStorage.setItem("user", JSON.stringify(session.user));
  window.localStorage.setItem("accessToken", session.accessToken);
  window.localStorage.setItem("refreshToken", session.refreshToken);
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  accessToken: null,
  refreshToken: null,
  isHydrated: false,
  setSession: (session) => {
    persistSession(session);
    set({
      user: session.user,
      accessToken: session.accessToken,
      refreshToken: session.refreshToken,
      isHydrated: true,
    });
  },
  clearSession: () => {
    persistSession(null);
    set({ user: null, accessToken: null, refreshToken: null, isHydrated: true });
  },
  hydrateSession: () => {
    if (typeof window === "undefined") {
      return;
    }

    const user = window.localStorage.getItem("user");
    const accessToken = window.localStorage.getItem("accessToken");
    const refreshToken = window.localStorage.getItem("refreshToken");

    set({
      user: user ? (JSON.parse(user) as AuthUser) : null,
      accessToken,
      refreshToken,
      isHydrated: true,
    });
  },
}));