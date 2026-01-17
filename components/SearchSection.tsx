
import React, { useState, useEffect, useRef } from 'react';
import { SearchResult, SearchHistoryItem, AnalysisDetail, AnalysisCategory, LabelsMap } from '../types';
import { searchMedicalInfo, getPredictiveSuggestions } from '../services/geminiService';
import LoadingSpinner from './LoadingSpinner';

/**
 * カテゴリに基づいてセクションのラベルと設定を取得する
 */
const getLabels = (category: AnalysisCategory): LabelsMap => {
  switch (category) {
    case 'DRUG':
      return {
        cause: { label: '作用機序・有効成分の特性', icon: 'M13 10V3L4 14h7v7l9-11h-7z' },
        symptoms: { label: '薬効・期待される臨床的変化', icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z' },
        diagnosis: { label: '正しい用法・用量・服用ガイド', icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2' },
        treatment: { label: '【最重要】併用禁忌・飲み合わせ', icon: 'M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z', isAlert: true, isMain: true },
        complications: { label: '副作用・長期服用リスク', icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z', isAlert: true },
        latestInfo: { label: '最新の承認状況・臨床研究動向', icon: 'M13 7h8m0 0v8m0-8l-8 8-4-4-6 6', isHighlight: true }
      };
    case 'SYMPTOM':
      return {
        cause: { label: '症状発生の生理学的機序', icon: 'M13 10V3L4 14h7v7l9-11h-7z' },
        symptoms: { label: '随伴症状・自己チェック項目', icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z' },
        diagnosis: { label: '【最重点】考えられる主な疾患リスト', icon: 'M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z', isMain: true },
        treatment: { label: '初期対応・現場での応急ケア', icon: 'M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z' },
        complications: { label: '緊急度判定(レッドフラッグ)', icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z', isAlert: true },
        latestInfo: { label: '最新の診断ガイドライン・研究動向', icon: 'M13 7h8m0 0v8m0-8l-8 8-4-4-6 6', isHighlight: true }
      };
    case 'SYSTEM':
      return {
        cause: { label: '制度の概要・目的・背景', icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4' },
        symptoms: { label: '対象者・詳細な支給要件', icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z', isMain: true },
        diagnosis: { label: '申請窓口・手続・必要書類', icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2' },
        treatment: { label: '給付内容・受けられる支援サービス', icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.407 2.67 1M12 8V7m0 1c-1.11 0-2.08-.407-2.67-1M12 8V7m0 11v1m0-1c1.11 0 2.08-.407 2.67 1M12 18V7m0 11c-1.11 0-2.08.407-2.67 1M12 18v1' },
        complications: { label: '利用上の注意点・制限・併用可否', icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z', isAlert: true },
        latestInfo: { label: '最新の改正内容・今後の展望', icon: 'M13 7h8m0 0v8m0-8l-8 8-4-4-6 6', isHighlight: true }
      };
    default: // DISEASE
      return {
        cause: { label: '発生機序・誘因・背景理由', icon: 'M13 10V3L4 14h7v7l9-11h-7z' },
        symptoms: { label: '【全網羅】全症状・全徴候と観察点', icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414.414a1 1 0 01.293.707V19a2 2 0 01-2 2z', isMain: true },
        diagnosis: { label: '評価基準・診断・鑑別のプロセス', icon: 'M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z' },
        treatment: { label: '【全網羅】治療法・処置・対応の全選択肢', icon: 'M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z' },
        complications: { label: '重大な合併症・副作用・リスク management', icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z', isAlert: true },
        latestInfo: { label: '最新トレンド・今後の動向', icon: 'M13 7h8m0 0v8m0-8l-8 8-4-4-6 6', isHighlight: true }
      };
  }
};

const SearchSection: React.FC = () => {
  const [query, setQuery] = useState('');
  const [detail, setDetail] = useState<AnalysisDetail | null>(null);
  const [loading, setLoading] = useState(false);
  const [loadingPhase, setLoadingPhase] = useState<'searching' | 'generating'>('searching');
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [history, setHistory] = useState<SearchHistoryItem[]>([]);
  const [showDropdown, setShowDropdown] = useState(false);
  
  const dropdownRef = useRef<HTMLDivElement>(null);
  const debounceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('med_search_history');
    if (saved) {
      try {
        setHistory(JSON.parse(saved));
      } catch (e) { console.error("History parse error"); }
    }
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearch = async (text: string) => {
    if (!text.trim()) return;
    
    setShowDropdown(false);
    setQuery(text);
    setLoading(true);
    setLoadingPhase('searching');
    setDetail(null);

    const newItem: SearchHistoryItem = { query: text, timestamp: Date.now() };
    const newHistory = [newItem, ...history.filter(h => h.query !== text)].slice(0, 10);
    setHistory(newHistory);
    localStorage.setItem('med_search_history', JSON.stringify(newHistory));

    const phaseTimer = setTimeout(() => setLoadingPhase('generating'), 1000);

    try {
      const result = await searchMedicalInfo(text);
      setDetail(result.detail);
    } catch (err) {
      console.error(err);
    } finally {
      clearTimeout(phaseTimer);
      setLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setQuery(val);
    setShowDropdown(true);

    if (debounceTimer.current) clearTimeout(debounceTimer.current);
    debounceTimer.current = setTimeout(async () => {
      if (val.length >= 2) {
        const suggs = await getPredictiveSuggestions(val);
        setSuggestions(suggs);
      } else {
        setSuggestions([]);
      }
    }, 200); 
  };

  const labels = detail ? getLabels(detail.category) : null;

  return (
    <div className="w-full max-w-5xl mx-auto mt-8">
      <div className="relative mb-12" ref={dropdownRef}>
        <div className="relative group">
            <input
            type="text"
            value={query}
            onChange={handleInputChange}
            onFocus={() => setShowDropdown(true)}
            onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.nativeEvent.isComposing) {
                    handleSearch(query);
                }
            }}
            placeholder="疾患、新薬、具体的な症状、医療制度を入力..."
            className="w-full p-6 pl-16 pr-16 rounded-3xl border-2 border-slate-300 bg-white shadow-xl focus:outline-none focus:ring-4 focus:ring-teal-500/20 focus:border-teal-600 text-slate-950 text-xl transition-all placeholder:text-slate-500 font-semibold"
            />
            <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-slate-500 absolute left-6 top-1/2 transform -translate-y-1/2 group-focus-within:text-teal-600 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
        </div>

        {showDropdown && (suggestions.length > 0 || history.length > 0) && (
          <div className="absolute top-full left-0 right-0 mt-4 bg-white rounded-3xl shadow-2xl border border-slate-200 z-50 overflow-hidden max-h-96 overflow-y-auto ring-1 ring-black/5">
            {suggestions.length > 0 && (
              <div className="py-4">
                <div className="px-6 py-2 text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">Expert Suggestions</div>
                {suggestions.map((s, i) => (
                  <button key={`sug-${i}`} onClick={() => handleSearch(s)} className="w-full text-left px-6 py-3.5 hover:bg-teal-50 text-slate-900 flex items-center gap-4 transition-colors font-bold text-base">
                    <div className="w-2 h-2 rounded-full bg-teal-400"></div>{s}
                  </button>
                ))}
              </div>
            )}
            {history.length > 0 && (
              <div className="py-4 border-t border-slate-100 bg-slate-50/50">
                <div className="px-6 py-2 text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">Recent Searches</div>
                {history.map((h, i) => (
                  <button key={`hist-${i}`} onClick={() => handleSearch(h.query)} className="w-full text-left px-6 py-3 hover:bg-white text-slate-600 flex items-center gap-4 transition-colors text-sm">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="truncate">{h.query}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {loading && (
        <div className="py-16 flex flex-col items-center gap-8 animate-fade-in">
          <LoadingSpinner />
          <div className="text-center">
            <p className="text-slate-950 font-black text-2xl mb-2">
              {loadingPhase === 'searching' ? 'グローバルソースを照合中...' : '圧倒的網羅性のガイドを構成中...'}
            </p>
            <p className="text-slate-500 font-medium">全知識を動員して詳細を解析・構成しています。</p>
          </div>
        </div>
      )}
      
      {!loading && detail && labels && (
        <div className="space-y-8 animate-fade-in">
          <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-sm border border-slate-100">
            <div className="flex flex-col sm:flex-row justify-between items-start gap-4 mb-8">
              <div>
                <h3 className="text-3xl font-black text-slate-950 leading-tight mb-2">「{detail.name}」の包括的レポート</h3>
                <div className="flex items-center gap-2 text-slate-400 text-xs font-bold uppercase tracking-widest">
                  <span className="w-2 h-2 bg-teal-500 rounded-full"></span>
                  {detail.category} SPECIALIZED ANALYTICS
                </div>
              </div>
              <div className="shrink-0 bg-slate-900 text-white text-[10px] font-black px-4 py-2 rounded-lg uppercase tracking-[0.2em] shadow-lg">Professional Insight</div>
            </div>

            <div className="grid gap-8">
              {(Object.keys(labels) as Array<keyof LabelsMap>).map((key) => {
                const section = labels[key];
                const content = detail.sections[key];
                if (!content || content === "情報なし" || content.length < 5) return null;

                return (
                  <div key={key} className={`p-8 rounded-[2.5rem] border ${section.isMain ? 'bg-slate-50 border-slate-200 shadow-inner' : section.isHighlight ? 'bg-teal-50 border-teal-100' : section.isAlert ? 'bg-orange-50 border-orange-100' : 'bg-white border-slate-100 shadow-sm transition-all hover:shadow-md'}`}>
                    <h4 className={`text-[12px] font-black uppercase tracking-[0.2em] mb-5 flex items-center gap-3 ${section.isMain ? 'text-slate-900' : section.isHighlight ? 'text-teal-700' : section.isAlert ? 'text-orange-700' : 'text-slate-400'}`}>
                      <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${section.isMain ? 'bg-slate-900 text-white' : section.isHighlight ? 'bg-teal-600 text-white' : section.isAlert ? 'bg-orange-500 text-white' : 'bg-slate-100 text-slate-400'}`}>
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d={section.icon} />
                        </svg>
                      </div>
                      {section.label}
                    </h4>
                    <div className={`text-slate-700 ${section.isMain ? 'text-[16px] font-semibold' : 'text-[15px] font-medium'} leading-[1.9] whitespace-pre-wrap pl-0 sm:pl-12`}>
                      {content.split('\n').map((p, pi) => (
                        <p key={pi} className={p.trim() ? "mb-5 last:mb-0" : "mb-3"}>{p}</p>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            {detail.groundingChunks && detail.groundingChunks.length > 0 && (
                <div className="mt-12 pt-8 border-t border-slate-100">
                    <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] mb-6">エビデンス・参照元</h4>
                    <div className="flex flex-wrap gap-3">
                        {detail.groundingChunks.map((chunk, i) => (
                            chunk.web && (
                                <a key={i} href={chunk.web.uri} target="_blank" rel="noopener noreferrer" className="bg-white border-2 border-slate-100 hover:border-teal-400 hover:shadow-lg text-slate-700 hover:text-teal-700 px-5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-3 group">
                                    <div className="w-2 h-2 bg-slate-200 group-hover:bg-teal-400 rounded-full"></div>
                                    {chunk.web.title || '最新研究'}
                                </a>
                            )
                        ))}
                    </div>
                </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchSection;
