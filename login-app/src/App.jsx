import { useState } from 'react';

function App() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [mensagem, setMensagem] = useState('');

  const handleAcessar = () => {
    if (email === 'erick.oliveira@pucpr.br' && senha === '123456') {
      setMensagem('Acessado com sucesso!');
    } else {
      setMensagem('Usuário ou senha incorretos!');
    }
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>Login</h1>

      <div style={{ display: 'flex', flexDirection: 'column', width: '220px', gap: '6px' }}>
        <input
          type="text"
          placeholder="E-mail"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ padding: '4px', border: '1px solid #999' }}
        />
        <input
          type="password"
          placeholder="Senha"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
          style={{ padding: '4px', border: '1px solid #999' }}
        />
        <button
          onClick={handleAcessar}
          style={{ padding: '4px', width: '80px', border: '1px solid #999', cursor: 'pointer' }}
        >
          Acessar
        </button>
      </div>

      {mensagem && <p style={{ fontSize: '20px', marginTop: '16px' }}>{mensagem}</p>}
    </div>
  );
}

export default App;