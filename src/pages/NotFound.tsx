import { Nav } from '../components';

export function NotFound() {
  return (
    <main className="project sun" id="main" tabIndex={-1}>
      <Nav home={false} />
      <div className="intro wrap">
        <h1>This page doesn't exist</h1>
        <p>The link may be old, or there's a typo in the address.</p>
        <div className="actions">
          <a className="button" href="/">Go to the homepage</a>
          <a href="/#me">See my projects</a>
        </div>
      </div>
    </main>
  );
}
