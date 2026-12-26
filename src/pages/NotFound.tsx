import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="explore-container place-missing">
      <h1>There is no page here</h1>
      <p>The link may be old, or the address may have a typing mistake in it. These are the pages most people are looking for.</p>
      <ul>
        <li><Link to="/things-to-do">Things to do</Link></li>
        <li><Link to="/trails">Hiking trails and what is open</Link></li>
        <li><Link to="/events">Events</Link></li>
        <li><Link to="/explore">Cities, neighborhoods and ZIP codes</Link></li>
        <li><Link to="/">Home page</Link></li>
      </ul>
    </div>
  );
}
