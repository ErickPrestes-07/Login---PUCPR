import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { auth, db } from '../firebase/config';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';

const Register = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [nome, setNome] = useState('');
  const [sobrenome, setSobrenome] = useState('');
  const [nascimento, setNascimento] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');

    try {
      // 1. Criar usuário no Firebase Authentication
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // 2. Gravar dados adicionais no Firestore
      await setDoc(doc(db, "usuarios", user.uid), {
        uid: user.uid,
        email: email,
        nome: nome,
        sobrenome: sobrenome,
        dataNascimento: nascimento,
        createdAt: new Date().toISOString()
      });

      // 3. Redirecionar para home ou login após sucesso
      navigate('/home');
    } catch (err) {
      console.error(err);
      setError('Erro ao cadastrar usuário. Verifique os dados ou se o e-mail já existe.');
    }
  };

  return (
    <div className="auth-container">
      <h1 className="form-title">Crie sua conta</h1>
      <p className="form-subtitle">Preencha os dados abaixo para começar</p>
      
      {error && <div className="error-message">{error}</div>}

      <form onSubmit={handleRegister}>
        <div className="form-group">
          <label htmlFor="nome">Nome</label>
          <input 
            type="text" 
            id="nome" 
            className="form-control" 
            value={nome} 
            onChange={(e) => setNome(e.target.value)} 
            required 
            placeholder="Seu primeiro nome"
          />
        </div>

        <div className="form-group">
          <label htmlFor="sobrenome">Sobrenome</label>
          <input 
            type="text" 
            id="sobrenome" 
            className="form-control" 
            value={sobrenome} 
            onChange={(e) => setSobrenome(e.target.value)} 
            required 
            placeholder="Seu sobrenome completo"
          />
        </div>

        <div className="form-group">
          <label htmlFor="nascimento">Data de Nascimento</label>
          <input 
            type="date" 
            id="nascimento" 
            className="form-control" 
            value={nascimento} 
            onChange={(e) => setNascimento(e.target.value)} 
            required 
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">E-mail</label>
          <input 
            type="email" 
            id="email" 
            className="form-control" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
            required 
            placeholder="email@exemplo.com"
          />
        </div>

        <div className="form-group">
          <label htmlFor="password">Senha</label>
          <input 
            type="password" 
            id="password" 
            className="form-control" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            required 
            placeholder="Mínimo 6 caracteres"
          />
        </div>

        <button type="submit" className="btn btn-primary">Cadastrar</button>
      </form>

      <Link to="/" className="btn-link">Já tem uma conta? Faça login</Link>
    </div>
  );
};

export default Register;
