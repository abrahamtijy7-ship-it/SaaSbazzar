"use client";

import { useState, useMemo, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import {
  Search,
  Smartphone,
  Globe,
  Bot,
  Radio,
  Star,
  ArrowRight,
  Plus,
  Upload,
  X,
  Zap,
  DollarSign,
  ChevronRight,
  ChevronLeft,
  Settings,
  Trash2,
  Package,
  ArrowLeft,
  Gavel,
  Crown,
  Lock,
  History,
  CheckCircle2,
  CreditCard
} from "lucide-react";
import { useAuth } from "@/components/auth-provider";
import CheckoutOverlay from "@/components/checkout-overlay";
import BiddingOverlay from "@/components/bidding-overlay";

/* ─── Helper Components ─── */
function LiveCountdown({ endsAt }: { endsAt?: number }) {
  const [timeLeft, setTimeLeft] = useState("");

  useEffect(() => {
    if (!endsAt) return;
    const timer = setInterval(() => {
      const now = Date.now();
      const diff = endsAt - now;

      if (diff <= 0) {
        setTimeLeft("EXPIRED");
        clearInterval(timer);
        return;
      }

      const h = Math.floor(diff / (1000 * 60 * 60));
      const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const s = Math.floor((diff % (1000 * 60)) / 1000);

      setTimeLeft(
        `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`
      );
    }, 1000);

    return () => clearInterval(timer);
  }, [endsAt]);

  return <span style={{ fontFamily: "monospace", letterSpacing: "0.05em" }}>{timeLeft || "00:00:00"}</span>;
}

/* ─── Data ─── */
type Category = "mobile" | "web" | "ai" | "bidding";

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: Category;
  rating: number;
  reviews: number;
  tags: string[];
  hot?: boolean;
  mrr?: number;
  sellerEmail?: string;
  currentBid?: number;
  bidsCount?: number;
  biddingEndsAt?: number;
}

const INITIAL_PRODUCTS: Product[] = [
  {
    id: "m1",
    name: "FlowTrack Pro",
    description: "Enterprise-grade mobile analytics with real-time dashboards and customizable KPI tracking.",
    price: 5000,
    category: "mobile",
    rating: 4.9,
    reviews: 128,
    tags: ["Analytics", "iOS", "Android"],
    hot: true,
  },
  {
    id: "w1",
    name: "CloudDesk Suite",
    description: "All-in-one workspace platform with project management, chat, and integrated CI/CD pipelines.",
    price: 8000,
    category: "web",
    rating: 4.8,
    reviews: 256,
    tags: ["Workspace", "DevOps", "Collaboration"],
  },
  {
    id: "a1",
    name: "NeuralAssist AI",
    description: "Custom-trained AI assistant for customer support with 98% satisfaction rate and multi-lingual.",
    price: 3000,
    category: "ai",
    rating: 4.7,
    reviews: 89,
    tags: ["NLP", "Customer Support", "GPT"],
    hot: true,
  },
  {
    id: "b1",
    name: "CryptoPulse Live",
    description: "Real-time crypto arbitrage bot with 12 exchange integrations and automated balancing.",
    price: 15000,
    currentBid: 16500,
    bidsCount: 42,
    biddingEndsAt: Date.now() + (1000 * 60 * 60 * 4) + (1000 * 60 * 22) + (1000 * 15), // 4h 22m 15s from now
    category: "bidding",
    rating: 5.0,
    reviews: 14,
    tags: ["Web3", "Trading", "Automation"],
    hot: true,
  }
];

const CATEGORIES: { key: Category; label: string; icon: typeof Smartphone }[] = [
  { key: "mobile", label: "Mobile Apps", icon: Smartphone },
  { key: "web", label: "Web Apps", icon: Globe },
  { key: "ai", label: "AI Bots", icon: Bot },
  { key: "bidding", label: "LIVE BIDDING", icon: Radio },
];

