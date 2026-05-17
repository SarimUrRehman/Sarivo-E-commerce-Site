import { useState, useEffect, useRef } from "react";
import { sendMessage as sendMessageAPI } from "@/api/chatApi";

const BOT_AVATAR = (
  <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 shadow-md"
    style={{ background: "linear-gradient(135deg, #070707, #2A2A2A)" }}>
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
      <path d="M17 8h1a2 2 0 0 1 2 2v1" />
      <path d="M7 8H6a2 2 0 0 0-2 2v1" />
    </svg>
  </div>
);

const TypingIndicator = () => (
  <div className="flex items-end gap-2 mb-4">
    {BOT_AVATAR}
    <div className="px-4 py-3 rounded-2xl rounded-bl-sm shadow-sm"
      style={{ background: "#f0fdf9", border: "1px solid #ccfbf1" }}>
      <div className="flex gap-1 items-center h-4">
        {[0, 1, 2].map(i => (
          <span key={i} className="w-2 h-2 rounded-full animate-bounce"
            style={{ background: "#2A2A2A", animationDelay: `${i * 0.18}s`, animationDuration: "0.9s" }} />
        ))}
      </div>
    </div>
  </div>
);

const ProductCard = ({ product }) => (
  <div className="rounded-xl overflow-hidden shadow-sm border mt-2 bg-white hover:shadow-md transition-shadow duration-200"
    style={{ borderColor: "#e0f2f1", minWidth: "180px", maxWidth: "200px" }}>
    {product.image && (
      <div className="h-28 overflow-hidden bg-gray-50">
        <img src={product.image} alt={product.title}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
      </div>
    )}
    <div className="p-3">
      <p className="text-xs font-semibold text-gray-800 leading-tight line-clamp-2 mb-1"
        style={{ fontFamily: "'DM Sans', sans-serif" }}>
        {product.title}
      </p>
      <p className="text-sm font-bold mb-2" style={{ color: "#2A2A2A" }}>
        ${typeof product.price === "number" ? product.price.toFixed(2) : product.price}
      </p>
      <a href={product.url || "#"}
        className="block text-center text-xs font-semibold py-1.5 px-2 rounded-lg text-white transition-all duration-150 hover:opacity-90 active:scale-95"
        style={{ background: "linear-gradient(135deg, #060606, #2A2A2A)" }}>
        View Product
      </a>
    </div>
  </div>
);

const Message = ({ msg }) => {
  const isUser = msg.role === "user";
  return (
    <div className={`flex items-end gap-2 mb-4 ${isUser ? "flex-row-reverse" : "flex-row"}`}>
      {!isUser && BOT_AVATAR}
      <div className={`flex flex-col gap-1 max-w-[78%] ${isUser ? "items-end" : "items-start"}`}>
        <div className={`px-4 py-2.5 rounded-2xl text-sm leading-relaxed shadow-sm
          ${isUser
            ? "rounded-br-sm text-white"
            : "rounded-bl-sm text-gray-800"}`}
          style={isUser
            ? { background: "linear-gradient(135deg, #060606, #2A2A2A)", fontFamily: "'DM Sans', sans-serif" }
            : { background: "#f0fdf9", border: "1px solid #ccfbf1", fontFamily: "'DM Sans', sans-serif" }}>
          {msg.text}
        </div>
        {msg.products && msg.products.length > 0 && (
          <div className="flex gap-2 flex-wrap mt-1">
            {msg.products.map((p, i) => <ProductCard key={i} product={p} />)}
          </div>
        )}
        <span className="text-xs text-gray-400 px-1" style={{ fontFamily: "'DM Sans', sans-serif" }}>
          {msg.time}
        </span>
      </div>
    </div>
  );
};

const SUGGESTIONS = ["Find me a gift 🎁", "Best sellers today", "Track my order 📦", "Deals & offers 🏷️"];

