import { useState, useEffect } from 'react';
import diatrackImg from '../assets/diatrack.svg';
import diatrack1Img from '../assets/diatrack-1.jpg';
import diatrack2Img from '../assets/diatrack-2.jpg';
import diatrack14Img from '../assets/diatrack-14.jpg';
import diatrack15Img from '../assets/diatrack-15.jpg';
import diatrackMobile1Img from '../assets/diatrack-mobile-1.jpg';
import diatrackMobile2Img from '../assets/diatrack-mobile-2.jpg';
import diatrackMobile3Img from '../assets/diatrack-mobile-3.jpg';
import diatrackMobile4Img from '../assets/diatrack-mobile-4.jpg';
import diatrackMobile5Img from '../assets/diatrack-mobile-5.jpg';
import diatrackMobile6Img from '../assets/diatrack-mobile-6.jpg';
import diatrackMobile7Img from '../assets/diatrack-mobile-7.jpg';
import renalsight1Img from '../assets/renalsight-1.jpg';
import renalsight2Img from '../assets/renalsight-2.jpg';
import diasight1Img from '../assets/diasight-1.jpg';
import diasightImg from '../assets/diasight.png';
import hospitalImg from '../assets/hospital.png';
import attritionriskImg from '../assets/attritionrisk.png';
import logsyncImg from '../assets/logsync.png';
import mysteryImg from '../assets/mystery.png';
import ghostImg from '../assets/ghost.png';

const ImageWithSkeleton = ({ src, alt, ...props }) => {
  const [loaded, setLoaded] = useState(false);

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', ...props.style }}>
      {!loaded && (
        <div className="skeleton" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}></div>
      )}
      <img
        src={src}
        alt={alt}
        onLoad={() => setLoaded(true)}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'contain',
          opacity: loaded ? 1 : 0,
          transition: 'opacity 0.3s',
        }}
      />
    </div>
  );
};

