import { portfolioData } from '../data/portfolio';
import Footer from '../components/Footer';

export default function Stack() {
  const { stackCategories } = portfolioData;

  return (
    <>
      <main className="subpage">
        <h1 className="page-intro">
          Everything I work with across Data Science, AI Engineering, and Full-Stack Development
        </h1>

        <section className="credentials-section" aria-label="Full technical stack">
          <div className="credentials-grid">
            {stackCategories.map((group) => (
              <article
                key={group.category}
                className="bento-card credential-card"
                style={{ minHeight: 'auto' }}
              >
                <div className="credential-top">
                  <span className="credential-issuer">{group.category}</span>
                  <span className="credential-date">{group.items.length} tools</span>
                </div>
                <p className="credential-details">{group.description}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '6px' }}>
                  {group.items.map((skill) => (
                    <span key={skill} className="credential-badge">
                      {skill}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
