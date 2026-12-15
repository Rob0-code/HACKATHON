import { Link } from 'react-router-dom';
import './PlanPage.css';
import './Objetivo.css';
import ProgressIndicator from './ProgressIndicator.jsx';
import ToggleButton from './objetivos/ToggleButton.jsx';

export default function Objetivo() {
    return (
        <main className="plan-page">
            <section className="plan-card objetivo-card" aria-labelledby="objetivo-title">
                <header className="objetivo-card__header">
          <Link
            className="succession-card__back"
            to="/homepage"
            aria-label="Voltar para o planejamento"
          >
            <span aria-hidden="true">←</span>
          </Link>
                    <p className="objetivo-card__brand">Yoka Seguros</p>
                </header>

                <ProgressIndicator currentStep={2} totalSteps={3} />

                <h1 className="plan-card__heading" id="objetivo-title">
                    Qual é o seu objetivo?
                </h1>

                <ToggleButton
                    item1="Rendimento Anual"
                    item2="Valor Total"
                />

                <div className="objetivo-field">
                    <label htmlFor="rendimento-anual">
                        Quanto você espera que seu dinheiro renda por ano?
                    </label>
                    <div className="objetivo-field__input-wrap">
                        <input
                            id="rendimento-anual"
                            name="rendimentoAnual"
                            type="number"
                            min="0"
                            step="any"
                            placeholder="Ex.: 10"
                            aria-describedby="rendimento-ajuda"
                        />
                        <span aria-hidden="true">%</span>
                    </div>
                    <p className="objetivo-field__help" id="rendimento-ajuda">
                        Informe o percentual anual desejado. Por exemplo, 10 representa 10% ao ano.
                    </p>
                </div>

                <button className="objetivo-button" type="button">
                    Continuar
                </button>

            </section>
        </main>
    );
}