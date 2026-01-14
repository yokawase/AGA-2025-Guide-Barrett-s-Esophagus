import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-stone-900 text-stone-400 py-12 text-sm">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h4 className="text-stone-200 font-bold text-lg mb-4">AGAガイドライン 2025</h4>
          <p className="mb-4 leading-relaxed">
            本ツールは2025年版AGAガイドラインおよび関連する日本の臨床データを基に作成された教育用資料です。実際の臨床判断は、個々の患者の状態と専門医の判断に基づいて行ってください。
          </p>
        </div>
        <div>
          <h4 className="text-stone-200 font-bold mb-4">主な参考文献</h4>
          <ul className="space-y-2 text-stone-500 list-disc list-inside">
            <li>AGA Clinical Practice Guideline on Management of Barrett's Esophagus (2025)</li>
            <li>Japan Gastroenterological Endoscopy Society (JGES) Guidelines</li>
            <li>PAN Study (Japan Multi-center study)</li>
            <li>Gastroenterology 2024; Endoscopic Eradication Therapy</li>
          </ul>
        </div>
      </div>
      <div className="max-w-6xl mx-auto px-4 mt-8 pt-8 border-t border-stone-800 text-center text-xs text-stone-600">
        &copy; 2026 Clinical Review Interactive. Generated based on provided source report.
      </div>
    </footer>
  );
};

export default Footer;