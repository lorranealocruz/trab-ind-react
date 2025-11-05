import { useState } from 'react';
import Login from './Pages/Login';
import Home from './Pages/Home';


function Homes({ user, onLogout }) {
  return (
    <div style={{ padding: '20px' }}>
      <h1>Bem-vindo, {'querido(a)'}!</h1>
      <button onClick={onLogout}>Sair</button>
    </div>
  );
}

function App() {
  const [currentScreen, setCurrentScreen] = useState('login');
  const [user, setUser] = useState(null);

  const handleLogin = (userData) => {
    setUser(userData);
    setCurrentScreen('home');
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentScreen('login');
  };

const { pathname } = window.location;
  return (
    <div className="App">
      {pathname === '/' && <Login />}
      {pathname === '/home' && <Home/>}
      
    </div>
  );
}

export default App;