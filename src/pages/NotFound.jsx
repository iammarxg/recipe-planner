import { Link } from 'react-router';

export default function NotFound() {
  return (
    <section className="center">
      <h1>404 - Page not found</h1>
      <p>Sorry, we couldn&apos;t find this page.</p>
      <Link to="/" className="btn">Go to Home</Link>
    </section>
  );
}
