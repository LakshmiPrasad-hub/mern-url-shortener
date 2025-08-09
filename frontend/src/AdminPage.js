import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function AdminPage({ apiBase }) {
  const [token, setToken] = useState('');
  const [urls, setUrls] = useState([]);

  const fetchUrls = async () => {
    try {
      const res = await axios.get(`${apiBase}/api/urls`, { headers: { 'x-admin-token': token } });
      setUrls(res.data);
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to load URLs (check admin token)');
    }
  };

  useEffect(() => {
    if (token) fetchUrls();
  }, [token]);

  return (
    <div style={{ marginTop: 20 }}>
      <h2>Admin</h2>
      <p>Enter admin token to load all shortened URLs and visit counts.</p>
      <input value={token} onChange={e=>setToken(e.target.value)} style={{ width: '60%', padding: 8 }} placeholder="Admin token" />
      <button onClick={fetchUrls} style={{ marginLeft: 8 }}>Load</button>

      <table border="1" cellPadding="6" style={{ marginTop: 12, width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th>Short Code</th>
            <th>Short URL</th>
            <th>Original URL</th>
            <th>Visits</th>
            <th>Created At</th>
          </tr>
        </thead>
        <tbody>
          {urls.map(u => (
            <tr key={u._id}>
              <td>{u.short_code}</td>
              <td><a href={`${apiBase}/${u.short_code}`} target="_blank" rel="noreferrer">{`${apiBase}/${u.short_code}`}</a></td>
              <td style={{ maxWidth: 400, overflow: 'hidden', textOverflow: 'ellipsis' }}>{u.original_url}</td>
              <td>{u.visits || 0}</td>
              <td>{new Date(u.createdAt).toLocaleString()}</td>
            </tr>
          ))}
          {urls.length === 0 && (<tr><td colSpan="5" style={{ textAlign: 'center' }}>No data</td></tr>)}
        </tbody>
      </table>
    </div>
  );
}
