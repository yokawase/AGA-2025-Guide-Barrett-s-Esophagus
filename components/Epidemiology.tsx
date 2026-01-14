import React from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell,
  LineChart, Line, Legend
} from 'recharts';

const Epidemiology: React.FC = () => {
  // Data for Risk Chart
  const riskData = [
    { name: 'USSBE (<1cm)', rate: 0.0032, color: '#0d9488' }, // Teal
    { name: 'SSBE (1-3cm)', rate: 0.026, color: '#f59e0b' },  // Amber
    { name: 'LSBE (>3cm)', rate: 0.58, color: '#e11d48' },   // Rose
  ];

  // Data for Trends Chart
  const trendData = [
    { year: '1970', western: 2.0, japan: 0.1 },
    { year: '1980', western: 4.5, japan: 0.1 },
    { year: '1990', western: 7.0, japan: 0.2 },
    { year: '2000', western: 8.5, japan: 0.3 },
    { year: '2010', western: 9.0, japan: 0.6 },
    { year: '2020', western: 9.2, japan: 1.2 },
    { year: '2025', western: 9.3, japan: 1.4 },
  ];

  return (
    <section id="epidemiology" className="max-w-6xl mx-auto px-4 py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Text Content */}
        <div>
          <span className="text-teal-600 font-bold tracking-wide text-sm uppercase">疫学的背景</span>
          <h2 className="text-3xl font-bold text-stone-800 mt-2 mb-6">なぜガイドラインが変わったのか？</h2>
          <p className="text-stone-600 mb-6 leading-relaxed">
            世界的なガイドライン変更の背景には、リスク層別化の必要性があります。特に日本からのデータは、短いバレット食道（SSBE/USSBE）における発癌リスクが従来考えられていたよりも遥かに低いことを示しました。
          </p>
          <p className="text-stone-600 mb-6 leading-relaxed">
            一方で、日本における食道腺癌（EAC）の発生率は、欧米のトレンドから約50年遅れて増加傾向にあります。これはピロリ菌感染率の低下と、食生活の欧米化によるGERDの増加が関与しています。
          </p>
          
          <div className="bg-white p-5 rounded-lg shadow-sm border border-stone-100 mt-4 h-80">
            <h3 className="font-bold text-stone-700 mb-3 border-b pb-2 text-sm">セグメント長別 年間発癌リスク (%)</h3>
            <ResponsiveContainer width="100%" height="85%">
              <BarChart data={riskData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" fontSize={11} tick={{fill: '#666'}} interval={0} />
                <YAxis fontSize={12} tick={{fill: '#666'}} />
                <Tooltip 
                    formatter={(value: number) => [`${value}%`, '年間発生率']}
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                />
                <Bar dataKey="rate" radius={[4, 4, 0, 0]}>
                  {riskData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
            <p className="text-xs text-right text-stone-400 mt-2">出典: 2025 AGA Guidelines / PAN Study</p>
          </div>
        </div>

        {/* Trend Chart */}
        <div>
          <div className="bg-white p-6 rounded-xl shadow-md border border-stone-100 h-full flex flex-col">
            <h3 className="font-bold text-stone-800 mb-2">日米の食道腺癌(EAC)発生トレンド</h3>
            <p className="text-sm text-stone-500 mb-6">日本は欧米の約50年遅れのパターンを追随している可能性が示唆されます。</p>
            
            <div className="flex-grow min-h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={trendData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="year" fontSize={12} tick={{fill: '#666'}} />
                  <YAxis fontSize={12} tick={{fill: '#666'}} label={{ value: '発生率', angle: -90, position: 'insideLeft', style: {fontSize: 12, fill: '#999'} }} />
                  <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }} />
                  <Legend verticalAlign="top" height={36}/>
                  <Line type="monotone" dataKey="western" name="欧米 (EAC)" stroke="#3b82f6" strokeWidth={3} dot={{r: 4}} activeDot={{r: 6}} />
                  <Line type="monotone" dataKey="japan" name="日本 (EAC)" stroke="#e11d48" strokeWidth={3} dot={{r: 4}} activeDot={{r: 6}} />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4 text-sm">
              <div className="bg-stone-50 p-3 rounded border border-stone-100">
                <strong className="block text-stone-700 mb-1">欧米の特徴</strong>
                <p className="text-stone-500 text-xs">高BMIによる肥満が主因。既にEACが高止まりあるいは微増。</p>
              </div>
              <div className="bg-stone-50 p-3 rounded border border-stone-100">
                <strong className="block text-stone-700 mb-1">日本の特徴</strong>
                <p className="text-stone-500 text-xs">内臓脂肪型肥満（低BMI/高腹囲）がリスク。2010年以降着実に増加。</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Epidemiology;