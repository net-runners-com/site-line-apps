import React from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { getAppById } from '../data/apps';

export function AppDetailPage() {
  const { appId } = useParams();
  const app = getAppById(appId);

  if (!app) {
    return <Navigate to="/" replace />;
  }

  return (
    <article className="app-detail">
      <Link to="/" className="app-detail-back">← 一覧にもどる</Link>

      <div className="app-detail-header">
        <h1 className="app-detail-title">{app.name}</h1>
        {app.nameEn && <span className="app-detail-title-en">{app.nameEn}</span>}
      </div>

      <p className="app-detail-desc">{app.description}</p>

      {app.features.length > 0 && (
        <div className="app-detail-features">
          <h2 className="section-title">機能</h2>
          <ul className="card-features">
            {app.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="app-detail-body">
        {app.detailParagraphs.map((p, i) => (
          <p
            key={i}
            dangerouslySetInnerHTML={{
              __html: p
                .replace(/`([^`]+)`/g, '<code>$1</code>')
                .replace(/\/(regist|help)\b/g, '<code>/$1</code>'),
            }}
          />
        ))}
      </div>

      {app.appUrl && (
        <a
          href={app.appUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="app-detail-cta"
        >
          {app.appUrlLabel}
        </a>
      )}
    </article>
  );
}

export default AppDetailPage;
