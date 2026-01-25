
import React from 'react';
import { Facebook } from 'lucide-react';

const Hero: React.FC = () => {
  // 這是妤柔姐照片的主要位置 (同步更新)
  const profileImageUrl = "https://scontent.ftpe7-4.fna.fbcdn.net/v/t39.30808-6/472789939_122104225472713279_5579610490982415670_n.jpg?_nc_cat=101&ccb=1-7&_nc_sid=a5f93a&_nc_ohc=Yn3B__RodOEQ7kNvwFkJT7h&_nc_oc=AdmsBbpb3dN0tfnLx7NNA_pIu0w8yysb8U5d4B-oF25Gv1iRm1L_XVWD4vCefknXfSc&_nc_zt=23&_nc_ht=scontent.ftpe7-4.fna&_nc_gid=k6w3H9e4X9qOljN_17dywA&oh=00_Afo0_kP7wnMIegIb1EvNaqhRHHbjXnXlntGNJ-56u72-Hg&oe=697B62B5";
  const facebookUrl = "https://www.facebook.com/profile.php?id=61571398393887";
  const lineUrl = "https://line.me/R/ti/p/@154dhwja";

  return (
    <section className="relative min-h-screen flex flex-col justify-center pt-20 overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-stone-100/50 -z-10" />
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center flex-grow">
        <div className="order-2 md:order-1 fade-in">
          <div className="inline-block px-3 py-1 bg-teal-50 text-teal-700 text-[10px] tracking-[0.2em] uppercase font-bold mb-6">
            Energy Beauty & Health Mentor
          </div>
          <h1 className="text-5xl md:text-7xl font-serif text-stone-800 leading-[1.1] mb-8">
            喚醒細胞生命力<br />
            <span className="italic font-normal text-stone-500 text-4xl md:text-6xl">遇見最美好的自己</span>
          </h1>
          <p className="text-stone-600 text-lg md:text-xl font-light leading-relaxed mb-10 max-w-lg">
            我是 Yuna 妤柔。深耕能量美容 30 年，我深信健康是最好的保養品。透過 Asea Redox 信號分子與自由的生活思維，我帶領女性在旅遊中創造成就。
          </p>
          <div className="flex flex-col sm:flex-row gap-6">
            <a href={facebookUrl} target="_blank" rel="noopener noreferrer" className="bg-stone-800 text-white px-8 py-6 text-sm tracking-widest hover:bg-[#1877F2] transition-all text-center flex items-center justify-center gap-4 shadow-xl">
              <Facebook size={24} /> <span>Facebook 專頁</span>
            </a>
            <a href={lineUrl} target="_blank" rel="noopener noreferrer" className="border border-stone-200 bg-white px-8 py-6 text-sm tracking-widest hover:border-[#06C755] transition-all text-center flex items-center justify-center gap-4 shadow-sm">
              <span className="font-medium text-stone-700">LINE 諮詢</span>
            </a>
          </div>
        </div>
        <div className="order-1 md:order-2 flex justify-center fade-in delay-200">
          <div className="relative">
            <div className="absolute -top-4 -left-4 w-full h-full border border-stone-200 -z-10" />
            <div className="relative overflow-hidden w-[280px] h-[420px] md:w-[420px] md:h-[600px] shadow-2xl bg-stone-100">
              <img src={profileImageUrl} alt="Yuna 妤柔" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-8 -right-8 bg-white p-8 shadow-2xl max-w-[240px] border-l-4 border-teal-500">
              <p className="text-stone-800 font-serif italic text-xl text-left">「讓健康成為最美的姿態」</p>
              <div className="w-8 h-px bg-stone-200 my-4" />
              <p className="text-[10px] text-stone-400 tracking-widest uppercase">Asea Diamond Leader</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
