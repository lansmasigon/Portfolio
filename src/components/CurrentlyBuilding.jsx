import { useState, useEffect } from 'react';
import logoImg from '../assets/juanitos-1.png';
import heroImg from '../assets/juanitos-2.jpg';
import bookingImg from '../assets/juanitos-3.png';

const slides = [
  { src: logoImg, alt: "Juanito's Resort — Brand" },
  { src: heroImg, alt: "Juanito's Resort — Landing Page" },
  { src: bookingImg, alt: "Juanito's Resort — Booking Form" }
];

export default function CurrentlyBuilding() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="building">
      <div className="eyebrow mono reveal">Currently Building</div>
      <div className="building-grid">
        <div className="reveal laptop-wrap">
          <div className="laptop-mockup">
            <div className="laptop-lid">
              <div className="laptop-camera" />
              <div className="laptop-screen">
                {slides.map((slide, idx) => (
                  <img
                    key={idx}
                    src={slide.src}
                    alt={slide.alt}
                    className={`laptop-slide ${idx === activeSlide ? 'active' : ''}`}
                  />
                ))}
              </div>
            </div>
            <div className="laptop-base">
              <div className="laptop-notch" />
            </div>
          </div>
          {slides.length > 1 && (
            <div className="mockup-nav">
              <button
                type="button"
                className="mockup-arrow"
                aria-label="Previous screenshot"
                onClick={() => setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length)}
              >
                ‹
              </button>
              <div className="laptop-dots">
                {slides.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    aria-label={`View screenshot ${idx + 1}`}
                    className={`laptop-dot ${idx === activeSlide ? 'active' : ''}`}
                    onClick={() => setActiveSlide(idx)}
                  />
                ))}
              </div>
              <button
                type="button"
                className="mockup-arrow"
                aria-label="Next screenshot"
                onClick={() => setActiveSlide((prev) => (prev + 1) % slides.length)}
              >
                ›
              </button>
            </div>
          )}
        </div>

        <div className="reveal building-info">
          <h3 style={{ fontSize: '1.5rem', marginBottom: '6px' }}>Juanito&apos;s Resort</h3>
          <div style={{ fontSize: '0.85rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--accent-ink)', marginBottom: '14px' }}>
            Hotel, Resort &amp; Catering — Tangalan, Aklan
          </div>
          <p style={{ color: 'var(--muted)', fontSize: '0.96rem', lineHeight: 1.7, margin: '0 0 18px 0' }}>
            A reservation website for a resort in Tangalan, Aklan — featuring room availability booking, day-pass &amp; cottage reservations, Events, and a showcase of their pools and function halls.
          </p>
        </div>
      </div>
    </section>
  );
}
