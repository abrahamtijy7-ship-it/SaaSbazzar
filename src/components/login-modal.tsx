"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "./auth-provider";
import { X } from "lucide-react";
import { useRouter } from "next/navigation";

export default function LoginModal() {
  const { showLoginModal, setShowLoginModal, login } = useAuth();
  const router = useRouter();

  const handleGoogleLogin = () => {
    // Simulate a brief loading state
    setTimeout(() => {
      login();
      router.push("/dashboard");
    }, 600);
  };

  return (
    <AnimatePresence>
      {showLoginModal && (
        <motion.div
          id="login-modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={() => setShowLoginModal(false)}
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
            id="login-modal"
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ duration: 0.25, type: "spring", damping: 25, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "100%",
              maxWidth: 420,
              background: "var(--card-bg)",
              borderRadius: 20,
              border: "1px solid var(--card-border)",
              boxShadow: "var(--shadow-lg)",
              overflow: "hidden",
            }}
          >
            {/* Header gradient bar */}
            <div
              style={{
                height: 4,
                background: "linear-gradient(90deg, var(--gradient-start), var(--gradient-end))",
              }}
            />

            <div style={{ padding: "36px 32px 32px" }}>
              {/* Close button */}
              <button
                id="login-close-btn"
                onClick={() => setShowLoginModal(false)}
                style={{
                  position: "absolute",
                  top: 16,
                  right: 16,
                  width: 32,
                  height: 32,
                  borderRadius: 8,
                  border: "none",
                  background: "var(--muted-bg)",
                  color: "var(--muted)",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <X size={16} />
              </button>

              {/* Logo */}
              <div style={{ textAlign: "center", marginBottom: 28 }}>
                <div
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: 16,
                    background: "linear-gradient(135deg, var(--gradient-start), var(--gradient-end))",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: 16,
                    boxShadow: "0 4px 24px var(--accent-glow)",
                  }}
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                    <line x1="3" x2="21" y1="6" y2="6" />
                    <path d="M16 10a4 4 0 0 1-8 0" />
                  </svg>
                </div>
                <h2
                  style={{
                    fontSize: 22,
                    fontWeight: 700,
                    marginBottom: 6,
                    color: "var(--foreground)",
                  }}
                >
                  Sign in to SaaS Bazzar
                </h2>
                <p style={{ fontSize: 14, color: "var(--muted)", lineHeight: 1.5 }}>
                  Access the marketplace and start exploring premium SaaS products.
                </p>
              </div>

              {/* Google Sign-In Button */}
              <motion.button
                id="google-sign-in-btn"
                onClick={handleGoogleLogin}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                style={{
                  width: "100%",
                  height: 52,
                  borderRadius: 12,
                  border: "1px solid var(--card-border)",
                  background: "var(--card-bg)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 10,
                  cursor: "pointer",
                  fontSize: 15,
                  fontWeight: 600,
                  color: "var(--foreground)",
                  transition: "border-color 0.2s, box-shadow 0.2s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "var(--accent)";
                  e.currentTarget.style.boxShadow = "0 0 0 3px var(--accent-light)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "var(--card-border)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                {/* Google "G" icon */}
                <svg width="20" height="20" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.24 1.06-3.72 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                </svg>
                Sign in with Google
              </motion.button>

              <div style={{ textAlign: "center", marginTop: 20 }}>
                <p style={{ fontSize: 12, color: "var(--muted)", lineHeight: 1.6 }}>
                  By continuing, you agree to our{" "}
                  <span style={{ color: "var(--accent)", cursor: "pointer" }}>Terms of Service</span>{" "}
                  and{" "}
                  <span style={{ color: "var(--accent)", cursor: "pointer" }}>Privacy Policy</span>.
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