export default function DashboardPage() {
  const { isLoggedIn, user, updateProfile } = useAuth();
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [activeCategory, setActiveCategory] = useState<Category>("mobile");
  const [searchQuery, setSearchQuery] = useState("");
  const [checkoutProduct, setCheckoutProduct] = useState<Product | null>(null);
  const [biddingProduct, setBiddingProduct] = useState<Product | null>(null);
  const [showBidPaywall, setShowBidPaywall] = useState(false);
  const [isUpgrading, setIsUpgrading] = useState(false);
  const [upgradeStep, setUpgradeStep] = useState<"form" | "processing" | "success">("form");
  const [upgradeCard, setUpgradeCard] = useState({ number: "", expiry: "", cvc: "" });
  
  // View State
  const [view, setView] = useState<"marketplace" | "my-listings">("marketplace");

  // Create/Edit Modal State
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [formStep, setFormStep] = useState(1);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    name: "",
    category: "mobile" as Category,
    description: "",
    mrr: "",
    price: "",
    fileName: ""
  });

  useEffect(() => {
    if (!isLoggedIn) {
      router.push("/");
    }
  }, [isLoggedIn, router]);

  const filteredProducts = useMemo(() => {
    const list = view === "my-listings" 
      ? products.filter(p => p.sellerEmail === user?.email)
      : products.filter(p => p.category === activeCategory);

    return list.filter(
      (p) =>
        searchQuery === "" ||
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [activeCategory, searchQuery, products, view, user?.email]);

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (formStep < 4) {
      setFormStep(formStep + 1);
      return;
    }

    if (editingId) {
      setProducts(products.map(p => p.id === editingId ? {
        ...p,
        name: formData.name,
        category: formData.category,
        description: formData.description,
        price: Number(formData.price),
        mrr: Number(formData.mrr)
      } : p));
    } else {
      const newProduct: Product = {
        id: Math.random().toString(36).substr(2, 9),
        name: formData.name,
        category: formData.category,
        description: formData.description,
        price: Number(formData.price),
        mrr: Number(formData.mrr),
        rating: 5.0,
        reviews: 0,
        tags: [formData.category.charAt(0).toUpperCase() + formData.category.slice(1), "New"],
        sellerEmail: user?.email
      };
      setProducts([newProduct, ...products]);
    }

    closeModal();
    setView("my-listings");
  };

  const closeModal = () => {
    setShowCreateModal(false);
    setFormStep(1);
    setEditingId(null);
    setFormData({ name: "", category: "mobile", description: "", mrr: "", price: "", fileName: "" });
  };

  const startEdit = (p: Product) => {
    setEditingId(p.id);
    setFormData({
      name: p.name,
      category: p.category,
      description: p.description,
      mrr: p.mrr?.toString() || "",
      price: p.price.toString(),
      fileName: ""
    });
    setFormStep(1);
    setShowCreateModal(true);
  };

  const removeProduct = (id: string) => {
    if (confirm("Are you sure you want to remove this listing?")) {
      setProducts(products.filter(p => p.id !== id));
    }
  };

  const handleUpgrade = () => {
    setUpgradeStep("processing");
    setTimeout(() => {
      setUpgradeStep("success");
      updateProfile({ isInvestor: true });
      
      // Localized bursts near the modal area
      const count = 200;
      const defaults = { origin: { y: 0.5, x: 0.5 }, colors: ["#fbbf24", "#f59e0b", "#fff"] };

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

  if (!isLoggedIn || !user) {
    return <div style={{ minHeight: "100vh" }} />;
  }

  return (
    <div style={{ minHeight: "100vh", paddingTop: 100, paddingBottom: 60, background: "var(--background)" }}>
      <div style={{ maxWidth: 1024, margin: "0 auto", padding: "0 24px" }}>
        
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 32, flexWrap: "wrap", gap: 20 }}>
          <div>
            <h1 style={{ fontSize: 32, fontWeight: 800, marginBottom: 8, letterSpacing: "-0.02em" }}>
              {view === "marketplace" ? "Marketplace" : "Your Listed Apps"}
            </h1>
            <p style={{ color: "var(--muted)", fontSize: 15 }}>
              {view === "marketplace" ? "Discover and acquire high-growth SaaS assets." : "Manage and track your active listings."}
            </p>
          </div>
          
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <button
              onClick={() => setView(view === "marketplace" ? "my-listings" : "marketplace")}
              style={{
                height: 44, padding: "0 18px", borderRadius: 12, border: "1px solid var(--card-border)",
                background: "var(--card-bg)", color: "var(--foreground)", fontWeight: 600, fontSize: 14, cursor: "pointer",
                display: "flex", alignItems: "center", gap: 8, transition: "all 0.2s"
              }}
            >
              {view === "marketplace" ? <><Package size={18} /> Your Listed Apps</> : <><ArrowLeft size={18} /> Back to Marketplace</>}
            </button>
            <button
              id="create-product-btn"
              onClick={() => setShowCreateModal(true)}
              style={{
                height: 44, padding: "0 20px", borderRadius: 12, background: "var(--accent)",
                color: "#fff", fontWeight: 700, fontSize: 14, border: "none", cursor: "pointer",
                display: "flex", alignItems: "center", gap: 8, boxShadow: "0 4px 14px var(--accent-glow)"
              }}
            >
              <Plus size={18} /> Sell Product
            </button>
          </div>
        </div>

        {/* ── Tabs/Search Row ── */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 40, flexWrap: "wrap", gap: 16 }}>
          {view === "marketplace" ? (
            <div style={{ display: "flex", gap: 12, overflowX: "auto", paddingBottom: 4 }}>
              {CATEGORIES.map((cat) => {
                const active = activeCategory === cat.key;
                return (
                  <button
                    key={cat.key}
                    onClick={() => setActiveCategory(cat.key)}
                    style={{
                      display: "flex", alignItems: "center", gap: 8, padding: "10px 20px", borderRadius: 12,
                      border: active ? "1.5px solid #7c3aed" : "1px solid var(--card-border)",
                      background: active ? "rgba(124, 58, 237, 0.08)" : "var(--card-bg)",
                      color: active ? "#7c3aed" : "var(--foreground)",
                      fontWeight: 600, fontSize: 14, cursor: "pointer", transition: "all 0.2s", whiteSpace: "nowrap",
                    }}
                  >
                    {cat.key === "bidding" && (
                      <span className="animate-pulse-dot" style={{ width: 8, height: 8, borderRadius: "50%", background: "#ef4444", marginRight: 2 }} />
                    )}
                    <cat.icon size={18} /> {cat.label}
                  </button>
                );
              })}
            </div>
          ) : <div />}

          <div style={{ position: "relative", width: 260 }}>
             <Search size={16} style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: "var(--muted)" }} />
             <input type="text" placeholder="Search..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} style={{ width: "100%", height: 40, borderRadius: 10, border: "1px solid var(--card-border)", background: "var(--card-bg)", paddingLeft: 40, fontSize: 13, outline: "none" }} />
          </div>
        </div>

        {/* ── Grid ── */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(400px, 1fr))", gap: 32 }}>
          {filteredProducts.length > 0 ? filteredProducts.map((p) => (
            <motion.div 
              layout
              key={p.id}
              style={{ borderRadius: 24, border: "1px solid var(--card-border)", background: "var(--card-bg)", overflow: "hidden", boxShadow: "var(--shadow-md)", position: "relative" }}
            >
              {view === "my-listings" && (
                <div style={{ position: "absolute", top: 12, left: 12, zIndex: 10, display: "flex", gap: 8 }}>
                   <button onClick={() => startEdit(p)} style={{ width: 36, height: 36, borderRadius: 8, border: "none", background: "rgba(0,0,0,0.4)", backdropFilter: "blur(4px)", color: "#fff", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}><Settings size={18} /></button>
                   <button onClick={() => removeProduct(p.id)} style={{ width: 36, height: 36, borderRadius: 8, border: "none", background: "rgba(239, 68, 68, 0.8)", backdropFilter: "blur(4px)", color: "#fff", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}><Trash2 size={18} /></button>
                </div>
              )}

              <div style={{ height: 160, background: p.category === "mobile" ? "#818cf8" : p.category === "web" ? "#6366f1" : p.category === "ai" ? "var(--accent)" : "#0f172a", display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
                {p.category === "mobile" ? <Smartphone size={56} color="#fff" /> : p.category === "web" ? <Globe size={56} color="#fff" /> : p.category === "ai" ? <Bot size={56} color="#fff" /> : <Gavel size={56} color="#fff" />}
                
                {p.category === "bidding" && (
                   <div style={{ position: "absolute", top: 16, left: 16, background: "rgba(239, 68, 68, 0.9)", color: "#fff", padding: "4px 10px", borderRadius: 6, fontSize: 10, fontWeight: 800, textTransform: "uppercase", display: "flex", alignItems: "center", gap: 4 }}>
                      <span className="animate-pulse" style={{ width: 6, height: 6, borderRadius: "50%", background: "#fff" }} />
                      Live Auction
                   </div>
                )}
              </div>

              <div style={{ padding: 32 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", marginBottom: 16 }}>
                  <h3 style={{ fontSize: 22, fontWeight: 800 }}>{p.name}</h3>
                  {p.category !== "bidding" ? (
                    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                      <Star size={16} fill="#f59e0b" style={{ color: "#f59e0b" }} /> 
                      <span style={{ fontWeight: 700 }}>{p.rating}</span>
                    </div>
                  ) : (
                    <div style={{ display: "flex", alignItems: "center", gap: 6, color: "#10b981", fontWeight: 700 }}>
                       <History size={16} /> {p.bidsCount} Bids
                    </div>
                  )}
                </div>
                
                <p style={{ color: "var(--muted)", lineHeight: 1.6, marginBottom: 24, fontSize: 15, height: 45, overflow: "hidden" }}>{p.description}</p>

                <div style={{ display: "flex", gap: 12, marginBottom: 32 }}>
                   {p.category !== "bidding" ? (
                     <>
                       {p.mrr && (
                         <div style={{ padding: "6px 12px", borderRadius: 10, background: "var(--muted-bg)", border: "1px solid var(--card-border)" }}>
                            <p style={{ fontSize: 10, fontWeight: 800, color: "var(--muted)", marginBottom: 2 }}>MRR</p>
                            <p style={{ fontSize: 14, fontWeight: 800, color: "#10b981" }}>${p.mrr.toLocaleString()}</p>
                         </div>
                       )}
                       <div style={{ padding: "6px 12px", borderRadius: 10, background: "var(--muted-bg)", border: "1px solid var(--card-border)" }}>
                          <p style={{ fontSize: 10, fontWeight: 800, color: "var(--muted)", marginBottom: 2 }}>VALUATION</p>
                          <p style={{ fontSize: 14, fontWeight: 800 }}>{Math.round(p.price / (p.mrr || 1))}x</p>
                       </div>
                     </>
                   ) : (
                     <>
                        <div style={{ padding: "6px 12px", borderRadius: 10, background: "var(--muted-bg)", border: "1px solid var(--card-border)" }}>
                            <p style={{ fontSize: 10, fontWeight: 800, color: "var(--muted)", marginBottom: 2 }}>CURRENT BID</p>
                            <p style={{ fontSize: 14, fontWeight: 800, color: "#10b981" }}>${p.currentBid?.toLocaleString()}</p>
                         </div>
                         <div style={{ padding: "6px 12px", borderRadius: 10, background: "var(--muted-bg)", border: "1px solid var(--card-border)" }}>
                            <p style={{ fontSize: 10, fontWeight: 800, color: "var(--muted)", marginBottom: 2 }}>TIME LEFT</p>
                            <div style={{ fontSize: 14, fontWeight: 800, color: "#ef4444" }}>
                               {p.biddingEndsAt ? <LiveCountdown endsAt={p.biddingEndsAt} /> : "00:00:00"}
                            </div>
                         </div>
                     </>
                   )}
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                   <div style={{ display: "flex", flexDirection: "column" }}>
                      <span style={{ fontSize: 10, fontWeight: 700, color: "var(--muted)", textTransform: "uppercase" }}>{p.category === "bidding" ? "Reserve Price" : "Total Price"}</span>
                      <span style={{ fontSize: 28, fontWeight: 800, color: "var(--foreground)" }}>${p.price.toLocaleString()}</span>
                   </div>
                   
                   {view === "marketplace" && (
                     <button 
                       onClick={() => {
                         if (p.category === "bidding") {
                           if (user.isInvestor) {
                             setBiddingProduct(p);
                           } else {
                             setShowBidPaywall(true); 
                           }
                         } else {
                           setCheckoutProduct(p);
                         }
                       }} 
                       style={{ 
                         height: 52, padding: "0 28px", borderRadius: 14, 
                         background: p.category === "bidding" ? "linear-gradient(135deg, #10b981, #059669)" : "var(--foreground)", 
                         color: p.category === "bidding" ? "#fff" : "var(--background)", 
                         fontWeight: 700, fontSize: 15, border: "none", cursor: "pointer", 
                         display: "flex", alignItems: "center", gap: 10,
                         boxShadow: p.category === "bidding" ? "0 4px 14px rgba(16, 185, 129, 0.4)" : "none"
                       } as any}
                     >
                        {p.category === "bidding" ? <><Gavel size={18} /> Place Bid</> : <>Buy Now <ArrowRight size={18} /></>}
                     </button>
                   )}
                </div>
              </div>
            </motion.div>
          )) : (
            <div style={{ gridColumn: "1 / -1", textAlign: "center", padding: "80px 0" }}>
               <Package size={48} style={{ color: "var(--muted)", marginBottom: 16, opacity: 0.5 }} />
               <p style={{ color: "var(--muted)", fontSize: 16 }}>No listings found here.</p>
            </div>
          )}
        </div>
      </div>

      {/* ── Bid Paywall Modal ── */}
      <AnimatePresence>
        {showBidPaywall && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ position: "fixed", inset: 0, zIndex: 1000, background: "var(--overlay-bg)", backdropFilter: "blur(12px)", display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }} onClick={() => setShowBidPaywall(false)}>
             <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }} onClick={(e) => e.stopPropagation()} style={{ width: "100%", maxWidth: 460, background: "var(--card-bg)", borderRadius: 28, border: "1px solid var(--card-border)", padding: 40, boxShadow: "var(--shadow-lg)", textAlign: "center", position: "relative" }}>
               <button onClick={() => setShowBidPaywall(false)} style={{ position: "absolute", top: 24, right: 24, width: 36, height: 36, borderRadius: "50%", border: "none", background: "var(--muted-bg)", color: "var(--muted)", cursor: "pointer" }}><X size={20} /></button>
               
               <div style={{ width: 80, height: 80, borderRadius: "50%", background: "linear-gradient(135deg, var(--gradient-start), var(--gradient-end))", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", margin: "0 auto 24px", boxShadow: "0 10px 30px var(--accent-glow)" }}>
                  <Crown size={36} />
               </div>

               <h2 style={{ fontSize: 26, fontWeight: 800, marginBottom: 12 }}>Unlock Verified Bidding</h2>
               <p style={{ color: "var(--muted)", fontSize: 15, marginBottom: 32, lineHeight: 1.6 }}>
                 To maintain the integrity of our high-stakes auctions, placing bids requires a **Verified Investor** status or a refundable deposit.
               </p>

               <div style={{ background: "var(--muted-bg)", padding: 24, borderRadius: 20, border: "1px solid var(--card-border)", textAlign: "left", marginBottom: 32 }}>
                  <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 16 }}>
                     <div style={{ width: 32, height: 32, borderRadius: "50%", background: "rgba(16, 185, 129, 0.1)", color: "#10b981", display: "flex", alignItems: "center", justifyContent: "center" }}><CheckCircle2 size={18} /></div>
                     <p style={{ fontSize: 14, fontWeight: 600 }}>Access to private deal rooms</p>
                  </div>
                  <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 16 }}>
                     <div style={{ width: 32, height: 32, borderRadius: "50%", background: "rgba(16, 185, 129, 0.1)", color: "#10b981", display: "flex", alignItems: "center", justifyContent: "center" }}><CheckCircle2 size={18} /></div>
                     <p style={{ fontSize: 14, fontWeight: 600 }}>Direct communication with sellers</p>
                  </div>
                  <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                     <div style={{ width: 32, height: 32, borderRadius: "50%", background: "rgba(16, 185, 129, 0.1)", color: "#10b981", display: "flex", alignItems: "center", justifyContent: "center" }}><CheckCircle2 size={18} /></div>
                     <p style={{ fontSize: 14, fontWeight: 600 }}>Zero bidding fees for 12 months</p>
                  </div>
               </div>

               <button 
                 onClick={() => { setShowBidPaywall(false); setIsUpgrading(true); }}
                 style={{ width: "100%", height: 56, borderRadius: 16, border: "none", background: "var(--foreground)", color: "var(--background)", fontWeight: 800, fontSize: 16, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 10, boxShadow: "0 8px 30px rgba(0,0,0,0.15)" }}
               >
                  <Lock size={18} /> Upgrade to Investor ($99/mo)
               </button>
               
               <p style={{ fontSize: 12, color: "var(--muted)", marginTop: 20 }}>
                 Or <span style={{ color: "var(--accent)", cursor: "pointer", fontWeight: 700 }}>place a $500 refundable deposit</span>
               </p>
             </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Upgrade Mock Paywall ── */}
      <AnimatePresence>
        {isUpgrading && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ position: "fixed", inset: 0, zIndex: 1100, background: "var(--overlay-bg)", backdropFilter: "blur(12px)", display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }} onClick={() => setIsUpgrading(false)}>
             <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }} onClick={(e) => e.stopPropagation()} style={{ width: "100%", maxWidth: 460, background: "var(--card-bg)", borderRadius: 28, border: "1px solid var(--card-border)", padding: 40, boxShadow: "var(--shadow-lg)", textAlign: "center" }}>
               <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 32 }}>
                 <h2 style={{ fontSize: 24, fontWeight: 800 }}>Complete Upgrade</h2>
                 <button onClick={() => setIsUpgrading(false)} style={{ width: 32, height: 32, borderRadius: 8, border: "none", background: "var(--muted-bg)", color: "var(--muted)", cursor: "pointer" }}><X size={18} /></button>
               </div>

               {upgradeStep === "form" && (
                 <>
                   <div style={{ padding: 20, borderRadius: 16, background: "var(--accent-light)", border: "1px solid var(--card-border)", marginBottom: 28, textAlign: "left" }}>
                      <p style={{ fontSize: 12, fontWeight: 700, color: "var(--muted)", textTransform: "uppercase", marginBottom: 4 }}>Subscription Plan</p>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                         <p style={{ fontWeight: 800, fontSize: 18 }}>Investor Pro Access</p>
                         <p style={{ fontSize: 24, fontWeight: 800, color: "var(--accent)" }}>$99<span style={{ fontSize: 14, fontWeight: 500 }}>/mo</span></p>
                      </div>
                   </div>

                   <div style={{ display: "flex", flexDirection: "column", gap: 16, marginBottom: 32 }}>
                      <div style={{ position: "relative" }}>
                        <CreditCard size={18} style={{ position: "absolute", left: 14, top: 15, color: "var(--muted)" }} />
                        <input 
                          type="text" 
                          value={upgradeCard.number} 
                          onChange={(e) => setUpgradeCard({...upgradeCard, number: e.target.value})}
                          placeholder="4242 4242 4242 4242"
                          className="placeholder-light"
                          style={{ width: "100%", height: 48, borderRadius: 12, border: "1px solid var(--card-border)", background: "var(--input-bg)", padding: "0 14px 0 44px", fontSize: 14, color: "var(--foreground)", outline: "none" }} 
                        />
                      </div>
                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                        <input 
                          type="text" 
                          value={upgradeCard.expiry} 
                          onChange={(e) => setUpgradeCard({...upgradeCard, expiry: e.target.value})}
                          placeholder="MM/YY"
                          className="placeholder-light"
                          style={{ width: "100%", height: 48, borderRadius: 12, border: "1px solid var(--card-border)", background: "var(--input-bg)", padding: "0 14px", fontSize: 14, color: "var(--foreground)", outline: "none" }} 
                        />
                        <input 
                          type="text" 
                          value={upgradeCard.cvc} 
                          onChange={(e) => setUpgradeCard({...upgradeCard, cvc: e.target.value})}
                          placeholder="CVC"
                          className="placeholder-light"
                          style={{ width: "100%", height: 48, borderRadius: 12, border: "1px solid var(--card-border)", background: "var(--input-bg)", padding: "0 14px", fontSize: 14, color: "var(--foreground)", outline: "none" }} 
                        />
                      </div>
                   </div>

                   <button onClick={handleUpgrade} style={{ width: "100%", height: 56, borderRadius: 16, border: "none", background: "var(--accent)", color: "#fff", fontWeight: 700, fontSize: 16, cursor: "pointer", boxShadow: "0 8px 30px var(--accent-glow)" }}>
                      Pay & Upgrade
                   </button>
                 </>
               )}

               {upgradeStep === "processing" && (
                 <div style={{ padding: "40px 0" }}>
                   <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }} style={{ width: 56, height: 56, borderRadius: "50%", border: "4px solid var(--card-border)", borderTopColor: "var(--accent)", margin: "0 auto 24px" }} />
                   <h3 style={{ fontSize: 20, fontWeight: 800, marginBottom: 8 }}>Processing Payment...</h3>
                   <p style={{ color: "var(--muted)" }}>Verifying your investor credentials.</p>
                 </div>
               )}

               {upgradeStep === "success" && (
                 <div style={{ padding: "20px 0" }}>
                   <div style={{ width: 72, height: 72, borderRadius: "50%", background: "#10b981", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", margin: "0 auto 24px" }}><CheckCircle2 size={36} /></div>
                   <h3 style={{ fontSize: 24, fontWeight: 800, marginBottom: 12 }}>Welcome, Investor!</h3>
                   <p style={{ color: "var(--muted)", marginBottom: 32 }}>Your profile has been upgraded. You now have full access to bidding and private deals.</p>
                   <button onClick={() => { setIsUpgrading(false); setUpgradeStep("form"); }} style={{ width: "100%", height: 52, borderRadius: 16, border: "none", background: "var(--foreground)", color: "var(--background)", fontWeight: 700, fontSize: 15, cursor: "pointer" }}>Start Bidding</button>
                 </div>
               )}
             </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Step-by-Step Sale Modal ── */}
      <AnimatePresence>
        {showCreateModal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ position: "fixed", inset: 0, zIndex: 1000, background: "var(--overlay-bg)", backdropFilter: "blur(12px)", display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }} onClick={closeModal}>
            <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }} onClick={(e) => e.stopPropagation()} style={{ width: "100%", maxWidth: 440, background: "var(--card-bg)", borderRadius: 24, border: "1px solid var(--card-border)", padding: 32, boxShadow: "var(--shadow-lg)", position: "relative" }}>
              
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 32 }}>
                <div>
                   <span style={{ fontSize: 12, fontWeight: 800, color: "var(--accent)", textTransform: "uppercase", letterSpacing: "0.1em" }}>Step {formStep} of 4</span>
                   <h2 style={{ fontSize: 24, fontWeight: 800 }}>{editingId ? "Edit Listing" : "New Listing"}</h2>
                </div>
                <button onClick={closeModal} style={{ width: 32, height: 32, borderRadius: 8, border: "none", background: "var(--muted-bg)", color: "var(--muted)", cursor: "pointer" }}><X size={18} /></button>
              </div>

              <form onSubmit={handleSaveProduct}>
                <AnimatePresence mode="wait">
                  {formStep === 1 && (
                    <motion.div key="1" initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }}>
                      <label style={{ fontSize: 13, fontWeight: 700, marginBottom: 12, display: "block" }}>What is the name of your product?</label>
                      <input required autoFocus placeholder="e.g. Acme Studio" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} style={{ width: "100%", height: 52, borderRadius: 12, border: "1px solid var(--card-border)", background: "var(--input-bg)", padding: "0 16px", fontSize: 15, color: "var(--foreground)", outline: "none" }} />
                      <div style={{ marginTop: 24 }}>
                        <label style={{ fontSize: 13, fontWeight: 700, marginBottom: 12, display: "block" }}>Select Category</label>
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                           {["mobile", "web", "ai"].map(c => (
                             <button key={c} type="button" onClick={() => setFormData({...formData, category: c as Category})} style={{ height: 44, borderRadius: 10, border: formData.category === c ? "2px solid var(--accent)" : "1px solid var(--card-border)", background: formData.category === c ? "var(--accent-light)" : "transparent", color: formData.category === c ? "var(--accent)" : "var(--muted)", fontWeight: 700, fontSize: 13, textTransform: "capitalize", cursor: "pointer" }}>{c}</button>
                           ))}
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {formStep === 2 && (
                    <motion.div key="2" initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }}>
                      <label style={{ fontSize: 13, fontWeight: 700, marginBottom: 12, display: "block" }}>Briefly describe your asset</label>
                      <textarea required autoFocus rows={4} placeholder="What does it do? Who is the target audience?" value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} style={{ width: "100%", borderRadius: 12, border: "1px solid var(--card-border)", background: "var(--input-bg)", padding: "16px", fontSize: 14, color: "var(--foreground)", outline: "none", resize: "none" }} />
                    </motion.div>
                  )}

                  {formStep === 3 && (
                    <motion.div key="3" initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }}>
                      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                        <div>
                          <label style={{ fontSize: 13, fontWeight: 700, marginBottom: 8, display: "block" }}>Monthly Recurring Revenue (MRR)</label>
                          <div style={{ position: "relative" }}>
                            <DollarSign size={16} style={{ position: "absolute", left: 14, top: 16, color: "var(--muted)" }} />
                            <input required type="number" placeholder="0" value={formData.mrr} onChange={(e) => setFormData({...formData, mrr: e.target.value})} style={{ width: "100%", height: 48, borderRadius: 12, border: "1px solid var(--card-border)", background: "var(--input-bg)", padding: "0 14px 0 40px", fontSize: 15, color: "var(--foreground)", outline: "none" }} />
                          </div>
                        </div>
                        <div>
                          <label style={{ fontSize: 13, fontWeight: 700, marginBottom: 8, display: "block" }}>Asking Price</label>
                          <div style={{ position: "relative" }}>
                            <Zap size={16} style={{ position: "absolute", left: 14, top: 16, color: "var(--muted)" }} />
                            <input required type="number" placeholder="5000" value={formData.price} onChange={(e) => setFormData({...formData, price: e.target.value})} style={{ width: "100%", height: 48, borderRadius: 12, border: "1px solid var(--card-border)", background: "var(--input-bg)", padding: "0 14px 0 40px", fontSize: 15, color: "var(--foreground)", outline: "none" }} />
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {formStep === 4 && (
                    <motion.div key="4" initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }}>
                      <label style={{ fontSize: 13, fontWeight: 700, marginBottom: 12, display: "block" }}>Upload Live Demo / Source Code</label>
                      <div style={{ padding: "40px 20px", border: "2px dashed var(--card-border)", borderRadius: 16, textAlign: "center", background: "var(--muted-bg)" }}>
                        <Upload size={32} style={{ color: "var(--muted)", marginBottom: 12 }} />
                        <p style={{ fontSize: 13, color: "var(--muted)" }}>{formData.fileName || "Drag & drop or click to upload ZIP"}</p>
                        <input type="file" style={{ display: "none" }} id="file-up" onChange={(e) => setFormData({...formData, fileName: e.target.files?.[0]?.name || ""})} />
                        <button type="button" onClick={() => document.getElementById("file-up")?.click()} style={{ marginTop: 16, padding: "8px 16px", borderRadius: 8, border: "1px solid var(--card-border)", background: "#fff", color: "#000", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>Select File</button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div style={{ display: "flex", gap: 12, marginTop: 40 }}>
                  {formStep > 1 && (
                    <button type="button" onClick={() => setFormStep(formStep - 1)} style={{ width: 48, height: 48, borderRadius: 12, border: "1px solid var(--card-border)", background: "transparent", color: "var(--foreground)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}><ChevronLeft size={20} /></button>
                  )}
                  <button type="submit" style={{ flex: 1, height: 48, borderRadius: 12, border: "none", background: "var(--accent)", color: "#fff", fontWeight: 700, fontSize: 15, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
                    {formStep === 4 ? (editingId ? "Save Changes" : "List Product") : "Continue"}
                    <ChevronRight size={18} />
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {checkoutProduct && <CheckoutOverlay product={checkoutProduct} onClose={() => setCheckoutProduct(null)} />}
      <BiddingOverlay product={biddingProduct} onClose={() => setBiddingProduct(null)} />
    </div>
  );
}
