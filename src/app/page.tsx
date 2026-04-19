"use client";

import { motion } from "framer-motion";
import {
  ShieldCheck,
  TrendingUp,
  Zap,
  ArrowRight,
  ChevronRight,
  Briefcase,
  Lock,
  Globe,
  PieChart,
} from "lucide-react";
import Link from "next/link";
import { useAuth } from "@/components/auth-provider";
import { useState, useEffect } from "react";

export default function LandingPage() {
  const { setShowLoginModal, isLoggedIn } = useAuth();

  const words = ["Premium", "Profitable", "Unique"];
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const word = words[currentWordIndex];
    
    if (!isDeleting && currentText === word) {
      const timeout = setTimeout(() => setIsDeleting(true), 2000);
      return () => clearTimeout(timeout);
    }
    
    if (isDeleting && currentText === "") {
      setIsDeleting(false);
      setCurrentWordIndex((prev) => (prev + 1) % words.length);
      return;
    }

    const timeout = setTimeout(() => {
      setCurrentText(prev => 
        isDeleting 
          ? word.substring(0, prev.length - 1)
          : word.substring(0, prev.length + 1)
      );
    }, isDeleting ? 50 : 100);

    return () => clearTimeout(timeout);
  }, [currentText, isDeleting, currentWordIndex]);

  return (
    <div style={{ minHeight: "100vh", background: "var(--background)" }}>
      {/* ── Hero Section ── */}
      <section style={{ position: "relative", padding: "140px 24px 100px", overflow: "hidden" }}>
        {/* Background glow orbs */}
        <div style={{ position: "absolute", top: -150, left: "50%", transform: "translateX(-50%)", width: 800, height: 800, background: "radial-gradient(circle, var(--accent-glow) 0%, transparent 70%)", filter: "blur(100px)", zIndex: -1, pointerEvents: "none" }} />
        
        <div style={{ maxWidth: 1200, margin: "0 auto", textAlign: "center" }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "8px 16px", borderRadius: 999, background: "var(--accent-light)", border: "1px solid var(--card-border)", color: "var(--accent)", fontSize: 13, fontWeight: 700, marginBottom: 24 }}>
              <Zap size={14} fill="currentColor" /> The Global Standard for SaaS M&A
            </span>
            <h1 style={{ fontSize: "clamp(40px, 7vw, 76px)", fontWeight: 800, lineHeight: 1, marginBottom: 24, letterSpacing: "-0.04em" }}>
              Buy and Sell <br />
              <span style={{ background: "linear-gradient(135deg, var(--gradient-start), var(--gradient-end))", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                <i>
                  {currentText}
                  <motion.span
                    animate={{ opacity: [0, 1, 0] }}
                    transition={{ repeat: Infinity, duration: 0.8 }}
                    style={{ borderRight: "4px solid var(--gradient-start)", marginLeft: 2 }}
                  />
                </i> SaaS
              </span> Products
            </h1>
            <p style={{ fontSize: 20, color: "var(--muted)", maxWidth: 640, margin: "0 auto 40px", lineHeight: 1.6 }}>
              The most trusted marketplace for acquiring and selling micro-SaaS, 
              AI tools, and mobile apps. Secure, fast, and verified.
            </p>

            <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
              <Link
                href={isLoggedIn ? "/dashboard" : "#"}
                onClick={() => !isLoggedIn && setShowLoginModal(true)}
                style={{
                  height: 56, padding: "0 32px", borderRadius: 14, background: "linear-gradient(135deg, var(--gradient-start), var(--gradient-end))",
                  color: "#fff", fontWeight: 700, fontSize: 16, textDecoration: "none", display: "flex", alignItems: "center", gap: 8,
                  boxShadow: "0 8px 30px var(--accent-glow)", transition: "all 0.2s"
                }}
                onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 12px 40px var(--accent-glow)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 8px 30px var(--accent-glow)"; }}
              >
                Explore Marketplace <ArrowRight size={18} />
              </Link>
              <Link
                href="#how-it-works"
                style={{
                  height: 56, padding: "0 32px", borderRadius: 14, background: "var(--card-bg)",
                  border: "1px solid var(--card-border)", color: "var(--foreground)", fontWeight: 600, fontSize: 16, textDecoration: "none", display: "flex", alignItems: "center", gap: 8,
                  transition: "all 0.2s"
                }}
              >
                Learn More
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Features Section ── */}
      <section style={{ padding: "100px 24px", maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <h2 style={{ fontSize: 36, fontWeight: 800, marginBottom: 16, letterSpacing: "-0.02em" }}>Built for Serious Acquisitions</h2>
          <p style={{ color: "var(--muted)", fontSize: 18 }}>Everything you need to close the deal with confidence.</p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 32 }}>
          {[
            { icon: ShieldCheck, title: "Secure Escrow", desc: "Funds are held securely in escrow and only released once the IP transfer is verified by both parties." },
            { icon: PieChart, title: "Verified Metrics", desc: "All revenue, traffic, and growth data are verified directly through Stripe and Google Analytics integrations." },
            { icon: Zap, title: "Instant Transfer", desc: "Our automated system ensures lightning-fast transfer of domains, code repositories, and user data." },
          ].map((feat, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -8 }}
              style={{ padding: 40, borderRadius: 24, background: "var(--card-bg)", border: "1px solid var(--card-border)", boxShadow: "var(--shadow-md)" }}
            >
              <div style={{ width: 56, height: 56, borderRadius: 16, background: "var(--accent-light)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--accent)", marginBottom: 24 }}>
                <feat.icon size={28} />
              </div>
              <h3 style={{ fontSize: 22, fontWeight: 700, marginBottom: 16 }}>{feat.title}</h3>
              <p style={{ color: "var(--muted)", lineHeight: 1.6, fontSize: 15 }}>{feat.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── How it Works ── */}
      <section id="how-it-works" style={{ padding: "100px 24px", background: "var(--muted-bg)" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <h2 style={{ fontSize: 36, fontWeight: 800, marginBottom: 16, letterSpacing: "-0.02em" }}>How It Works</h2>
            <p style={{ color: "var(--muted)", fontSize: 18 }}>A simple, 4-step process to buy or sell your next asset.</p>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            {[
              { step: "01", title: "List Your SaaS", desc: "Sellers connect their Stripe accounts and provide codebase access for our due diligence team." },
              { step: "02", title: "Buyer Discovery", desc: "Qualified buyers browse listings, review verified metrics, and request private Q&A sessions." },
              { step: "03", title: "Close the Deal", desc: "Both parties agree on terms, sign the APA, and the buyer deposits funds into our secure escrow." },
              { step: "04", title: "Asset Handover", desc: "SaaS Bazzar automates the transfer of all assets. Once completed, funds are released to the seller." },
            ].map((item, i) => (
              <div key={i} style={{ display: "flex", gap: 32, padding: 32, borderRadius: 20, background: "var(--card-bg)", border: "1px solid var(--card-border)", alignItems: "center" }}>
                <span style={{ fontSize: 40, fontWeight: 900, color: "var(--accent-light)", letterSpacing: "-0.05em" }}>{item.step}</span>
                <div>
                  <h4 style={{ fontSize: 20, fontWeight: 700, marginBottom: 4 }}>{item.title}</h4>
                  <p style={{ color: "var(--muted)", fontSize: 15 }}>{item.desc}</p>
                </div>
                <ChevronRight size={24} style={{ marginLeft: "auto", color: "var(--muted)" }} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Stats ── */}
      <section style={{ padding: "100px 24px", maxWidth: 1000, margin: "0 auto", textAlign: "center" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 48 }}>
          {[
            { label: "Total Asset Value", value: "$42.5M" },
            { label: "Successful Exits", value: "850+" },
            { label: "Average Close Time", value: "14 Days" },
            { label: "Buyer Network", value: "24,000" },
          ].map((stat, i) => (
            <div key={i}>
              <p style={{ fontSize: 48, fontWeight: 800, color: "var(--foreground)", marginBottom: 8 }}>{stat.value}</p>
              <p style={{ color: "var(--muted)", fontWeight: 600, fontSize: 14, textTransform: "uppercase", letterSpacing: "0.05em" }}>{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ padding: "100px 24px" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto", padding: "80px 40px", borderRadius: 40, background: "linear-gradient(135deg, var(--gradient-start), var(--gradient-end))", textAlign: "center", position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", top: 0, right: 0, width: 300, height: 300, background: "white", opacity: 0.1, borderRadius: "50%", transform: "translate(100px, -100px)" }} />
          <h2 style={{ fontSize: 40, fontWeight: 800, color: "#fff", marginBottom: 24 }}>Ready to find your next exit?</h2>
          <p style={{ color: "rgba(255,255,255,0.8)", fontSize: 18, maxWidth: 500, margin: "0 auto 40px" }}>Join thousands of founders and investors on the most liquid marketplace for SaaS companies.</p>
          <button
            onClick={() => isLoggedIn ? (window.location.href = "/dashboard") : setShowLoginModal(true)}
            style={{ height: 60, padding: "0 40px", borderRadius: 16, background: "#fff", color: "var(--accent)", fontWeight: 700, fontSize: 16, border: "none", cursor: "pointer", boxShadow: "0 10px 30px rgba(0,0,0,0.2)" }}
          >
            Get Started Now
          </button>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer style={{ padding: "60px 24px", textAlign: "center", color: "var(--muted)", borderTop: "1px solid var(--card-border)" }}>
        <div style={{ display: "flex", justifyContent: "center", gap: 32, marginBottom: 24 }}>
          <Link href="#" style={{ color: "inherit", textDecoration: "none" }}>Marketplace</Link>
          <Link href="#" style={{ color: "inherit", textDecoration: "none" }}>Sell Your SaaS</Link>
          <Link href="#" style={{ color: "inherit", textDecoration: "none" }}>Success Stories</Link>
          <Link href="#" style={{ color: "inherit", textDecoration: "none" }}>Privacy</Link>
        </div>
        <p style={{ fontSize: 14 }}>© 2026 SaaS Bazzar. All rights reserved.</p>
      </footer>
    </div>
  );
}
