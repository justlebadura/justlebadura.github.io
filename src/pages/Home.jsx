import { useState } from 'react';
import { Link } from 'react-router-dom';
import { portfolioData } from '../data/portfolio';
import RollingText from '../components/RollingText';

function ArrowUpRight() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M5 13L13 5M13 5H6.5M13 5V11.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function StackSvg({ type }) {
  if (type === 'python') {
    return (
      <svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <path
          d="M19.8 6C13.6 6 14 8.7 14 8.7V11.8H20.1V13H11.2C11.2 13 7 12.5 7 19.1C7 25.7 10.7 25.5 10.7 25.5H13V22.2C13 22.2 12.9 18.5 16.6 18.5H22.8C22.8 18.5 26.2 18.6 26.2 15.2V9.6C26.2 9.6 26.7 6 19.8 6ZM16.4 8.3C17 8.3 17.5 8.8 17.5 9.4C17.5 10 17 10.5 16.4 10.5C15.8 10.5 15.3 10 15.3 9.4C15.3 8.8 15.8 8.3 16.4 8.3Z"
          fill="#3776AB"
        />
        <path
          d="M20.2 34C26.4 34 26 31.3 26 31.3V28.2H19.9V27H28.8C28.8 27 33 27.5 33 20.9C33 14.3 29.3 14.5 29.3 14.5H27V17.8C27 17.8 27.1 21.5 23.4 21.5H17.2C17.2 21.5 13.8 21.4 13.8 24.8V30.4C13.8 30.4 13.3 34 20.2 34ZM23.6 31.7C23 31.7 22.5 31.2 22.5 30.6C22.5 30 23 29.5 23.6 29.5C24.2 29.5 24.7 30 24.7 30.6C24.7 31.2 24.2 31.7 23.6 31.7Z"
          fill="#FFD43B"
        />
      </svg>
    );
  }
  if (type === 'analytics') {
    return (
      <svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <rect x="7" y="21" width="5.5" height="12" rx="2" fill="#03EF62" />
        <rect x="17.25" y="14" width="5.5" height="19" rx="2" fill="currentColor" opacity="0.88" />
        <rect x="27.5" y="7" width="5.5" height="26" rx="2" fill="#03EF62" opacity="0.7" />
      </svg>
    );
  }
  if (type === 'sql') {
    return (
      <svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <ellipse cx="20" cy="11" rx="11" ry="4.5" stroke="currentColor" strokeWidth="2.2" />
        <path
          d="M9 11V20C9 22.5 13.9 24.5 20 24.5C26.1 24.5 31 22.5 31 20V11"
          stroke="currentColor"
          strokeWidth="2.2"
        />
        <path
          d="M9 20V29C9 31.5 13.9 33.5 20 33.5C26.1 33.5 31 31.5 31 29V20"
          stroke="currentColor"
          strokeWidth="2.2"
        />
      </svg>
    );
  }
  if (type === 'notion') {
    return (
      <svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <rect x="6" y="5" width="28" height="30" rx="4" stroke="currentColor" strokeWidth="2.4" />
        <path
          d="M14 27V13L25.5 27V13"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (type === 'react') {
    return (
      <svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <circle cx="20" cy="20" r="2.8" fill="#61DAFB" />
        <ellipse cx="20" cy="20" rx="15" ry="6" stroke="#61DAFB" strokeWidth="2" />
        <ellipse
          cx="20"
          cy="20"
          rx="15"
          ry="6"
          stroke="#61DAFB"
          strokeWidth="2"
          transform="rotate(60 20 20)"
        />
        <ellipse
          cx="20"
          cy="20"
          rx="15"
          ry="6"
          stroke="#61DAFB"
          strokeWidth="2"
          transform="rotate(120 20 20)"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <path d="M20 34L6 9.5L20 12.2L34 9.5L20 34Z" fill="#646CFF" />
      <path d="M22.8 6L14.5 20.4H20.2L17.4 30.2L26.8 15.6H21L22.8 6Z" fill="#FFD62E" />
    </svg>
  );
}

export default function Home() {
  const { profile, home, stack } = portfolioData;
  const [heroTitle, setHeroTitle] = useState(profile.name);

  // Duplicate stack items twice so the horizontal CSS marquee loops seamlessly
  const marqueeItems = [...stack, ...stack, ...stack, ...stack];

  const resetHero = () => setHeroTitle(profile.name);

  return (
    <main className="home-page">
      <div className="home-hero-backdrop" aria-hidden="true">
        <h1 key={heroTitle} className="home-hero-title is-swapping">
          {heroTitle}
        </h1>
      </div>

      <section className="home-bento-grid" aria-label="Portfolio navigation">
        {/* About */}
        <Link
          to="/about"
          className="bento-card home-card home-card-about roll-trigger"
          onMouseEnter={() => setHeroTitle(home.aboutLabel)}
          onMouseLeave={resetHero}
          onFocus={() => setHeroTitle(home.aboutLabel)}
          onBlur={resetHero}
        >
          <div className="home-card-footer">
            <span className="home-card-label">
              <RollingText>{home.aboutLabel}</RollingText>
            </span>
            <span className="home-card-arrow">
              <ArrowUpRight />
            </span>
          </div>
        </Link>

        {/* Portfolio */}
        <Link
          to="/portfolio"
          className="bento-card home-card home-card-portfolio roll-trigger"
          onMouseEnter={() => setHeroTitle(home.portfolioLabel)}
          onMouseLeave={resetHero}
          onFocus={() => setHeroTitle(home.portfolioLabel)}
          onBlur={resetHero}
        >
          <div className="home-card-footer">
            <span className="home-card-label">
              <RollingText>{home.portfolioLabel}</RollingText>
            </span>
            <span className="home-card-arrow">
              <ArrowUpRight />
            </span>
          </div>
        </Link>

        {/* Contact */}
        <Link
          to="/contact"
          className="bento-card home-card home-card-contact roll-trigger"
          onMouseEnter={() => setHeroTitle(home.contactLabel)}
          onMouseLeave={resetHero}
          onFocus={() => setHeroTitle(home.contactLabel)}
          onBlur={resetHero}
        >
          <div className="home-card-footer">
            <span className="home-card-label">
              <RollingText>{home.contactLabel}</RollingText>
            </span>
            <span className="home-card-arrow">
              <ArrowUpRight />
            </span>
          </div>
        </Link>

        {/* Portrait */}
        <div
          className="home-card-portrait"
          onMouseEnter={() => setHeroTitle(home.portraitHoverTitle)}
          onMouseLeave={resetHero}
        >
          <img src={profile.portraitHome} alt={`${profile.name} portrait`} />
        </div>

        {/* Right split column: Stack marquee + Resume */}
        <div className="home-right-stack">
          <Link
            to="/stack"
            className="bento-card home-card home-card-stack roll-trigger"
            onMouseEnter={() => setHeroTitle(home.stackHoverTitle)}
            onMouseLeave={resetHero}
            onFocus={() => setHeroTitle(home.stackHoverTitle)}
            onBlur={resetHero}
            aria-label="View full tech stack"
          >
            <div className="marquee">
              <div className="marquee-track">
                {marqueeItems.map((item, idx) => (
                  <div className="stack-tile" key={`${item.name}-${idx}`} title={item.name}>
                    {item.icon ? (
                      <img src={item.icon} alt={`${item.name} logo`} />
                    ) : (
                      <StackSvg type={item.svg} />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </Link>

          <Link
            to="/resume"
            className="bento-card home-card home-card-resume roll-trigger"
            onMouseEnter={() => setHeroTitle(home.resumeLabel)}
            onMouseLeave={resetHero}
            onFocus={() => setHeroTitle(home.resumeLabel)}
            onBlur={resetHero}
          >
            <div className="home-card-footer">
              <span className="home-card-label">
                <RollingText>{home.resumeLabel}</RollingText>
              </span>
              <span className="home-card-arrow">
                <ArrowUpRight />
              </span>
            </div>
          </Link>
        </div>
      </section>
    </main>
  );
}
