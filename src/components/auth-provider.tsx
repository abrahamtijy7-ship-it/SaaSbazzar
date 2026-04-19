"use client";

import { createContext, useContext, useState, ReactNode } from "react";

interface User {
  name: string;
  email: string;
  avatar: string;
  bio: string;
  occupation: string;
  isInvestor?: boolean;
}

interface AuthContextType {
  user: User | null;
  isLoggedIn: boolean;
  login: () => void;
  logout: () => void;
  updateProfile: (updates: Partial<User>) => void;
  showLoginModal: boolean;
  setShowLoginModal: (v: boolean) => void;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  isLoggedIn: false,
  login: () => {},
  logout: () => {},
  updateProfile: () => {},
  showLoginModal: false,
  setShowLoginModal: () => {},
});

export function useAuth() {
  return useContext(AuthContext);
}

const MOCK_USER: User = {
  name: "Alex Johnson",
  email: "alex.johnson@gmail.com",
  avatar: "AJ",
  bio: "",
  occupation: "Developer",
  isInvestor: false,
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [showLoginModal, setShowLoginModal] = useState(false);

  const login = () => {
    setUser({ ...MOCK_USER });
    setShowLoginModal(false);
  };

  const logout = () => {
    setUser(null);
  };

  const updateProfile = (updates: Partial<User>) => {
    setUser((prev) => (prev ? { ...prev, ...updates } : null));
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoggedIn: !!user,
        login,
        logout,
        updateProfile,
        showLoginModal,
        setShowLoginModal,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
