import { Link } from 'react-router-dom';
import './GoalCard.css';

/**
 * Card reutilizável para apresentar um objetivo.
 * Quando `to` é informado, o card se transforma em um link de navegação.
 */
export default function GoalCard({ iconClass, title, description, to }) {
  const content = (
    <article className="goal-card">
      <div className="goal-card__body">
        <div className="goal-card__icon" aria-hidden="true">
          <i className={iconClass} />
        </div>

        <h2 className="goal-card__title">{title}</h2>
        <p className="goal-card__description">{description}</p>
      </div>
    </article>
  );

  if (to) {
    return (
      <Link className="goal-card-link" to={to} aria-label={`${title}: ${description}`}>
        {content}
      </Link>
    );
  }

  return <div className="goal-card-wrapper">{content}</div>;
}
