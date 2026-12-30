import { Footer, SkipLink } from './components';
import { Home } from './pages/Home';
import { NotFound } from './pages/NotFound';
import { ProjectPage } from './pages/ProjectPage';
import { Route } from './seo';

// Rendered to HTML at build time only. No React reaches the browser.
export default function App({ route }: { route?: Route }) {
  return (
    <>
      <SkipLink />
      {!route ? <NotFound /> : route.project ? <ProjectPage project={route.project} /> : <Home />}
      <Footer />
    </>
  );
}
