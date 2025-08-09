import React, { useState } from 'react';
import axios from 'axios';
import AdminPage from './AdminPage';

const API = process.env.REACT_APP_API_URL || 'http://localhost:5000';

function App() {
  const [originalUrl, setOriginalUrl] = useState('');
  const [shortUrl, setShortUrl] = useState('');
  const [showAdmin, setShowAdmin] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(`${API}/api/shorten`, { original_url: originalUrl });
      setShortUrl(res.data.shortUrl);
    } catch (err) {
      alert(err.response?.data?.error || 'Error creating short URL');
    }
  };

  return (
    <div style={{ maxWidth: 700, margin: '40px auto', fontFamily: 'Arial, sans-serif' }}>
      <h1>URL Shortener (MERN)</h1>
      <form onSubmit={handleSubmit} style={{ marginBottom: 20 }}>
        <input
          type="url"
          placeholder="https://example.com/very/long/url"
          value={originalUrl}
          onChange={e => setOriginalUrl(e.target.value)}
          required
          style={{ width: '80%', padding: '8px' }}
        />
        <button style={{ padding: '8px 12px', marginLeft: 8 }} type="submit">Shorten</button>
      </form>

      {shortUrl && (
        <p>Short URL: <a href={shortUrl} target="_blank" rel="noreferrer">{shortUrl}</a></p>
      )}

      <hr />

      <button onClick={() => setShowAdmin(!showAdmin)} style={{ marginTop: 10 }}>
        {showAdmin ? 'Hide' : 'Show'} Admin Page
      </button>

      {showAdmin && <AdminPage apiBase={API} />}
    </div>
  );
}

export default App;
