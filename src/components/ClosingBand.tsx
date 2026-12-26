import { Link } from 'react-router-dom';

/**
 * Closing invitation from the brokerage. Travel pages send readers to the
 * moving guide; a page about one place, or about prices, passes `ask`
 * and sends them to the brokerage.
 */
export default function ClosingBand({ title = 'Thinking about staying longer?', ask }: { title?: string; ask?: string }) {
  return (
    <div className="story-closing closing-split">
      <div className="explore-container">
        <h2>{title}</h2>
        <p>
          This guide is published by Incyte Realty, led by Designated Broker and Owner Frank Vazquez, who has personally sold 2,688 homes across the Valley. {ask ?? 'If a visit turns into a move, our moving guide compares 22 towns, shows what a year here costs and takes you through buying a house.'}
        </p>
        {ask
          ? <Link to="/contact" className="closing-button">Ask Incyte Realty</Link>
          : <Link to="/moving-to-arizona" className="closing-button">Read the moving guide</Link>}
      </div>
    </div>
  );
}