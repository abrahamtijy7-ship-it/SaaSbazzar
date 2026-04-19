"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { 
  X, 
  CreditCard, 
  Lock, 
  CheckCircle2, 
  Sparkles, 
  Mail, 
  User, 
  Smartphone, 
  Wallet,
  ArrowRight,
  Clock,
  ShieldCheck,
  Send
} from "lucide-react";

import BotVerification from "./bot-verification";

interface CheckoutOverlayProps {
  product: { name: string; price: number; category: string } | null;
  onClose: () => void;
}

type CheckoutStep = "form" | "processing" | "handover" | "handover-processing" | "final-success";

export default function CheckoutOverlay({ product, onClose }: CheckoutOverlayProps) {
  const [step, setStep] = useState<CheckoutStep>("form");
  const [isVerified, setIsVerified] = useState(false);
  const [cardData, setCardData] = useState({
    number: "",
    expiry: "",
    cvc: ""
  });
  const [handoverData, setHandoverData] = useState({
    buyerEmail: "",
    discord: "",
    googleId: "",
    stripeId: ""
  });

  if (!product) return null;

  const handlePay = () => {
    setStep("processing");
    setTimeout(() => {
      setStep("handover");
      // Initial celebratory pop for payment success
      const count = 150;
      const defaults = { origin: { y: 0.5, x: 0.5 }, colors: ["#7c3aed", "#10b981", "#3b82f6"] };

      function fire(particleRatio: number, opts: any) {
        confetti({
          ...defaults,
          ...opts,
          particleCount: Math.floor(count * particleRatio),
        });
      }

      fire(0.25, { spread: 26, startVelocity: 55 });
      fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 });
    }, 2200);
  };

  const handleSubmitHandover = (e: React.FormEvent) => {
    e.preventDefault();
    setStep("handover-processing");
    
    setTimeout(() => {
      setStep("final-success");
      
      // 🎉 Localized Burst Celebration
      const count = 300;
      const defaults = { origin: { y: 0.5, x: 0.5 }, colors: ["#7c3aed", "#10b981", "#f59e0b", "#3b82f6", "#ec4899"] };

      function fire(particleRatio: number, opts: any) {
        confetti({
          ...defaults,
          ...opts,
          particleCount: Math.floor(count * particleRatio),
        });
      }

      fire(0.25, { spread: 26, startVelocity: 55 });
      fire(0.2, { spread: 60 });
      fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 });
      fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
      fire(0.1, { spread: 120, startVelocity: 45 });
    }, 2000);
  };

  const handleClose = () => {
    setStep("form");
    onClose();
  };

  return (
    <AnimatePresence>
      <motion.div
        id="checkout-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={step === "form" ? handleClose : undefined}
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 200,
          background: "var(--overlay-bg)",
          backdropFilter: "blur(12px)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: 24,
        }}
      >
        <motion.div
          id="checkout-modal"
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 20 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          onClick={(e) => e.stopPropagation()}
          style={{
            width: "100%",
            maxWidth: 500,
            background: "var(--card-bg)",
            borderRadius: 24,
            border: "1px solid var(--card-border)",
            boxShadow: "var(--shadow-lg)",
            overflow: "hidden",
            position: "relative"
          }}
        >
          {/* Progress Bar Background */}
          <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: 6, background: "var(--muted-bg)", zIndex: 10 }}>
             <motion.div 
               animate={{ 
                 width: step === "form" ? "20%" : 
                        step === "processing" ? "40%" : 
                        step === "handover" ? "60%" : 
                        step === "handover-processing" ? "80%" : "100%" 
               }}
               style={{ height: "100%", background: "linear-gradient(90deg, var(--gradient-start), var(--gradient-end))" }} 
             />
          </div>

          <div style={{ padding: "36px 32px 32px" }}>
            
            {/* 1. Payment Form Stage */}
            {step === "form" && (
              <>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", marginBottom: 24 }}>
                  <div>
                    <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 4 }}>Checkout</h2>
                    <p style={{ fontSize: 13, color: "var(--muted)" }}>Secure payment via Stripe Escrow</p>
                  </div>
                  <button
                    onClick={handleClose}
                    style={{ width: 32, height: 32, borderRadius: 8, border: "none", background: "var(--muted-bg)", color: "var(--muted)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}
                  >
                    <X size={16} />
                  </button>
                </div>

                <div style={{ padding: 20, borderRadius: 16, background: "var(--accent-light)", border: "1px solid var(--card-border)", marginBottom: 28, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <p style={{ fontWeight: 700, fontSize: 16, marginBottom: 2 }}>{product.name}</p>
                    <span style={{ fontSize: 11, fontWeight: 700, padding: "2px 8px", borderRadius: 6, background: "var(--accent)", color: "#fff", textTransform: "uppercase" }}>
                      {product.category}
                    </span>
                  </div>
                  <p style={{ fontSize: 26, fontWeight: 800, color: "var(--accent)" }}>${product.price.toLocaleString()}</p>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                  <div>
                    <label style={{ fontSize: 12, fontWeight: 700, color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.05em", display: "block", marginBottom: 8 }}>Card Details</label>
                    <div style={{ position: "relative" }}>
                      <input 
                        type="text" 
                        value={cardData.number} 
                        onChange={(e) => setCardData({...cardData, number: e.target.value})}
                        placeholder="4242 4242 4242 4242"
                        className="placeholder-light"
                        style={{ width: "100%", height: 48, borderRadius: 12, border: "1px solid var(--input-border)", background: "var(--input-bg)", padding: "0 14px 0 44px", fontSize: 14, color: "var(--foreground)", outline: "none" }} 
                      />
                      <CreditCard size={18} style={{ position: "absolute", left: 14, top: 15, color: "var(--muted)" }} />
                    </div>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                    <input 
                      type="text" 
                      value={cardData.expiry} 
                      onChange={(e) => setCardData({...cardData, expiry: e.target.value})}
                      placeholder="MM/YY"
                      className="placeholder-light"
                      style={{ width: "100%", height: 48, borderRadius: 12, border: "1px solid var(--input-border)", background: "var(--input-bg)", padding: "0 14px", fontSize: 14, color: "var(--foreground)", outline: "none" }} 
                    />
                    <input 
                      type="text" 
                      value={cardData.cvc} 
                      onChange={(e) => setCardData({...cardData, cvc: e.target.value})}
                      placeholder="CVC"
                      className="placeholder-light"
                      style={{ width: "100%", height: 48, borderRadius: 12, border: "1px solid var(--input-border)", background: "var(--input-bg)", padding: "0 14px", fontSize: 14, color: "var(--foreground)", outline: "none" }} 
                    />
                  </div>
                </div>

                <motion.button
                  id="pay-btn"
                  onClick={handlePay}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  style={{ width: "100%", height: 56, borderRadius: 16, border: "none", marginTop: 32, background: "linear-gradient(135deg, var(--gradient-start), var(--gradient-end))", color: "#fff", fontWeight: 700, fontSize: 16, cursor: "pointer", boxShadow: "0 8px 30px var(--accent-glow)", display: "flex", alignItems: "center", justifyContent: "center", gap: 10 }}
                >
                  <Lock size={18} /> Pay & Open Escrow
                </motion.button>
              </>
            )}

            {/* 2. Processing Stages */}
            {(step === "processing" || step === "handover-processing") && (
              <div style={{ padding: "40px 0", textAlign: "center" }}>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  style={{ width: 56, height: 56, borderRadius: "50%", border: "4px solid var(--card-border)", borderTopColor: "var(--accent)", margin: "0 auto 24px" }}
                />
                <h3 style={{ fontSize: 20, fontWeight: 800, marginBottom: 8 }}>{step === "processing" ? "Confirming Payment..." : "Initiating Transfer..."}</h3>
                <p style={{ fontSize: 14, color: "var(--muted)" }}>Please do not close this window.</p>
              </div>
            )}

            {/* 3. Handover Form Stage (The requirement) */}
            {step === "handover" && (
              <motion.form 
                onSubmit={handleSubmitHandover}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
                   <div style={{ width: 44, height: 44, borderRadius: 12, background: "#10b981", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff" }}>
                      <CheckCircle2 size={24} />
                   </div>
                   <div>
                      <h3 style={{ fontSize: 18, fontWeight: 800 }}>Payment Successful!</h3>
                      <p style={{ fontSize: 13, color: "var(--muted)" }}>Now, provide your asset transfer details.</p>
                   </div>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                   <div>
                     <label style={{ fontSize: 12, fontWeight: 700, color: "var(--muted)", textTransform: "uppercase", display: "block", marginBottom: 8 }}>Buyer Email Address</label>
                     <div style={{ position: "relative" }}>
                        <input required type="email" placeholder="you@example.com" value={handoverData.buyerEmail} onChange={(e) => setHandoverData({...handoverData, buyerEmail: e.target.value})} style={{ width: "100%", height: 48, borderRadius: 12, border: "1px solid var(--input-border)", background: "var(--input-bg)", padding: "0 14px 0 44px", fontSize: 14, color: "var(--foreground)", outline: "none" }} />
                        <Mail size={16} style={{ position: "absolute", left: 14, top: 16, color: "var(--muted)" }} />
                     </div>
                   </div>

                   <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                      <div>
                        <label style={{ fontSize: 12, fontWeight: 700, color: "var(--muted)", textTransform: "uppercase", display: "block", marginBottom: 8 }}>Google Play ID</label>
                        <div style={{ position: "relative" }}>
                           <input required placeholder="Dev-ID-123" value={handoverData.googleId} onChange={(e) => setHandoverData({...handoverData, googleId: e.target.value})} style={{ width: "100%", height: 48, borderRadius: 12, border: "1px solid var(--input-border)", background: "var(--input-bg)", padding: "0 14px 0 44px", fontSize: 14, color: "var(--foreground)", outline: "none" }} />
                           <Smartphone size={16} style={{ position: "absolute", left: 14, top: 16, color: "var(--muted)" }} />
                        </div>
                      </div>
                      <div>
                        <label style={{ fontSize: 12, fontWeight: 700, color: "var(--muted)", textTransform: "uppercase", display: "block", marginBottom: 8 }}>Stripe Account</label>
                        <div style={{ position: "relative" }}>
                           <input required placeholder="acct_..." value={handoverData.stripeId} onChange={(e) => setHandoverData({...handoverData, stripeId: e.target.value})} style={{ width: "100%", height: 48, borderRadius: 12, border: "1px solid var(--input-border)", background: "var(--input-bg)", padding: "0 14px 0 44px", fontSize: 14, color: "var(--foreground)", outline: "none" }} />
                           <Wallet size={16} style={{ position: "absolute", left: 14, top: 16, color: "var(--muted)" }} />
                        </div>
                      </div>
                   </div>

                   <div>
                     <label style={{ fontSize: 12, fontWeight: 700, color: "var(--muted)", textTransform: "uppercase", display: "block", marginBottom: 8 }}>Discord Username (Optional)</label>
                     <div style={{ position: "relative" }}>
                        <input placeholder="username#0000" value={handoverData.discord} onChange={(e) => setHandoverData({...handoverData, discord: e.target.value})} style={{ width: "100%", height: 48, borderRadius: 12, border: "1px solid var(--input-border)", background: "var(--input-bg)", padding: "0 14px 0 44px", fontSize: 14, color: "var(--foreground)", outline: "none" }} />
                        <User size={16} style={{ position: "absolute", left: 14, top: 16, color: "var(--muted)" }} />
                     </div>
                   </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  style={{ width: "100%", height: 56, borderRadius: 16, border: "none", marginTop: 32, background: "#10b981", color: "#fff", fontWeight: 700, fontSize: 16, cursor: "pointer", boxShadow: "0 8px 30px rgba(16,185,129,0.3)", display: "flex", alignItems: "center", justifyContent: "center", gap: 10 }}
                >
                  <Send size={18} /> Submit Transfer Request
                </motion.button>
              </motion.form>
            )}

            {/* 4. Final Success Stage (The requirement) */}
            {step === "final-success" && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                style={{ textAlign: "center" }}
              >
                <div style={{ width: 72, height: 72, borderRadius: "50%", background: "linear-gradient(135deg, #10b981, #34d399)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 32px", color: "#fff", boxShadow: "0 10px 40px rgba(16,185,129,0.4)" }}>
                   <Sparkles size={36} />
                </div>
                <h3 style={{ fontSize: 24, fontWeight: 800, marginBottom: 8 }}>Success! Transfer Initiated</h3>
                <p style={{ fontSize: 14, color: "var(--muted)", marginBottom: 40 }}>We&apos;ve started the handover process for <strong>{product.name}</strong>.</p>

                {/* Professional Timeline */}
                <div style={{ textAlign: "left", background: "var(--muted-bg)", padding: 24, borderRadius: 20, border: "1px solid var(--card-border)", display: "flex", flexDirection: "column", gap: 20 }}>
                   <div style={{ display: "flex", gap: 16, alignItems: "start" }}>
                      <div style={{ background: "#10b981", width: 20, height: 20, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", marginTop: 2 }}>
                         <CheckCircle2 size={12} color="#fff" />
                      </div>
                      <div>
                         <p style={{ fontSize: 14, fontWeight: 700 }}>Seller notified of transfer details</p>
                         <p style={{ fontSize: 12, color: "var(--muted)" }}>Expect a message within 2-4 hours.</p>
                      </div>
                   </div>
                   <div style={{ display: "flex", gap: 16, alignItems: "start" }}>
                      <div style={{ background: "var(--accent)", width: 20, height: 20, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", marginTop: 2 }}>
                         <Clock size={12} color="#fff" className="animate-pulse" />
                      </div>
                      <div>
                         <p style={{ fontSize: 14, fontWeight: 700 }}>Asset migration in progress</p>
                         <p style={{ fontSize: 12, color: "var(--muted)" }}>GitHub, Stripe, and Play Store tokens are being synced.</p>
                      </div>
                   </div>
                   <div style={{ display: "flex", gap: 16, alignItems: "start" }}>
                      <div style={{ background: "var(--card-border)", width: 20, height: 20, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", marginTop: 2 }}>
                         <ShieldCheck size={12} color="var(--muted)" />
                      </div>
                      <div>
                         <p style={{ fontSize: 14, fontWeight: 700, color: "var(--muted)" }}>Escrow funds release</p>
                         <p style={{ fontSize: 12, color: "var(--muted)" }}>Funds will be released upon your final verification.</p>
                      </div>
                   </div>
                </div>

                <motion.button
                  onClick={handleClose}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  style={{ width: "100%", height: 52, borderRadius: 16, border: "none", marginTop: 40, background: "var(--foreground)", color: "var(--background)", fontWeight: 700, fontSize: 15, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}
                >
                  Go to Purchases <ArrowRight size={18} />
                </motion.button>
              </motion.div>
            )}

          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
