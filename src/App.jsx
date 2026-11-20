import { useRoute } from './router.js';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import Experiments from './pages/Experiments.jsx';
import Experiment from './pages/Experiment.jsx';
import About from './pages/About.jsx';
import Feedback from './pages/Feedback.jsx';
import NotFound from './pages/NotFound.jsx';

export default function App() {
  const { path, query } = useRoute();
  const key = `${path}?${new URLSearchParams(query)}`;
  let page;
  const m = path.match(/^\/experiments\/([\w-]+)$/);
  if (path === '/') page = <Home />;
  else if (path === '/experiments') page = <Experiments key={key} query={query} />;
  else if (m) page = <Experiment key={m[1]} id={m[1]} query={query} />;
  else if (path === '/about') page = <About />;
  else if (path === '/feedback') page = <Feedback />;
  else page = <NotFound />;

  return (
    <>
      <Header path={path} />
      <main id={m ? undefined : 'main'}>{page}</main>
      <Footer />
    </>
  );
}
