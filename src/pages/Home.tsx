// src/pages/HomePage.tsx
import React from 'react';
import Header from '../components/Header';
import NotificationList from '../components/NotificationList';

const HomePage: React.FC = () => {
  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundColor: '#f5f5f5',
      }}
    >
      <Header />
      <main
        style={{
          maxWidth: 600, // 最大幅を固定
          margin: '40px auto', // 上下マージン＋中央寄せ
          padding: 20,
          backgroundColor: '#fff',
          borderRadius: 8,
          boxShadow: '0 0 10px rgba(0,0,0,0.1)',
          width: '90%', // 画面が狭い場合も左右余白確保
          boxSizing: 'border-box',
        }}
      >
        <h2 style={{ marginBottom: 20 }}>新着通知一覧</h2>
        <NotificationList />
      </main>
    </div>
  );
};

export default HomePage;
