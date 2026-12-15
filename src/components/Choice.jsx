
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Choice.css';

export default function Choice() {
  const [menuAberto, setMenuAberto] = useState(false);

  const navigate = useNavigate();

  return (
    <main className="succession-page">
      <section className="succession-card">

        <header className="succession-card__header">
          <Link
            className="succession-card__back"
            to="/succession"
            aria-label="Voltar para sucessão"
          >
            ←
          </Link>

          <div className="choice-title-container">
            <h1>Resultados para você</h1>

            <div className="choice-menu-container">
              <button
                className="choice-menu-button"
                type="button"
                onClick={() => setMenuAberto(!menuAberto)}
                aria-label="Abrir opções"
                aria-expanded={menuAberto}
              >
                ⋮
              </button>

              {menuAberto && (
                <div className="choice-dropdown">
                  <button
                    type="button"
                    onClick={() => setMenuAberto(false)}
                  >
                    Ver detalhes
                  </button>

                  <button
                    type="button"
                    onClick={() => setMenuAberto(false)}
                  >
                    Ajuda
                  </button>

                  <button
                    type="button"
                    onClick={() => setMenuAberto(false)}
                  >
                    Fechar menu
                  </button>
                </div>
              )}
            </div>
          </div>

          <span className="succession-card__header-spacer" />
        </header>

        <div className="choice-intro">
          Sua simulação para <b>35 anos</b>, contribuindo
          <br />
          <b>R$ 150/mês</b> para se aposentar.
        </div>

        {/* CONTAINERS DOS PLANOS */}
        <div className="choice-containers">

          {/* PRIMEIRO PLANO */}
          <div className="choice-container">

            <span className="choice-badge">
              MAIS POPULAR
            </span>

            <h2>Plano Futuro Tranquilo</h2>

            <p className="choice-description">
              Acumule mais com flexibilidade e
              segurança para o seu futuro.
            </p>

            <div className="choice-info">

              <div className="choice-info-item">
                <div className="choice-icon">
                  <i className="bi bi-cash-stack"></i>
                </div>

                <div>
                  <span>Contribuição Mensal</span>
                  <strong>R$ 150,00</strong>
                </div>
              </div>

              <div className="choice-info-item">
                <div className="choice-icon">
                  <i className="bi bi-wallet2"></i>
                </div>

                <div>
                  <span>Valor ao se aposentar</span>
                  <strong>R$ 250.000,00</strong>
                </div>
              </div>

            </div>

            <button
              className="choice-details-button"
              type="button"
            >
              Ver Detalhes
            </button>

          </div>

          {/* SEGUNDO PLANO */}
          <div className="choice-container">

            <span className="choice-badge choice-badge--green">
              MELHOR CUSTO-BENEFÍCIO
            </span>

            <h2>Plano Renda Garantida</h2>

            <p className="choice-description">
              Garanta uma renda mensal vitalícia ao
              se aposentar.
            </p>

            <div className="choice-info">

              <div className="choice-info-item">
                <div className="choice-icon">
                  <i className="bi bi-cash-stack"></i>
                </div>

                <div>
                  <span>Contribuição Mensal</span>
                  <strong>R$ 200,00</strong>
                </div>
              </div>

              <div className="choice-info-item">
                <div className="choice-icon">
                  <i className="bi bi-wallet2"></i>
                </div>

                <div>
                  <span>Valor ao se aposentar</span>
                  <strong>R$ 300.000,00</strong>
                </div>
              </div>

            </div>

            <button
              className="choice-details-button"
              type="button"
            >
              Ver Detalhes
            </button>

          </div>

        </div>

        {/* BOTÃO DE CONTRATAÇÃO */}
        <button
          className="choice-contract-button"
          type="button"
          onClick={() => navigate('/cadastro')}
        >
          Quero contratar
        </button>

      </section>
    </main>
  );
}
