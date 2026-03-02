export const SHIFT_APP_URL = 'https://line-shift.vercel.app/';

export const apps = [
  {
    id: 'shift',
    name: 'シフト管理',
    nameEn: 'Shift Manager',
    description: 'LINE のグループでシフトを共有・管理できる LIFF アプリ。カレンダーで登録・一覧表示し、CSV・JSON・Google スプレッドシートに出力できます。ボットに /help や /regist と送るとアプリへのリンクが届きます。',
    features: ['グループ対応', 'カレンダー表示', 'CSV/JSON/スプレッドシート出力', 'LINE ボット連携'],
    appUrl: SHIFT_APP_URL,
    appUrlLabel: 'アプリを開く',
    detailParagraphs: [
      'LINE のトークでボットに /regist や /help と送ると、シフト管理アプリを開くリンクやボタンが返ってきます。グループで使うと、そのグループ用のシフトとして共有できます。',
      'カレンダーで日付を選んで登録・削除でき、一覧は CSV・JSON・Google スプレッドシートで出力可能。管理者とメンバーの区別もできます。',
    ],
  },
  {
    id: 'coming',
    name: '準備中',
    nameEn: 'Coming Soon',
    description: 'ほかの LINE アプリも順次ご紹介します。',
    features: [],
    appUrl: null,
    appUrlLabel: null,
    detailParagraphs: ['ほかの LINE アプリも順次ご紹介します。お楽しみに。'],
  },
];

export function getAppById(id) {
  return apps.find((app) => app.id === id) ?? null;
}
