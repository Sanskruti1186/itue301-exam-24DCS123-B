import React, { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState({
    user: null,
    token: null,
    role: null
  });

  function login(user, token) {
    setAuth({
      user: user,
      token: token,
      role: user.role
    });
  }

  function logout() {
    setAuth({
      user: null,
      token: null,
      role: null
    });
  }

  return (
    <AuthContext.Provider value={{ ...auth, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}