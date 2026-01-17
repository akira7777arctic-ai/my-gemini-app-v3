
import React from 'react';

export interface DiseaseCategory {
  id: string;
  name: string;
  icon: string;
  commonDiseases: string[];
  allDiseases: string[];
  color: string;
}

export const CATEGORIES: DiseaseCategory[] = [
  {
    id: 'metabolic',
    name: '内分泌・代謝・腎',
    icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z',
    commonDiseases: ['2型糖尿病', '高血圧症', '脂質異常症', '骨粗鬆症', '慢性腎臓病(CKD)', '糖尿病性腎症'],
    allDiseases: [
      '2型糖尿病', '高血圧症', '脂質異常症', '骨粗鬆症', '慢性腎臓病(CKD)', '糖尿病性腎症',
      '高尿酸血症・痛風', 'メタボリックシンドローム', '甲状腺機能低下症', 'バセドウ病',
      '橋本病', '糖尿病性網膜症', '糖尿病性神経障害', '腎不全(末期)', '透析療法',
      '原発性アルドステロン症', '二次性高血圧', '低栄養(PEM)', 'サルコペニア肥満',
      '鉄欠乏性貧血', '腎性貧血', 'ビタミンD欠乏症', '高コレステロール血症',
      '副甲状腺機能亢進症', '下垂体前葉機能低下症', 'クッシング症候群',
      '1型糖尿病(緩徐進行型)', '褐色細胞腫', 'アディソン病', '尿崩症', 
      '先端巨大症', 'SIADH', 'ネフローゼ症候群', 'IgA腎症', 'アミロイドーシス',
      'ファブリー病', 'ゴーシェ病', '亜急性甲状腺炎', '無痛性甲状腺炎',
      'グルカゴノーマ', 'インスリノーマ', '多発性内分泌腫瘍症(MEN)'
    ],
    color: 'bg-orange-500'
  },
  {
    id: 'cardio',
    name: '循環器・心臓',
    icon: 'M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z',
    commonDiseases: ['慢性心不全', '心房細動', '心筋梗塞後遺症', '狭心症', '閉塞性動脈硬化症'],
    allDiseases: [
      '慢性心不全', '心房細動', '心筋梗塞後遺症', '労作性狭心症', '閉塞性動脈硬化症(ASO)',
      '大動脈弁狭窄症', '僧帽弁閉鎖不全症', '陳旧性心筋梗塞', '不安定狭心症',
      '腹部大動脈瘤', '胸部大動脈瘤', '高血圧性心疾患', '心室性期外収縮', '完全房室ブロック',
      '洞不全症候群', 'ペースメーカー管理', '深部静脈血栓症', '肺血栓塞栓症',
      '肥大型心筋症', '拡張型心筋症', '二次性高血圧', '起立性低血圧',
      '慢性肺性心', '下肢静脈瘤', '心内膜炎', 'ブルガダ症候群', 'QT延長症候群',
      '心サルコイドーシス', '心アミロイドーシス', 'たこつぼ心筋症', '収縮性心膜炎',
      '大動脈弁閉鎖不全症', '三尖弁閉鎖不全症', '心臓粘液腫', '肺動脈性肺高血圧症',
      '大動脈炎症候群', 'レイノー病'
    ],
    color: 'bg-rose-500'
  },
  {
    id: 'resp',
    name: '呼吸器・感染症',
    icon: 'M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z',
    commonDiseases: ['COPD(慢性閉塞性肺疾患)', '気管支喘息(成人)', '誤嚥性肺炎', '肺がん', '帯状疱疹'],
    allDiseases: [
      '慢性閉塞性肺疾患(COPD)', '気管支喘息(成人・老年前期)', '誤嚥性肺炎', '肺がん',
      '帯状疱疹', '睡眠時無呼吸症候群(SAS)', '間質性肺炎', '肺線維症', '慢性咳嗽',
      '非結核性抗酸菌症', '気管支拡張症', '肺気腫', 'インフルエンザ', '肺炎球菌感染症',
      '新型コロナウイルス後遺症', '慢性膿胸', '肺水腫', '膿皮症', '尿路感染症',
      '蜂窩織炎', '結核', '石綿肺', '肺真菌症', '過敏性肺炎', 'サルコイドーシス',
      '好酸球性多発血管炎性肉芽腫症', '肺胞蛋白症', '肺気胸', '胸膜中皮腫',
      '肺分画症', 'ランゲルハンス細胞組織球症', '肺胞微石症', 'レジオネラ症'
    ],
    color: 'bg-sky-500'
  },
  {
    id: 'neuro',
    name: '脳・神経',
    icon: 'M13 10V3L4 14h7v7l9-11h-7z',
    commonDiseases: ['脳梗塞後遺症', 'アルツハイマー病', 'パーキンソン病', '脊柱管狭窄症', '慢性頭痛'],
    allDiseases: [
      '脳梗塞後遺症', 'アルツハイマー型認知症', 'パーキンソン病', '腰部脊柱管狭窄症',
      '血管性認知症', 'レビー小体型認知症', '前頭側頭型認知症', '脳出血後遺症',
      '一過性脳虚血発作(TIA)', '正常圧水頭症', '慢性硬膜下血腫', 'てんかん',
      '三叉神経痛', '顔面神経麻痺', '頸椎症性脊髄症', '筋萎縮性側索硬化症(ALS)',
      '多系統萎縮症', '重症筋無力症', '多発性硬化症', '末梢神経障害', '手根管症候群',
      '進行性核上性麻痺', '大脳皮質基底核変性症', 'プリオン病', '脊髄小脳変性症',
      'ギラン・バレー症候群', 'シャルコー・マリー・トゥース病', 'ハンチントン病',
      'モヤモヤ病', '脊髄空洞症', 'フィッシャー症候群'
    ],
    color: 'bg-indigo-500'
  },
  {
    id: 'psych',
    name: '精神・心理',
    icon: 'M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
    commonDiseases: ['老人性うつ病', 'せん妄', '慢性不眠症', '適応障害', '不安障害'],
    allDiseases: [
      '老人性うつ病', 'せん妄(夜間・術後)', '慢性不眠症', '適応障害', '不安障害',
      '認知症の行動・心理症状(BPSD)', '身体症状症', 'パニック障害', 'アルコール依存症',
      '双極性障害(継続管理)', '統合失調症', '強迫性障害', '喪失体験に伴う悲嘆',
      'シャルル・ボネ症候群', '孤独感に伴う精神不穏', '老年期妄想性障害',
      'コタール症候群', 'カプグラ症候群', '解離性障害', 'ナルコレプシー',
      'むずむず脚症候群', 'レム睡眠行動障害', '全般性不安障害', '社交不安症'
    ],
    color: 'bg-violet-500'
  },
  {
    id: 'gastro',
    name: '消化器・肝胆膵',
    icon: 'M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z',
    commonDiseases: ['慢性便秘症', '逆流性食道炎', '慢性肝炎(B/C型)', '大腸がん', '胃がん', '脂肪肝'],
    allDiseases: [
      '慢性便秘症', '逆流性食道炎', '慢性肝炎(B型・C型)', '大腸がん', '胃がん',
      '脂肪肝(NAFLD/NASH)', '肝硬変', '膵臓がん', '胆石症', '慢性胃炎(ピロリ菌性)',
      '胃・十二指腸潰瘍', '虚血性大腸炎', '大腸憩室炎', '潰瘍性大腸炎', 'クローン病',
      '自己免疫性肝炎', '原発性胆汁性胆管炎', '慢性膵炎', 'アニサキス症', '腸閉塞',
      '痔核', '食道がん', '腹膜炎既往', '自己免疫性膵炎', 'ゾリンジャー・エリソン症候群',
      'ウィルソン病', 'ヘモクロマトーシス', '原発性硬化性胆管炎', '消化管間質腫瘍(GIST)',
      '食道アカラシア', '機能性ディスペプシア', '過敏性腸症候群(IBS)', '門脈圧亢進症'
    ],
    color: 'bg-emerald-600'
  },
  {
    id: 'urology',
    name: '泌尿器',
    icon: 'M12 21l-4-4h8l-4 4zm0-18l4 4H8l4-4z',
    commonDiseases: ['前立腺肥大症', '過活動膀胱', '慢性膀胱炎', '前立腺がん', '尿失禁'],
    allDiseases: [
      '前立腺肥大症', '過活動膀胱', '慢性膀胱炎', '前立腺がん', '尿失禁',
      '膀胱がん', '腎がん', '尿路結石', '腎盂腎炎(反復)', '神経因性膀胱',
      '多発性嚢胞腎', '腎血管性高血圧', '精巣副全', '尿閉', '膀胱尿管逆流症',
      '間質性膀胱炎', '尿膜管遺残', '精巣腫瘍', '尿路変路(ストーマ)管理',
      '慢性前立腺炎', '腎血管筋脂肪腫', '腎梗塞', '馬蹄腎', '腎瘻管理'
    ],
    color: 'bg-teal-600'
  },
  {
    id: 'sensory',
    name: '眼・耳・皮膚',
    icon: 'M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z',
    commonDiseases: ['白内障', '緑内障', '老人性難聴', '褥瘡', '加齢黄斑変性', '慢性蕁麻疹'],
    allDiseases: [
      '白内障', '緑内障', '老人性難聴', '褥瘡(床ずれ)', '加齢黄斑変性', '慢性蕁麻疹',
      '老人性乾皮症', '網膜静脈閉塞症', '糖尿病性網膜症(眼科管理)', '飛蚊症',
      'メニエール病', '耳鳴り', '爪白癬', '老人性色素斑', '脂漏性角化症',
      'うっ滞性皮膚炎', 'アトピー性皮膚炎(成人・継続)', '乾癬', '尋常性天疱瘡',
      '網膜剥離', '視神経脊髄炎', 'アッシャー症候群', '前庭神経炎', '突発性難聴',
      '類天疱瘡', '悪性黒色腫(メラノーマ)', '日光角化症', 'ボーエン病', 
      '菌状息肉症', '皮膚筋炎(皮膚症状)', 'スティーブンス・ジョンソン症候群'
    ],
    color: 'bg-cyan-600'
  },
  {
    id: 'dental',
    name: '歯科・口腔',
    icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z',
    commonDiseases: ['慢性歯周病', '嚥下障害', '口腔乾燥症', '義歯不適合'],
    allDiseases: [
      '慢性歯周病', '嚥下障害', '口腔乾燥症(ドライマウス)', '義歯不適合',
      '根面う蝕', '口腔カンジダ症', '舌がん', '口内炎(難治性)', '味覚障害',
      '顎関節症', '口腔扁平苔癬', '誤嚥性食道炎', 'インプラント周囲炎',
      'シェーグレン症候群(口腔)', '白板症', '紅板症', '顎骨壊死', 
      '三叉神経痛(歯科領域)', '口腔心身症', 'バーニングマウス症候群'
    ],
    color: 'bg-pink-600'
  },
  {
    id: 'rehab',
    name: '運動器・全身性',
    icon: 'M7 11.5a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0z M21 21l-4.35-4.35',
    commonDiseases: ['変形性膝関節症', '脊柱管狭窄症', '変形性股関節症', '関節リウマチ', 'フレイル', 'サルコペニア'],
    allDiseases: [
      '変形性膝関節症', '脊柱管狭窄症', '変形性股関節症', '関節リウマチ', 'フレイル',
      'サルコペニア', '大腿骨近位部骨折後遺症', '脊椎圧迫骨折既往', '五十肩既往',
      'ロコモティブシンドローム', 'リウマチ性多発筋痛症', '強直性脊椎炎',
      '腰椎すべり症', '側弯症', '偽痛風', '腱鞘炎(慢性)', '痛風結節', '骨盤骨折後遺症',
      '後縦靭帯骨化症', '黄靭帯骨化症', '混合性結合組織病(MCTD)', 
      '全身性エリテマトーデス(SLE)', '強皮症', 'ベーチェット病', 
      '多発血管炎性肉芽腫症', '結節性多発動脈炎', '成人スティル病',
      '線維筋痛症', '手根管症候群(整形)', '弾発指(ばね指)'
    ],
    color: 'bg-amber-600'
  }
];

