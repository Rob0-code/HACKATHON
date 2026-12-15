import { Link } from 'react-router-dom';
import arvoreImage from '../assenst/Arvore.png';
import './Successionpage.css';

/** Página de sucesso exibida após o envio do formulário de planejamento. */
export default function Successionpage() {
  return (
    <main className="succession-page">
      <section className="succession-card" aria-labelledby="succession-title">
        <header className="succession-card__header">
          <Link
            className="succession-card__back"
            to="/homepage"
            aria-label="Voltar para o planejamento"
          >
            <span aria-hidden="true">←</span>
          </Link>

          <h1 id="succession-title">Sucessão</h1>

          {/* Mantém o título centralizado mesmo com o botão de voltar. */}
          <span className="succession-card__header-spacer" aria-hidden="true" />
        </header>

        <div className="succession-card__content">
          <img
            className="succession-card__image"
            src={arvoreImage}
            alt="Árvore simbolizando o legado e a segurança da família"
          />

          <h2 className="succession-card__heading">
            Deixe segurança para sua família
          </h2>

          <p className="succession-card__description">
            Com a Yoke, seu dinheiro pode virar uma herança para quem você ama,
            e você ainda tem liberdade para usar se precisar.
          </p>
        </div>

        <Link className="succession-card__button" to="/recomendacoes">
          Ver Recomendações
        </Link>
      </section>
    </main>
  );
}
