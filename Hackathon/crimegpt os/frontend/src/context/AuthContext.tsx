import React, { createContext, useState, useEffect } from "react";

export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
}

export interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, role?: string) => Promise<boolean>;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const savedUser = localStorage.getItem("crimegpt_user");
    const savedAuth = localStorage.getItem("crimegpt_auth");
    if (savedUser && savedAuth === "true") {
      setUser(JSON.parse(savedUser));
      setIsAuthenticated(true);
    }
    setLoading(false);
  }, []);

  const login = async (email: string, role: string = "Admin"): Promise<boolean> => {
    // Simulated mock authentication delay
    return new Promise((resolve) => {
      setTimeout(() => {
        const mockUser: User = {
          id: "USR-001",
          name: email.split("@")[0].toUpperCase() || "INVESTIGATOR",
          email: email,
          role: role,
        };
        setUser(mockUser);
        setIsAuthenticated(true);
        localStorage.setItem("crimegpt_user", JSON.stringify(mockUser));
        localStorage.setItem("crimegpt_auth", "true");
        resolve(true);
      }, 500);
    });
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem("crimegpt_user");
    localStorage.removeItem("crimegpt_auth");
  };

  if (loading) {
    return (
      <div style={{
        display: "flex", 
        height: "100vh", 
        width: "100vw", 
        alignItems: "center", 
        justifyContent: "center", 
        backgroundColor: "#0B111E", 
        color: "#E2E8F0",
        fontFamily: "sans-serif"
      }}>
        <div>Loading System Security...</div>
      </div>
    );
  }

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
