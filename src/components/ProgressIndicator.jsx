import './ProgressIndicator.css';

/**
 * Indicador de progresso compartilhado pelas telas.
 * `variant="steps"` mostra pontos; `variant="bar"` mostra uma barra.
 */
export default function ProgressIndicator({
  currentStep = 1,
  totalSteps = 3,
  variant = 'steps',
}) {
  const progress = Math.min(100, Math.max(0, (currentStep / totalSteps) * 100));

  if (variant === 'bar') {
    return (
      <div className="progress-bar-indicator" aria-label={`Etapa ${currentStep} de ${totalSteps}`}>
        <div className="progress-bar-indicator__info">
          <p>Etapa {currentStep} de {totalSteps}</p>
        </div>
        <div
          className="progress-bar-indicator__track"
          role="progressbar"
          aria-valuenow={currentStep}
          aria-valuemin={1}
          aria-valuemax={totalSteps}
        >
          <div
            className="progress-bar-indicator__fill"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="progress-steps" aria-label={`Passo ${currentStep} de ${totalSteps}`}>
      <div className="progress-steps__items" aria-hidden="true">
        {Array.from({ length: totalSteps }, (_, index) => (
          <span
            className={`progress-steps__step${index + 1 === currentStep ? ' is-active' : ''}${index + 1 < currentStep ? ' is-complete' : ''}`}
            key={index + 1}
          />
        ))}
      </div>
      <p>Passo {currentStep} de {totalSteps}</p>
    </div>
  );
}
