import React from 'react';
import './App.css';

const SHIFT_APP_URL = 'https://line-shift.vercel.app/';

const apps = [
  {
    id: 'shift',
    name: 'シフト管理',
    nameEn: 'Shift Manager',
    description: 'LINE のグループでシフトを共有・管理できる LIFF アプリ。カレンダーで登録・一覧表示し、CSV・JSON・Google スプレッドシートに出力できます。ボットに /help や /regist と送るとアプリへのリンクが届きます。',
    features: ['グループ対応', 'カレンダー表示', 'CSV/JSON/スプレッドシート出力', 'LINE ボット連携'],
    appUrl: SHIFT_APP_URL,
    appUrlLabel: 'アプリを開く',
  },
  {
    id: 'coming',
    name: '準備中',
    nameEn: 'Coming Soon',
    description: 'ほかの LINE アプリも順次ご紹介します。',
    features: [],
    appUrl: null,
    appUrlLabel: null,
  },
];

export function App() {
  return (
    <div className="app">
      <header className="header">
        <div className="header-inner">
          <h1 className="logo">LINE Apps</h1>
          <p className="tagline">LINE でつながる、便利なアプリ</p>
        </div>
      </header>

      <main className="main">
        <section className="hero">
          <h2 className="hero-title">LINE で使えるアプリを紹介</h2>
          <p className="hero-desc">
            友だちやグループで使える LIFF アプリやボット連携アプリをまとめています。
          </p>
        </section>

        <section className="apps" aria-label="紹介アプリ一覧">
          <h2 className="section-title">紹介アプリ</h2>
          <div className="app-cards">
            {apps.map((app) => (
              <article key={app.id} className={`card ${app.id === 'coming' ? 'card--muted' : ''}`}>
                <div className="card-header">
                  <h3 className="card-title">{app.name}</h3>
                  {app.nameEn && <span className="card-title-en">{app.nameEn}</span>}
                </div>
                <p className="card-desc">{app.description}</p>
                {app.features.length > 0 && (
                  <ul className="card-features">
                    {app.features.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                )}
                {app.appUrl && (
                  <a
                    href={app.appUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="card-cta"
                  >
                    {app.appUrlLabel}
                  </a>
                )}
              </article>
            ))}
          </div>
        </section>

        <section className="shift-detail">
          <h2 className="section-title">シフト管理アプリについて</h2>
          <div className="shift-detail-inner">
            <p>
              LINE のトークでボットに <code>/regist</code> や <code>/help</code> と送ると、シフト管理アプリを開くリンクやボタンが返ってきます。グループで使うと、そのグループ用のシフトとして共有できます。
            </p>
            <p>
              カレンダーで日付を選んで登録・削除でき、一覧は CSV・JSON・Google スプレッドシートで出力可能。管理者とメンバーの区別もできます。
            </p>
            <a href={SHIFT_APP_URL} target="_blank" rel="noopener noreferrer" className="shift-cta">
              シフト管理を開く
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>LINE Apps — LINE でつながるアプリ紹介サイト</p>
      </footer>
    </div>
  );
}

export default App;
