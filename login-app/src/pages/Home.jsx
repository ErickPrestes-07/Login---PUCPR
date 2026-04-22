import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth, db } from '../firebase/config';
import { doc, getDoc } from 'firebase/firestore';
import { onAuthStateChanged, signOut } from 'firebase/auth';

const Home = () => {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        try {
          const docRef = doc(db, "usuarios", user.uid);
          const docSnap = await getDoc(docRef);

          if (docSnap.exists()) {
            setUserData(docSnap.data());
          } else {
            console.log("No such document!");
          }
        } catch (err) {
          console.error("Error fetching user data:", err);
        } finally {
          setLoading(false);
        }
      } else {
        // Se não estiver logado, volta para o login
        navigate('/');
      }
    });

    return () => unsubscribe();
  }, [navigate]);

  const handleLogout = async () => {
    await signOut(auth);
    navigate('/');
  };

  if (loading) {
    return <div className="auth-container" style={{textAlign: 'center'}}>Carregando...</div>;
  }

  return (
    <div className="auth-container user-card">
      <div className="user-avatar">
        {userData?.nome?.charAt(0).toUpperCase()}
      </div>
      <h1 className="form-title">Página Principal</h1>
      <p className="form-subtitle">Bem-vindo(a) de volta!</p>

      <div className="user-info-item">
        <p className="user-info-label">Nome Completo</p>
        <p className="user-info-value">{userData?.nome} {userData?.sobrenome}</p>
      </div>

      <div className="user-info-item">
        <p className="user-info-label">Data de Nascimento</p>
        <p className="user-info-value">
          {userData?.dataNascimento ? (
            (() => {
              const [year, month, day] = userData.dataNascimento.split('-');
              return `${day}/${month}/${year}`;
            })()
          ) : 'Não informada'}
        </p>
      </div>

      <div className="user-info-item">
        <p className="user-info-label">E-mail</p>
        <p className="user-info-value">{userData?.email}</p>
      </div>

      <button onClick={handleLogout} className="btn" style={{marginTop: '2rem', background: 'rgba(239, 68, 68, 0.1)', color: '#fca5a5', border: '1px solid rgba(239, 68, 68, 0.2)'}}>
        Sair da conta
      </button>
    </div>
  );
};

export default Home;
