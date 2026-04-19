"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { 
  X, 
  CreditCard, 
  Lock, 
  CheckCircle2, 
  Gavel, 
  DollarSign, 
  ChevronDown
} from "lucide-react";

interface BiddingOverlayProps {
  product: { name: string; currentBid?: number; price: number } | null;
  onClose: () => void;
}

const CURRENCIES = [
  { code: "USD", symbol: "$" },
  { code: "EUR", symbol: "€" },
  { code: "GBP", symbol: "£" },
  { code: "AED", symbol: "AED" },
  { code: "INR", symbol: "₹" },
  { code: "JPY", symbol: "¥" },
];

export default function BiddingOverlay({ product, onClose }: BiddingOverlayProps) {
  const [step, setStep] = useState<"form" | "processing" | "success">("form");
  const [currency, setCurrency] = useState(CURRENCIES[0]);
  const [bidAmount, setBidAmount] = useState("");
  const [cardData, setCardData] = useState({ number: "", expiry: "", cvc: "" });
  const [showCurrencyDropdown, setShowCurrencyDropdown] = useState(false);

  if (!product) return null;

  const handlePlaceBid = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bidAmount || Number(bidAmount) <= (product.currentBid || product.price)) {
      alert(`Bid must be higher than the current bid (${currency.symbol}${(product.currentBid || product.price).toLocaleString()})`);
      return;
    }

    setStep("processing");
    setTimeout(() => {
      setStep("success");
      
      // Localized bursts near the modal area
      const count = 150;
      const defaults = { origin: { y: 0.5, x: 0.5 }, colors: ["#10b981", "#3b82f6", "#ffffff"] };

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
    }, 2000);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        style={{ position: "fixed", inset: 0, zIndex: 1200, background: "var(--overlay-bg)", backdropFilter: "blur(12px)", display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          style={{ width: "100%", maxWidth: 480, background: "var(--card-bg)", borderRadius: 28, border: "1px solid var(--card-border)", padding: 40, boxShadow: "var(--shadow-lg)", position: "relative" }}
          onClick={(e) => e.stopPropagation()}
        >
          <button onClick={onClose} style={{ position: "absolute", top: 24, right: 24, width: 36, height: 36, borderRadius: "50%", border: "none", background: "var(--muted-bg)", color: "var(--muted)", cursor: "pointer" }}><X size={20} /></button>

          {step === "form" && (
            <>
              <div style={{ textAlign: "center", marginBottom: 32 }}>
                <div style={{ width: 64, height: 64, borderRadius: "50%", background: "rgba(16, 185, 129, 0.1)", color: "#10b981", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
                   <Gavel size={32} />
                </div>
                <h2 style={{ fontSize: 24, fontWeight: 800 }}>Place Your Bid</h2>
                <p style={{ color: "var(--muted)", fontSize: 14 }}>You are bidding on <strong>{product.name}</strong></p>
              </div>

              <form onSubmit={handlePlaceBid}>
                <div style={{ display: "flex", gap: 12, marginBottom: 24 }}>
                  <div style={{ position: "relative", flex: 1 }}>
                    <label style={{ fontSize: 12, fontWeight: 700, color: "var(--muted)", textTransform: "uppercase", display: "block", marginBottom: 8 }}>Bid Amount</label>
                    <div style={{ position: "relative" }}>
                      <span style={{ position: "absolute", left: 14, top: 14, fontWeight: 700, color: "var(--foreground)" }}>{currency.symbol}</span>
                      <input 
                        required 
                        type="number" 
                        value={bidAmount}
                        onChange={(e) => setBidAmount(e.target.value)}
                        placeholder={(product.currentBid || product.price + 500).toString()}
                        className="placeholder-light"
                        style={{ width: "100%", height: 52, borderRadius: 12, border: "1px solid var(--card-border)", background: "var(--input-bg)", padding: "0 14px 0 32px", fontSize: 16, fontWeight: 700, color: "var(--foreground)", outline: "none" }} 
                      />
                    </div>
                  </div>
                  
                  <div style={{ width: 100, position: "relative" }}>
                    <label style={{ fontSize: 12, fontWeight: 700, color: "var(--muted)", textTransform: "uppercase", display: "block", marginBottom: 8 }}>Currency</label>
                    <button 
                       type="button"
                       onClick={() => setShowCurrencyDropdown(!showCurrencyDropdown)}
                       style={{ width: "100%", height: 52, borderRadius: 12, border: "1px solid var(--card-border)", background: "var(--card-bg)", padding: "0 12px", display: "flex", alignItems: "center", justifyContent: "space-between", cursor: "pointer", fontSize: 14, fontWeight: 600 }}
                    >
                       {currency.code} <ChevronDown size={14} />
                    </button>
                    <AnimatePresence>
                      {showCurrencyDropdown && (
                        <motion.div initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 5 }} style={{ position: "absolute", top: "105%", left: 0, right: 0, background: "var(--card-bg)", border: "1px solid var(--card-border)", borderRadius: 10, overflow: "hidden", zIndex: 10, boxShadow: "var(--shadow-md)" }}>
                           {CURRENCIES.map(c => (
                             <button key={c.code} type="button" onClick={() => { setCurrency(c); setShowCurrencyDropdown(false); }} style={{ width: "100%", padding: "10px", border: "none", background: "transparent", textAlign: "left", cursor: "pointer", fontSize: 13, fontWeight: 500, borderBottom: "1px solid var(--card-border)" }} onMouseEnter={e => e.currentTarget.style.background = "var(--muted-bg)"} onMouseLeave={e => e.currentTarget.style.background = "transparent"}>{c.code} ({c.symbol})</button>
                           ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                <div style={{ marginBottom: 32 }}>
                  <label style={{ fontSize: 12, fontWeight: 700, color: "var(--muted)", textTransform: "uppercase", display: "block", marginBottom: 8 }}>Authorization Card (escrow holds bid)</label>
                  <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                    <div style={{ position: "relative" }}>
                      <input 
                        type="text" 
                        value={cardData.number} 
                        onChange={(e) => setCardData({...cardData, number: e.target.value})}
                        placeholder="4242 4242 4242 4242"
                        className="placeholder-light"
                        style={{ width: "100%", height: 48, borderRadius: 12, border: "1px solid var(--card-border)", background: "var(--input-bg)", padding: "0 14px 0 44px", fontSize: 14, color: "var(--foreground)", outline: "none" }} 
                      />
                      <CreditCard size={18} style={{ position: "absolute", left: 14, top: 15, color: "var(--muted)" }} />
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                      <input type="text" value={cardData.expiry} onChange={(e) => setCardData({...cardData, expiry: e.target.value})} placeholder="MM/YY" className="placeholder-light" style={{ width: "100%", height: 48, borderRadius: 12, border: "1px solid var(--card-border)", background: "var(--input-bg)", padding: "0 14px", fontSize: 14, color: "var(--foreground)", outline: "none" }} />
                      <input type="text" value={cardData.cvc} onChange={(e) => setCardData({...cardData, cvc: e.target.value})} placeholder="CVC" className="placeholder-light" style={{ width: "100%", height: 48, borderRadius: 12, border: "1px solid var(--card-border)", background: "var(--input-bg)", padding: "0 14px", fontSize: 14, color: "var(--foreground)", outline: "none" }} />
                    </div>
                  </div>
                </div>

                <button type="submit" style={{ width: "100%", height: 56, borderRadius: 16, border: "none", background: "linear-gradient(135deg, #10b981, #059669)", color: "#fff", fontWeight: 800, fontSize: 16, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 10, boxShadow: "0 8px 30px rgba(16, 185, 129, 0.4)" }}>
                   <Lock size={18} /> Place {currency.code} {bidAmount || "0"} Bid
                </button>
              </form>
            </>
          )}

          {step === "processing" && (
            <div style={{ padding: "60px 0", textAlign: "center" }}>
              <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }} style={{ width: 56, height: 56, borderRadius: "50%", border: "4px solid var(--card-border)", borderTopColor: "#10b981", margin: "0 auto 24px" }} />
              <h3 style={{ fontSize: 20, fontWeight: 800, marginBottom: 8 }}>Verifying Bid...</h3>
              <p style={{ color: "var(--muted)" }}>Funds are being authorized for Escrow.</p>
            </div>
          )}

          {step === "success" && (
            <div style={{ textAlign: "center", padding: "20px 0" }}>
               <div style={{ width: 72, height: 72, borderRadius: "50%", background: "#10b981", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", margin: "0 auto 24px" }}><CheckCircle2 size={36} /></div>
               <h3 style={{ fontSize: 24, fontWeight: 800, marginBottom: 16 }}>Bid Successfully Placed!</h3>
               <p style={{ color: "var(--muted)", marginBottom: 32, lineHeight: 1.6 }}>You are now the highest bidder for <strong>{product.name}</strong>. We will notify you if you are outbid.</p>
               <button onClick={onClose} style={{ width: "100%", height: 52, borderRadius: 16, border: "none", background: "var(--foreground)", color: "var(--background)", fontWeight: 700, fontSize: 15, cursor: "pointer" }}>Back to Marketplace</button>
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