export default function Projects() {
  const [showAll, setShowAll] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeLaptopSlide, setActiveLaptopSlide] = useState(0);
  const [activePhoneSlide, setActivePhoneSlide] = useState(0);
  const [mockupView, setMockupView] = useState('web');

  // Reset slide when modal project changes
  useEffect(() => {
    setActiveLaptopSlide(0);
    setActivePhoneSlide(0);
    setMockupView('web');
  }, [selectedProject]);

  // Lock body scroll when modal is active
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedProject]);

  const projects = [
    {
      title: "DiaTrack",
      subtitle: "Hybrid XAI-Enabled Diabetes Care Management System",
      description: "DiaTrack is a comprehensive diabetes care management system that combines cutting-edge AI technology with user-friendly interfaces. The system provides real-time monitoring, predictive analytics, and personalized recommendations for diabetes patients.",
      award: "🏆 Best Thesis",
      technologies: ["React", "Supabase", "Python", "CSS"],
      link: "https://diatrack-cict.vercel.app/",
      image: diatrackImg,
      laptopScreens: [
        { src: diatrack2Img, alt: "DiaTrack — Login" },
        { src: diatrack1Img, alt: "DiaTrack — Dashboard" },
        { src: diatrack14Img, alt: "DiaTrack — Reports" },
        { src: diatrack15Img, alt: "DiaTrack — Patient Profile" }
      ],
      mobileScreens: [
        { src: diatrackMobile5Img, alt: "DiaTrack Mobile — Welcome" },
        { src: diatrackMobile4Img, alt: "DiaTrack Mobile — Setup Complete" },
        { src: diatrackMobile3Img, alt: "DiaTrack Mobile — Login" },
        { src: diatrackMobile7Img, alt: "DiaTrack Mobile — Dashboard" },
        { src: diatrackMobile2Img, alt: "DiaTrack Mobile — Submit Health Metric" },
        { src: diatrackMobile6Img, alt: "DiaTrack Mobile — Calorie Tracker" },
        { src: diatrackMobile1Img, alt: "DiaTrack Mobile — Risk Classification" }
      ]
    },
    {
      title: "DiaSight",
      subtitle: "Non-Invasive Diabetic Retinopathy Risk Stratification",
      description: "DiaSight is an innovative application that uses advanced machine learning algorithms to assess diabetic retinopathy risk without invasive procedures. It provides early detection and risk stratification to help prevent vision loss in diabetic patients.",
      technologies: ["React", "Supabase", "Python", "CSS"],
      link: "https://diasight.ph",
      image: diasightImg,
      laptopScreens: [
        { src: diasight1Img, alt: "DiaSight — Landing Page" }
      ]
    },
    {
      title: "RenalSight",
      subtitle: "Democratizing Nephrology.",
      description: "Transforming standard laboratory telemetry into high-fidelity prognostic insights. By utilizing routine biomarkers—eliminating the dependency on prohibitive diagnostic imaging—RenalSight deploys accessible, highly precise Chronic Kidney Disease (CKD) risk stratification to any clinical environment.",
      technologies: ["React", "Convex"],
      link: "https://renal-sight.vercel.app/",
      image: mysteryImg,
      laptopScreens: [
        { src: renalsight2Img, alt: "RenalSight — Overview" },
        { src: renalsight1Img, alt: "RenalSight — Kidney Twin" }
      ]
    },
    {
      title: "PhantomWake",
      subtitle: "Maritime intelligence for dark vessel search corridors",
      description: "A maritime intelligence system that uses AI to predict search corridors for dark vessels and enhance maritime monitoring. Phantom Wake reads satellite radar that doesn't need a vessel's cooperation. Global Fishing Watch already flags every ship as matched or dark. We turn that flag into three tools: a playback map, a predicted path, and a hotspot ledger.",
      technologies: ["TypeScript", "Convex"],
      link: "#",
      image: ghostImg
    },
    {
      title: "Capiz Doctor's Hospital",
      subtitle: "Operational Intelligence Dashboard",
      description: "Built a Streamlit dashboard in Python to track hospital KPIs, staffing efficiency, readmission risk, and inventory performance. It provides interactive visuals to support operational decisions.",
      technologies: ["Python", "Streamlit"],
      link: "https://github.com/LanceMasigon/hospital-dashboard",
      image: hospitalImg
    },
    {
      title: 'Employee Attrition Risk',
      subtitle: 'Analyzing employee attrition risk and identify key drivers using HR data',
      description: 'An advanced analytics solution that uses machine learning to predict employee attrition risk and identify key factors contributing to employee turnover. The system helps HR departments take proactive measures to retain valuable talent and improve workplace satisfaction.',
      technologies: ['Python', 'Pandas', 'Scikit-Learn'],
      link: '#',
      image: attritionriskImg
    },
    {
      title: 'LogSync',
      subtitle: 'Creates internship journals by mapping GitHub activity',
      description: 'LogSync AI transforms your GitHub commits into professional daily work journals. Map your coding activity to a standard 9-to-5 schedule with AI-powered descriptions.',
      technologies: ['TypeScript', 'Tailwind', 'Convex'],
      link: 'https://log-sync.vercel.app/',
      image: logsyncImg
    },
    {
      title: 'Budget Buddy',
      subtitle: 'A personal finance management application.',
      description: 'A personal finance management application that helps users track income and expenses, manage multiple wallets, create budgets, and monitor savings goals through an intuitive and data-driven platform.',
      technologies: ['Flutter', 'Convex'],
      link: '#',
      image: mysteryImg
    }
  ];

  const displayed = showAll ? projects : projects.slice(0, 4);

  // Re-trigger scroll animations when the list expands
  useEffect(() => {
    const revealEls = document.querySelectorAll('#projects .reveal:not(.in)');
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(el => io.observe(el));
  }, [showAll]);

  return (
    <section id="projects">
      <div className="eyebrow mono reveal">Projects</div>
      <h2 className="section-title reveal">Selected Work</h2>
      <div className="proj-grid">
        {displayed.map((p, i) => (
          <div 
            className={`proj-card reveal ${showAll && i >= 4 ? 'in' : ''}`} 
            key={i}
            onClick={() => setSelectedProject(p)}
            style={{ cursor: 'pointer', overflow: 'hidden' }}
          >
            <div style={{ 
              width: '100%', 
              height: '140px',
              borderBottom: '1px solid var(--line)',
              marginBottom: '16px',
              backgroundColor: 'transparent',
              overflow: 'hidden'
            }}>
              <ImageWithSkeleton src={p.image} alt={p.title} />
            </div>
            <div style={{ padding: '0 16px 16px 16px', display: 'flex', flexDirection: 'column', height: 'calc(100% - 156px)' }}>
              <h3 style={{ margin: '0 0 8px 0' }}>{p.title}</h3>
              {p.award && (
                <div style={{ display: 'inline-block', padding: '4px 10px', background: 'rgba(234,179,8,.1)', color: '#ca8a04', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 'bold', marginBottom: '8px', alignSelf: 'flex-start' }}>
                  {p.award}
                </div>
              )}
              <div style={{ fontSize: '0.85rem', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--muted)', marginBottom: '16px' }}>
                {p.subtitle}
              </div>
              <div className="stack" style={{ marginTop: 'auto' }}>
                {p.technologies.map(s => <span className="swatch" key={s}>{s}</span>)}
              </div>
            </div>
          </div>
        ))}
      </div>
      {projects.length > 4 && (
        <div className="reveal" style={{ marginTop: '40px', display: 'flex', justifyContent: 'center' }}>
          <button className="btn primary" onClick={() => setShowAll(!showAll)}>
            {showAll ? 'Show less' : 'See all projects ↓'}
          </button>
        </div>
      )}

      {/* Project Modal */}
      {selectedProject && (
        <div className="modal-backdrop" onClick={() => setSelectedProject(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedProject(null)}>
              ✕
            </button>
            <div className="modal-image" style={{ position: 'relative', overflow: 'hidden' }}>
              <ImageWithSkeleton src={selectedProject.image} alt={selectedProject.title} />
            </div>
            <h2 style={{ margin: '0 0 8px 0', color: 'var(--ink)' }}>{selectedProject.title}</h2>
            {selectedProject.award && (
              <div style={{ display: 'inline-block', padding: '4px 10px', background: 'rgba(234,179,8,.1)', color: '#ca8a04', borderRadius: '20px', fontSize: '0.85rem', fontWeight: 'bold', marginBottom: '12px' }}>
                {selectedProject.award}
              </div>
            )}
            <div style={{ fontSize: '1rem', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--accent)', marginBottom: '20px' }}>
              {selectedProject.subtitle}
            </div>
            
            <p style={{ color: 'var(--muted)', margin: '0 0 24px 0', lineHeight: 1.7, fontSize: '1.05rem' }}>
              {selectedProject.description}
            </p>

            {(selectedProject.laptopScreens || selectedProject.mobileScreens) && (
              <div style={{ marginBottom: '24px' }}>
                {selectedProject.laptopScreens && selectedProject.mobileScreens && (
                  <div className="mockup-toggle">
                    <button
                      type="button"
                      className={`mockup-toggle-btn ${mockupView === 'web' ? 'active' : ''}`}
                      onClick={() => setMockupView('web')}
                    >
                      Web
                    </button>
                    <button
                      type="button"
                      className={`mockup-toggle-btn ${mockupView === 'mobile' ? 'active' : ''}`}
                      onClick={() => setMockupView('mobile')}
                    >
                      Mobile
                    </button>
                  </div>
                )}

                {mockupView === 'web' && selectedProject.laptopScreens && (
                  <div className="laptop-wrap">
                    <div className="laptop-mockup">
                      <div className="laptop-lid">
                        <div className="laptop-camera" />
                        <div className="laptop-screen scrollable">
                          <img
                            key={activeLaptopSlide}
                            src={selectedProject.laptopScreens[activeLaptopSlide].src}
                            alt={selectedProject.laptopScreens[activeLaptopSlide].alt}
                            className="laptop-slide-scroll"
                          />
                        </div>
                      </div>
                      <div className="laptop-base">
                        <div className="laptop-notch" />
                      </div>
                    </div>
                    {selectedProject.laptopScreens.length > 1 && (
                      <div className="mockup-nav">
                        <button
                          type="button"
                          className="mockup-arrow"
                          aria-label="Previous laptop screenshot"
                          onClick={() => setActiveLaptopSlide((prev) => (prev - 1 + selectedProject.laptopScreens.length) % selectedProject.laptopScreens.length)}
                        >
                          ‹
                        </button>
                        <div className="laptop-dots">
                          {selectedProject.laptopScreens.map((_, idx) => (
                            <button
                              key={idx}
                              type="button"
                              aria-label={`View laptop screenshot ${idx + 1}`}
                              className={`laptop-dot ${idx === activeLaptopSlide ? 'active' : ''}`}
                              onClick={() => setActiveLaptopSlide(idx)}
                            />
                          ))}
                        </div>
                        <button
                          type="button"
                          className="mockup-arrow"
                          aria-label="Next laptop screenshot"
                          onClick={() => setActiveLaptopSlide((prev) => (prev + 1) % selectedProject.laptopScreens.length)}
                        >
                          ›
                        </button>
                      </div>
                    )}
                  </div>
                )}

                {mockupView === 'mobile' && selectedProject.mobileScreens && (
                  <div className="phone-wrap">
                    <div className="phone-mockup">
                      <div className="phone-notch" />
                      <div className="phone-screen scrollable">
                        <img
                          key={activePhoneSlide}
                          src={selectedProject.mobileScreens[activePhoneSlide].src}
                          alt={selectedProject.mobileScreens[activePhoneSlide].alt}
                          className="phone-slide-scroll"
                        />
                      </div>
                    </div>
                    {selectedProject.mobileScreens.length > 1 && (
                      <div className="mockup-nav">
                        <button
                          type="button"
                          className="mockup-arrow"
                          aria-label="Previous mobile screenshot"
                          onClick={() => setActivePhoneSlide((prev) => (prev - 1 + selectedProject.mobileScreens.length) % selectedProject.mobileScreens.length)}
                        >
                          ‹
                        </button>
                        <div className="laptop-dots">
                          {selectedProject.mobileScreens.map((_, idx) => (
                            <button
                              key={idx}
                              type="button"
                              aria-label={`View mobile screenshot ${idx + 1}`}
                              className={`laptop-dot ${idx === activePhoneSlide ? 'active' : ''}`}
                              onClick={() => setActivePhoneSlide(idx)}
                            />
                          ))}
                        </div>
                        <button
                          type="button"
                          className="mockup-arrow"
                          aria-label="Next mobile screenshot"
                          onClick={() => setActivePhoneSlide((prev) => (prev + 1) % selectedProject.mobileScreens.length)}
                        >
                          ›
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            <div style={{ marginBottom: '24px' }}>
              <h4 style={{ margin: '0 0 10px 0', color: 'var(--ink)', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Tech Stack</h4>
              <div className="stack" style={{ gap: '8px' }}>
                {selectedProject.technologies.map(s => <span className="swatch" key={s} style={{ fontSize: '0.9rem', padding: '6px 12px' }}>{s}</span>)}
              </div>
            </div>

            {selectedProject.link !== '#' && (
              <a className="btn primary" href={selectedProject.link} target="_blank" rel="noopener noreferrer" style={{ width: '100%', justifyContent: 'center', padding: '12px' }}>
                Open Project
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
              </a>
            )}
          </div>
        </div>
      )}
    </section>
  );
}