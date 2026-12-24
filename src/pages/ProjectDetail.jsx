import { Link, useParams } from 'react-router-dom';
import { portfolioData } from '../data/portfolio';
import Footer from '../components/Footer';
import RollingText from '../components/RollingText';

function ArrowUpRightLarge() {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M6 18L18 6M18 6H8.5M18 6V15.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function ProjectDetail() {
  const { slug } = useParams();
  const { projects } = portfolioData.portfolio;
  const currentIndex = projects.findIndex((p) => p.slug === slug);
  const project = currentIndex >= 0 ? projects[currentIndex] : null;

  if (!project) {
    return (
      <>
        <main className="subpage" style={{ paddingBottom: '96px' }}>
          <h1 className="page-intro">Project not found.</h1>
          <Link to="/portfolio" className="footer-value roll-trigger" style={{ paddingLeft: '8px' }}>
            <RollingText>← Back to Portfolio</RollingText>
          </Link>
        </main>
        <Footer />
      </>
    );
  }

  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <>
      <main className="subpage">
        <div className="detail-header">
          <h1 className="detail-title">{project.title}</h1>
          <span className="detail-category">{project.category}</span>
        </div>

        <div className="detail-hero-media">
          <img src={project.cover} alt={project.title} />
        </div>

        <section className="detail-overview-grid">
          <p className="detail-overview-text">{project.overview}</p>

          <div className="detail-meta-list">
            <div className="detail-meta-item">
              <span className="detail-meta-label">Client</span>
              <span className="detail-meta-value">{project.client}</span>
            </div>
            <div className="detail-meta-item">
              <span className="detail-meta-label">Role</span>
              <span className="detail-meta-value">{project.role}</span>
            </div>
            <div className="detail-meta-item">
              <span className="detail-meta-label">Year</span>
              <span className="detail-meta-value">{project.year}</span>
            </div>
            {project.liveUrl && (
              <div className="detail-meta-item">
                <span className="detail-meta-label">Website</span>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="detail-meta-value roll-trigger"
                  style={{ width: 'fit-content' }}
                >
                  <RollingText>Visit Site ↗</RollingText>
                </a>
              </div>
            )}
            {project.repoUrl && (
              <div className="detail-meta-item">
                <span className="detail-meta-label">Repository</span>
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="detail-meta-value roll-trigger"
                  style={{ width: 'fit-content' }}
                >
                  <RollingText>View on GitHub ↗</RollingText>
                </a>
              </div>
            )}
          </div>
        </section>

        <section className="detail-narrative">
          <div className="detail-narrative-block">
            <h3>Challenge</h3>
            <p>{project.challenge}</p>
          </div>
          <div className="detail-narrative-block">
            <h3>Objective</h3>
            <p>{project.objective}</p>
          </div>
          <div className="detail-narrative-block">
            <h3>Results</h3>
            <p>{project.results}</p>
          </div>
        </section>

        {project.gallery && project.gallery.length > 0 && (
          <section className="detail-gallery" aria-label="Project gallery">
            {project.gallery.map((item, idx) => {
              if (item.type === 'row') {
                return (
                  <div className="detail-gallery-row" key={idx}>
                    {item.images.map((img, i) => (
                      <div key={i}>
                        <img src={img.src} alt={img.alt} loading="lazy" />
                      </div>
                    ))}
                  </div>
                );
              }
              return (
                <div className="detail-gallery-single" key={idx}>
                  <img src={item.src} alt={item.alt} loading="lazy" />
                </div>
              );
            })}
          </section>
        )}

        <Link
          to={`/portfolio/${nextProject.slug}`}
          className="bento-card detail-next-card roll-trigger"
        >
          <div>
            <span className="detail-next-label">Next</span>
            <span className="detail-next-title">
              <RollingText>{nextProject.title}</RollingText>
            </span>
          </div>
          <span className="detail-next-arrow">
            <ArrowUpRightLarge />
          </span>
        </Link>
      </main>
      <Footer />
    </>
  );
}
