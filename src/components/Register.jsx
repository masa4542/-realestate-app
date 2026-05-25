import { useState } from 'react';
import { supabase } from '../supabase';

// 会員登録画面コンポーネント
function Register({ onSwitchToLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');

    // パスワード一致チェック
    if (password !== confirm) {
      setError('パスワードが一致しません');
      return;
    }
    if (password.length < 6) {
      setError('パスワードは6文字以上で入力してください');
      return;
    }

    setLoading(true);

    const { error } = await supabase.auth.signUp({ email, password });

    if (error) {
      setError('登録に失敗しました。もう一度お試しください');
    } else {
      // 確認メール送信後のメッセージ
      setMessage('確認メールを送信しました。メールのリンクをクリックして登録を完了してください。');
    }
    setLoading(false);
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-logo">🏢</div>
        <h1 className="auth-title">不動産管理システム</h1>
        <h2 className="auth-subtitle">会員登録</h2>

        <form onSubmit={handleRegister} className="auth-form">
          <div className="form-group">
            <label htmlFor="email">メールアドレス</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="example@email.com"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">パスワード（6文字以上）</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="パスワードを入力"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="confirm">パスワード（確認）</label>
            <input
              id="confirm"
              type="password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              placeholder="パスワードを再入力"
              required
            />
          </div>

          {/* エラーメッセージ */}
          {error && <p className="error-message">{error}</p>}
          {/* 成功メッセージ */}
          {message && <p className="success-message">{message}</p>}

          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? '登録中...' : '会員登録'}
          </button>
        </form>

        <p className="auth-switch">
          すでにアカウントをお持ちの方は
          <button className="link-btn" onClick={onSwitchToLogin}>
            ログイン
          </button>
        </p>
      </div>
    </div>
  );
}

export default Register;
