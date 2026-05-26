import React, { useEffect, useState } from 'react';
import ReactDOM from 'react-dom/client';
import {
  ArrowRight,
  BrainCircuit,
  BriefcaseBusiness,
  CalendarDays,
  CheckCircle2,
  Cloud,
  Code2,
  Database,
  ExternalLink,
  Gauge,
  Globe2,
  Handshake,
  Layers3,
  LockKeyhole,
  Mail,
  Menu,
  MapPin,
  MessageSquare,
  Network,
  Phone,
  Rocket,
  ShieldCheck,
  Smartphone,
  Sparkles,
  X,
} from 'lucide-react';
import './styles.css';

const services = [
  {
    icon: Code2,
    title: 'Product Engineering',
    text: 'Web platforms, dashboards, APIs, and internal tools.',
    points: ['Product planning', 'Full-stack builds', 'Launch support'],
  },
  {
    icon: Smartphone,
    title: 'Mobile App Development',
    text: 'Mobile apps for customers, teams, and operations.',
    points: ['React Native', 'App store setup', 'Analytics'],
  },
  {
    icon: Cloud,
    title: 'Cloud & DevOps',
    text: 'Reliable AWS deployments, pipelines, and monitoring.',
    points: ['CI/CD', 'Docker setup', 'Backups'],
  },
  {
    icon: BrainCircuit,
    title: 'AI & Automation',
    text: 'Automation and AI features that reduce manual work.',
    points: ['LLM features', 'Workflow automation', 'Reports'],
  },
];

const showcases = [
  {
    title: 'Startup landing website',
    type: 'Brand page, contact form, SEO setup',
    result: 'Fast launch for a new business idea',
  },
  {
    title: 'Online booking system',
    type: 'Appointments, calendar, customer messages',
    result: 'Simple workflow for service startups',
  },
  {
    title: 'Small business dashboard',
    type: 'Orders, customers, payments, reports',
    result: 'Easy daily tracking for founders',
  },
  {
    title: 'MVP web application',
    type: 'Login, dashboard, database, admin panel',
    result: 'First version ready for real users',
  },
  {
    title: 'E-commerce starter store',
    type: 'Products, cart, checkout, order emails',
    result: 'Sell online with a clean store setup',
  },
  {
    title: 'Automation mini system',
    type: 'Forms, notifications, documents, reports',
    result: 'Less manual work for a small team',
  },
];

const industries = [
  'SaaS startups',
  'Retail and e-commerce',
  'Professional services',
  'Logistics and operations',
  'Education platforms',
  'Fintech workflows',
];

const capabilities = [
  'React, Next.js, and TypeScript frontends',
  'Node.js, Python, and API-first backends',
  'PostgreSQL, MongoDB, Redis, and data modelling',
  'AWS deployment, Docker, CI/CD, and monitoring',
  'Authentication, roles, security, and audit flows',
  'Performance tuning, testing, and maintainable handover',
];

const techStack = [
  'React',
  'Next.js',
  'TypeScript',
  'Node.js',
  'Python',
  'FastAPI',
  'PostgreSQL',
  'MongoDB',
  'Redis',
  'AWS',
  'Docker',
  'GitHub Actions',
  'Terraform',
  'React Native',
  'Stripe',
  'OpenAI',
];

const processSteps = [
  {
    label: 'Discover',
    value: 'We clarify business goals, user needs, risks, and the smallest useful version of the product.',
  },
  {
    label: 'Design',
    value: 'We turn the scope into wireframes, system architecture, milestones, and a realistic delivery plan.',
  },
  {
    label: 'Build',
    value: 'We ship in focused sprints with demos, feedback loops, code reviews, and working environments.',
  },
  {
    label: 'Launch',
    value: 'We deploy, monitor, document, and support the product so your team can operate it confidently.',
  },
];

const testimonials = [
  {
    quote: 'Clear planning, fast delivery, and a polished first release.',
    author: 'Aditya Perera',
    role: 'Co-founder, SaaS startup',
    initials: 'AP',
  },
  {
    quote: 'Technical decisions were explained clearly and delivered on schedule.',
    author: 'Tanya Wickramasinghe',
    role: 'Founder, service business',
    initials: 'TW',
  },
  {
    quote: 'Strong ownership from idea to launch.',
    author: 'Roshan Fernando',
    role: 'Product lead, operations project',
    initials: 'RF',
  },
];

