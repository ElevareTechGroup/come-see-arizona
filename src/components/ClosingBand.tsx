import { Link } from 'react-router-dom';

/**
 * Closing invitation from the brokerage. Travel pages send readers to the
 * community guides; a page about one place, or about prices, passes `ask`
 * and sends them to the brokerage.
 */
export default function ClosingBand({ title = 'Thinking about staying longer?', ask }: { title?: string; ask?: string }) {
  return (
    <div className="story-closing closing-split">
      <div className="explore-container">
        <h2>{title}</h2>
        <p>
          This guide is published by Incyte Realty, led by Designated Broker and Owner Frank Vazquez, who has personally sold 2,688 homes across the Valley. {ask ?? 'If a visit turns into a move, our community guides cover 42 cities, with home prices, school districts and things to do in each.'}
        </p>
        {ask
          ? <Link to="/contact" className="closing-button">Ask Incyte Realty</Link>
          : <Link to="/explore" className="closing-button">Explore Arizona communities</Link>}
      </div>
    </div>
  );
}
