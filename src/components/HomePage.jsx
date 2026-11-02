import React, { useEffect, useRef, useState } from 'react';
import Header from './Header';
import ScrollString from './ScrollString';
import Footer from './Footer';
import ContactSection from './ContactSection';
import { landingVideo, loadSiteContent, siteDefaults } from './data';
import {
  FaBootstrap,
  FaCss3,
  FaDatabase,
  FaGlobe,
  FaHtml5,
  FaIdCard,
  FaJs,
  FaLaptopCode,
  FaLightbulb,
  FaNodeJs,
  FaPalette,
  FaReact,
  FaRocket,
  FaServer,
  FaBoxesStacked,
  FaBuilding,
  FaChartLine,
  FaXmark
} from 'react-icons/fa6';

const featureIcons = [FaLaptopCode, FaPalette, FaGlobe, FaDatabase, FaServer, FaRocket];
const productIcons = [FaBoxesStacked, FaBuilding, FaIdCard];
const techItems = [
  ['⚛️', 'React'],
  ['🟢', 'Node.js'],
  [FaBootstrap, 'Bootstrap'],
  [FaHtml5, 'HTML5'],
  [FaCss3, 'CSS3'],
  ['🟨', 'JavaScript'],
  ['☁️', 'Hosting'],
  ['🐘', 'PostgreSQL'],
  ['🔷', 'ASP.NET Core'],
  ['⚡', 'Vite'],
  ['🟩', 'Supabase'],
  ['🎨', 'Figma'],
  ['🗄️', 'MSSQL'],
  ['🐍', 'Python'],
  ['📱', 'Flutter'],
  ['🔧', 'Android Studio'],
  ['🎯', 'Tailwind CSS']
];

const normalizeServices = services => {
  const customApp = services.find(([title]) => title.toLowerCase().includes('custom web application'));
  const software = services.find(([title]) => title.toLowerCase().includes('software development'));
  const mergedServices = services.filter(([title]) => {
    const lowerTitle = title.toLowerCase();
    return !lowerTitle.includes('custom web application') && !lowerTitle.includes('software development');
  });

  if (!customApp && !software) return services;

  return [
    [
      'Custom Web & Software Applications',
      [
        customApp?.[1] || 'Secure portals, dashboards, workflow engines, CRMs, ERP modules, and business tools built around your exact process.',
        software?.[1] || 'End-to-end software planning, UI, backend, integrations, testing, deployment, and long-term enhancements.'
      ].join(' ')
    ],
    ...mergedServices
  ];
};