export default function ChatBotWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      role: "bot",
      text: "Hi there! 👋 I'm your AI Shopping Assistant. I can help you find products, check orders, or answer any questions. What are you looking for today?",
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      products: []
    }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [unread, setUnread] = useState(0);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    setMounted(true);
    const link = document.createElement("link");
    link.href = "https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);
  }, []);

  useEffect(() => {
    if (open) {
      setUnread(0);
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [open]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  // ✅ Renamed to avoid conflict with the imported sendMessageAPI
  const handleSendMessage = async (text) => {
    const trimmed = (text || input).trim();
    if (!trimmed || loading) return;
    setInput("");

    const userMsg = {
      id: Date.now(),
      role: "user",
      text: trimmed,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };
    setMessages(prev => [...prev, userMsg]);
    setLoading(true);

    try {
      // ✅ Now uses your API config (axios instance with baseURL, auth headers, etc.)
      const data = await sendMessageAPI(trimmed);

      const botMsg = {
        id: Date.now() + 1,
        role: "bot",
        text: data.reply || "Here's what I found for you!",
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        products: data.products || [],
      };
      setMessages(prev => [...prev, botMsg]);
      if (!open) setUnread(n => n + 1);
    } catch (err) {
      const errorText = err?.response?.data?.reply || "Sorry, I'm having trouble connecting right now. Please try again in a moment! 🙏";
      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        role: "bot",
        text: errorText,
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        products: [],
      }]);
    } finally {
      setLoading(false);
    }
  };

  if (!mounted) return null;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700&display=swap');

        .chat-window-enter {
          animation: chatSlideUp 0.35s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        }
        @keyframes chatSlideUp {
          from { opacity: 0; transform: translateY(24px) scale(0.95); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
        .fab-pulse::after {
          content: '';
          position: absolute;
          inset: -4px;
          border-radius: 50%;
          background: rgba(13,148,136,0.3);
          animation: fabRipple 2s ease-out infinite;
        }
        @keyframes fabRipple {
          0%   { opacity: 0.6; transform: scale(1); }
          100% { opacity: 0;   transform: scale(1.7); }
        }
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .chat-scroll::-webkit-scrollbar { width: 4px; }
        .chat-scroll::-webkit-scrollbar-track { background: transparent; }
        .chat-scroll::-webkit-scrollbar-thumb { background: #2E3645; border-radius: 8px; }
      `}</style>

      {/* Chat Window */}
      {open && (
        <div
          className="chat-window-enter fixed z-50 flex flex-col shadow-2xl"
          style={{
            bottom: "90px",
            right: "24px",
            width: "clamp(320px, 90vw, 400px)",
            height: "clamp(500px, 80vh, 620px)",
            borderRadius: "20px",
            background: "#ffffff",
            border: "1px solid #e0f2f1",
            fontFamily: "'DM Sans', sans-serif",
            overflow: "hidden",
            boxShadow: "0 24px 60px rgba(15,118,110,0.18), 0 4px 16px rgba(0,0,0,0.08)"
          }}>

          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 flex-shrink-0"
            style={{ background: "linear-gradient(135deg, #060606 0%, #2A2A2A 60%, #2A2A2A 100%)" }}>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full flex items-center justify-center bg-white/20 backdrop-blur-sm shadow-inner">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="8" r="4" />
                  <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
                  <path d="M17 8h1a2 2 0 0 1 2 2v1" /><path d="M7 8H6a2 2 0 0 0-2 2v1" />
                </svg>
              </div>
              <div>
                <p className="text-white font-semibold text-sm leading-tight">AI Shopping Assistant</p>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-300 animate-pulse" />
                  <span className="text-emerald-100 text-xs">Online · Typically replies instantly</span>
                </div>
              </div>
            </div>
            <button onClick={() => setOpen(false)}
              className="w-8 h-8 flex items-center justify-center rounded-full bg-white/20 hover:bg-white/30 text-white transition-colors duration-150">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-4 py-4 chat-scroll" style={{ background: "#f8fffe" }}>
            {messages.map(msg => <Message key={msg.id} msg={msg} />)}
            {loading && <TypingIndicator />}
            <div ref={messagesEndRef} />
          </div>

          {/* Suggestions (only show if just 1 message) */}
          {messages.length === 1 && !loading && (
            <div className="px-4 py-2 flex gap-2 flex-wrap flex-shrink-0 border-t" style={{ borderColor: "#e0f2f1", background: "#f8fffe" }}>
              {SUGGESTIONS.map(s => (
                <button key={s} onClick={() => handleSendMessage(s)}
                  className="text-xs px-3 py-1.5 rounded-full font-medium transition-all duration-150 hover:scale-105 active:scale-95"
                  style={{ background: "#e0f2f1", color: "#090909", border: "1px solid #99f6e4" }}>
                  {s}
                </button>
              ))}
            </div>
          )}

          {/* Input */}
          <div className="px-3 py-3 flex items-center gap-2 flex-shrink-0 border-t" style={{ borderColor: "#e0f2f1", background: "#ffffff" }}>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === "Enter" && !e.shiftKey && handleSendMessage()}
              placeholder="Ask about products, orders…"
              disabled={loading}
              className="flex-1 text-sm outline-none bg-transparent text-gray-800 placeholder-gray-400"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            />
            <button
              onClick={() => handleSendMessage()}
              disabled={!input.trim() || loading}
              className="w-9 h-9 flex items-center justify-center rounded-full transition-all duration-150 flex-shrink-0
                disabled:opacity-40 disabled:cursor-not-allowed hover:scale-105 active:scale-95"
              style={{ background: input.trim() && !loading ? "linear-gradient(135deg, #090909, #222222)" : "#e0f2f1" }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                stroke={input.trim() && !loading ? "white" : "#94a3b8"}
                strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="22" y1="2" x2="11" y2="13" />
                <polygon points="22 2 15 22 11 13 2 9 22 2" />
              </svg>
            </button>
          </div>

          {/* Footer branding */}
          <div className="text-center py-1.5 flex-shrink-0" style={{ background: "#f8fffe" }}>
            <span className="text-xs text-gray-400" style={{ fontFamily: "'DM Sans', sans-serif" }}>
              Powered by <span style={{ color: "#222222" }} className="font-medium">SarivoAI</span>
            </span>
          </div>
        </div>
      )}

      {/* FAB Button */}
      <button
        onClick={() => setOpen(o => !o)}
        className="fixed z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
        style={{
          bottom: "24px",
          right: "24px",
          background: open ? "#040404" : "linear-gradient(135deg, #040404, #2B2B2B)",
          boxShadow: "0 8px 32px rgba(13,148,136,0.4)",
        }}>

        {!open && (
          <span className="absolute inset-0 rounded-full"
            style={{ animation: "fabRipple 2s ease-out infinite", background: "rgba(13,148,136,0.35)" }} />
        )}

        {unread > 0 && !open && (
          <span className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center rounded-full text-white text-xs font-bold z-10"
            style={{ background: "#ef4444", fontFamily: "'DM Sans', sans-serif" }}>
            {unread}
          </span>
        )}

        <div className="relative z-10 transition-all duration-300" style={{ transform: open ? "rotate(180deg)" : "rotate(0deg)" }}>
          {open ? (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          ) : (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              <circle cx="9" cy="10" r="1" fill="white" stroke="none" />
              <circle cx="12" cy="10" r="1" fill="white" stroke="none" />
              <circle cx="15" cy="10" r="1" fill="white" stroke="none" />
            </svg>
          )}
        </div>
      </button>
    </>
  );
}