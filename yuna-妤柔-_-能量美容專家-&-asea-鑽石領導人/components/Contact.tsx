
import React from 'react';
import { MessageCircle, Facebook } from 'lucide-react';

const Contact: React.FC = () => {
  const facebookProfileUrl = "https://www.facebook.com/profile.php?id=61571398393887";
  const lineId = "@154dhwja";
  const lineUrl = `https://line.me/R/ti/p/${lineId}`;

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-serif text-stone-800 mb-4">開啟您的健康與自由之旅</h2>
          <p className="text-stone-500 font-light italic text-sm">溫暖專業，期待與您對話</p>
        </div>

        <div className="max-w-2xl mx-auto">
          <div className="space-y-10">
            {/* Facebook */}
            <div className="flex items-start gap-6 p-6 bg-stone-50/50 rounded-xl border border-stone-100 transition-all hover:bg-stone-50">
              <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-blue-600 flex-shrink-0">
                <Facebook size={24} />
              </div>
              <div>
                <h4 className="font-medium text-stone-800 mb-1 text-sm">Facebook 專頁</h4>
                <p className="text-stone-500 text-xs font-light italic leading-relaxed">
                  關注我的 Facebook，獲取最新的健康知識與生活動態分享。
                </p>
                <a 
                  href={facebookProfileUrl} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-blue-600 text-[11px] font-medium mt-2 inline-block hover:underline"
                >
                  前往臉書專頁 →
                </a>
              </div>
            </div>

            {/* LINE */}
            <div className="flex items-start gap-6 p-6 bg-stone-50/50 rounded-xl border border-stone-100 transition-all hover:bg-stone-50">
              <div className="w-12 h-12 bg-teal-50 rounded-full flex items-center justify-center text-teal-600 flex-shrink-0">
                <MessageCircle size={24} />
              </div>
              <div>
                <h4 className="font-medium text-stone-800 mb-1 text-sm">官方 LINE 諮詢</h4>
                <p className="text-stone-500 text-xs font-light italic leading-relaxed">
                  直接點擊下方連結，或搜尋 ID: <span className="font-bold text-teal-700">{lineId}</span> 進行 15 分鐘健康分享。
                </p>
                <a 
                  href={lineUrl} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-teal-600 text-[11px] font-medium mt-2 inline-block hover:underline"
                >
                  立即加入 LINE 好友 →
                </a>
              </div>
            </div>
          </div>
        </div>

        <footer className="mt-32 pt-8 border-t border-stone-100 text-center">
          <div className="flex flex-col items-center">
            <span className="text-xl font-serif tracking-widest text-stone-800 uppercase">Yuna 妤柔</span>
            <span className="text-[10px] tracking-[0.3em] font-light text-stone-400 mt-1 uppercase">Cellular Health & Freedom Mentor</span>
          </div>
          <p className="text-[10px] text-stone-300 mt-10 tracking-widest">
            © {new Date().getFullYear()} Yuna 妤柔. All Rights Reserved.
          </p>
        </footer>
      </div>
    </section>
  );
};

export default Contact;
