
import { GoogleGenAI, Type } from "@google/genai";
import { NewsItem, SearchResult, GroundingChunk, AnalysisDetail, AnalysisCategory } from "../types";

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key not found");
  }
  return new GoogleGenAI({ apiKey });
};

const NEWS_CACHE_KEY = 'medi_insight_news_v39_tailored';
const CACHE_TTL = 1800000;

const parseAnalysisResponse = (text: string, queryName: string): AnalysisDetail => {
  const tags = ['TYPE', 'CAUSE', 'SYMPTOMS', 'DIAGNOSIS', 'TREATMENT', 'COMPLICATIONS', 'LATEST'];
  const data: Record<string, string> = {};
  
  const positions = tags.map(tag => {
    const regex = new RegExp(`(?:\\*\\*|#|■|◆|●)?\\s*${tag}\\s*[:：\\s]`, 'i');
    const match = text.match(regex);
    return { tag, index: match ? match.index! : -1, length: match ? match[0].length : 0 };
  }).filter(p => p.index !== -1).sort((a, b) => a.index - b.index);

  if (positions.length === 0) {
    return {
      name: queryName,
      category: 'DISEASE',
      sections: { cause: "", symptoms: text, diagnosis: "", treatment: "", complications: "", latestInfo: "" }
    };
  }

  for (let i = 0; i < positions.length; i++) {
    const start = positions[i].index + positions[i].length;
    const end = (i + 1 < positions.length) ? positions[i + 1].index : text.length;
    let content = text.substring(start, end).trim();
    content = content.replace(/^[:：\s*#-・]+/ , '').trim();
    data[positions[i].tag] = content;
  }

  return {
    name: queryName,
    category: (data['TYPE'] || 'DISEASE').toUpperCase() as AnalysisCategory,
    sections: {
      cause: data['CAUSE'] || "情報なし",
      symptoms: data['SYMPTOMS'] || "情報なし",
      diagnosis: data['DIAGNOSIS'] || "情報なし",
      treatment: data['TREATMENT'] || "情報なし",
      complications: data['COMPLICATIONS'] || "情報なし",
      latestInfo: data['LATEST'] || "情報なし"
    }
  };
};

export const fetchMedicalNews = async (force: boolean = false): Promise<{ news: NewsItem[] }> => {
  const ai = getClient();
  const model = 'gemini-3-flash-preview';

  if (!force) {
    const cached = localStorage.getItem(NEWS_CACHE_KEY);
    if (cached) {
      try {
        const { timestamp, data } = JSON.parse(cached);
        if (Date.now() - timestamp < CACHE_TTL) return { news: data };
      } catch (e) { console.error("Cache error", e); }
    }
  }

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: `2024-2025年の重要医療情報を5件JSONで。世界の疾患研究と日本の制度をバランスよく。`,
      config: {
        tools: [{ googleSearch: {} }],
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            news: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  title: { type: Type.STRING },
                  summary: { type: Type.STRING },
                  category: { type: Type.STRING },
                  originalText: { type: Type.STRING }
                },
                required: ['id', 'title', 'summary', 'category', 'originalText']
              }
            }
          },
          required: ['news']
        }
      },
    });

    const result = JSON.parse(response.text || '{"news":[]}');
    let newsItems: NewsItem[] = result.news || [];
    const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
    if (chunks) {
      const sourcesText = "\n\n【情報ソース】\n" + chunks.filter(c => c.web).map(c => `- ${c.web?.title}: ${c.web?.uri}`).join("\n");
      newsItems = newsItems.map(item => ({ ...item, originalText: item.originalText + sourcesText }));
    }
    localStorage.setItem(NEWS_CACHE_KEY, JSON.stringify({ timestamp: Date.now(), data: newsItems }));
    return { news: newsItems };
  } catch (error) { return { news: [] }; }
};

