import React, { useState, useMemo } from 'react';
import { Sliders, ClipboardCheck, AlertTriangle } from 'lucide-react';
import { DysplasiaType, CalculatorResult } from '../types';

const Calculator: React.FC = () => {
  const [length, setLength] = useState<number>(0.5);
  const [dysplasia, setDysplasia] = useState<DysplasiaType>('none');

  const result: CalculatorResult = useMemo(() => {
    let classification = "";
    let risk = "";
    let recommendation = "";
    let rationale = "";
    let colorClass = "text-stone-800";
    let borderColor = "border-teal-500";

    if (dysplasia !== 'none') {
      classification = dysplasia === 'lgd' ? "低度異形成 (LGD)" : "高度異形成 (HGD)";
      risk = "高リスク (要介入)";
      recommendation = "専門医による確認後、内視鏡的根治術（EET）の検討、または厳重なサーベイランス（6-12ヶ月毎）が必要です。";
      rationale = "異形成は癌化への直接的な前駆段階です。日米ともに積極的な介入または監視が推奨されます。";
      borderColor = "border-rose-500";
      colorClass = "text-rose-700";
    } else {
      if (length < 1) {
        classification = "USSBE (超短節 <1cm)";
        risk = "0.0032% /年 (極低)";
        recommendation = "日常的なサーベイランスは【推奨されません】。";
        rationale = "発癌リスクは一般集団とほぼ同等です。過剰な検査による不利益とコストが利益を上回ります。";
        borderColor = "border-teal-500";
      } else if (length >= 1 && length < 3) {
        classification = "SSBE (短節 1-3cm)";
        risk = "0.026% /年";
        recommendation = "サーベイランス間隔を【5年】に延長することを検討してください。";
        rationale = "3cm未満のセグメントでは進行リスクが低いため、従来の3年から5年への延長が安全と判断されました。";
        borderColor = "border-amber-400";
      } else if (length >= 3 && length < 10) {
        classification = "LSBE (長節 3cm+)";
        risk = "0.58% - 1.2% /年";
        recommendation = "【3年】ごとのサーベイランスが推奨されます。";
        rationale = "セグメント長は癌化の強力な予測因子です。3cm以上ではリスクが有意に上昇します。";
        borderColor = "border-orange-500";
      } else {
        classification = "LSBE (超長節 10cm+)";
        risk = "非常に高い";
        recommendation = "専門施設への紹介を推奨します。";
        rationale = "非常に高いリスクグループであり、高度な専門的管理が必要です。";
        borderColor = "border-rose-600";
      }
    }

    return {
      classification,
      risk,
      recommendation,
      rationale,
      colorClass,
      borderColor
    };
  }, [length, dysplasia]);

  return (
    <section id="calculator" className="bg-stone-100 py-16">
      <div className="max-w-5xl mx-auto px-4">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold text-stone-800 mb-4">インタラクティブ・サーベイランス判定</h2>
          <p className="text-stone-600 max-w-2xl mx-auto">
            2025年AGAガイドラインに基づき、患者のバレット食道長に応じた推奨サーベイランス戦略を確認できます。
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col md:flex-row">
          {/* Controls */}
          <div className="p-8 md:w-1/3 bg-stone-50 border-r border-stone-100">
            <h3 className="font-bold text-stone-700 mb-6 flex items-center">
              <Sliders className="mr-2 text-stone-500" size={20} /> パラメータ設定
            </h3>
            
            <div className="mb-8">
              <label className="block text-sm font-medium text-stone-600 mb-2">バレット食道の長さ (cm)</label>
              <input 
                type="range" 
                min="0" 
                max="10" 
                step="0.5" 
                value={length}
                onChange={(e) => setLength(parseFloat(e.target.value))}
                className="w-full h-2 bg-stone-200 rounded-lg appearance-none cursor-pointer accent-teal-600"
              />
              <div className="flex justify-between mt-2">
                <span className="text-xs text-stone-400">0cm</span>
                <span className="text-2xl font-bold text-teal-600">{length} cm</span>
                <span className="text-xs text-stone-400">10cm+</span>
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-stone-600 mb-2">異形成の有無</label>
              <select 
                value={dysplasia}
                onChange={(e) => setDysplasia(e.target.value as DysplasiaType)}
                className="w-full p-2 border border-stone-200 rounded-md bg-white text-stone-700 focus:outline-none focus:ring-2 focus:ring-teal-500"
              >
                <option value="none">なし (NDBE)</option>
                <option value="lgd">低度異形成 (LGD)</option>
                <option value="hgd">高度異形成 (HGD)</option>
              </select>
            </div>
          </div>

          {/* Results Display */}
          <div className="p-8 md:w-2/3 flex flex-col justify-center">
            <div className="flex items-center justify-between mb-4 border-b border-stone-100 pb-4">
              <div>
                <span className="text-xs uppercase tracking-wide text-stone-400 font-bold">分類</span>
                <h4 className={`text-2xl font-bold ${result.colorClass}`}>{result.classification}</h4>
              </div>
              <div className="text-right">
                <span className="text-xs uppercase tracking-wide text-stone-400 font-bold">推定年間癌化リスク</span>
                <h4 className="text-2xl font-bold text-stone-800">{result.risk}</h4>
              </div>
            </div>

            <div className={`bg-stone-50 p-6 rounded-lg border-l-4 ${result.borderColor} mb-6 transition-all duration-300`}>
              <h5 className="font-bold text-stone-800 mb-2 flex items-center">
                <ClipboardCheck className="mr-2 text-teal-600" size={20} /> 推奨アクション
              </h5>
              <p className="text-lg text-stone-700 font-medium leading-relaxed">
                {result.recommendation}
              </p>
            </div>

            <div className="text-sm text-stone-500 bg-white p-4 rounded border border-stone-100">
              <p className="mb-0 flex items-start">
                <AlertTriangle className="mr-2 text-stone-400 flex-shrink-0" size={16} />
                <span>
                  <strong className="text-stone-700">根拠:</strong> {result.rationale}
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Calculator;