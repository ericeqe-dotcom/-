
import React from 'react';

const Lifestyle: React.FC = () => {
  // 使用更穩定且符合品牌意象的 Unsplash 圖片
  const images = [
    { 
      url: 'https://images.unsplash.com/photo-1510894347713-fc3ed6fdf539?auto=format&fit=crop&w=800&q=80', 
      title: '心靈旅程' 
    },
    { 
      url: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=800&q=80', 
      title: '全球連結' 
    },
    { 
      url: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=800&q=80', 
      title: '自由辦公' 
    },
  ];

  return (
    <section id="lifestyle" className="py-24 bg-stone-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-xl">
            <h2 className="text-3xl font-serif text-stone-800 mb-6">旅遊，也是事業的一部分</h2>
            <p className="text-stone-600 font-light leading-relaxed">
              我不相信成功必須犧牲生活品質。在我的世界裡，每一場旅行都是一次能量的充電，也是與全球夥伴連結的機會。透過一部手機，全世界都是我的辦公室。
            </p>
          </div>
          <div className="text-stone-300 font-serif italic text-xl">Travel & Business</div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {images.map((img, idx) => (
            <div key={idx} className="group relative overflow-hidden h-[500px] shadow-2xl bg-stone-200 rounded-lg">
              <img 
                src={img.url} 
                alt={img.title} 
                className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110 brightness-90 group-hover:brightness-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-0 left-0 w-full p-8">
                <p className="text-white/70 text-[10px] tracking-[0.3em] uppercase mb-2">Lifestyle</p>
                <h4 className="text-white font-serif text-2xl tracking-wider">{img.title}</h4>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Lifestyle;
