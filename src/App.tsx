import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { SEO } from './components/SEO';
import { About } from './pages/About';
import { Blog } from './pages/Blog';
import { BlogPost } from './pages/BlogPost';
import { Contact } from './pages/Contact';
import { Experience } from './pages/Experience';
import { Home } from './pages/Home';
import { Now } from './pages/Now';
import { ProjectDetails } from './pages/ProjectDetails';
import { Projects } from './pages/Projects';
import { toHashHref, useHashRoute } from './utils/router';

function NotFoundView() {
  return (
    <>
      <SEO title="Page Not Found" />
      <div className="mx-auto max-w-4xl px-6 py-20 space-y-6">
        <h1 className="font-display text-3xl font-semibold tracking-tight text-[var(--text-primary)]">
          Page not found
        </h1>
        <p className="text-base text-[var(--text-muted)]">
          The page you requested could not be found. Choose one of the main sections below.
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <a
            href={toHashHref('/')}
            className="inline-flex min-h-11 items-center rounded-lg bg-[var(--accent-primary)] px-5 py-2.5 text-sm font-medium text-white hover:bg-[var(--accent-primary-hover)]"
          >
            Go to Home
          </a>
          <a
            href={toHashHref('/projects')}
            className="inline-flex min-h-11 items-center rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-2.5 text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
          >
            Projects
          </a>
          <a
            href={toHashHref('/blog')}
            className="inline-flex min-h-11 items-center rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-2.5 text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
          >
            Blog
          </a>
        </div>
      </div>
    </>
  );
}

export default function App() {
  const { path, search, route } = useHashRoute();

  const renderPage = () => {
    switch (route.page) {
      case 'home':
        return <Home />;
      case 'about':
        return <About />;
      case 'experience':
        return <Experience />;
      case 'projects':
        return <Projects />;
      case 'project-detail':
        return <ProjectDetails slug={route.slug} />;
      case 'blog':
        return <Blog initialTag={search.get('tag')} />;
      case 'blog-post':
        return <BlogPost slug={route.slug} />;
      case 'now':
        return <Now />;
      case 'contact':
        return <Contact />;
      case 'not-found':
        return <NotFoundView />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <Header currentPath={path} />

      <main id="main-content" className="flex-1">
        {renderPage()}
      </main>

      <Footer />
    </div>
  );
}