export default function HomePage({ go, menuActions }) {
  const [content, setContent] = useState(siteDefaults);
  const [activeService, setActiveService] = useState(null);
  const [activeProductIndex, setActiveProductIndex] = useState(0);
  const [launchPopupOpen, setLaunchPopupOpen] = useState(true);
  const launchPopupCloseRef = useRef(null);

  useEffect(() => {
    let alive = true;

    loadSiteContent()
      .then(nextContent => {
        if (alive) setContent(nextContent);
      })
      .catch(error => {
        console.error('Unable to load Supabase site content:', error);
      });

    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    if (!launchPopupOpen) return undefined;

    const previouslyFocused = document.activeElement;
    launchPopupCloseRef.current?.focus();

    const handlePopupKeyDown = event => {
      if (event.key === 'Escape') {
        setLaunchPopupOpen(false);
        return;
      }

      if (event.key !== 'Tab') return;
      const focusableElements = event.currentTarget.querySelectorAll(
        'a[href], button:not([disabled])'
      );
      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement?.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement?.focus();
      }
    };

    const popup = launchPopupCloseRef.current?.closest('[role="dialog"]');
    popup?.addEventListener('keydown', handlePopupKeyDown);

    return () => {
      popup?.removeEventListener('keydown', handlePopupKeyDown);
      previouslyFocused?.focus?.();
    };
  }, [launchPopupOpen]);

  const { services, products, processSteps } = content;
  const displayServices = normalizeServices(services);
  const ActiveProductIcon = productIcons[activeProductIndex % productIcons.length];
  const activeProduct = products[activeProductIndex] || products[0];
  const { toggleTheme, changeFont, resetFont, toggleVoice, activeTheme, voiceOn } = menuActions;
  const ActiveServiceIcon = activeService?.Icon;
  const serviceSummary = text => {
    const [firstSentence] = text.split('.');
    return `${firstSentence.slice(0, 96)}${firstSentence.length > 96 ? '...' : '.'}`;
  };

  return (
    <>
      <Header
        go={go}
        onToggleTheme={toggleTheme}
        onChangeFont={changeFont}
        onResetFont={resetFont}
        onToggleVoice={toggleVoice}
        activeTheme={activeTheme}
        voiceOn={voiceOn}
      />
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <main id="main-content" tabIndex="-1">
        <ScrollString />
        <section className="hero-section" id="home">
          <video className="landing-video" src={landingVideo} autoPlay muted loop playsInline aria-hidden="true" />
          
          <div className="particles" aria-hidden="true">
            {Array.from({ length: 24 }, (_, index) => (
              <span
                key={index}
                style={{
                  '--x': `${(index * 4.1) % 100}%`,
                  '--duration': `${7 + index * 0.22}s`,
                  '--delay': `${index * -0.36}s`
                }}
              />
            ))}
          </div>
          <div className="container hero-content">
            <div className="row align-items-center min-vh-100 pt-5">
              <div className="col-lg-7">
                <p className="eyebrow">Innovate . Develop . Succeed</p>
                <h1>Technology solutions that move growing businesses forward.</h1>
                <p className="hero-copy">Inspiration Soft Solutions designs, develops, hosts, and maintains modern digital products, from polished business websites to custom applications and finance-ready eKYC modules.</p>
                <div className="hero-actions">
                  <a className="btn primary-action" href="#contact">Contact Us</a>
                  <a className="btn secondary-action" href="#services">Explore Services</a>
                </div>
              </div>
              <div className="col-lg-5 mt-5 mt-lg-0">
                <div className="logo-stage">
                  <picture>
                    <source
                      type="image/webp"
                      srcSet="/assets/inspiration-logo-640.webp 640w, /assets/inspiration-logo-1040.webp 1040w"
                      sizes="(max-width: 991px) 70vw, 520px"
                    />
                    <img
                      src="/assets/inspiration-logo-1040.webp"
                      alt="Inspiration Soft Solutions logo"
                      width="1040"
                      height="1040"
                      fetchPriority="high"
                    />
                  </picture>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section-pad services-section" id="services">
          <div className="container">
            <div className="section-head centered">
              <p className="eyebrow">Services</p>
              <h2>Complete digital capability under one roof</h2>
              <span className="section-divider centered-divider" aria-hidden="true" />
            </div>
            <div className="row g-4">
              {displayServices.map(([title, text], index) => {
                const Icon = featureIcons[index % featureIcons.length];
                return (
                  <div className="col-md-6 col-xl-4" key={title}>
                    <button
                      className="service-card"
                      type="button"
                      style={{ '--delay': `${index * 80}ms` }}
                      onClick={() => setActiveService({ title, text, Icon })}
                    >
                      <div className="service-head-row">
                        <div className="service-icon" aria-hidden="true"><Icon /></div>
                        <h3>{title}</h3>
                      </div>
                      <p>{serviceSummary(text)}</p>
                      <span className="service-more">View details</span>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="section-pad solutions-section" id="solutions">
          <div className="container">
            <div className="row align-items-center g-5">
              <div className="col-lg-5">
                <p className="eyebrow">Product Solutions</p>
                <h2>Ready business modules, customized for your operations</h2>
                <span className="section-divider" aria-hidden="true" />
                <p className="muted-copy">Choose a proven product foundation and adapt it to your workflow, approval chain, reporting needs, and compliance requirements.</p>
                {activeProduct && (
                  <div className="product-visual-bars" aria-hidden="true">
                      <i />
                      <i />
                      <i />
                    </div>                  
                )}
              </div>
              <div className="col-lg-7">
                <div className="solution-stack">
                  {products.map(([title, text], index) => {
                    const ProductIcon = productIcons[index % productIcons.length];
                    return (
                      <button
                        className={`solution-row ${activeProductIndex === index ? 'is-active' : ''}`}
                        key={title}
                        onMouseEnter={() => setActiveProductIndex(index)}
                        onFocus={() => setActiveProductIndex(index)}
                      >
                        <div className="row">
                          <div className="col-md-2">
                            <div className="product-visual-icon" aria-hidden="true">
                              <ProductIcon />
                            </div>
                          </div>
                          <div className="col-md-10">
                            <span>{title}</span>
                            <small>{text}</small>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section-pad inspicare-section" id="inspicare" aria-labelledby="inspicare-title">
          <div className="container">
            <div className="row align-items-center g-5">
              <div className="col-lg-7">
                <p className="eyebrow">A product by Inspiration Soft Solutions</p>
                <h2 id="inspicare-title">InspiCare healthcare practice management</h2>
                <span className="section-divider" aria-hidden="true" />
                <p className="muted-copy">
                  Cloud-based software for independent doctors, clinics, hospitals, and diagnostic centres across India.
                  Manage appointments, patient registration, billing, payments, and receipts, with optional diagnostic,
                  antenatal care, staff permission, and multi-branch workflows.
                </p>
                <ul className="inspicare-capabilities">
                  <li>Appointments and patient registration</li>
                  <li>Billing, payments, and receipts</li>
                  <li>Optional diagnostic and multi-branch workflows</li>
                </ul>
                <a
                  className="btn primary-action product-feature-link"
                  href="https://inspicare.inspirationsoftsolutions.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Explore InspiCare
                </a>
              </div>
              <div className="col-lg-5">
                <a
                  className="inspicare-brand-panel"
                  href="https://inspicare.inspirationsoftsolutions.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit the InspiCare product website"
                >
                  <img src="/assets/inspicare-logo.png" alt="InspiCare healthcare practice management logo" width="985" height="768" loading="lazy" />
                  <span>Visit inspicare.inspirationsoftsolutions.com</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="section-pad process-section" id="process">
          <div className="container">
            <div className="section-head centered">
              <p className="eyebrow">Delivery Process</p>
              <h2>Clear execution from idea to stable launch</h2>
              <span className="section-divider centered-divider" aria-hidden="true" />
            </div>
            <div className="process-timeline">
              {processSteps.map((step, index) => {
                const stepDescriptions = {
                  'Discovery': 'Understand goals, requirements, and scope',
                  'Design': 'Wireframes, UI mockups, and architecture',
                  'Development': 'Frontend, backend, and integrations',
                  'Testing': 'QA, bug fixes, and performance checks',
                  'Launch': 'Deploy, configure, and go live',
                  'Support': 'Monitor, maintain, and enhance'
                };
                const desc = stepDescriptions[step] || `Complete the ${step.toLowerCase()} stage`;
                return (
                  <div className="process-step" key={step} style={{ '--step-delay': `${index * 0.12}s` }}>
                    <div className="process-step-marker">
                      <span>{index + 1}</span>
                      {index < processSteps.length - 1 && <div className="process-step-arrow" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg></div>}
                    </div>
                    <strong className="process-step-title">{step}</strong>
                    <p className="process-step-desc">{desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="section-pad contact-section" id="technologies">
          <div className="container">
            <div className="section-head centered">
              <p className="eyebrow">Technologies</p>
              <h2>Tools and frameworks we use to build modern business systems</h2>
              <span className="section-divider centered-divider" aria-hidden="true" />
            </div>
            <div className="tech-grid">
              {techItems.map(([Icon, label]) => (
                <div className="tech-pill" key={label}>
                  <span>
                    {typeof Icon === "string" ? (
                      Icon
                    ) : (
                      <Icon aria-hidden="true" />
                    )}
                  </span>
                  {label}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section-pad services-section" id="local-services" aria-labelledby="local-services-title">
          <div className="container">
            <div className="section-head centered">
              <p className="eyebrow">Local digital solutions</p>
              <h2 id="local-services-title">Website design and custom software for businesses across Gujarat and Maharashtra</h2>
              <p className="muted-copy mx-auto">Based in Silvassa, we work with businesses in Vapi, Daman, Surat, Vadodara, Ahmedabad, Mumbai and Pune, as well as teams across India.</p>
            </div>
            <div className="row g-4">
              <div className="col-md-6 col-lg-4"><article className="service-card static-service-card"><h3>Brand, website and catalogue design</h3><p>Website design, responsive website development, catalogue design, company profiles, landing pages and logo design that present your business clearly online and in print.</p></article></div>
              <div className="col-md-6 col-lg-4"><article className="service-card static-service-card"><h3>Custom business applications</h3><p>Custom software, web applications, CRM, HRMS, ERP, dashboards and workflow tools designed around your team’s approvals, reporting and day-to-day operations.</p></article></div>
              <div className="col-md-6 col-lg-4"><article className="service-card static-service-card"><h3>Industry-specific software</h3><p>We build inventory management, hospital management, mutual fund and eKYC applications, plus diagnostic center websites and portals with practical workflows and secure data handling.</p></article></div>
            </div>
          </div>
        </section>

        <ContactSection services={displayServices} products={products} contactPoints={content.contactPoints} />
        {activeService && (
          <div className="service-modal-backdrop" role="presentation" onClick={() => setActiveService(null)}>
            <div
              className="service-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="service-modal-title"
              onClick={event => event.stopPropagation()}
            >
              <button className="service-modal-close" type="button" onClick={() => setActiveService(null)} aria-label="Close service details">
                <FaXmark aria-hidden="true" />
              </button>
              <div className="service-modal-icon" aria-hidden="true">{ActiveServiceIcon && <ActiveServiceIcon />}</div>
              <p className="eyebrow">Service detail</p>
              <h2 id="service-modal-title">{activeService.title}</h2>
              <p>{activeService.text}</p>
              
            </div>
          </div>
        )}
        {launchPopupOpen && (
          <div
            className="launch-popup-backdrop"
            role="presentation"
            onMouseDown={event => {
              if (event.target === event.currentTarget) setLaunchPopupOpen(false);
            }}
          >
            <section
              className="launch-popup"
              role="dialog"
              aria-modal="true"
              aria-labelledby="launch-popup-title"
              aria-describedby="launch-popup-description"
            >
              <button
                ref={launchPopupCloseRef}
                className="launch-popup-close"
                type="button"
                onClick={() => setLaunchPopupOpen(false)}
                aria-label="Close InspiCare launch announcement"
              >
                <FaXmark aria-hidden="true" />
              </button>
              <img
                className="launch-popup-logo"
                src="/assets/inspicare-logo.png"
                alt="InspiCare logo"
                width="985"
                height="768"
              />
              <p className="eyebrow">New product launch</p>
              <h2 id="launch-popup-title">Our New Product Launched: InspiCare</h2>
              <p id="launch-popup-description">
                Discover healthcare practice management for appointments, patient registration, billing, payments, and receipts.
              </p>
              <div className="launch-popup-actions">
                <a
                  className="btn primary-action"
                  href="https://inspicare.inspirationsoftsolutions.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Visit InspiCare
                </a>
                <a
                  className="btn secondary-action"
                  href="#contact"
                  onClick={() => setLaunchPopupOpen(false)}
                >
                  Book a Demo
                </a>
              </div>
            </section>
          </div>
        )}
        </main>
      <Footer />
    </>
  );
}
