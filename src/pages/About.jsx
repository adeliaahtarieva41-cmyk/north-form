import StubPage from '../components/StubPage';
import teamImg from '../assets/team.jpg'
import trendImg from '../assets/trend.jpg'
import centImg from '../assets/cent.jpg'

const About = () => (
  <StubPage
    title="О проекте"
    subtitle="North / Form — это студия, которая создаёт цифровые пространства, где форма, цвет и смысл работают вместе. Мы верим, что хороший дизайн помогает бизнесу расти."
  >
    <div className="stub-page__grid">
      <div className="stub-card">
        <img src={teamImg} className="stub-card__image" alt="Фото команды" />
        <h3>Наша команда</h3>
        <p>Мы — группа дизайнеров и разработчиков, объединённых общей идеей: делать сложные вещи простыми.</p>
      </div>
      <div className="stub-card">
        <img src={trendImg} className="stub-card__image" alt="Философия" />
        <h3>Философия</h3>
        <p>Мы не просто рисуем интерфейсы. Мы исследуем, тестируем и находим решения, которые действительно работают.</p>
      </div>
      <div className="stub-card">
        <img src={centImg} className="stub-card__image" alt="Ценности" />
        <h3>Ценности</h3>
        <p>Честность, внимание к деталям и уважение к пользователю — это то, на чём строится каждый наш проект.</p>
      </div>
    </div>
  </StubPage>
);

export default About;