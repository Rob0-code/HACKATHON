
import { Link } from 'react-router-dom';
import './Cadastro.css';

export default function Cadastro() {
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

          <h1>Cadastro</h1>

          <span className="succession-card__header-spacer" />
        </header>

        <div className="succession-card__content">
          <h2 className="succession-card__heading">
            Crie sua conta
          </h2>

          <p className="succession-card__description">
            Preencha seus dados para continuar.
          </p>

          <form className="cadastro-form">

            <label>Nome completo</label>
            <input type="text" placeholder="Digite seu nome" required />

            <label>CPF</label>
            <input type="text" placeholder="Digite seu CPF" required />

            <label>E-mail</label>
            <input type="email" placeholder="Digite seu e-mail" required />

            <label>Telefone</label>
            <input type="tel" placeholder="(00) 00000-0000" required/>

            <label>Data de Nascimento</label>
            <input type="date" required/>

            <label>Nome Completo da Mãe ou Pai</label>
            <input type="text" placeholder="Digite seu responsável" required />

            <label>User</label>
            <input type="text" placeholder="Digite seu nome de usuário" required />

            <label>Senha</label>
            <input type="password" placeholder="Confirme sua senha" required />

            <button
              className="succession-card__button"
              type="submit"
            >
              Cadastrar
            </button>
            <a href="/login"><b>Já tenho uma conta</b></a>
          </form>
        </div>

      </section>
    </main>
  );
}
