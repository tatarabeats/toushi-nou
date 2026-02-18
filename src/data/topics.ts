export interface TopicDefinition {
  id: string;
  name: string;
  category: 'fundamental' | 'technical' | 'macro' | 'behavioral' | 'portfolio';
  description: string;
}

export const INVESTMENT_TOPICS: TopicDefinition[] = [
  // 基礎指標
  { id: 'per', name: 'PER（株価収益率）', category: 'fundamental', description: '株価を1株あたりの利益で割った値。割高か割安かの目安' },
  { id: 'pbr', name: 'PBR（株価純資産倍率）', category: 'fundamental', description: '株価を1株あたりの純資産で割った値。企業の解散価値との比較' },
  { id: 'eps', name: 'EPS（1株あたり利益）', category: 'fundamental', description: '企業の純利益を発行株式数で割った値' },
  { id: 'revenue_growth', name: '売上成長率', category: 'fundamental', description: '企業の売上が前年からどれだけ伸びたか' },
  { id: 'market_cap', name: '時価総額', category: 'fundamental', description: '株価×発行株式数。市場がその企業に付けた値段' },
  { id: 'dividend', name: '配当（株主への利益還元）', category: 'fundamental', description: '企業が利益の一部を株主に現金で支払う仕組み' },

  // 市場の温度計
  { id: 'vix', name: 'VIX（恐怖指数）', category: 'technical', description: '市場参加者の不安度を数値化した指標。高いほど不安が強い' },
  { id: 'fear_greed', name: '恐怖・強欲指数', category: 'technical', description: '市場全体が今「怖がっている」か「欲張っている」かを示す指標' },
  { id: 'moving_average', name: '移動平均線', category: 'technical', description: '一定期間の平均株価をつないだ線。株価の流れを読む道具' },
  { id: 'support_resistance', name: '上値・下値の壁', category: 'technical', description: '株価が跳ね返されやすい価格帯。天井と床のイメージ' },

  // 経済の大きな流れ
  { id: 'interest_rate', name: '金利', category: 'macro', description: '中央銀行が決めるお金の貸し借りの値段。株価に大きく影響' },
  { id: 'inflation', name: '物価上昇（インフレ）', category: 'macro', description: 'モノやサービスの値段が全体的に上がること' },
  { id: 'fx_impact', name: '為替の影響', category: 'macro', description: '円高・円安が外国株投資の損益に与える影響' },
  { id: 'gdp', name: 'GDP（国内総生産）', category: 'macro', description: '国の経済規模を示す数字。景気の良し悪しの判断材料' },
  { id: 'recession', name: '景気後退', category: 'macro', description: '経済活動が縮小する時期。GDPが2四半期連続で減少した状態' },

  // 投資家の心理
  { id: 'contrarian', name: '逆張り思考', category: 'behavioral', description: '大衆と逆の行動をとる投資哲学。みんなが売る時に買う' },
  { id: 'loss_aversion', name: '損失回避の心理', category: 'behavioral', description: '同じ金額でも、得する喜びより損する痛みを大きく感じる人間の性質' },
  { id: 'circle_of_competence', name: '能力の輪', category: 'behavioral', description: '自分が本当に理解できる範囲の中だけで投資する考え方' },
  { id: 'fomo', name: '乗り遅れの恐怖（FOMO）', category: 'behavioral', description: '「自分だけ取り残される」という焦りで冷静な判断ができなくなること' },

  // 資産の守り方・増やし方
  { id: 'dca', name: '積立投資（定額買付）', category: 'portfolio', description: '毎月決まった金額を機械的に投資する方法。高値づかみを避けられる' },
  { id: 'compound_interest', name: '複利（利益が利益を生む）', category: 'portfolio', description: '投資で得た利益を再投資し、雪だるま式に資産が増える仕組み' },
  { id: 'diversification', name: '分散投資', category: 'portfolio', description: '卵を一つの籠に盛らない。複数の資産に分けてリスクを下げる' },
  { id: 'index_investing', name: '指数連動型投資', category: 'portfolio', description: '市場全体の動きに連動する商品に投資。個別株を選ぶ手間なし' },
  { id: 'risk_management', name: '損失管理', category: 'portfolio', description: '「最悪いくら失うか」を事前に決めて、許容範囲内に収める技術' },
  { id: 'rebalancing', name: '配分調整（リバランス）', category: 'portfolio', description: '値動きでずれた資産配分を、元の比率に戻す定期的な作業' },
  { id: 'leverage', name: '借入投資（レバレッジ）', category: 'portfolio', description: '借りたお金で投資額を増やすこと。利益も損失も拡大する諸刃の剣' },
];
