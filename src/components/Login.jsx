
import { Link } from 'react-router-dom';
import './Cadastro.css';

export default function Login() {
  return (
    <main className="succession-page">
      <section className="succession-card">

        <header className="succession-card__header">
          <Link
            className="succession-card__back"
            to="/succession"
          >
            ←
          </Link>

          <h1>Login</h1>

          <span className="succession-card__header-spacer" />
        </header>

        <div className="succession-card__content">
          <h2 className="succession-card__heading">
            Entre na sua conta
          </h2>

          <p className="succession-card__description">
            Preencha seus dados para continuar.
          </p>

          <form className="cadastro-form">

            <label>Nome completo</label>
            <input type="text" placeholder="Digite seu nome" required />

            <label>CPF</label>
            <input type="text" placeholder="Digite seu CPF" required />

            <label>Nome de Usuario</label>
            <input type="text" placeholder="Digite seu nome de usuário" required />

            <label>Senha</label>
            <input type="password" placeholder="Confirme sua senha" required />

            <button
              className="succession-card__button"
              type="submit"
            >
              Entrar
            </button>
            <a href="/cadastro"><b>Não tenho uma conta</b></a>
          </form>
        </div>

      </section>
    </main>
  );
}
