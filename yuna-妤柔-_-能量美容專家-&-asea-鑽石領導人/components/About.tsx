
import React from 'react';
import { Sparkles, Heart, Globe, Award } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-stone-300 text-6xl md:text-8xl font-serif absolute left-0 right-0 opacity-20 -mt-8 pointer-events-none select-none">Experience</h2>
          <h3 className="text-3xl font-serif text-stone-800 relative">三十載專業底蘊</h3>
          <div className="w-12 h-px bg-teal-500 mx-auto mt-4" />
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-start">
          <div className="space-y-6 text-stone-600 leading-relaxed font-light">
            <p>
              在美容產業耕耘超過三十年，我不僅僅專注於皮膚表層的修飾，更深入研究「能量美容」的奧祕。我深信，真正的美麗源自於身體內部的和諧與细胞的活力。
            </p>
            <p>
              從傳統美容到能量療癒，我不斷尋求更精準、更科學的方式來幫助更多女性找回自信與健康。作為一名健康推廣者，我的使命是將這些累積的智慧，轉化為每個人都能輕鬆擁抱的生活方式。
            </p>
            <div className="bg-stone-50 p-8 rounded-sm italic border-l-4 border-teal-500">
              「我追求的不是短暫的推銷，而是長久的信任與生命質量的提升。」
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8">
            <div className="flex flex-col items-center text-center p-6 bg-teal-50/30">
              <Sparkles className="text-teal-600 mb-4" size={32} />
              <h4 className="font-medium text-stone-800 mb-2">能量美容</h4>
              <p className="text-xs text-stone-500 font-light">整合身心靈平衡的深度護理經驗</p>
            </div>
            <div className="flex flex-col items-center text-center p-6 bg-amber-50/30">
              <Award className="text-amber-600 mb-4" size={32} />
              <h4 className="font-medium text-stone-800 mb-2">鑽石領導</h4>
              <p className="text-xs text-stone-500 font-light">帶領全球夥伴追求健康與事業自由</p>
            </div>
            <div className="flex flex-col items-center text-center p-6 bg-stone-50">
              <Heart className="text-stone-400 mb-4" size={32} />
              <h4 className="font-medium text-stone-800 mb-2">女性推廣</h4>
              <p className="text-xs text-stone-500 font-light">賦予現代女性更具韌性的健康力</p>
            </div>
            <div className="flex flex-col items-center text-center p-6 bg-teal-50/30">
              <Globe className="text-teal-600 mb-4" size={32} />
              <h4 className="font-medium text-stone-800 mb-2">邊玩邊經營</h4>
              <p className="text-xs text-stone-500 font-light">打破空間限制的數位創業思維</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
