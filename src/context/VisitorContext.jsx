import { createContext, useContext, useState } from 'react';

const VisitorContext = createContext(null);

export const VISITOR_PROFILES = {
  recruiter: {
    id: 'recruiter',
    label: 'Recruiter',
    tagline: 'Experience, credentials & measurable impact',
    homeRole: 'Data Scientist & AI Engineer · Open to Roles',
    aboutLead:
      'DataCamp-certified Associate Data Scientist, former Full-Stack Developer at A1 Developers (1 yr), and University Research Seedbed Lead — bilingual (C1 Advanced) and ready to ship.',
    contactHeading:
      "Looking for a Data Scientist or AI Engineer? Let's schedule a quick call or review my credentials.",
    availability: 'Open to full-time & internship roles',
  },
  client: {
    id: 'client',
    label: 'Client / Hiring',
    tagline: 'Applied AI, data systems & full-stack delivery',
    homeRole: 'Founder @ Tensor Solutions · AI & Web',
    aboutLead:
      'I partner with founders and teams through Tensor Solutions S.A.S. to turn raw data and ambitious ideas into production AI, analytics, and web products.',
    contactHeading:
      "Have an AI, data, or web project in mind? Tell me what you're building and let's make it real.",
    availability: 'Available for freelance & consulting projects',
  },
  explorer: {
    id: 'explorer',
    label: 'Just Browsing',
    tagline: 'Code, experiments, cryptography & craft',
    homeRole: 'Data Scientist & AI Engineer',
    aboutLead:
      'Exploring the intersection of data science, computer vision, post-quantum cryptography, and minimal interface craft from Valledupar, Colombia.',
    contactHeading:
      "If you prefer not to fill out forms, feel free to email me directly and let's talk about the next big thing!",
    availability: 'Always happy to connect & collaborate',
  },
};

export function VisitorProvider({ children }) {
  const [visitorType, setVisitorTypeState] = useState(() => {
    try {
      const saved = sessionStorage.getItem('portfolio-visitor');
      if (saved && VISITOR_PROFILES[saved]) return saved;
    } catch {
      // ignore storage errors
    }
    return null;
  });

  const setVisitorType = (type) => {
    setVisitorTypeState(type);
    try {
      if (type) {
        sessionStorage.setItem('portfolio-visitor', type);
      } else {
        sessionStorage.removeItem('portfolio-visitor');
      }
    } catch {
      // ignore storage errors
    }
  };

  const activeProfile = VISITOR_PROFILES[visitorType] || VISITOR_PROFILES.explorer;

  return (
    <VisitorContext.Provider
      value={{
        visitorType,
        setVisitorType,
        activeProfile,
        hasChosen: Boolean(visitorType),
      }}
    >
      {children}
    </VisitorContext.Provider>
  );
}

export function useVisitor() {
  const ctx = useContext(VisitorContext);
  if (!ctx) {
    throw new Error('useVisitor must be used inside VisitorProvider');
  }
  return ctx;
}