const packages = [
  {
    title: 'MVP Build',
    timeline: '6-10 weeks',
    description: 'For founders validating a product with a polished first release.',
  },
  {
    title: 'Business System',
    timeline: '4-8 weeks',
    description: 'For teams replacing spreadsheets and manual workflows with custom software.',
  },
  {
    title: 'Cloud Modernization',
    timeline: '2-6 weeks',
    description: 'For products that need cleaner deployments, better reliability, and monitoring.',
  },
];

const faqs = [
  {
    question: 'Can you work with an existing codebase?',
    answer: 'Yes. We audit the codebase, identify risks, and plan the next release.',
  },
  {
    question: 'Do you offer support after launch?',
    answer: 'Yes. We support monitoring, fixes, updates, backups, and deployments.',
  },
  {
    question: 'Can you build both design and development?',
    answer: 'Yes. We handle planning, UI, engineering, QA, deployment, and documentation.',
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleInquirySubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get('name') || '');
    const email = String(formData.get('email') || '');
    const projectType = String(formData.get('projectType') || '');
    const message = String(formData.get('message') || '');
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Project type: ${projectType}`,
      '',
      message,
    ].join('\n');

    window.location.href = `mailto:office@nexoralabs.lk?subject=${encodeURIComponent(
      'New project inquiry',
    )}&body=${encodeURIComponent(body)}`;
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -48px 0px' },
    );

    document.querySelectorAll<HTMLElement>('.reveal').forEach((el) => {
      const parent = el.parentElement;
      const revealSiblings = parent
        ? Array.from(parent.children).filter((child) => child.classList.contains('reveal'))
        : [];
      const revealIndex = Math.max(0, revealSiblings.indexOf(el));

      el.style.setProperty('--reveal-index', String(revealIndex));
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const media = window.matchMedia('(max-width: 980px)');
    const handleChange = () => {
      if (!media.matches) setMenuOpen(false);
    };

    handleChange();
    media.addEventListener('change', handleChange);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      media.removeEventListener('change', handleChange);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <>
      <header className={`site-header${menuOpen ? ' menu-open' : ''}`}>
        <div className="header-bar">
          <a className="brand" href="#top" aria-label="Aura Pc Factory home" onClick={() => setMenuOpen(false)}>
            <img src="/nexora-mark.svg" alt="" />
            <span>Aura Pc Factory</span>
          </a>
          <button
            className="nav-toggle"
            type="button"
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={menuOpen}
            aria-controls="primary-nav"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <div className="header-menu" id="primary-nav" data-open={menuOpen ? 'true' : 'false'}>
          <nav aria-label="Primary navigation">
            <a href="#services" onClick={() => setMenuOpen(false)}>
              Services
            </a>
            <a href="#process" onClick={() => setMenuOpen(false)}>
              Process
            </a>
            <a href="#contact" onClick={() => setMenuOpen(false)}>
              Contact
            </a>
          </nav>
          <a className="nav-cta" href="#contact" onClick={() => setMenuOpen(false)}>
            Start a project <ArrowRight size={16} />
          </a>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-copy">
            <span className="eyebrow">
              <Sparkles size={14} /> Software studio for ambitious teams
            </span>
            <h1>Modern software for growing businesses.</h1>
            <p>
              Aura Pc Factory builds clean web platforms, mobile apps, cloud systems, and automation
              tools for teams that want software that looks good and works reliably.
            </p>
            <div className="hero-actions">
              <a className="button primary" href="#contact">
                Discuss your project <ArrowRight size={16} />
              </a>
              <a className="button secondary" href="#services">
                Explore services
              </a>
            </div>
            <div className="hero-stats" aria-label="Company highlights">
              <div>
                <strong>12+</strong>
                <span>Products shipped</span>
              </div>
              <div>
                <strong>6</strong>
                <span>Core service areas</span>
              </div>
              <div>
                <strong>24h</strong>
                <span>Typical first response</span>
              </div>
            </div>
          </div>

          <div className="hero-visual" aria-label="Software delivery dashboard preview">
            <div className="visual-topline">
              <span />
              <span />
              <span />
            </div>
            <div className="visual-body">
              <div className="visual-summary">
                <div>
                  <small>Delivery health</small>
                  <strong>On track</strong>
                </div>
                <Gauge size={34} />
              </div>
              <img src="/cloud-architecture.svg" alt="" />
              <div className="visual-grid">
                <div>
                  <Code2 size={18} />
                  <span>Frontend</span>
                </div>
                <div>
                  <Database size={18} />
                  <span>Data</span>
                </div>
                <div>
                  <Network size={18} />
                  <span>APIs</span>
                </div>
                <div>
                  <ShieldCheck size={18} />
                  <span>Security</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="trust-band reveal" aria-label="What Aura Pc Factory offers">
          <div>
            <BriefcaseBusiness size={20} />
            <strong>Complete product delivery</strong>
            <span>Strategy, UI, engineering, cloud deployment, QA, and support.</span>
          </div>
          <div>
            <Handshake size={20} />
            <strong>Direct collaboration</strong>
            <span>You work with the people planning and building your software.</span>
          </div>
          <div>
            <LockKeyhole size={20} />
            <strong>Production-minded builds</strong>
            <span>Secure, maintainable systems with documentation and ownership transfer.</span>
          </div>
        </section>

        <section className="section split" id="about">
          <div className="reveal">
            <span className="section-kicker">About</span>
            <h2>A practical engineering partner for serious digital products.</h2>
          </div>
          <div className="content-stack">
            <p className="lead reveal">
              Aura Pc Factory is a Colombo-based software company creating modern digital products for
              startups and growing businesses.
            </p>
            <p className="reveal">
              We keep the process clear, the design simple, and the engineering ready for real use.
            </p>
            <div className="mini-metrics reveal">
              <div>
                <strong>2025</strong>
                <span>Founded</span>
              </div>
              <div>
                <strong>100%</strong>
                <span>Client code ownership</span>
              </div>
              <div>
                <strong>Agile</strong>
                <span>Weekly demos</span>
              </div>
            </div>
          </div>
        </section>

        <section className="section muted" id="services">
          <div className="section-heading reveal">
            <span className="section-kicker">Services</span>
            <h2>Services made easy to understand.</h2>
            <p>
              Pick the support you need. We handle design, development, cloud, automation, and launch.
            </p>
          </div>
          <div className="service-grid">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <article className="service-card reveal" key={service.title}>
                  <div className="card-icon">
                    <Icon size={22} />
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                  <ul>
                    {service.points.map((point) => (
                      <li key={point}>
                        <CheckCircle2 size={15} />
                        {point}
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </section>

        <section className="section showcase-section">
          <div className="section-heading reveal compact-heading">
            <span className="section-kicker">Our works</span>
            <h2>Startup projects we can build.</h2>
          </div>
          <div className="showcase-grid">
            {showcases.map((item) => (
              <article className="showcase-card reveal" key={item.title}>
                <div className="showcase-copy">
                  <span>{item.type}</span>
                  <h3>{item.title}</h3>
                  <p>{item.result}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section split muted">
          <div className="reveal">
            <span className="section-kicker">Industries</span>
            <h2>Built for teams that want faster digital operations.</h2>
          </div>
          <div className="industry-grid">
            {industries.map((industry) => (
              <div className="industry-item reveal" key={industry}>
                <Layers3 size={18} />
                <span>{industry}</span>
              </div>
            ))}
          </div>
        </section>

        <div className="stack-section" aria-label="Technologies we work with">
          <div className="stack-track">
            {[...techStack, ...techStack].map((tech, i) => (
              <span className="stack-item" key={`${tech}-${i}`}>
                {tech}
              </span>
            ))}
          </div>
        </div>

        <section className="section capabilities">
          <div className="capabilities-intro reveal">
            <span className="section-kicker">Technology</span>
            <h2>Modern stack. Clean handover.</h2>
            <p>
              Proven tools, documented systems, and code your team can own.
            </p>
          </div>
          <ul>
            {capabilities.map((item) => (
              <li key={item} className="reveal">
                <CheckCircle2 size={16} />
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className="section process-section" id="process">
          <div className="section-heading reveal">
            <span className="section-kicker">Process</span>
            <h2>Simple delivery process.</h2>
          </div>
          <div className="process-grid">
            {processSteps.map((step, index) => (
              <article className="process-card reveal" key={step.label}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <h3>{step.label}</h3>
                <p>{step.value}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section muted">
          <div className="section-heading reveal">
            <span className="section-kicker">Engagements</span>
            <h2>Clear ways to start.</h2>
          </div>
          <div className="package-grid">
            {packages.map((item) => (
              <article className="package-card reveal" key={item.title}>
                <Rocket size={22} />
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <span>
                  <CalendarDays size={15} />
                  {item.timeline}
                </span>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="testimonials">
          <div className="section-heading reveal">
            <span className="section-kicker">Client feedback</span>
            <h2>What clients value.</h2>
          </div>
          <div className="testimonials-grid">
            {testimonials.map((item) => (
              <article className="testimonial-card reveal" key={item.author}>
                <MessageSquare size={22} />
                <p>{item.quote}</p>
                <div className="testimonial-author">
                  <div>{item.initials}</div>
                  <span>
                    <strong>{item.author}</strong>
                    {item.role}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section split muted">
          <div className="reveal">
            <span className="section-kicker">FAQ</span>
            <h2>Quick answers before starting.</h2>
          </div>
          <div className="faq-list">
            {faqs.map((item) => (
              <article className="faq-item reveal" key={item.question}>
                <h3>{item.question}</h3>
                <p>{item.answer}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="cta-banner reveal">
          <h2>Ready to build a modern digital product?</h2>
          <p>
            Send the idea. We will clarify the scope and suggest the next practical step.
          </p>
          <a className="button primary light" href="#contact">
            Start the conversation <ArrowRight size={16} />
          </a>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-copy reveal">
            <span className="section-kicker">Contact</span>
            <h2>Tell us about your project.</h2>
            <p>
              Share the goal, timeline, and current stage. We will reply with a clear next step.
            </p>
            <div className="contact-links">
              <a href="mailto:office@nexoralabs.lk">
                <Mail size={18} />
                office@nexoralabs.lk
              </a>
              <a href="tel:+94762310794">
                <Phone size={18} />
                +94 76 231 0794
              </a>
              <span>
                <MapPin size={18} />
                Colombo, Sri Lanka
              </span>
              <span>
                <Globe2 size={18} />
                www.nexoralabs.lk
              </span>
            </div>
          </div>
          <form className="contact-form reveal" onSubmit={handleInquirySubmit}>
            <label>
              Name
              <input type="text" name="name" placeholder="Your name" />
            </label>
            <label>
              Email
              <input type="email" name="email" placeholder="you@company.com" />
            </label>
            <label>
              Project type
              <select name="projectType" defaultValue="">
                <option value="" disabled>
                  Select one
                </option>
                <option>New software product</option>
                <option>Website or portfolio</option>
                <option>Mobile app</option>
                <option>Automation or AI workflow</option>
                <option>Cloud or DevOps support</option>
              </select>
            </label>
            <label>
              Message
              <textarea name="message" rows={5} placeholder="Briefly describe the project, goals, and timeline." />
            </label>
            <button className="button primary" type="submit">
              Send inquiry <ArrowRight size={16} />
            </button>
          </form>
        </section>
      </main>

      <footer>
        <div className="footer-grid">
          <div className="footer-brand-col">
            <a className="brand footer-brand" href="#top">
              <img src="/nexora-mark.svg" alt="" />
              <span>Aura Pc Factory</span>
            </a>
            <p>Software design, engineering, cloud, automation, and support for growing teams.</p>
          </div>
          <div>
            <h3>Company</h3>
            <a href="#about">About</a>
            <a href="#process">Process</a>
          </div>
          <div>
            <h3>Services</h3>
            <a href="#services">Product Engineering</a>
            <a href="#services">Mobile Apps</a>
            <a href="#services">Cloud & DevOps</a>
          </div>
          <div>
            <h3>Contact</h3>
            <a href="mailto:office@nexoralabs.lk">office@nexoralabs.lk</a>
            <a href="tel:+94762310794">+94 76 231 0794</a>
            <a href="#contact">
              Project inquiry <ExternalLink size={14} />
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <small>(c) 2026 Aura Pc Factory. All rights reserved.</small>
          <small>Founded 2025. Colombo, Sri Lanka.</small>
        </div>
      </footer>
    </>
  );
}

export default App;

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
