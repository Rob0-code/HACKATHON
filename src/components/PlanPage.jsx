import { Link, useNavigate } from 'react-router-dom';
import FormField from './FormField.jsx';
import ProgressIndicator from './ProgressIndicator.jsx';
import './PlanPage.css';

/** Tela de coleta dos primeiros dados para o planejamento do futuro. */
export default function PlanPage() {
  const navigate = useNavigate();

  function handleSubmit(event) {
    event.preventDefault();
    navigate('/objetivo');
  }

  return (
    <main className="plan-page">
      <section className="plan-card" aria-labelledby="plan-title">
          <Link
            className="succession-card__back"
            to="/homepage"
            aria-label="Voltar para o planejamento"
          >
            <span aria-hidden="true">←</span>
          </Link>

        <h2 className="plan-card__section-title" id="plan-title">
          Planeje seu futuro
        </h2>

        <ProgressIndicator currentStep={1} totalSteps={3} variant="bar" />

        <h1 className="plan-card__heading">
          Para começar precisamos te conhecer melhor
        </h1>
        <p className="plan-card__description">
          Preencha os dados abaixo para realizar sua inscrição.
        </p>

        {/* Mantém a validação nativa do HTML que existia no formulário original. */}
        <form className="plan-form" id="formInscricao" onSubmit={handleSubmit}>
          <FormField
            id="idade"
            name="idade"
            label="Quantos anos você tem hoje?"
            type="number"
            placeholder="Ex: 35"
            min={10}
            max={100}
            step={1}
            required
          />

          <FormField
            id="tempoContribuicao"
            name="tempoContribuicao"
            label="Há quanto tempo você contribui?"
            type="number"
            placeholder="Ex: 10"
            min={0}
            step={1}
            required
          />

          <FormField
            id="valorFuturo"
            name="valorFuturo"
            label="Quanto gostaria de receber por mês no futuro?"
            type="number"
            placeholder="Ex: 5000"
            min={1}
            required
          />

          <button className="plan-form__submit" type="submit">
            Continuar
          </button>
        </form>
      </section>
    </main>
  );
}
