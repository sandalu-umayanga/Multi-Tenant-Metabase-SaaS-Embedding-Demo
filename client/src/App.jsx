import { useState } from 'react';
import Login from './Login';
import Dashboard from './Dashboard';
import './App.css';

function App() {
  const [activeUser, setActiveUser] = useState(null);

  return (
    <div className="App">
      {!activeUser ? (
        <Login onSelectUser={setActiveUser} />
      ) : (
        <Dashboard user={activeUser} onSwitchUser={() => setActiveUser(null)} />
      )}
    </div>
  );
}

export default App;
