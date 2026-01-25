
import React from 'react';

const AseaSection: React.FC = () => {
  return (
    <section id="asea" className="py-24 bg-stone-900 text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-full w-full">
          <circle cx="50" cy="50" r="40" stroke="white" strokeWidth="0.1" fill="none" />
          <circle cx="50" cy="50" r="30" stroke="white" strokeWidth="0.1" fill="none" />
          <circle cx="50" cy="50" r="20" stroke="white" strokeWidth="0.1" fill="none" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-teal-400 tracking-[0.2em] font-light mb-4">Asea Redox</h2>
            <h3 className="text-4xl font-serif mb-8 leading-snug">
              領航全球的<br />信號分子科技
            </h3>
            <p className="text-stone-400 font-light mb-6 leading-relaxed">
              什麼是信號分子？它們是人體內部的溝通大師。隨著年齡增長與壓力增加，細胞間的通訊會逐漸減弱。
            </p>
            <p className="text-stone-300 font-light mb-10 leading-relaxed">
              Asea 突破性地穩定了這些分子，提供身體最原生的支持。身為 Asea 鑽石領導人，我不推銷產品，我分享的是一個「讓生命重啟」的科學契機。
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full border border-teal-400/50 flex items-center justify-center text-teal-400 font-serif">1</div>
                <span className="text-sm font-light">優化細胞溝通，提升修復效率</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full border border-teal-400/50 flex items-center justify-center text-teal-400 font-serif">2</div>
                <span className="text-sm font-light">跨越國界的事業平台，透過數位串連全球</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full border border-teal-400/50 flex items-center justify-center text-teal-400 font-serif">3</div>
                <span className="text-sm font-light">鑽石團隊的專業系統，手把手帶領成長</span>
              </div>
            </div>
          </div>
          
          <div className="relative group">
            <div className="absolute inset-0 bg-teal-500/20 blur-3xl rounded-full scale-75 group-hover:scale-100 transition-transform duration-700" />
            <div className="relative bg-stone-800 p-8 md:p-12 border border-stone-700 rounded-2xl shadow-2xl">
              <h4 className="text-center text-teal-400 font-serif text-2xl mb-8 italic">我的事業願景</h4>
              <div className="space-y-8">
                <div className="text-center">
                  <div className="text-3xl font-serif text-white mb-2">30+ Years</div>
                  <div className="text-xs tracking-widest text-stone-500">美容專業經驗</div>
                </div>
                <div className="h-px bg-stone-700" />
                <div className="text-center">
                  <div className="text-3xl font-serif text-white mb-2">Diamond</div>
                  <div className="text-xs tracking-widest text-stone-500">全球鑽石領導地位</div>
                </div>
                <div className="h-px bg-stone-700" />
                <div className="text-center">
                  <div className="text-3xl font-serif text-white mb-2">Unlimited</div>
                  <div className="text-xs tracking-widest text-stone-500">自由工作與旅遊生活</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AseaSection;
