export const site = {
  name: '全日本空手道松濤館野口会 同仁会',
  shortName: '同仁会',
  contactEmail: 'kato665@yahoo.co.jp',
  tagline: '空手に先手なし。',
  subTagline: '何歳からでも、始められる。',
  heroImage: '/images/dojo-group-activity.webp', // 同仁会の実際の活動・集合写真
  venue: '川崎市高津スポーツセンター',
  address: '神奈川県川崎市高津区二子3-15-1',
  schedule: [
    { day: '火曜日', time: '18:30〜21:30' },
    { day: '金曜日', time: '18:30〜21:30' },
    { day: '日曜日', time: '12:45〜15:10' },
  ],
};

// 写真を追加するときは public/images/ に画像を置き、ここでファイル名を指定してください。
// 子ども・未成年者が写る写真は、公開前に必ず保護者の掲載許可を確認してください。
export const gallery = [
  { title: '同仁会の活動・集合写真', src: '/images/dojo-group-activity.webp', note: '実際に提供された活動写真' },
  { title: '基本の稽古', src: '', note: '基本動作の写真を配置' },
  { title: '形の稽古', src: '', note: '形の稽古写真を配置' },
  { title: '子どもたちの稽古', src: '', note: '保護者の許可を得た写真を配置' },
  { title: '大人・シニアの稽古', src: '', note: '幅広い年代の稽古写真を配置' },
  { title: '親子での稽古', src: '', note: '親子稽古の写真を配置' },
];
