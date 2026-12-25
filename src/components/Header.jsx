import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { portfolioData } from '../data/portfolio';
import { useTheme } from '../context/ThemeContext';
import RollingText from './RollingText';

function formatClock(timezone) {
  const options = {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  };
  if (timezone) {
    options.timeZone = timezone;
  }
  try {
    return new Intl.DateTimeFormat('en-US', options).format(new Date());
  } catch {
    return new Intl.DateTimeFormat('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    }).format(new Date());
  }
}

export default function Header() {
  const { pathname } = useLocation();
  const { theme, toggleTheme } = useTheme();
  const { profile } = portfolioData;
  const [time, setTime] = useState(() => formatClock(profile.timezone));

  useEffect(() => {
    const tick = () => setTime(formatClock(profile.timezone));
    tick();
    const id = setInterval(tick, 15000);
    return () => clearInterval(id);
  }, [profile.timezone]);

  const isHome = pathname === '/';
  const isProjectDetail = pathname.startsWith('/portfolio/') && pathname.length > '/portfolio/'.length;

  return (
    <header className={`site-header${isHome ? ' is-home' : ''}`}>
      <div className="header-left">
        {isHome ? (
          <Link to="/" className="header-brand roll-trigger">
            <RollingText>{profile.name}</RollingText>
          </Link>
        ) : isProjectDetail ? (
          <Link to="/portfolio" className="header-brand roll-trigger">
            <span className="header-arrow" aria-hidden="true">←</span>
            <RollingText>Back</RollingText>
          </Link>
        ) : (
          <Link to="/" className="header-brand roll-trigger">
            <span className="header-arrow" aria-hidden="true">←</span>
            <RollingText>Home</RollingText>
          </Link>
        )}

        <span className="header-role">{profile.role}</span>
      </div>

      <div className="header-right">
        <span className="header-clock">
          {profile.city} • {time}
        </span>

        <button
          type="button"
          className="theme-switch"
          onClick={toggleTheme}
          aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          aria-pressed={theme === 'light'}
          title={theme === 'dark' ? 'Modo claro' : 'Modo oscuro'}
        >
          {theme === 'dark' ? (
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          ) : (
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.9" />
              <path
                d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32 1.41-1.41"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
              />
            </svg>
          )}
        </button>
      </div>
    </header>
  );
}
