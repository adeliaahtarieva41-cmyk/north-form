import StubPage from '../components/StubPage';

const Contacts = () => (
  <StubPage
    title="Контакты"
    subtitle="Хотите обсудить проект или задать вопрос? Мы всегда открыты к диалогу и готовы помочь с вашей идеей."
  >
    <div className="stub-page__grid">
      <div className="stub-card">
        <h3>Напишите нам</h3>
        <p>north-form@northform.ru<br />Отвечаем в течение рабочего дня.</p>
      </div>
      <div className="stub-card">
        <h3>Позвоните</h3>
        <p>+7 (898) 123-45-67<br />Пн–Пт с 10:00 до 19:00.</p>
      </div>
      <div className="stub-card">
        <h3>Приезжайте в гости</h3>
        <p>г. Казань, ул. Крала Маркса, д. 72<br />По предварительной записи.</p>
      </div>
    </div>
  </StubPage>
);

export default Contacts;