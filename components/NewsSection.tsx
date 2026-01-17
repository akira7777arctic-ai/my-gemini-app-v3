
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { NewsItem } from '../types';
import { fetchMedicalNews } from '../services/geminiService';

interface NewsSectionProps {
  onNewsClick: (item: NewsItem) => void;
  onOpenHistory: (items: NewsItem[]) => void;
}

const ARCHIVE_CACHE_KEY = 'medi_insight_archive_hybrid_v1';

const getCategoryInfo = (category: string) => {
  switch (category.toUpperCase()) {
    case 'RESEARCH':
      return { label: 'グローバル疾患研究', color: 'bg-blue-600', icon: 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253' };
    case 'DRUG':
      return { label: '最新・承認薬情報', color: 'bg-emerald-600', icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z' };
    case 'SYSTEM':
      return { label: '国内・医療/保健制度', color: 'bg-indigo-600', icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4' };
    case 'TECH':
      return { label: 'ヘルスケアテック', color: 'bg-purple-600', icon: 'M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z' };
    default:
      return { label: '総合医療インサイト', color: 'bg-slate-600', icon: 'M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z' };
  }
};

const NewsSection: React.FC<NewsSectionProps> = ({ onNewsClick, onOpenHistory }) => {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [archive, setArchive] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [refreshMessage, setRefreshMessage] = useState('最新情報をスキャン中...');
  const [error, setError] = useState<string | null>(null);
  const isInitialFetched = useRef(false);

  const syncArchive = useCallback((newItems: NewsItem[]) => {
    const savedStr = localStorage.getItem(ARCHIVE_CACHE_KEY);
    const currentArchive: NewsItem[] = savedStr ? JSON.parse(savedStr) : [];
    
    const combined = [...newItems, ...currentArchive];
    const uniqueMap = new Map();
    
    combined.forEach(item => {
      if (!uniqueMap.has(item.title)) {
        uniqueMap.set(item.title, item);
      }
    });
    
    const updatedArchive = Array.from(uniqueMap.values()).slice(0, 20);
    setArchive(updatedArchive);
    localStorage.setItem(ARCHIVE_CACHE_KEY, JSON.stringify(updatedArchive));
  }, []);

  const loadNews = useCallback(async (force = false) => {
    if (force) {
      setRefreshing(true);
      const messages = ['世界をスキャン中...', 'FDA/PMDA情報を照合中...', '医学論文を解析中...', '厚労省告示をチェック...', '最新情報を統合中...'];
      let msgIdx = 0;
      const interval = setInterval(() => {
        msgIdx = (msgIdx + 1) % messages.length;
        setRefreshMessage(messages[msgIdx]);
      }, 2000);

      setError(null);
      try {
        const { news: items } = await fetchMedicalNews(force);
        setNews(items);
        syncArchive(items);
      } catch (err) {
        setError("最新情報の同期に失敗しました。");
      } finally {
        clearInterval(interval);
        setRefreshing(false);
        setRefreshMessage('最新情報をスキャン中...');
      }
    } else {
      setLoading(true);
      setError(null);
      try {
        const { news: items } = await fetchMedicalNews(false);
        setNews(items);
        syncArchive(items);
      } catch (err) {
        setError("ニュースの読み込みに失敗しました。");
      } finally {
        setLoading(false);
      }
    }
  }, [syncArchive]);

  useEffect(() => {
    const savedArchive = localStorage.getItem(ARCHIVE_CACHE_KEY);
    if (savedArchive) {
      try {
        setArchive(JSON.parse(savedArchive));
      } catch(e) {
        console.error("Archive parse error", e);
      }
    }
    
    if (!isInitialFetched.current) {
      loadNews();
      isInitialFetched.current = true;
    }
  }, [loadNews]);

  if (loading) return (
    <div className="w-full">
      <div className="flex justify-between items-end mb-6 h-10">
        <div className="w-48 h-6 bg-slate-200 rounded animate-pulse"></div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="h-56 bg-white p-5 rounded-[2.5rem] border border-slate-100 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="w-24 h-6 bg-slate-100 rounded-lg animate-pulse"></div>
              <div className="w-full h-4 bg-slate-100 rounded animate-pulse"></div>
              <div className="w-4/5 h-4 bg-slate-100 rounded animate-pulse"></div>
            </div>
            <div className="w-16 h-3 bg-slate-100 rounded animate-pulse"></div>
          </div>
        ))}
      </div>
    </div>
  );
  
  return (
    <div className="w-full">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-black text-slate-900 flex items-center gap-3">
            <div className="w-10 h-10 bg-teal-600 rounded-xl flex items-center justify-center shadow-lg shadow-teal-200/50">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 002 2 2 2 0 012 2v.657m1.903-5.355A10.039 10.039 0 0120 12a10 10 0 11-20 0 10 10 0 012.197-6.303" />
              </svg>
            </div>
            グローバル医療・制度インサイト
          </h2>
          <p className="text-[10px] text-teal-600 font-black uppercase tracking-[0.2em] mt-1 ml-1 flex items-center gap-1.5">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-500"></span>
            </span>
            World Medical & Japan Local Sync
          </p>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
            <button 
              onClick={() => onOpenHistory(archive)}
              className="flex-grow sm:flex-grow-0 text-[12px] font-bold text-slate-600 bg-white hover:text-teal-600 border border-slate-200 px-4 py-2.5 rounded-xl flex items-center justify-center gap-2 transition-all hover:border-teal-200 hover:shadow-md active:scale-95"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              アーカイブ <span className="bg-slate-100 px-1.5 py-0.5 rounded-md text-[10px] text-slate-500">{archive.length}</span>
            </button>
            <div className="w-px h-6 bg-slate-200 hidden sm:block"></div>
            <button 
              onClick={() => loadNews(true)}
              disabled={refreshing}
              className={`flex-grow sm:flex-grow-0 text-[12px] font-bold flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border transition-all shadow-sm relative overflow-hidden min-w-[140px] ${refreshing ? 'text-slate-400 bg-slate-50 border-slate-200' : 'text-teal-700 bg-teal-50 border-teal-100 hover:bg-teal-600 hover:text-white hover:border-teal-600 active:scale-95'}`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className={`h-4 w-4 ${refreshing ? 'animate-spin' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              {refreshing ? refreshMessage : '今すぐ更新'}
            </button>
        </div>
      </div>

      {error ? (
        <div className="text-slate-400 text-sm font-bold text-center py-16 bg-white rounded-3xl border-2 border-dashed border-slate-100">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 mx-auto mb-4 opacity-20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          {error}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {news.map((item) => {
            const cat = getCategoryInfo(item.category);
            return (
              <button
                key={item.id}
                onClick={() => onNewsClick(item)}
                className="group flex flex-col justify-between h-60 bg-white p-6 rounded-[2.5rem] shadow-sm border border-slate-100 hover:shadow-2xl hover:border-teal-400 hover:-translate-y-1.5 transition-all duration-500 text-left w-full overflow-hidden relative"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-slate-50 rounded-bl-[4rem] -mr-10 -mt-10 group-hover:bg-teal-50/50 transition-colors"></div>
                <div className="relative z-10">
                  <div className="flex items-center gap-2 mb-4">
                    <div className={`px-2.5 py-1 ${cat.color} text-white text-[9px] font-black rounded-lg flex items-center gap-1.5 shadow-sm`}>
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d={cat.icon} />
                      </svg>
                      {cat.label}
                    </div>
                  </div>
                  <h3 className="text-[14px] font-black text-slate-800 line-clamp-4 group-hover:text-teal-900 transition-colors leading-relaxed mb-2">
                    {item.title}
                  </h3>
                </div>
                <div className="mt-auto pt-4 flex items-center justify-between border-t border-slate-50 group-hover:border-teal-100 transition-colors">
                  <div className="text-[10px] text-slate-400 font-black uppercase tracking-wider group-hover:text-teal-600">Explore</div>
                  <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center group-hover:bg-teal-600 transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-slate-300 group-hover:text-white transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default React.memo(NewsSection);
