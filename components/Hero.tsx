import React from 'react';
import { Ruler, Clock, Microscope } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <header id="overview" className="max-w-6xl mx-auto px-4 py-12 md:py-20">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <span className="inline-block py-1 px-3 rounded-full bg-teal-50 text-teal-700 text-xs font-bold tracking-wider mb-4 border border-teal-100">
          Gastroenterology誌 2025年版
        </span>
        <h1 className="text-4xl md:text-5xl font-bold text-stone-800 mb-6 leading-tight">
          「画一的」から<br /><span className="text-teal-600">「個別化」</span>サーベイランスへ
        </h1>
        <p className="text-lg text-stone-600 leading-relaxed">
          2025年版AGAガイドラインは、バレット食道（BE）の臨床管理における重要なパラダイムシフトを提示しています。過剰なサーベイランスを見直し、リスク層別化に基づく精密なアプローチへの転換が、日本の臨床現場にも新たな基準をもたらします。
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all p-6 border-t-4 border-teal-500">
          <div className="flex items-center mb-4">
            <div className="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center mr-3">
              <Ruler className="text-teal-600 w-5 h-5" />
            </div>
            <h3 className="font-bold text-lg text-stone-800">1cmの閾値</h3>
          </div>
          <p className="text-sm text-stone-600">
            1cm未満の超短節バレット食道（USSBE）に対し、日常的なサーベイランス中止を条件付きで推奨。日本のデータがこの安全性を裏付けています。
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all p-6 border-t-4 border-amber-500">
          <div className="flex items-center mb-4">
            <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center mr-3">
              <Clock className="text-amber-600 w-5 h-5" />
            </div>
            <h3 className="font-bold text-lg text-stone-800">間隔の延長</h3>
          </div>
          <p className="text-sm text-stone-600">
            1～3cmの短節バレット食道（SSBE）では、サーベイランス間隔を従来の3年から5年へ安全に延長可能となりました。
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all p-6 border-t-4 border-rose-500">
          <div className="flex items-center mb-4">
            <div className="w-10 h-10 rounded-full bg-rose-100 flex items-center justify-center mr-3">
              <Microscope className="text-rose-600 w-5 h-5" />
            </div>
            <h3 className="font-bold text-lg text-stone-800">質の追求</h3>
          </div>
          <p className="text-sm text-stone-600">
            高解像度白色光内視鏡と仮想色素内視鏡（VCE）の併用が標準化。AI支援や構造化生検プロトコルの重要性が増しています。
          </p>
        </div>
      </div>
    </header>
  );
};

export default Hero;