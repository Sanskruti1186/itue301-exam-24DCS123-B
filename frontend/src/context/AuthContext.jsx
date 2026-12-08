import React, {
  createContext,
  useContext,
  useState
} from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {

  const [auth, setAuth] = useState(() => {

    const user = JSON.parse(
      sessionStorage.getItem("medislot_user") || "null"
    );

    const token = sessionStorage.getItem("medislot_token");

    return {
      user,
      token,
      role: user?.role || null
    };
  });

  function login(user, token) {

    sessionStorage.setItem(
      "medislot_user",
      JSON.stringify(user)
    );

    sessionStorage.setItem(
      "medislot_token",
      token
    );

    setAuth({
      user,
      token,
      role: user.role
    });
  }

  function logout() {

    sessionStorage.removeItem("medislot_user");
    sessionStorage.removeItem("medislot_token");

    setAuth({
      user: null,
      token: null,
      role: null
    });
  }

  return (
    <AuthContext.Provider
      value={{ ...auth, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}