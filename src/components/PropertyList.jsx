import { supabase } from '../supabase';

// ダミーの物件データ
const DUMMY_PROPERTIES = [
  { id: 1, name: 'グランドハイツ渋谷', area: '東京都渋谷区', rent: 180000, type: '2LDK', status: '入居中' },
  { id: 2, name: 'サンシャインマンション新宿', area: '東京都新宿区', rent: 150000, type: '1LDK', status: '空室' },
  { id: 3, name: 'リバーサイド豊洲', area: '東京都江東区', rent: 220000, type: '3LDK', status: '入居中' },
  { id: 4, name: 'コーポ武蔵小杉', area: '神奈川県川崎市', rent: 95000, type: '1K', status: '空室' },
  { id: 5, name: 'パークビュー横浜', area: '神奈川県横浜市', rent: 130000, type: '2LDK', status: '入居中' },
  { id: 6, name: 'メゾン大阪梅田', area: '大阪府大阪市', rent: 110000, type: '1LDK', status: 'メンテナンス中' },
];

// 入居ステータスに対応するバッジクラスを返す
function getStatusClass(status) {
  if (status === '入居中') return 'badge badge-occupied';
  if (status === '空室') return 'badge badge-vacant';
  return 'badge badge-maintenance';
}

// 物件一覧画面コンポーネント
function PropertyList({ session }) {
  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  return (
    <div className="app-container">
      {/* ヘッダー */}
      <header className="app-header">
        <div className="header-left">
          <span className="header-logo">🏢</span>
          <h1 className="header-title">不動産管理システム</h1>
        </div>
        <div className="header-right">
          <span className="header-email">{session.user.email}</span>
          <button className="btn-logout" onClick={handleLogout}>
            ログアウト
          </button>
        </div>
      </header>

      {/* メインコンテンツ */}
      <main className="main-content">
        <div className="page-header">
          <h2 className="page-title">物件一覧</h2>
          <p className="page-subtitle">登録物件数：{DUMMY_PROPERTIES.length} 件</p>
        </div>

        {/* 物件カード一覧 */}
        <div className="property-grid">
          {DUMMY_PROPERTIES.map((property) => (
            <div key={property.id} className="property-card">
              <div className="property-card-header">
                <span className="property-icon">🏠</span>
                <span className={getStatusClass(property.status)}>{property.status}</span>
              </div>
              <h3 className="property-name">{property.name}</h3>
              <div className="property-info">
                <div className="property-info-row">
                  <span className="info-label">📍 エリア</span>
                  <span className="info-value">{property.area}</span>
                </div>
                <div className="property-info-row">
                  <span className="info-label">🏷️ タイプ</span>
                  <span className="info-value">{property.type}</span>
                </div>
                <div className="property-info-row">
                  <span className="info-label">💴 家賃</span>
                  <span className="info-value rent">
                    {property.rent.toLocaleString()} 円 / 月
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default PropertyList;
