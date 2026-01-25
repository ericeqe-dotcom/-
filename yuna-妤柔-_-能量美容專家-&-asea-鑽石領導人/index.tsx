
import React, { useState, useEffect, useRef, useMemo } from 'react';
import ReactDOM from 'react-dom/client';
import { GoogleGenAI } from "@google/genai";
import { 
  Facebook, MessageCircle, Sparkles, Heart, Globe, Award, 
  Share2, Copy, X, Check, QrCode, Zap, ShieldCheck, 
  Send, MessageSquareText, TrendingUp, Users, ExternalLink 
} from 'lucide-react';

// --- 初始化 Gemini (使用 Flash 確保回覆效率) ---
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const BRAND = {
  name: "Yuna 妤柔",
  title: "能量美容專家 & Asea 鑽石領導人",
  profileImg: "https://scontent.ftpe7-4.fna.fbcdn.net/v/t39.30808-6/472789939_122104225472713279_5579610490982415670_n.jpg?_nc_cat=101&ccb=1-7&_nc_sid=a5f93a&_nc_ohc=Yn3B__RodOEQ7kNvwFkJT7h&_nc_oc=AdmsBbpb3dN0tfnLx7NNA_pIu0w8yysb8U5d4B-oF25Gv1iRm1L_XVWD4vCefknXfSc&_nc_zt=23&_nc_ht=scontent.ftpe7-4.fna&_nc_gid=k6w3H9e4X9qOljN_17dywA&oh=00_Afo0_kP7wnMIegIb1EvNaqhRHHbjXnXlntGNJ-56u72-Hg&oe=697B62B5",
  fb: "https://www.facebook.com/profile.php?id=61571398393887",
  line: "https://line.me/R/ti/p/@154dhwja",
  experience: "30",
  aseaTechImg: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?auto=format&fit=crop&w=1200&q=80"
};

