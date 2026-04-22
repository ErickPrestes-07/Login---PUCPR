# Projeto Login - PUC-WEB

Este é um projeto desenvolvido para a disciplina de PUC-WEB, focado em implementar um sistema de autenticação completo utilizando **React** e **Firebase**.

## 🌐 Link de Acesso
O projeto está publicado e pode ser acessado em:
**[https://login-puc-web.web.app](https://login-puc-web.web.app)**

## ☁️ Hospedagem
A aplicação está hospedada no **Firebase Hosting**, garantindo rapidez na entrega de arquivos estáticos e integração nativa com os serviços de autenticação e banco de dados do Google Cloud.


## 🚀 O que este projeto faz?

O objetivo principal foi criar uma experiência de usuário fluida e segura, permitindo que novos usuários se cadastrem e acessem uma área restrita.

### Funcionalidades:
- **Autenticação:** Login e cadastro via e-mail/senha usando Firebase Auth.
- **Banco de Dados:** Armazenamento de dados adicionais do usuário (nome, sobrenome, nascimento) no Firestore.
- **Interface Moderna:** Design responsivo com efeitos de vidro (glassmorphism) e animações suaves.
- **Proteção de Rotas:** Apenas usuários logados conseguem acessar a página Home.

## 🛠️ Tecnologias Utilizadas

- **Vite + React** (Fast refresh e performance)
- **Firebase** (Auth & Firestore)
- **React Router Dom** (Navegação)
- **Vanilla CSS** (Estilização personalizada sem frameworks pesados)

## 📦 Como rodar o projeto localmente

1. Clone o repositório
2. Instale as dependências:
   ```bash
   npm install
   ```
3. Crie um arquivo `.env` na raiz (ou configure diretamente no `src/firebase/config.js`) com suas credenciais do Firebase.
4. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```

## 📂 Estrutura do Projeto

- `src/firebase/`: Configurações e inicialização do Firebase.
- `src/pages/`: Componentes de página (Login, Register, Home).
- `src/routes/`: Configuração de rotas e proteção de acesso.
- `src/index.css`: Estilos globais e sistema de design.

---
Projeto desenvolvido como parte dos estudos de desenvolvimento web na PUCPR.
