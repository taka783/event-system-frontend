// src/components/Header.tsx
import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Header: React.FC = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
    setMenuOpen(false);
  };

  const handleNavigateHome = () => {
    navigate('/home');
    setMenuOpen(false);
  };

  const handleNavhandleNavigateAdminUser = () => {
    navigate('/adminUser');
    setMenuOpen(false);
  };

  const handleNavigateEvent = () => {
    navigate('/event');
    setMenuOpen(false);
  };

  const handleNavigateVisitor = () => {
    navigate('/visitor');
    setMenuOpen(false);
  };

  const handleNavigateDashboard = () => {
    navigate('/dashboard');
    setMenuOpen(false);
  };

  return (
    <header
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '20px 40px',
        backgroundColor: '#007bff',
        color: '#fff',
        position: 'relative',
      }}
    >
      <h1>イベント管理(仮)画面</h1>
      {user && (
        <div style={{ position: 'relative' }}>
          {/* ハンバーガーメニューアイコン */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            style={{
              background: 'none',
              border: 'none',
              color: '#fff',
              fontSize: 24,
              cursor: 'pointer',
            }}
          >
            ☰
          </button>

          {/* ドロップダウンメニュー */}
          {menuOpen && (
            <ul
              style={{
                position: 'absolute',
                right: 0,
                top: '40px',
                backgroundColor: '#fff',
                color: '#007bff',
                listStyle: 'none',
                padding: 0,
                margin: 0,
                borderRadius: 4,
                boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
                minWidth: 120,
                zIndex: 100,
              }}
            >
              <li>
                <button
                  onClick={handleNavigateHome}
                  style={{
                    width: '100%',
                    padding: '10px',
                    border: 'none',
                    background: 'none',
                    textAlign: 'left',
                    cursor: 'pointer',
                  }}
                >
                  ホーム
                </button>
              </li>
              <li>
                <button
                  onClick={handleNavigateDashboard}
                  style={{
                    width: '100%',
                    padding: '10px',
                    border: 'none',
                    background: 'none',
                    textAlign: 'left',
                    cursor: 'pointer',
                  }}
                >
                  ダッシュボード
                </button>
              </li>
              <li>
                <button
                  onClick={handleNavhandleNavigateAdminUser}
                  style={{
                    width: '100%',
                    padding: '10px',
                    border: 'none',
                    background: 'none',
                    textAlign: 'left',
                    cursor: 'pointer',
                  }}
                >
                  管理者一覧
                </button>
              </li>
              <li>
                <button
                  onClick={handleNavigateEvent}
                  style={{
                    width: '100%',
                    padding: '10px',
                    border: 'none',
                    background: 'none',
                    textAlign: 'left',
                    cursor: 'pointer',
                  }}
                >
                  イベント一覧
                </button>
              </li>
              <li>
                <button
                  onClick={handleNavigateVisitor}
                  style={{
                    width: '100%',
                    padding: '10px',
                    border: 'none',
                    background: 'none',
                    textAlign: 'left',
                    cursor: 'pointer',
                  }}
                >
                  来場者一覧
                </button>
              </li>
              <li>
                <button
                  onClick={handleLogout}
                  style={{
                    width: '100%',
                    padding: '10px',
                    border: 'none',
                    background: 'none',
                    textAlign: 'left',
                    cursor: 'pointer',
                  }}
                >
                  ログアウト
                </button>
              </li>
            </ul>
          )}
        </div>
      )}
    </header>
  );
};

export default Header;
