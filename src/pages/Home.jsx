import FeatureCard from '../components/FeatureCard';
import './Home.css';

const Home = () => {
  return (
    <main className="home">
      <section className="home__hero">
        <div className="home__hero-content">
          <span className="home__subtitle">ЦИФРОВАЯ СРЕДА</span>
          <h1 className="home__title">
            Создаём пространство<br />для ваших идей
          </h1>
          <p className="home__description">
            Продуманный подход, ясная навигация и решения, которые<br />
            помогают двигаться вперёд.
          </p>
          <button className="home__cta">Изучить</button>
        </div>

        <div className="home__visual">
          <div className="home__circle home__circle--gold" />
          <div className="home__circle home__circle--green" />
          <div className="home__visual-caption">ФОРМА • ЦВЕТ • СМЫСЛ</div>
        </div>
      </section>

      <section className="home__features">
        <FeatureCard number="01" title="Идея" />
        <FeatureCard number="02" title="Подход" />
        <FeatureCard number="03" title="Результат" />
      </section>
      
    </main>
  );
};

export default Home;