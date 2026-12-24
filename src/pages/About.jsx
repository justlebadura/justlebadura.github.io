import { useEffect, useMemo, useRef, useState } from 'react';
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

export default function About() {
  const { about } = portfolioData;
  const bioRef = useRef(null);
  const [progress, setProgress] = useState(0);

  const paragraphs = useMemo(
    () => about.bio.map((text) => text.split(/\s+/).filter(Boolean)),
    [about.bio]
  );

  const totalWords = useMemo(
    () => paragraphs.reduce((sum, words) => sum + words.length, 0),
    [paragraphs]
  );

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setProgress(1);
      return undefined;
    }

    const updateProgress = () => {
      const el = bioRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.85;
      const end = vh * 0.25 - rect.height * 0.55;
      const raw = (start - rect.top) / (start - end);
      const clamped = Math.max(0, Math.min(1, raw));
      setProgress(clamped);
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  let runningIndex = 0;

  return (
    <>
      <main className="subpage">
        <h1 className="about-heading">{about.heading}</h1>

        <section className="about-bio-section" ref={bioRef} aria-label="Biography">
          <div className="about-bio-text">
            {paragraphs.map((words, pIdx) => (
              <p key={pIdx}>
                {words.map((word, wIdx) => {
                  const idx = runningIndex++;
                  const wordStart = (idx / Math.max(totalWords, 1)) * 0.92;
                  const wordEnd = wordStart + 0.14;
                  const local = Math.max(
                    0,
                    Math.min(1, (progress - wordStart) / (wordEnd - wordStart))
                  );
                  const opacity = 0.18 + local * 0.82;
                  return (
                    <span
                      key={`${pIdx}-${wIdx}`}
                      className="bio-word"
                      style={{ opacity }}
                    >
                      {word}
                      {wIdx < words.length - 1 ? ' ' : ''}
                    </span>
                  );
                })}
              </p>
            ))}
          </div>
        </section>

        {about.experience && about.experience.length > 0 && (
          <section className="credentials-section" aria-label="Experience and leadership">
            <h2 className="credentials-heading">{about.experienceHeading || 'Experience'}</h2>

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
        )}

        {about.certifications && about.certifications.length > 0 && (
          <section className="credentials-section" aria-label="Certifications and credentials">
            <h2 className="credentials-heading">{about.certificationsHeading}</h2>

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
        )}

        <section className="about-portrait-section">
          <div className="about-portrait-frame">
            <img src={about.portrait} alt={about.portraitAlt} />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
