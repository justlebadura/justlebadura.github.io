import { useEffect, useState } from 'react';
import { useVisitor, VISITOR_PROFILES } from '../context/VisitorContext';

const LEFT_HAND_ASCII = [
  '                _.-""""-._',
  '            _.-"   _.._   "-._',
  '          ."   _.-"    "-._   ".',
  '        ."  .-"  _..--.._  "-.  ".',
  '       /  ."  .-"        "-.  ".  \\',
  '      /  /  ."   _..--.._   ".  \\  \\',
  '_____/  /  /   ."        ".   \\  \\  \\____',
  '       /  /   /   ______   \\   \\  \\',
  '______/  /   /   /      \\   \\   \\  \\_____',
  '        /   /   /   _____\\   \\   \\',
  '_______/   /   /   /          \\   \\______',
  '          /   /   /            \\',
  '         /___/___/              \\',
].join('\n');

const RIGHT_HAND_ASCII = [
  '        _.-""""-._',
  '    _.-"   _.._   "-._',
  '  ."   _.-"    "-._   ".',
  ' ."  .-"  _..--.._  "-.  ".',
  '/  ."  .-"        "-.  ".  \\',
  '\\  \\  ".   _..--.._   ."  /  /',
  ' \\  \\  \\   ".        ."   /  /_____',
  '  \\  \\  \\   /  ______   \\   /  /',
  '___\\  \\  \\  /  /      \\  \\  /  /______',
  '    \\  \\  \\/  /_____   \\  \\/  /',
  '_____\\  \\  \\        \\   \\  /________',
  '      \\  \\  \\        \\   \\',
  '       \\__\\__\\        \\___\\',
].join('\n');

export default function CreationIntro() {
  const { hasChosen, setVisitorType } = useVisitor();
  const [opened, setOpened] = useState(false);

  useEffect(() => {
    if (hasChosen) return undefined;
    const timer = setTimeout(() => setOpened(true), 950);
    return () => clearTimeout(timer);
  }, [hasChosen]);

  if (hasChosen) return null;

  return (
    <div
      className={`creation-intro${opened ? ' is-open' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Welcome — select your profile"
    >
      <div className="creation-hands" aria-hidden="true">
        <pre className="creation-hand creation-hand-left">{LEFT_HAND_ASCII}</pre>
        <div className="creation-spark">✦</div>
        <pre className="creation-hand creation-hand-right">{RIGHT_HAND_ASCII}</pre>
      </div>

      <div className="creation-prompt">
        <span className="creation-kicker">Libardo Argumedo · Portfolio</span>
        <h2 className="creation-title">Before we begin — who are you?</h2>
        <p className="creation-subtitle">
          I&apos;ll tailor the highlights, projects, and focus to what you&apos;re looking for.
        </p>

        <div className="creation-choices">
          {Object.values(VISITOR_PROFILES).map((profile) => (
            <button
              key={profile.id}
              type="button"
              className="bento-card creation-choice-btn"
              onClick={() => setVisitorType(profile.id)}
            >
              <span className="creation-choice-title">{profile.label}</span>
              <span className="creation-choice-desc">{profile.tagline}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
