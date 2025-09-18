import React, { useEffect, useState } from 'react';
import UserCard from './UserCard';
import './App.css';

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Fetch users
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(res => {
        if (!res.ok) throw new Error('Network response was not ok');
        return res.json();
      })
      .then(data => { setUsers(data); setLoading(false); })
      .catch(err => { setError(err.message); setLoading(false); });
  }, []);

  return (
    <div className="app">
      <div className="container">
        <h1 className="title">User Profiles</h1>

        {loading && (
          <div className="spinner-wrap">
            <div className="spinner" aria-hidden="true"></div>
          </div>
        )}

        {error && <div className="error">Error: {error}</div>}

        {!loading && !error && (
          <div className="list">
            {users.map(user => <UserCard key={user.id} user={user} />)}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
