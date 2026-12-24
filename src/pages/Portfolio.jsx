import { Link } from 'react-router-dom';
import { portfolioData } from '../data/portfolio';
import Footer from '../components/Footer';
import RollingText from '../components/RollingText';

export default function Portfolio() {
  const { portfolio } = portfolioData;

  return (
    <>
      <main className="subpage">
        <h1 className="page-intro">{portfolio.heading}</h1>

        <section className="portfolio-grid" aria-label="Selected projects">
          {portfolio.projects.map((project) => (
            <Link
              key={project.slug}
              to={`/portfolio/${project.slug}`}
              className={`bento-card project-card roll-trigger${
                project.span === 'full' ? ' is-full' : ''
              }`}
            >
              <div className="project-card-media">
                <img src={project.cover} alt={project.title} loading="lazy" />
              </div>
              <div className="project-card-meta">
                <span className="project-card-title">
                  <RollingText>{project.title}</RollingText>
                </span>
                <span className="project-card-category">{project.category}</span>
              </div>
            </Link>
          ))}
        </section>
      </main>
      <Footer />
    </>
  );
}
