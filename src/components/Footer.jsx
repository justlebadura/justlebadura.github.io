import { portfolioData } from '../data/portfolio';
import RollingText from './RollingText';

export default function Footer() {
  const { profile } = portfolioData;
  const [firstSocial, secondSocial, thirdSocial] = profile.socials || [];

  return (
    <footer className="site-footer">
      <div className="footer-col">
        <div className="footer-item">
          <span className="footer-label">Email</span>
          <a href={`mailto:${profile.email}`} className="footer-value roll-trigger">
            <RollingText>{profile.email}</RollingText>
          </a>
        </div>
      </div>

      <div className="footer-col">
        <div className="footer-item">
          <span className="footer-label">Phone</span>
          <a href={profile.phoneHref} className="footer-value roll-trigger">
            <RollingText>{profile.phone}</RollingText>
          </a>
        </div>

        {firstSocial && (
          <div className="footer-item">
            <span className="footer-label">{firstSocial.label}</span>
            <a
              href={firstSocial.href}
              target="_blank"
              rel="noreferrer"
              className="footer-value roll-trigger"
            >
              <RollingText>{firstSocial.handle}</RollingText>
            </a>
          </div>
        )}
      </div>

      <div className="footer-col">
        {secondSocial && (
          <div className="footer-item">
            <span className="footer-label">{secondSocial.label}</span>
            <a
              href={secondSocial.href}
              target="_blank"
              rel="noreferrer"
              className="footer-value roll-trigger"
            >
              <RollingText>{secondSocial.handle}</RollingText>
            </a>
          </div>
        )}

        {thirdSocial && (
          <div className="footer-item">
            <span className="footer-label">{thirdSocial.label}</span>
            <a
              href={thirdSocial.href}
              target="_blank"
              rel="noreferrer"
              className="footer-value roll-trigger"
            >
              <RollingText>{thirdSocial.handle}</RollingText>
            </a>
          </div>
        )}
      </div>
    </footer>
  );
}
