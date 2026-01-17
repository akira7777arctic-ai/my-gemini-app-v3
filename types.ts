
export interface NewsItem {
  id: string;
  title: string;
  summary: string;
  category: string;
  originalText: string;
}

export interface GroundingChunk {
  web?: {
    uri: string;
    title: string;
  };
}

export type AnalysisCategory = 'DISEASE' | 'DRUG' | 'SYSTEM' | 'SYMPTOM';

export interface AnalysisDetail {
  name: string;
  category: AnalysisCategory;
  sections: {
    cause: string;       // 機序 / 背景 / 概要
    symptoms: string;    // 症状 / 適応 / 対象
    diagnosis: string;   // 診断 / 用法 / 申請
    treatment: string;   // 治療 / 注意 / 給付
    complications: string; // 合併症 / 副作用 / 留意点
    latestInfo: string;  // 最新動向
  };
  groundingChunks?: GroundingChunk[];
}

export interface SearchResult {
  detail: AnalysisDetail;
}

export interface SearchHistoryItem {
  query: string;
  timestamp: number;
}

// Added to define label metadata for analysis sections
export interface LabelConfig {
  label: string;
  icon: string;
  isMain?: boolean;
  isHighlight?: boolean;
  isAlert?: boolean;
}

// Added to type the collection of section labels
export type LabelsMap = Record<'cause' | 'symptoms' | 'diagnosis' | 'treatment' | 'complications' | 'latestInfo', LabelConfig>;
