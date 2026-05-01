import { createContext, useCallback, useMemo, useState } from "react";
import { apiGet, apiPost } from "../api/api";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("lmsUser");
    return saved ? JSON.parse(saved) : null;
  });

  const login = useCallback(async (email, password) => {
  const cleanEmail = email.trim().toLowerCase();
  const cleanPassword = password.trim();

  const users = await apiGet("/users");

  const foundUser = users.find(
    (u) =>
      u.email.trim().toLowerCase() === cleanEmail &&
      String(u.password).trim() === cleanPassword
  );

  if (!foundUser) {
    throw new Error("Имэйл эсвэл нууц үг буруу байна");
  }

  if (!foundUser.active) {
    throw new Error("Энэ хэрэглэгч идэвхгүй байна");
  }

  localStorage.setItem("lmsUser", JSON.stringify(foundUser));
  setUser(foundUser);
  return foundUser;
}, []);



  const register = useCallback(async (formData) => {
    const newUser = {
      id: crypto.randomUUID(),
      ...formData,
      active: true
    };

    const createdUser = await apiPost("/users", newUser);
    localStorage.setItem("lmsUser", JSON.stringify(createdUser));
    setUser(createdUser);
    return createdUser;
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem("lmsUser");
    setUser(null);
  }, []);

  const value = useMemo(() => {
    return {
      user,
      login,
      register,
      logout,
      isAuthenticated: !!user
    };
  }, [user, login, register, logout]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}