"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Bot, UserCheck, Check } from "lucide-react";

interface BotVerificationProps {
  onVerify: (isVerified: boolean) => void;
  isVerified: boolean;
}

export default function BotVerification({ onVerify, isVerified }: BotVerificationProps) {
  const [isClicking, setIsClicking] = useState(false);

  const handleVerify = () => {
    setIsClicking(true);
    // Simulate a brief "check" delay
    setTimeout(() => {
      onVerify(true);
      setIsClicking(false);
    }, 600);
  };

  return (
    <div style={{ 
      margin: "24px 0", 
      padding: 16, 
      borderRadius: 16, 
      background: "var(--muted-bg)", 
      border: isVerified ? "1px solid var(--success)" : "1px solid var(--card-border)",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      transition: "all 0.3s ease"
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{ 
          width: 24, 
          height: 24, 
          borderRadius: 6, 
          border: "2px solid var(--muted)", 
          display: "flex", 
          alignItems: "center", 
          justifyContent: "center",
          background: isVerified ? "var(--success)" : "transparent",
          borderColor: isVerified ? "var(--success)" : "var(--muted)",
          cursor: isVerified ? "default" : "pointer",
          transition: "all 0.2s"
        }} onClick={!isVerified ? handleVerify : undefined}>
          {isVerified && <Check size={14} color="#fff" strokeWidth={3} />}
          {isClicking && (
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
              style={{ width: 14, height: 14, borderRadius: "50%", border: "2px solid var(--accent)", borderTopColor: "transparent" }}
            />
          )}
        </div>
        <span style={{ fontSize: 13, fontWeight: 600, color: "var(--foreground)" }}>
          {isVerified ? "Verification Successful" : "I'm not a robot"}
        </span>
      </div>
      
      <div style={{ color: isVerified ? "var(--success)" : "var(--muted)", opacity: 0.6 }}>
        {isVerified ? <UserCheck size={20} /> : <Bot size={20} />}
      </div>
    </div>
  );
}