const ULTIMATE_PROMPT = (query: string) => `
あなたは世界最高峰の医学・薬学・医療制度の専門家です。クエリ「${query}」について、専門職が現場で即座に活用できる「圧倒的な網羅性」を備えたレポートを作成してください。

1. カテゴリ判別
   TYPE: [DISEASE / DRUG / SYSTEM / SYMPTOM]

2. 分類別の記述指示（出力には以下のタグを使用し、内容は各カテゴリの指示に従うこと）

■ DRUG（薬剤）の場合：
   - CAUSE: 作用機序、成分の特性、薬理作用
   - SYMPTOMS: 主な効果、適応疾患、期待される薬理的変化
   - DIAGNOSIS: 正しい用法・用量、服用タイミング、保管上の注意
   - TREATMENT: 【最重要】併用禁忌、飲み合わせが悪い薬剤・食品、生活上の制限
   - COMPLICATIONS: 副作用（重大なものから頻度の高いものまで）、長期服用リスク
   - LATEST: 最新の承認状況、新薬との比較、治験情報

■ SYMPTOM（症状）の場合：
   - CAUSE: 症状が発生する解剖学的・生理学的メカニズム
   - SYMPTOMS: 随伴しやすい他の症状、自己チェックポイント
   - DIAGNOSIS: 【最重点】この症状から考えられる主な疾患リスト（可能性の高い順）、鑑別ポイントを詳細に
   - TREATMENT: 初期対応、対症療法、現場・家庭での応急処置
   - COMPLICATIONS: 緊急受診が必要な基準（レッドフラッグ）、放置した場合のリスク
   - LATEST: 最新の診断ガイドライン、検査技術の進歩

■ SYSTEM（制度）の場合：
   - CAUSE: 制度の概要、目的、設立の背景
   - SYMPTOMS: 対象者の詳細な要件、所得・年齢等の制限事項
   - DIAGNOSIS: 申請の窓口、必要書類、手続きの具体的な流れ
   - TREATMENT: 給付される内容、受けられる支援サービスの詳細
   - COMPLICATIONS: 利用上の制限、他制度との併用可否、留意事項
   - LATEST: 最新の改正内容、今後の展望、関連ニュース

■ DISEASE（疾患）の場合：
   - CAUSE: 発生機序・誘因・背景理由
   - SYMPTOMS: 全症状・全徴候と観察点
   - DIAGNOSIS: 評価基準・診断・鑑別のプロセス
   - TREATMENT: 治療法・処置・対応の全選択肢
   - COMPLICATIONS: 重大な合併症・副作用・リスク管理
   - LATEST: 最新トレンド・今後の動向

3. ルール：各セクションはタグ（CAUSE:等）で開始すること。
`;

export const fetchDiseaseDetail = async (diseaseName: string): Promise<AnalysisDetail> => {
  const ai = getClient();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: ULTIMATE_PROMPT(diseaseName),
    config: { temperature: 0.1 },
  });
  return parseAnalysisResponse(response.text || "", diseaseName);
};

export const searchMedicalInfo = async (query: string): Promise<SearchResult> => {
  const ai = getClient();
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: ULTIMATE_PROMPT(query),
      config: { 
        tools: [{ googleSearch: {} }],
        thinkingConfig: { thinkingBudget: 0 } 
      },
    });
    const detail = parseAnalysisResponse(response.text || "", query);
    detail.groundingChunks = (response.candidates?.[0]?.groundingMetadata?.groundingChunks || []) as GroundingChunk[];
    return { detail };
  } catch (error) { throw error; }
};

export const getPredictiveSuggestions = async (partialQuery: string): Promise<string[]> => {
  if (!partialQuery || partialQuery.length < 2) return [];
  const ai = getClient();
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `「${partialQuery}」に関連する高度な医療専門用語を4つ、カンマ区切りで。`,
    });
    return (response.text || "").split(/,|、/).map(s => s.trim()).filter(s => s.length > 0).slice(0, 4);
  } catch (error) { return []; }
};
