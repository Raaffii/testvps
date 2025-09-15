import Cookies from "js-cookie";
import { jwtDecode } from "jwt-decode";
import axios from "axios";
import { handleServiceError } from "@/utils/errorHandler";

const API_BASE_URL = import.meta.env.VITE_API_URL;

export const authService = {
  login: async (credentials) => {
    try {
      const response = await axios.post(
        `${API_BASE_URL}/api/v1/auth/login`,
        credentials,
        {
          headers: { "Content-Type": "application/json" },
        }
      );

      const data = response.data;
      authService.setToken(data.data.token);

      return data;
    } catch (error) {
      console.error("Login failed:", error);
      handleServiceError(error.response.data, "Login failed");
    }
  },

  getToken: () => Cookies.get("token"),

  setToken: (token) => {
    Cookies.set("token", token, {
      expires: 1,
      secure: true,
      sameSite: "Strict",
    });
  },

  removeToken: () => Cookies.remove("token"),

  isAuthenticated: () => {
    const token = authService.getToken();
    if (!token) return false;

    try {
      const decoded = jwtDecode(token);

      if (
        !decoded.userId ||
        !decoded.iat ||
        !decoded.jti ||
        decoded.exp * 1000 < Date.now()
      ) {
        authService.removeToken();
        return false;
      }
      return true;
    } catch {
      authService.removeToken();
      return false;
    }
  },

  getUserInfo: () => {
    try {
      const token = authService.getToken();
      if (!token) return null;

      const decoded = jwtDecode(token);
      return {
        userId: decoded.userId,
        userName: decoded.userName,
        email: decoded.email,
        role: decoded.role,
      };
    } catch {
      return null;
    }
  },
};