interface DiseaseSectionProps {
  onDiseaseSelect: (name: string) => void;
  onCategoryExpand: (category: DiseaseCategory) => void;
}

const DiseaseSection: React.FC<DiseaseSectionProps> = ({ onDiseaseSelect, onCategoryExpand }) => {
  return (
    <div className="w-full">
      <div className="flex flex-col mb-8">
        <h2 className="text-2xl font-black text-slate-900 flex items-center gap-3">
          <div className="w-10 h-10 bg-slate-800 rounded-xl flex items-center justify-center shadow-lg shadow-slate-200">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
          </div>
          高度医療ナレッジベース
        </h2>
        <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em] mt-1 ml-1">
          Geriatric & General Medical Knowledge (v24 Total Edition)
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
        {CATEGORIES.map((cat) => (
          <div key={cat.id} className="group bg-white rounded-[2rem] border border-slate-100 shadow-sm overflow-hidden flex flex-col hover:border-teal-400 hover:shadow-xl transition-all duration-300">
            <div className={`${cat.color} p-5 flex items-center gap-3 cursor-pointer`} onClick={() => onCategoryExpand(cat)}>
              <div className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-lg flex items-center justify-center text-white">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d={cat.icon} />
                </svg>
              </div>
              <h3 className="text-white font-black text-sm">{cat.name}</h3>
            </div>
            <div className="p-4 flex flex-wrap gap-2 flex-grow content-start">
              {cat.commonDiseases.map((disease) => (
                <button
                  key={disease}
                  onClick={() => onDiseaseSelect(disease)}
                  className="px-3 py-1.5 bg-slate-50 hover:bg-teal-50 text-slate-600 hover:text-teal-700 rounded-xl text-xs font-bold border border-slate-100 hover:border-teal-200 transition-all active:scale-95"
                >
                  {disease}
                </button>
              ))}
            </div>
            <div className="p-3 bg-slate-50 border-t border-slate-100">
               <button onClick={() => onCategoryExpand(cat)} className="w-full text-center py-2 text-[10px] font-black text-slate-400 uppercase hover:text-teal-600 transition-colors flex items-center justify-center gap-2">
                 すべての項目を見る ({cat.allDiseases.length})
               </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DiseaseSection;
