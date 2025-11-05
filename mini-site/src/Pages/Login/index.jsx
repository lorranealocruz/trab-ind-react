import { useState } from "react";

const Login = ({onLogin}) => {

  const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
  
    const handleSubmit = (e) => {
      e.preventDefault();
      onLogin({ email, password });
    };
  
    return (
      <div style={{ 
        minHeight: '100vh', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #f01ca9ff 0%, #420c78ff 100%)'
      }}>
        <div style={{
          background: 'white',
          padding: '40px',
          borderRadius: '16px',
          boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)',
          width: '100%',
          maxWidth: '400px'
        }}>
          <h1>Lolly COSMÉTICOS</h1>
          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '16px' }}>
              <label>Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Digite seu email"
                style={{
                  width: '100%',
                  padding: '12px',
                  border: '2px solid #e1e5e9',
                  borderRadius: '8px'
                }}
              />
            </div>
            <div style={{ marginBottom: '16px' }}>
              <label>Senha</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Digite sua senha"
                style={{
                  width: '100%',
                  padding: '12px',
                  border: '2px solid #e1e5e9',
                  borderRadius: '8px'
                }}
              />
            </div>
            <a href="/home"
              style={{
                width: '100%',
                padding: '12px',
                background: '#f01ca9ff',
                color: 'white',
                border: 'none',
                borderRadius: '8px'
              }}
            >
              Entrar
            </a>
          </form>
        </div>
      </div>
    );
} 

export default Login;