import './StubPage.css';

const StubPage = ({ title, subtitle, children }) => {
  return (
    <main className="stub-page">
      <div className="stub-page__header">
        <span className="stub-page__label">NORTH / FORM</span>
        <h1 className="stub-page__title">{title}</h1>
        <p className="stub-page__subtitle">{subtitle}</p>
      </div>

      <div className="stub-page__content">
        {children}
      </div>
    </main>
  );
};

export default StubPage;