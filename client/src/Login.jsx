import { useState, useEffect } from 'react';

function Login({ onSelectUser }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('http://localhost:3001/api/users')
      .then((res) => {
        if (!res.ok) {
          throw new Error('Failed to fetch users');
        }
        return res.json();
      })
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <div>Loading users...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className="login-container">
      <h2>Select User to Login</h2>
      <div className="user-list">
        {users.map((user) => (
          <div
            key={user.id}
            className="user-card"
            onClick={() => onSelectUser(user)}
          >
            <h3>{user.first_name} {user.last_name}</h3>
            <p>Company: {user.tenant_name}</p>
            <p className="email">{user.email}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Login;
