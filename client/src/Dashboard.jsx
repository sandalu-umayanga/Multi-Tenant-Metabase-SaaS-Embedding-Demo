import { useState, useEffect } from 'react';

function Dashboard({ user, onSwitchUser }) {
  const [iframeUrl, setIframeUrl] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    fetch('http://localhost:3001/api/metabase-auth', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ tenant_id: user.public_id }),
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error('Failed to fetch Metabase token');
        }
        return res.json();
      })
      .then((data) => {
        setIframeUrl(data.iframeUrl);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [user]);

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div className="header-info">
          <h2>Welcome back, {user.first_name}.</h2>
          <p>Viewing data for <strong>{user.tenant_name}</strong></p>
        </div>
        <button className="switch-user-btn" onClick={onSwitchUser}>
          Switch User
        </button>
      </header>

      <main className="dashboard-main">
        {loading && <div className="loading">Loading dashboard...</div>}
        {error && <div className="error">Error loading dashboard: {error}</div>}
        {iframeUrl && !loading && !error && (
          <iframe
            src={iframeUrl}
            frameBorder="0"
            width="100%"
            height="800"
            allowtransparency="true"
            title="Metabase Dashboard"
          />
        )}
      </main>
    </div>
  );
}

export default Dashboard;
