"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "./theme-provider";
import { useAuth } from "./auth-provider";
import {
  Sun,
  Moon,
  LogOut,
  User,
  Menu,
  ShoppingBag,
  LayoutDashboard,
  AlertTriangle,
  X,
  Crown,
  BadgeCheck
} from "lucide-react";
import Link from "next/link";

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { user, isLoggedIn, logout, setShowLoginModal } = useAuth();
  const [profileOpen, setProfileOpen] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  const handleLogout = () => {
    logout();
    setShowLogoutConfirm(false);
    setProfileOpen(false);
  };

  return (
    <>
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          background: "var(--navbar-bg)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          borderBottom: "1px solid var(--navbar-border)",
        } as any}
      >
        <div
          style={{
            maxWidth: 1280,
            margin: "0 auto",
            padding: "0 24px",
            height: 64,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/* Logo */}
          <Link href="/" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: 10,
                background: "linear-gradient(135deg, var(--gradient-start), var(--gradient-end))",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 2px 12px var(--accent-glow)",
              }}
            >
              <ShoppingBag size={18} color="#fff" />
            </div>
            <span
              style={{
                fontSize: 20,
                fontWeight: 700,
                background: "linear-gradient(135deg, var(--gradient-start), var(--gradient-end))",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                letterSpacing: "-0.02em",
              } as any}
            >
              SaaS Bazzar
            </span>
          </Link>

          {/* Desktop Right */}
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <Link
              href={isLoggedIn ? "/dashboard" : "/"}
              onClick={() => !isLoggedIn && setShowLoginModal(true)}
              style={{
                fontSize: 14,
                fontWeight: 600,
                color: "var(--foreground)",
                textDecoration: "none",
                opacity: 0.8,
                transition: "opacity 0.15s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = "1")}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = "0.8")}
            >
              Marketplace
            </Link>

            {/* Theme toggle */}
            <button
              id="theme-toggle"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              style={{
                width: 40,
                height: 40,
                borderRadius: 10,
                border: "1px solid var(--card-border)",
                background: "var(--card-bg)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                color: "var(--foreground)",
                transition: "all 0.2s",
              }}
            >
              <motion.div
                key={theme}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                transition={{ duration: 0.25 }}
              >
                {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
              </motion.div>
            </button>

            {/* Auth */}
            {isLoggedIn && user ? (
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                {user.isInvestor && (
                  <div style={{ display: "flex", alignItems: "center", gap: 6, padding: "4px 10px", borderRadius: 20, background: "linear-gradient(135deg, #fbbf24, #f59e0b)", color: "#fff", fontSize: 11, fontWeight: 700, boxShadow: "0 2px 10px rgba(245, 158, 11, 0.3)" }}>
                    <Crown size={12} fill="#fff" /> Investor
                  </div>
                )}
                <div style={{ position: "relative" }}>
                  <button
                    id="user-avatar-btn"
                    onClick={() => setProfileOpen(!profileOpen)}
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: "50%",
                      background: user.isInvestor ? "linear-gradient(135deg, #fbbf24, #f59e0b)" : "linear-gradient(135deg, var(--gradient-start), var(--gradient-end))",
                      border: user.isInvestor ? "2px solid #fff" : "none",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      cursor: "pointer",
                      color: "#fff",
                      fontWeight: 700,
                      fontSize: 14,
                      boxShadow: "0 2px 12px var(--accent-glow)",
                    }}
                  >
                    {user.avatar}
                  </button>
                  {user.isInvestor && (
                    <div style={{ position: "absolute", bottom: -2, right: -2, background: "#fff", borderRadius: "50%", padding: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
                       <BadgeCheck size={14} color="#f59e0b" fill="#f59e0b" />
                    </div>
                  )}
                <AnimatePresence>
                  {profileOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.95 }}
                      transition={{ duration: 0.15 }}
                      style={{
                        position: "absolute",
                        top: 52,
                        right: 0,
                        width: 240,
                        background: "var(--card-bg)",
                        border: "1px solid var(--card-border)",
                        borderRadius: 14,
                        padding: 8,
                        boxShadow: "var(--shadow-lg)",
                        zIndex: 110
                      }}
                    >
                      <div style={{ padding: "12px 12px 8px", borderBottom: "1px solid var(--card-border)" }}>
                        <p style={{ fontWeight: 600, fontSize: 14 }}>{user.name}</p>
                        <p style={{ fontSize: 12, color: "var(--muted)", marginTop: 2 }}>{user.email}</p>
                      </div>

                      <Link
                        href="/dashboard"
                        onClick={() => setProfileOpen(false)}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 8,
                          padding: "10px 12px",
                          marginTop: 4,
                          borderRadius: 8,
                          cursor: "pointer",
                          color: "var(--foreground)",
                          fontSize: 14,
                          fontWeight: 500,
                          textDecoration: "none",
                          transition: "background 0.15s",
                        }}
                        onMouseEnter={(e) => (e.currentTarget.style.background = "var(--accent-light)")}
                        onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                      >
                        <LayoutDashboard size={16} /> Dashboard
                      </Link>

                      <button
                        id="logout-btn"
                        onClick={() => { setShowLogoutConfirm(true); setProfileOpen(false); }}
                        style={{
                          width: "100%",
                          display: "flex",
                          alignItems: "center",
                          gap: 8,
                          padding: "10px 12px",
                          marginTop: 4,
                          border: "none",
                          background: "transparent",
                          borderRadius: 8,
                          cursor: "pointer",
                          color: "var(--danger)",
                          fontSize: 14,
                          fontWeight: 500,
                          transition: "background 0.15s",
                        }}
                        onMouseEnter={(e) => (e.currentTarget.style.background = "var(--accent-light)")}
                        onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                      >
                        <LogOut size={16} /> Sign Out
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          ) : (
              <button
                id="sign-in-btn"
                onClick={() => setShowLoginModal(true)}
                style={{
                  height: 40,
                  padding: "0 20px",
                  borderRadius: 10,
                  border: "none",
                  background: "linear-gradient(135deg, var(--gradient-start), var(--gradient-end))",
                  color: "#fff",
                  fontWeight: 600,
                  fontSize: 14,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  boxShadow: "0 2px 12px var(--accent-glow)",
                  transition: "transform 0.15s, box-shadow 0.15s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-1px)";
                  e.currentTarget.style.boxShadow = "0 4px 20px var(--accent-glow)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 2px 12px var(--accent-glow)";
                }}
              >
                <User size={16} /> Sign In
              </button>
            )}

            {/* Mobile hamburger - leaving as is but could be fixed/hidden properly */}
            <button
              className="md-hidden"
              style={{
                display: "none",
              }}
            >
              <Menu size={22} />
            </button>
          </div>
        </div>
      </nav>

      {/* Sign Out Confirmation Modal */}
      <AnimatePresence>
        {showLogoutConfirm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowLogoutConfirm(false)}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 200,
              background: "var(--overlay-bg)",
              backdropFilter: "blur(8px)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: 24,
            }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                width: "100%",
                maxWidth: 400,
                background: "var(--card-bg)",
                borderRadius: 20,
                border: "1px solid var(--card-border)",
                padding: 28,
                boxShadow: "var(--shadow-lg)",
                textAlign: "center"
              }}
            >
              <div style={{ width: 56, height: 56, borderRadius: "50%", background: "var(--accent-light)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--accent)", margin: "0 auto 20px" }}>
                <AlertTriangle size={28} />
              </div>
              <h3 style={{ fontSize: 20, fontWeight: 800, marginBottom: 8 }}>Sign Out?</h3>
              <p style={{ fontSize: 14, color: "var(--muted)", marginBottom: 28, lineHeight: 1.5 }}>
                Are you sure you want to sign out of your account? You will need to sign in again to access the marketplace.
              </p>
              <div style={{ display: "flex", gap: 12 }}>
                <button
                  onClick={() => setShowLogoutConfirm(false)}
                  style={{ flex: 1, height: 48, borderRadius: 12, border: "1px solid var(--card-border)", background: "var(--card-bg)", color: "var(--foreground)", fontWeight: 600, fontSize: 15, cursor: "pointer" }}
                >
                  Cancel
                </button>
                <button
                  onClick={handleLogout}
                  style={{ flex: 1, height: 48, borderRadius: 12, border: "none", background: "var(--danger)", color: "#fff", fontWeight: 600, fontSize: 15, cursor: "pointer", boxShadow: "0 4px 12px rgba(239, 68, 68, 0.2)" }}
                >
                  Sign Out
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
