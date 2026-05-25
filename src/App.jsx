import { useState, useEffect } from 'react';
import { supabase } from './supabase';
import Login from './components/Login';
import Register from './components/Register';
import PropertyList from './components/PropertyList';
import './App.css';

function App() {
  // 認証セッション（null = 未ログイン）
  const [session, setSession] = useState(null);
  // 初期セッション確認中フラグ
  const [loading, setLoading] = useState(true);
  // 認証画面の表示切り替え（'login' | 'register'）
  const [authView, setAuthView] = useState('login');

  useEffect(() => {
    // 既存セッションを確認
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setLoading(false);
    });

    // 認証状態の変化（ログイン・ログアウト）を監視
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    // クリーンアップ：コンポーネントアンマウント時に購読を解除
    return () => subscription.unsubscribe();
  }, []);

  // セッション確認中はローディング表示
  if (loading) {
    return (
      <div className="loading-screen">
        <div className="loading-spinner"></div>
        <p>読み込み中...</p>
      </div>
    );
  }

  // 未ログインの場合はログイン画面 or 会員登録画面を表示
  if (!session) {
    return authView === 'login'
      ? <Login onSwitchToRegister={() => setAuthView('register')} />
      : <Register onSwitchToLogin={() => setAuthView('login')} />;
  }

  // ログイン済みの場合は物件一覧画面を表示
  return <PropertyList session={session} />;
}

export default App;
