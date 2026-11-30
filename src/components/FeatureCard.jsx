import './FeatureCard.css';

const FeatureCard = ({ number, title }) => {
  return (
    <div className="feature-card">
      <span className="feature-card__num">{number}</span>
      <span className="feature-card__title">{title}</span>
    </div>
  );
};

export default FeatureCard;