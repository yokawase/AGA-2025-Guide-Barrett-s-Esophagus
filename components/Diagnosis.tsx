import React from 'react';
import { Eye, Grid, Cpu } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

const Diagnosis: React.FC = () => {
  const aiData = [
    { name: 'AI支援あり (非熟練)', value: 78.0, color: '#2dd4bf' },
    { name: 'AI支援なし (非熟練)', value: 69.8, color: '#57534e' },
  ];

  return (
    <section id="diagnosis" className="bg-stone-800 text-stone-100 py-16">
      <div className="max-w-6xl mx-auto px-4">
        <div className="mb-12">
          <span className="text-teal-400 font-bold tracking-wide text-sm uppercase">診断技術の標準化</span>
          <h2 className="text-3xl font-bold text-white mt-2 mb-4">高品質内視鏡検査の要件</h2>
          <p className="text-stone-400 max-w-3xl">
            AGAは診断精度の向上のため、技術的な要件を厳格化しました。日本の内視鏡技術は世界をリードしていますが、新たな「ベストプラクティス」への準拠が求められます。
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* VCE Card */}
          <div className="bg-stone-700 p-6 rounded-lg hover:bg-stone-600 transition-colors border border-stone-600">
            <div className="text-teal-400 mb-4">
              <Eye size={36} />
            </div>
            <h3 className="text-xl font-bold mb-3 text-white">仮想色素内視鏡 (VCE)</h3>
            <p className="text-stone-300 text-sm leading-relaxed mb-4">
              NBI、BLI、i-ScanなどのVCE使用が「必須」となりました。白色光単独と比較して異形成検出率が大幅に向上するため、すべてのサーベイランスで併用すべきです。
            </p>
            <span className="text-xs bg-stone-800 px-2 py-1 rounded text-teal-300 border border-teal-900">推奨強度: 強</span>
          </div>

          {/* Biopsy Protocol Card */}
          <div className="bg-stone-700 p-6 rounded-lg hover:bg-stone-600 transition-colors border border-stone-600">
            <div className="text-teal-400 mb-4">
              <Grid size={36} />
            </div>
            <h3 className="text-xl font-bold mb-3 text-white">シアトルプロトコル</h3>
            <p className="text-stone-300 text-sm leading-relaxed mb-4">
              ターゲット生検に加え、NDBEでは2cm毎、異形成既往では1cm毎の4象限ランダム生検が必要です。日本の拡大観察依存によるサンプリング不足に警鐘を鳴らしています。
            </p>
            <span className="text-xs bg-stone-800 px-2 py-1 rounded text-teal-300 border border-teal-900">推奨強度: 強</span>
          </div>

          {/* AI Card */}
          <div className="bg-stone-700 p-6 rounded-lg hover:bg-stone-600 transition-colors border border-stone-600 relative overflow-hidden flex flex-col">
            <div className="flex justify-between items-start">
              <div className="text-teal-400 mb-4">
                <Cpu size={36} />
              </div>
            </div>
            <h3 className="text-xl font-bold mb-3 text-white">AI (CADe) の導入</h3>
            <p className="text-stone-300 text-sm leading-relaxed mb-4">
              AIは非熟練医の感度を69.8%から78.0%へ向上させます。しかし、「アルゴリズム回避」という課題も残ります。
            </p>
            
            <div className="h-40 w-full mt-auto">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={aiData}
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={60}
                    paddingAngle={2}
                    dataKey="value"
                    stroke="none"
                  >
                    {aiData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{backgroundColor: '#292524', border: 'none', color: '#fff', fontSize: '12px'}} />
                  <Legend verticalAlign="bottom" iconSize={8} wrapperStyle={{fontSize: '10px', color: '#a8a29e'}}/>
                </PieChart>
              </ResponsiveContainer>
              <p className="text-center text-xs text-stone-400 -mt-2">感度比較</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Diagnosis;