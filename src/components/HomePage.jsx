import GoalCard from './GoalCard.jsx';
import ProgressIndicator from './ProgressIndicator.jsx';
import './HomePage.css';

const goals = [
  {
    iconClass: 'bi bi-shield-check',
    title: 'Meu Futuro Tranquilo',
    description: 'Para garantir sua aposentadoria.',
    to: '/planeje',
  },
  {
    iconClass: 'fa-solid fa-arrow-trend-up',
    title: 'Meu Dinheiro Crescendo',
    description: 'Para fazer seu dinheiro render mais.',
    to: '/objetivo',
  },
  {
    iconClass: 'bi bi-heart',
    title: 'Herança para Quem Você Ama',
    description: 'Para proteger o futuro da sua família.',
    to: '/succession',
  },
];

/** Tela inicial que apresenta as opções de objetivo do usuário. */
export default function HomePage() {
  return (
    <main className="home-page">
      <div className="home-page__content">
        <header className="home-page__brand">
          <h1>AJ1</h1>
        </header>

        <section className="home-page__subtitle" aria-labelledby="home-title">
          <h2 id="home-title">Meu Futuro Yoke</h2>
        </section>

        <h3 className="home-page__intro">
          Olá! Para começar, conte para gente: qual
          <br />
          o seu maior sonho
        </h3>

        <section className="home-page__goals" aria-label="Escolha seu objetivo">
          {goals.map((goal) => (
            <GoalCard key={goal.title} {...goal} />
          ))}
        </section>

        <ProgressIndicator currentStep={1} totalSteps={3} />
      </div>
    </main>
  );
}