// --- AI 助理：婕蜜 (Gemini) ---
const AIConsultant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<{role: 'user' | 'ai', text: string}[]>([
    { role: 'ai', text: "您好，我是妤柔姊的 AI 助手。關於 30 年能量美容經驗、Asea 信號分子的科學原理，或是如何經營一份自由的全球事業，我都能先為您初步解答。" }
  ]);
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;
    const userMsg = input;
    setInput("");
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setLoading(true);

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: userMsg,
        config: {
          systemInstruction: `你是 Yuna 妤柔姐的數位分身助理。
          背景：30年能量美容經驗、Asea 鑽石領導人。
          口吻：優雅、智慧、溫暖、專業、正向。
          任務：解答關於 Asea Redox (信號分子) 的健康好處，強調美麗來自細胞健康。
          結束語：若需要深度諮詢，請引導他們加 LINE (@154dhwja) 聯繫妤柔姐本人。`,
        }
      });
      setMessages(prev => [...prev, { role: 'ai', text: response.text || "我正在吸收更多能量訊息，請稍後再試，或直接加妤柔姐的 LINE。" }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: 'ai', text: "目前的信號分子網路較為忙碌，建議您點擊 LINE 按鈕直接與妤柔姐對話。" }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-[60]">
      {isOpen ? (
        <div className="bg-white w-[90vw] sm:w-96 h-[550px] rounded-[3rem] shadow-2xl flex flex-col overflow-hidden border border-stone-100 animate-fade-in ring-1 ring-stone-900/5">
          <div className="bg-stone-900 p-7 text-white flex justify-between items-center shadow-lg">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-teal-400 to-teal-600 flex items-center justify-center shadow-lg">
                <Sparkles size={24} />
              </div>
              <div>
                <p className="text-sm font-bold tracking-widest">妤柔數位助手</p>
                <p className="text-[9px] text-teal-400 opacity-80 uppercase font-black">Powered by Gemini 2.5</p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-white/10 transition-colors"><X size={20} /></button>
          </div>
          <div ref={scrollRef} className="flex-grow overflow-y-auto p-6 space-y-5 bg-stone-50/50">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-5 rounded-3xl text-[13px] leading-relaxed shadow-sm ${m.role === 'user' ? 'bg-stone-800 text-white rounded-tr-none' : 'bg-white text-stone-600 rounded-tl-none border border-stone-100'}`}>
                  {m.text}
                </div>
              </div>
            ))}
            {loading && <div className="flex gap-1 p-2"><div className="w-1.5 h-1.5 bg-teal-500 rounded-full animate-bounce" /><div className="w-1.5 h-1.5 bg-teal-500 rounded-full animate-bounce delay-100" /><div className="w-1.5 h-1.5 bg-teal-500 rounded-full animate-bounce delay-200" /></div>}
          </div>
          <div className="p-5 bg-white border-t border-stone-100 flex gap-3">
            <input 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="請問如何重啟細胞活力？"
              className="flex-grow bg-stone-50 border-none rounded-2xl px-5 py-3.5 text-sm focus:ring-1 focus:ring-teal-500 outline-none"
            />
            <button onClick={handleSend} className="w-12 h-12 bg-stone-900 text-white rounded-2xl flex items-center justify-center hover:bg-teal-600 transition-all shadow-xl"><Send size={18} /></button>
          </div>
        </div>
      ) : (
        <button 
          onClick={() => setIsOpen(true)}
          className="w-18 h-18 bg-stone-900 text-white rounded-full flex items-center justify-center shadow-[0_20px_50px_rgba(0,0,0,0.3)] hover:scale-110 hover:bg-teal-600 transition-all group relative border-4 border-white/20"
        >
          <MessageSquareText size={32} />
          <span className="absolute -top-1 -right-1 bg-teal-500 text-white text-[10px] px-2 py-0.5 rounded-full font-black animate-pulse">LIVE</span>
        </button>
      )}
    </div>
  );
};

// --- 優化後的分享視窗 ---
const ShareModal = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  const [copied, setCopied] = useState(false);
  const siteUrl = useMemo(() => {
    if (typeof window === 'undefined') return '';
    const url = new URL(window.location.href);
    return url.origin + url.pathname;
  }, []);

  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(siteUrl)}`;

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
      <div className="absolute inset-0 bg-stone-900/90 backdrop-blur-xl" onClick={onClose} />
      <div className="relative bg-white w-full max-w-sm rounded-[3.5rem] shadow-2xl overflow-hidden animate-fade-in border border-white/10">
        <div className="p-10 text-center">
          <div className="flex justify-between items-center mb-10">
            <div className="text-left">
              <h4 className="text-stone-800 font-serif text-3xl font-bold italic">數位名片</h4>
              <p className="text-stone-400 text-[9px] uppercase tracking-[0.4em] font-black mt-2">Yuna Digital Link</p>
            </div>
            <button onClick={onClose} className="w-10 h-10 flex items-center justify-center rounded-full bg-stone-50 text-stone-300 hover:text-stone-800 transition-colors"><X size={20} /></button>
          </div>
          
          <div className="bg-stone-50 p-8 rounded-[3rem] mb-10 border border-stone-100 shadow-inner">
            <div className="w-44 h-44 bg-white p-3 rounded-3xl shadow-sm mx-auto mb-5">
              <img src={qrUrl} alt="QR" className="w-full h-full object-contain" />
            </div>
            <p className="text-[10px] text-teal-600 font-black tracking-widest uppercase flex items-center justify-center gap-2 animate-pulse">
              <QrCode size={12} /> 掃描即刻開啟網頁
            </p>
          </div>

          <div className="space-y-4">
            <button 
              onClick={() => { navigator.clipboard.writeText(siteUrl); setCopied(true); setTimeout(() => setCopied(false), 2000); }}
              className={`w-full py-5 rounded-[1.5rem] font-black text-[11px] tracking-[0.3em] uppercase transition-all shadow-2xl flex items-center justify-center gap-3 ${copied ? 'bg-teal-500 text-white' : 'bg-stone-900 text-white hover:bg-teal-700'}`}
            >
              {copied ? <><Check size={16} /> 已複製網址</> : <><Copy size={16} /> 複製網址分享</>}
            </button>
            <p className="text-[9px] text-stone-300 font-medium italic">此網址將在 Vercel 永久託管</p>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- 主要頁面組件 (Hero, Badges, etc) ---
const Navigation = ({ onShare }: { onShare: () => void }) => {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-1000 ${scrolled ? 'bg-white/90 backdrop-blur-xl py-4 border-b border-stone-100 shadow-sm' : 'bg-transparent py-8'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex flex-col">
          <span className="text-2xl font-serif tracking-[0.3em] text-stone-800 uppercase font-bold leading-none">{BRAND.name}</span>
          <span className="text-[9px] tracking-[0.5em] font-black text-stone-400 uppercase mt-2">Diamond Leadership</span>
        </div>
        <button onClick={onShare} className="flex items-center gap-3 px-6 py-3 rounded-full text-[10px] font-black tracking-[0.2em] transition-all uppercase bg-stone-900 text-white shadow-2xl shadow-stone-900/20 hover:bg-teal-600 active:scale-95">
          <Share2 size={14} /> 分享
        </button>
      </div>
    </nav>
  );
};

const Hero = () => (
  <section className="relative min-h-screen flex flex-col justify-center pt-24 overflow-hidden bg-white">
    <div className="absolute top-0 right-0 w-1/3 h-full bg-stone-50/50 -z-10" />
    <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center flex-grow">
      <div className="order-2 lg:order-1 animate-fade-in">
        <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-teal-50 text-teal-700 text-[10px] tracking-[0.4em] uppercase font-black mb-12 rounded-full border border-teal-100 shadow-sm">
          <ShieldCheck size={14} /> {BRAND.experience}年能量美容專家
        </div>
        <h1 className="text-6xl md:text-8xl font-serif text-stone-800 leading-[1.05] mb-12">
          喚醒細胞<br />
          <span className="italic font-normal text-stone-400 text-4xl md:text-6xl mt-6 block underline decoration-teal-500/20 decoration-4 underline-offset-[12px]">遇見美麗巔峰</span>
        </h1>
        <p className="text-stone-500 text-lg md:text-xl font-light leading-relaxed mb-12 max-w-lg">
          深耕美容產業 30 年。我是 Yuna 妤柔。透過 Asea Redox 科技，我帶領追求卓越的女性，在世界旅途中實踐健康與自由的絕對平衡。
        </p>
        <div className="flex flex-col sm:flex-row gap-6">
          <a href={BRAND.fb} target="_blank" className="bg-stone-900 text-white px-10 py-6 text-xs font-black tracking-[0.3em] hover:scale-105 transition-all text-center flex items-center justify-center gap-4 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)] rounded-2xl uppercase"><Facebook size={20} /> Facebook 專頁</a>
          <a href={BRAND.line} target="_blank" className="bg-white border-2 border-stone-100 px-10 py-6 text-xs font-black tracking-[0.3em] hover:border-teal-500 transition-all text-center flex items-center justify-center gap-4 shadow-sm text-stone-800 rounded-2xl uppercase group">
            <MessageCircle size={20} className="group-hover:text-teal-500" /> LINE 諮詢
          </a>
        </div>
      </div>
      <div className="order-1 lg:order-2 flex justify-center relative scale-110 lg:scale-100">
        <div className="absolute -top-10 -left-10 w-48 h-48 bg-teal-100 rounded-full -z-10 opacity-40 blur-3xl animate-pulse" />
        <div className="relative">
          <div className="absolute -top-8 -left-8 w-full h-full border-2 border-stone-100 rounded-[4rem] -z-10" />
          <div className="relative overflow-hidden w-[300px] h-[450px] md:w-[460px] md:h-[660px] shadow-[0_60px_120px_-20px_rgba(0,0,0,0.2)] rounded-[4rem] bg-stone-50">
            <img src={BRAND.profileImg} alt={BRAND.name} className="w-full h-full object-cover grayscale-[0.2] hover:grayscale-0 transition-all duration-1000" />
          </div>
          <div className="absolute -bottom-12 -right-10 bg-white p-10 shadow-3xl max-w-[320px] border-l-[10px] border-teal-500 rounded-3xl animate-fade-in delay-700">
            <p className="font-serif italic text-3xl text-stone-800 leading-tight">「讓健康成為最美的姿態」</p>
            <div className="w-16 h-px bg-stone-100 my-8" />
            <p className="text-[12px] text-stone-400 tracking-[0.5em] uppercase font-black">Asea Diamond Leader</p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const App = () => {
  const [isShareOpen, setIsShareOpen] = useState(false);
  return (
    <div className="min-h-screen bg-white selection:bg-teal-50 selection:text-teal-900 font-sans antialiased">
      <Navigation onShare={() => setIsShareOpen(true)} />
      <main>
        <Hero />
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-12">
            {[
              { val: "30+", label: "專業背景", icon: Award },
              { val: "1k+", label: "輔導案例", icon: Users },
              { val: "Global", label: "全球市場", icon: Globe },
              { val: "Diamond", label: "鑽石級別", icon: TrendingUp }
            ].map((b, i) => (
              <div key={i} className="flex flex-col items-center text-center group">
                <div className="w-16 h-16 rounded-2xl bg-stone-50 flex items-center justify-center text-stone-800 mb-6 group-hover:bg-stone-900 group-hover:text-white transition-all shadow-sm">
                  <b.icon size={28} />
                </div>
                <p className="text-3xl font-serif text-stone-800 mb-2">{b.val}</p>
                <p className="text-[10px] text-stone-400 tracking-[0.4em] font-black uppercase">{b.label}</p>
              </div>
            ))}
          </div>
        </section>
        {/* 其他區塊保持簡約與質感... */}
        <section className="py-40 bg-stone-900 text-white overflow-hidden relative">
           <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-24 items-center">
             <div className="relative group rounded-[4rem] overflow-hidden shadow-3xl">
               <img src={BRAND.aseaTechImg} alt="Tech" className="w-full h-[600px] object-cover opacity-50 hover:scale-105 transition-transform duration-[3000ms]" />
               <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-transparent to-transparent" />
               <div className="absolute bottom-16 left-16">
                  <h4 className="text-4xl font-serif italic text-teal-400 mb-4">Redox Science</h4>
                  <p className="text-stone-500 tracking-[0.6em] text-[10px] uppercase font-black">Cellular Technology</p>
               </div>
             </div>
             <div>
               <h2 className="text-teal-400 tracking-[0.5em] font-black mb-10 text-[11px] uppercase">Asea Technology</h2>
               <h3 className="text-6xl font-serif mb-12 leading-tight">領航全球的<br />信號分子革命</h3>
               <p className="text-stone-400 font-light mb-16 leading-relaxed text-xl">
                 身體的修復關鍵在於通訊。我們提供穩定的信號分子支持，助您重啟內在的生命原動力。
               </p>
               <a href={BRAND.line} target="_blank" className="inline-flex items-center gap-6 group">
                 <span className="text-white text-lg font-light border-b border-white/20 pb-2 group-hover:border-teal-400 transition-colors">瞭解更多科學數據</span>
                 <ExternalLink className="text-teal-400" size={20} />
               </a>
             </div>
           </div>
        </section>
        
        <footer className="py-40 bg-white border-t border-stone-100">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <span className="text-4xl font-serif tracking-[0.5em] text-stone-800 uppercase mb-6 leading-none block">{BRAND.name}</span>
            <p className="text-[10px] text-stone-300 uppercase tracking-[0.8em] font-black mb-20">Excellence & Freedom</p>
            <div className="flex justify-center gap-16 mb-20 opacity-30 hover:opacity-100 transition-opacity">
               <a href={BRAND.fb} target="_blank"><Facebook size={24} /></a>
               <a href={BRAND.line} target="_blank"><MessageCircle size={24} /></a>
            </div>
            <p className="text-[9px] text-stone-200 tracking-[0.6em] font-black uppercase">© {new Date().getFullYear()} Yuna 妤柔. Digital Brand Excellence.</p>
          </div>
        </footer>
      </main>
      <AIConsultant />
      <ShareModal isOpen={isShareOpen} onClose={() => setIsShareOpen(false)} />
    </div>
  );
};

const root = ReactDOM.createRoot(document.getElementById('root')!);
root.render(<App />);
