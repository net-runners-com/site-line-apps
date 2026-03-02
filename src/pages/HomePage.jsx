import React from 'react';
import { Link } from 'react-router-dom';
import { apps } from '../data/apps';

export function HomePage() {
  return (
    <>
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
              <Link to={`/apps/${app.id}`} className="card-cta">
                くわしく見る
              </Link>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

export default HomePage;
