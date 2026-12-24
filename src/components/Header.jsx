import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { portfolioData } from '../data/portfolio';
import { useTheme } from '../context/ThemeContext';
import { useVisitor } from '../context/VisitorContext';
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
  const { activeProfile, hasChosen, setVisitorType } = useVisitor();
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

        <span className="header-role">{activeProfile.homeRole || profile.role}</span>
      </div>

      <div className="header-right">
        {hasChosen && (
          <button
            type="button"
            className="header-persona-btn"
            onClick={() => setVisitorType(null)}
            title="Switch visitor view"
          >
            {activeProfile.label} ↺
          </button>
        )}
        <span className="header-clock">
          {profile.city} • {time}
        </span>

        <button
          type="button"
          className="theme-switch"
          onClick={toggleTheme}
          aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          aria-pressed={theme === 'light'}
        >
          <span className="theme-switch-thumb" />
        </button>
      </div>
    </header>
  );
}
