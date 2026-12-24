import { portfolioData } from '../data/portfolio';
import Footer from '../components/Footer';
import RollingText from '../components/RollingText';

function ArrowUpRightSmall() {
  return (
    <svg width="14" height="14" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <path
        d="M5 13L13 5M13 5H6.5M13 5V11.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Resume() {
  const { profile, about, stackCategories } = portfolioData;

  return (
    <>
      <main className="subpage">
        <div className="detail-header" style={{ marginBottom: '48px' }}>
          <div>
            <h1 className="detail-title">Resume</h1>
            <p className="detail-category" style={{ paddingBottom: 0, marginTop: '8px' }}>
              {profile.fullName} · {profile.role} · {profile.city}, Colombia
            </p>
          </div>
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="credential-badge"
            style={{ padding: '10px 18px', fontSize: '14px', gap: '8px' }}
          >
            <span>DataCamp Certificate PDF</span>
            <ArrowUpRightSmall />
          </a>
        </div>

        {/* Experience & Leadership */}
        <section className="credentials-section" aria-label="Experience and leadership">
          <h2 className="credentials-heading">Experience &amp; Leadership</h2>
          <div className="credentials-grid">
            {about.experience.map((item) => (
              <article
                key={`${item.organization}-${item.role}`}
                className="bento-card credential-card"
              >
                <div className="credential-top">
                  <span className="credential-issuer">{item.organization}</span>
                  <span className="credential-date">{item.period}</span>
                </div>
                <h3 className="credential-title">{item.role}</h3>
                {item.details && <p className="credential-details">{item.details}</p>}
              </article>
            ))}
          </div>
        </section>

        {/* Certifications & Achievements */}
        <section className="credentials-section" aria-label="Certifications and achievements">
          <h2 className="credentials-heading">Certifications &amp; Achievements</h2>
          <div className="credentials-grid">
            {about.certifications.map((cert) => (
              <article
                key={`${cert.issuer}-${cert.title}`}
                className="bento-card credential-card"
              >
                <div className="credential-top">
                  <span className="credential-issuer">{cert.issuer}</span>
                  <span className="credential-date">{cert.date}</span>
                </div>
                <h3 className="credential-title">{cert.title}</h3>
                {cert.details && <p className="credential-details">{cert.details}</p>}
                <div className="credential-bottom">
                  {cert.badge && <span className="credential-badge">{cert.badge}</span>}
                  {cert.href && (
                    <a
                      href={cert.href}
                      target="_blank"
                      rel="noreferrer"
                      className="credential-link roll-trigger"
                    >
                      <RollingText>{cert.linkLabel || 'Verify'}</RollingText>
                      <ArrowUpRightSmall />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>

          {about.education && (
            <article className="bento-card education-card">
              <div className="credential-top">
                <span className="credential-issuer">{about.educationHeading || 'Education'}</span>
                <span className="credential-date">{about.education.date}</span>
              </div>
              <div className="education-body">
                <h3 className="credential-title">{about.education.degree}</h3>
                <span className="education-meta">
                  {about.education.institution} · {about.education.location}
                </span>
              </div>
            </article>
          )}
        </section>

        {/* Core Stack Summary */}
        {stackCategories && (
          <section className="credentials-section" aria-label="Technical skills">
            <h2 className="credentials-heading">Technical Stack</h2>
            <div className="credentials-grid">
              {stackCategories.map((group) => (
                <article key={group.category} className="bento-card credential-card" style={{ minHeight: 'auto' }}>
                  <span className="credential-issuer">{group.category}</span>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '4px' }}>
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
        )}
      </main>
      <Footer />
    </>
  );
}
