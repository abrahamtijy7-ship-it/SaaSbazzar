"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useAuth } from "./auth-provider";
import { User, Mail, Briefcase, Save, CheckCircle2 } from "lucide-react";

export default function DashboardProfile() {
  const { user, updateProfile } = useAuth();
  const [saved, setSaved] = useState(false);

  if (!user) return null;

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.1 }}
      style={{
        maxWidth: 520,
        margin: "0 auto",
        padding: 32,
        background: "var(--card-bg)",
        borderRadius: 20,
        border: "1px solid var(--card-border)",
        boxShadow: "var(--shadow-md)",
      }}
    >
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 28 }}>
        <div
          style={{
            width: 56,
            height: 56,
            borderRadius: "50%",
            background: "linear-gradient(135deg, var(--gradient-start), var(--gradient-end))",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#fff",
            fontWeight: 700,
            fontSize: 20,
            boxShadow: "0 4px 20px var(--accent-glow)",
          }}
        >
          {user.avatar}
        </div>
        <div>
          <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 2 }}>Your Profile</h3>
          <p style={{ fontSize: 13, color: "var(--muted)" }}>Manage your account details</p>
        </div>
      </div>

      {/* Form */}
      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        {/* Name */}
        <div>
          <label style={{ fontSize: 13, fontWeight: 500, color: "var(--muted)", display: "flex", alignItems: "center", gap: 6, marginBottom: 6 }}>
            <User size={14} /> Full Name
          </label>
          <input
            id="profile-name"
            type="text"
            value={user.name}
            onChange={(e) => updateProfile({ name: e.target.value })}
            style={{
              width: "100%", height: 44, borderRadius: 10, border: "1px solid var(--input-border)",
              background: "var(--input-bg)", padding: "0 14px", fontSize: 14,
              color: "var(--foreground)", outline: "none",
              transition: "border-color 0.2s",
            }}
            onFocus={(e) => { e.currentTarget.style.borderColor = "var(--accent)"; }}
            onBlur={(e) => { e.currentTarget.style.borderColor = "var(--input-border)"; }}
          />
        </div>

        {/* Email */}
        <div>
          <label style={{ fontSize: 13, fontWeight: 500, color: "var(--muted)", display: "flex", alignItems: "center", gap: 6, marginBottom: 6 }}>
            <Mail size={14} /> Email
          </label>
          <input
            id="profile-email"
            type="email"
            value={user.email}
            readOnly
            style={{
              width: "100%", height: 44, borderRadius: 10, border: "1px solid var(--input-border)",
              background: "var(--muted-bg)", padding: "0 14px", fontSize: 14,
              color: "var(--muted)", outline: "none", cursor: "not-allowed",
            }}
          />
        </div>

        {/* Bio */}
        <div>
          <label style={{ fontSize: 13, fontWeight: 500, color: "var(--muted)", display: "flex", alignItems: "center", gap: 6, marginBottom: 6 }}>
            <User size={14} /> Bio
          </label>
          <textarea
            id="profile-bio"
            value={user.bio}
            onChange={(e) => updateProfile({ bio: e.target.value })}
            placeholder="Tell us about yourself..."
            rows={3}
            style={{
              width: "100%", borderRadius: 10, border: "1px solid var(--input-border)",
              background: "var(--input-bg)", padding: "10px 14px", fontSize: 14,
              color: "var(--foreground)", outline: "none", resize: "vertical",
              fontFamily: "inherit", transition: "border-color 0.2s",
            }}
            onFocus={(e) => { e.currentTarget.style.borderColor = "var(--accent)"; }}
            onBlur={(e) => { e.currentTarget.style.borderColor = "var(--input-border)"; }}
          />
        </div>

        {/* Occupation */}
        <div>
          <label style={{ fontSize: 13, fontWeight: 500, color: "var(--muted)", display: "flex", alignItems: "center", gap: 6, marginBottom: 6 }}>
            <Briefcase size={14} /> Occupation
          </label>
          <select
            id="profile-occupation"
            value={user.occupation}
            onChange={(e) => updateProfile({ occupation: e.target.value })}
            style={{
              width: "100%", height: 44, borderRadius: 10, border: "1px solid var(--input-border)",
              background: "var(--input-bg)", padding: "0 14px", fontSize: 14,
              color: "var(--foreground)", outline: "none", cursor: "pointer",
              transition: "border-color 0.2s",
            }}
            onFocus={(e) => { e.currentTarget.style.borderColor = "var(--accent)"; }}
            onBlur={(e) => { e.currentTarget.style.borderColor = "var(--input-border)"; }}
          >
            <option value="Developer">Developer</option>
            <option value="Designer">Designer</option>
            <option value="Founder">Founder / CEO</option>
            <option value="Product Manager">Product Manager</option>
            <option value="Marketer">Marketer</option>
            <option value="Student">Student</option>
            <option value="Other">Other</option>
          </select>
        </div>
      </div>

      {/* Save */}
      <motion.button
        id="save-profile-btn"
        onClick={handleSave}
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.98 }}
        style={{
          width: "100%", height: 48, borderRadius: 12, border: "none", marginTop: 24,
          background: saved
            ? "linear-gradient(135deg, #10b981, #34d399)"
            : "linear-gradient(135deg, var(--gradient-start), var(--gradient-end))",
          color: "#fff", fontWeight: 600, fontSize: 15, cursor: "pointer",
          display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
          boxShadow: saved ? "0 4px 20px rgba(16,185,129,0.3)" : "0 4px 20px var(--accent-glow)",
          transition: "background 0.3s, box-shadow 0.3s",
        }}
      >
        {saved ? <><CheckCircle2 size={18} /> Saved!</> : <><Save size={16} /> Save Profile</>}
      </motion.button>
    </motion.div>
  );
}
