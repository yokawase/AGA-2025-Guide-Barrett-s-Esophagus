import React from 'react';
import { Layers, Target, Scissors, Ban, Pill, Cigarette, Scale } from 'lucide-react';

const Treatment: React.FC = () => {
  return (
    <section id="treatment" className="max-w-6xl mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <span className="text-teal-600 font-bold tracking-wide text-sm uppercase">治療戦略の相違</span>
        <h2 className="text-3xl font-bold text-stone-800 mt-2">日米の管理アプローチ比較</h2>
        <p className="text-stone-600 max-w-2xl mx-auto mt-4">
          異形成が発見された場合、欧米と日本では標準治療が大きく異なります。ガイドラインを適用する際は、地域の医療資源と技術（特にESDの可用性）を考慮する必要があります。
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Western Approach */}
        <div className="border border-stone-200 rounded-xl p-8 bg-white relative overflow-hidden shadow-sm hover:shadow-md transition-shadow">
          <div className="absolute top-0 right-0 bg-stone-100 text-stone-500 text-xs font-bold px-3 py-1 rounded-bl-lg border-l border-b border-stone-200">
            AGA 2024/2025
          </div>
          <h3 className="text-2xl font-bold text-stone-800 mb-6 flex items-center">
            <span className="w-8 h-8 rounded bg-blue-100 text-blue-600 flex items-center justify-center text-sm mr-3 font-bold">米</span>
            マルチモーダル治療
          </h3>
          
          <ul className="space-y-6">
            <li className="flex items-start">
              <Layers className="mt-1 mr-3 text-blue-500 flex-shrink-0" size={20} />
              <div>
                <strong className="text-stone-800 block mb-1">EMR + RFA</strong>
                <span className="text-sm text-stone-500 leading-relaxed">
                  可視病変をEMRで切除し、残存バレット粘膜全体をRFA（ラジオ波焼灼）で焼灼するアプローチが標準です。
                </span>
              </div>
            </li>
            <li className="flex items-start">
              <Target className="mt-1 mr-3 text-blue-500 flex-shrink-0" size={20} />
              <div>
                <strong className="text-stone-800 block mb-1">目標: CE-IM</strong>
                <span className="text-sm text-stone-500 leading-relaxed">
                  腸上皮化生の完全消失（Complete Eradication of Intestinal Metaplasia）を最終ゴールとします。
                </span>
              </div>
            </li>
          </ul>
        </div>

        {/* Japanese Approach */}
        <div className="border border-teal-100 rounded-xl p-8 bg-white relative overflow-hidden ring-2 ring-teal-500 ring-opacity-20 shadow-sm hover:shadow-md transition-shadow">
          <div className="absolute top-0 right-0 bg-teal-100 text-teal-700 text-xs font-bold px-3 py-1 rounded-bl-lg">
            JGES (日本)
          </div>
          <h3 className="text-2xl font-bold text-stone-800 mb-6 flex items-center">
            <span className="w-8 h-8 rounded bg-teal-100 text-teal-600 flex items-center justify-center text-sm mr-3 font-bold">日</span>
            ESD優先アプローチ
          </h3>
          
          <ul className="space-y-6">
            <li className="flex items-start">
              <Scissors className="mt-1 mr-3 text-teal-600 flex-shrink-0" size={20} />
              <div>
                <strong className="text-stone-800 block mb-1">根治的 ESD</strong>
                <span className="text-sm text-stone-500 leading-relaxed">
                  高度な技術を用い、病変および周囲を一括切除します。一括切除率は96.4%と極めて高く、病理診断の精度も優れます。
                </span>
              </div>
            </li>
            <li className="flex items-start">
              <Ban className="mt-1 mr-3 text-teal-600 flex-shrink-0" size={20} />
              <div>
                <strong className="text-stone-800 block mb-1">RFAの限定的使用</strong>
                <span className="text-sm text-stone-500 leading-relaxed">
                  日本ではRFAの承認が限定的であり、切除（ESD）による完全除去が優先される傾向にあります。
                </span>
              </div>
            </li>
          </ul>
        </div>
      </div>

      {/* Chemical Prevention */}
      <div className="mt-12 bg-stone-50 rounded-xl p-8 border border-stone-200 flex flex-col md:flex-row items-center justify-between">
        <div className="mb-6 md:mb-0 md:pr-8">
          <h3 className="font-bold text-xl text-stone-800 mb-2">化学予防と生活習慣</h3>
          <p className="text-stone-600 text-sm leading-relaxed">
            すべてのBE患者に対し、腫瘍進行予防のためのPPI（プロトンポンプ阻害剤）連日投与が推奨されます。外科的手術よりもPPIが優先されます。また、減量と禁煙は必須の介入です。
          </p>
        </div>
        <div className="flex space-x-6 flex-shrink-0">
          <div className="text-center px-2">
            <Pill className="text-stone-400 mb-2 mx-auto" size={28} />
            <span className="text-xs font-bold text-stone-500">PPI推奨</span>
          </div>
          <div className="text-center px-2 border-l border-stone-200 pl-6">
            <Cigarette className="text-rose-400 mb-2 mx-auto" size={28} />
            <span className="text-xs font-bold text-stone-500">禁煙</span>
          </div>
          <div className="text-center px-2 border-l border-stone-200 pl-6">
            <Scale className="text-teal-400 mb-2 mx-auto" size={28} />
            <span className="text-xs font-bold text-stone-500">減量</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Treatment;