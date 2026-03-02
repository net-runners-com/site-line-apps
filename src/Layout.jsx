import React from 'react';
import { Link, Outlet } from 'react-router-dom';
import './App.css';

export function Layout() {
  return (
    <div className="app">
      <header className="header">
        <div className="header-inner">
          <Link to="/" className="logo">LINE Apps</Link>
          <p className="tagline">LINE でつながる、便利なアプリ</p>
        </div>
      </header>

      <main className="main">
        <Outlet />
      </main>

      <footer className="footer">
        <p>LINE Apps — LINE でつながるアプリ紹介サイト</p>
      </footer>
    </div>
  );
}

export default Layout;
