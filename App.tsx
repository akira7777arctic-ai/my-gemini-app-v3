
import React, { useState, useCallback, useMemo } from 'react';
import NewsSection from './components/NewsSection';
import SearchSection from './components/SearchSection';
import DiseaseSection, { DiseaseCategory } from './components/DiseaseSection';
import Modal from './components/Modal';
import LoadingSpinner from './components/LoadingSpinner';
import { NewsItem, AnalysisDetail, AnalysisCategory, LabelsMap } from './types';
import { fetchDiseaseDetail } from './services/geminiService';

/**
 * カテゴリに基づいてセクションのラベルと設定を取得する
 */
const getLabels = (category: AnalysisCategory): LabelsMap => {
  switch (category) {
    case 'DRUG':
      return {
        cause: { label: '作用機序・有効成分の特性', icon: 'M13 10V3L4 14h7v7l9-11h-7z' },
        symptoms: { label: '薬効・期待される臨床的変化', icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z' },
        diagnosis: { label: '正しい用法・用量・生活上の制限', icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2' },
        treatment: { label: '【最重要】併用禁忌・飲み合わせ', icon: 'M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z', isAlert: true, isMain: true },
        complications: { label: '副作用・長期服用リスク', icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z', isAlert: true },
        latestInfo: { label: '最新の承認状況・研究動向', icon: 'M13 7h8m0 0v8m0-8l-8 8-4-4-6 6', isHighlight: true }
      };
    case 'SYMPTOM':
      return {
        cause: { label: '症状発生の生理学的機序', icon: 'M13 10V3L4 14h7v7l9-11h-7z' },
        symptoms: { label: '随伴症状・自己チェック項目', icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z' },
        diagnosis: { label: '【最重点】考えられる主な疾患リスト', icon: 'M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z', isMain: true },
        treatment: { label: '初期対応・現場での応急ケア', icon: 'M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z' },
        complications: { label: '緊急度判定(レッドフラッグ)', icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z', isAlert: true },
        latestInfo: { label: '最新の診断基準・研究報告', icon: 'M13 7h8m0 0v8m0-8l-8 8-4-4-6 6', isHighlight: true }
      };
    case 'SYSTEM':
      return {
        cause: { label: '制度の概要・目的・背景', icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4' },
        symptoms: { label: '【最重要】対象者・詳細な要件', icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z', isMain: true },
        diagnosis: { label: '申請窓口・手続・必要書類', icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2' },
        treatment: { label: '給付内容・受けられる支援サービス', icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.407 2.67 1M12 8V7m0 1c-1.11 0-2.08-.407-2.67-1M12 8V7m0 11v1m0-1c1.11 0 2.08-.407 2.67 1M12 18V7m0 11c-1.11 0-2.08.407-2.67 1M12 18v1' },
        complications: { label: '制限事項・併用可否・留意点', icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z', isAlert: true },
        latestInfo: { label: '最新の改正内容・今後の展望', icon: 'M13 7h8m0 0v8m0-8l-8 8-4-4-6 6', isHighlight: true }
      };
    default: // DISEASE
      return {
        cause: { label: '発生機序・誘因・背景理由', icon: 'M13 10V3L4 14h7v7l9-11h-7z' },
        symptoms: { label: '【全網羅】全症状・全徴候と観察点', icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414.414a1 1 0 01.293.707V19a2 2 0 01-2 2z', isMain: true },
        diagnosis: { label: '評価基準・診断・鑑別のプロセス', icon: 'M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z' },
        treatment: { label: '【全網羅】治療法・処置・対応の全選択肢', icon: 'M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z' },
        complications: { label: '重大な合併症・副作用・リスク管理', icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z', isAlert: true },
        latestInfo: { label: '最新トレンド・今後の動向', icon: 'M13 7h8m0 0v8m0-8l-8 8-4-4-6 6', isHighlight: true }
      };
  }
};

function App() {
  const [selectedNews, setSelectedNews] = useState<NewsItem | null>(null);
  const [historyItems, setHistoryItems] = useState<NewsItem[] | null>(null);
  const [analysisDetail, setAnalysisDetail] = useState<AnalysisDetail | null>(null);
  const [expandedCategory, setExpandedCategory] = useState<DiseaseCategory | null>(null);
  const [loadingDisease, setLoadingDisease] = useState(false);
  
  const [searchKey, setSearchKey] = useState(0);

  const handleNewsClick = useCallback((item: NewsItem) => {
    setSelectedNews(item);
  }, []);

  const handleOpenHistory = useCallback((items: NewsItem[]) => {
    setHistoryItems(items);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedNews(null);
    setAnalysisDetail(null);
    setExpandedCategory(null);
  }, []);

  const handleCloseHistory = useCallback(() => {
    setHistoryItems(null);
  }, []);

  const handleHistoryItemClick = useCallback((item: NewsItem) => {
    setHistoryItems(null);
    setSelectedNews(item);
  }, []);

  const handleDiseaseSelect = useCallback(async (name: string) => {
    setExpandedCategory(null);
    setLoadingDisease(true);
    setSearchKey(prev => prev + 1);
    
    try {
      const detail = await fetchDiseaseDetail(name);
      setAnalysisDetail(detail);
    } catch (err) {
      console.error("Failed to fetch detail", err);
    } finally {
      setLoadingDisease(false);
    }
  }, []);

  const handleCategoryExpand = useCallback((category: DiseaseCategory) => {
    setExpandedCategory(category);
  }, []);

  const getCategoryLabel = (cat?: string) => {
    switch(cat?.toUpperCase()) {
        case 'RESEARCH': return '最新疾患研究レポート';
        case 'DRUG': return '新薬・承認・健康情報';
        case 'SYSTEM': return '医療・保険制度インサイト';
        default: return '総合ニュース';
    }
  };

  const modalLabels = analysisDetail ? getLabels(analysisDetail.category) : null;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col selection:bg-teal-100">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md shadow-sm border-b border-slate-200 sticky top-0 z-40 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-teal-600 rounded-lg flex items-center justify-center text-white font-bold text-lg shadow-sm">
                M
            </div>
            <h1 className="text-xl font-bold text-slate-800 tracking-tight">
              Medi<span className="text-teal-600">Insight</span> AI
            </h1>
          </div>
          <div className="hidden sm:flex items-center gap-2 text-[10px] text-slate-400 font-black uppercase tracking-widest bg-slate-50 px-4 py-1.5 rounded-full border border-slate-200">
            <span className="w-2 h-2 bg-green-500 rounded-full"></span>
            Intelligence Active
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full space-y-16">
        {/* News Section */}
        <section className="animate-slide-down">
          <NewsSection onNewsClick={handleNewsClick} onOpenHistory={handleOpenHistory} />
        </section>

        {/* Knowledge Base Section */}
        <section className="animate-slide-up">
          <div className="relative py-8">
            <div className="absolute inset-0 flex items-center" aria-hidden="true">
              <div className="w-full border-t border-slate-200/60"></div>
            </div>
            <div className="relative flex justify-center">
              <span className="px-6 bg-slate-50 text-[10px] text-slate-400 font-black uppercase tracking-[0.3em]">Knowledge Base</span>
            </div>
          </div>
          <DiseaseSection onDiseaseSelect={handleDiseaseSelect} onCategoryExpand={handleCategoryExpand} />
        </section>

        {/* Unified Search Section */}
        <section className="animate-slide-up pb-20">
          <div className="text-center mb-10">
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 mb-3 tracking-tight">高度専門情報の統合検索</h2>
            <p className="text-slate-500 text-lg font-medium">疾患・薬剤・制度・症状をAIが自動判別し、最適化された分析を提供します。</p>
          </div>
          <SearchSection key={searchKey} />
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-12 text-center text-slate-400 text-xs px-4">
        <div className="max-w-7xl mx-auto">
          <p className="font-bold text-slate-500 mb-3 text-sm">&copy; {new Date().getFullYear()} MediInsight AI.</p>
          <p className="opacity-70 font-medium">※ 本情報は専門的な分析を提供していますが、実際の医療判断は医師の診断を優先してください。</p>
        </div>
      </footer>

      {/* Loading Overlay */}
      {loadingDisease && (
        <div className="fixed inset-0 z-[100] bg-white/80 backdrop-blur-md flex flex-col items-center justify-center animate-fade-in text-center p-6">
          <LoadingSpinner />
          <div className="mt-8">
            <p className="text-slate-900 font-black text-xl mb-1">網羅的レポートを作成中</p>
            <p className="text-slate-500 font-bold text-sm">医学的エビデンスと最新データを統合しています</p>
          </div>
        </div>
      )}

      {/* Expanded Category Modal */}
      <Modal 
        isOpen={!!expandedCategory} 
        onClose={handleCloseModal}
        title={`${expandedCategory?.name} 一覧`}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 p-2">
          {expandedCategory?.allDiseases.map((disease) => (
            <button
              key={disease}
              onClick={() => handleDiseaseSelect(disease)}
              className="w-full text-left p-4 rounded-xl border border-slate-100 bg-white hover:border-teal-400 hover:bg-teal-50 transition-all flex items-center justify-between group shadow-sm"
            >
              <span className="text-slate-700 font-bold group-hover:text-teal-900 text-sm">{disease}</span>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-slate-300 group-hover:text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          ))}
        </div>
      </Modal>

      {/* Analysis Detail Modal */}
      <Modal 
        isOpen={!!analysisDetail} 
        onClose={handleCloseModal}
        title={analysisDetail?.name || '包括的レポート'}
      >
        <div className="space-y-8 pb-4">
          <div className="flex justify-between items-center border-b border-slate-100 pb-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-900 text-[10px] font-black text-white rounded-md uppercase tracking-widest shadow-sm">
              {analysisDetail?.category} SPECIAL REPORT
            </div>
            <div className="text-slate-400 text-[10px] font-bold flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-teal-500 rounded-full animate-pulse"></span>
              Live Database Integration
            </div>
          </div>
          
          <div className="grid gap-8">
            {analysisDetail && modalLabels && (Object.keys(modalLabels) as Array<keyof LabelsMap>).map((key, idx) => {
              const section = modalLabels[key];
              const content = analysisDetail.sections[key];
              if (!content || content === "情報なし" || content.length < 5) return null;

              return (
                <div key={idx} className={`p-8 rounded-[2.5rem] border ${section.isMain ? 'bg-slate-50 border-slate-200 shadow-inner' : section.isHighlight ? 'bg-teal-50 border-teal-100' : section.isAlert ? 'bg-orange-50 border-orange-100' : 'bg-white border-slate-100 shadow-sm transition-all hover:shadow-md'}`}>
                  <h4 className={`text-[12px] font-black uppercase tracking-[0.2em] mb-5 flex items-center gap-3 ${section.isMain ? 'text-slate-900' : section.isHighlight ? 'text-teal-700' : section.isAlert ? 'text-orange-700' : 'text-slate-400'}`}>
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${section.isMain ? 'bg-slate-900 text-white' : section.isHighlight ? 'bg-teal-600 text-white' : section.isAlert ? 'bg-orange-500 text-white' : 'bg-slate-100 text-slate-400'}`}>
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d={section.icon} />
                      </svg>
                    </div>
                    {section.label}
                  </h4>
                  <div className={`text-slate-700 ${section.isMain ? 'text-[16px] font-semibold' : 'text-[15px] font-medium'} leading-[1.9] whitespace-pre-wrap pl-0 sm:pl-12`}>
                    {content.split('\n').map((para, pIdx) => (
                      <p key={pIdx} className={para.trim() ? "mb-5 last:mb-0" : "mb-3"}>{para}</p>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Modal>

      {/* News Details Modal */}
      <Modal 
        isOpen={!!selectedNews} 
        onClose={handleCloseModal}
        title={selectedNews?.title || '詳細レポート'}
      >
        <div className="max-w-none pb-4">
          <div className="mb-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-800 text-[10px] font-black text-white rounded-md uppercase tracking-[0.2em] mb-4">
              {getCategoryLabel(selectedNews?.category)}
            </div>
            <p className="text-slate-900 leading-snug text-xl font-black italic">"{selectedNews?.summary}"</p>
          </div>
          <div className="space-y-6">
             <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm">
                <div className="text-slate-700 leading-[1.8] text-[15px] space-y-4 font-medium whitespace-pre-wrap">
                   {selectedNews?.originalText.split('\n').map((line, lIdx) => (
                     <p key={lIdx} className={line.trim() ? "mb-3 last:mb-0" : ""}>{line}</p>
                   ))}
                </div>
             </div>
          </div>
        </div>
      </Modal>

      <Modal isOpen={!!historyItems} onClose={handleCloseHistory} title="過去のインサイト">
        <div className="space-y-3">
          {historyItems && historyItems.length > 0 ? (
            historyItems.map((item, idx) => (
              <button key={idx} onClick={() => handleHistoryItemClick(item)} className="w-full text-left p-5 rounded-[1.5rem] border border-slate-100 bg-white hover:border-teal-400 hover:shadow-lg transition-all group flex gap-4">
                <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-teal-50 transition-colors">
                  <span className="text-slate-400 font-black text-xs group-hover:text-teal-600">{(idx + 1).toString().padStart(2, '0')}</span>
                </div>
                <div className="flex-grow">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{item.category}</span>
                    <h4 className="text-[13px] font-bold text-slate-800 line-clamp-1 group-hover:text-teal-800">{item.title}</h4>
                  </div>
                </div>
              </button>
            ))
          ) : (<div className="text-center py-16"><p className="text-slate-400 font-bold">アーカイブはありません。</p></div>)}
        </div>
      </Modal>

      <style>{`
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slideDown { from { opacity: 0; transform: translateY(-20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes slideUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fade-in { animation: fadeIn 0.4s ease-out forwards; }
        .animate-slide-down { animation: slideDown 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .animate-slide-up { animation: slideUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
      `}</style>
    </div>
  );
}

export default App;
