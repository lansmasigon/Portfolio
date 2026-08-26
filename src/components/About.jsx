import { useState } from 'react';
import beanbag from '../assets/beanbag.png';

const ImageWithSkeleton = ({ src, alt, ...props }) => {
  const [loaded, setLoaded] = useState(false);

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', ...props.style }}>
      {!loaded && (
        <div className="skeleton" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', borderRadius: 'inherit' }}></div>
      )}
      <img
        src={src}
        alt={alt}
        onLoad={() => setLoaded(true)}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'contain',
          borderRadius: 'inherit',
          opacity: loaded ? 1 : 0,
          transition: 'opacity 0.3s',
        }}
      />
    </div>
  );
};

export default function About() {
  return (
    <section id="about" style={{ paddingBottom: '20px' }}>
      <div className="eyebrow mono reveal">About</div>
      <div className="about-grid">
        <div className="reveal">
          <p>I am a <span className="highlight-circle">Fullstack Developer</span> with a deep interest in UI/UX design. I enjoy building simple, clean, and user-friendly websites while continuously learning new technologies.</p>
          <p>When I'm not coding, I am exploring new ways to enhance standard development processes with modern tooling and design practices.</p>
        </div>
        <div className="reveal about-img-wrap" style={{ display: 'flex', justifyContent: 'center', marginTop: '-20px', position: 'relative', width: '100%', maxWidth: '300px', height: '300px', margin: '0 auto -30px auto' }}>
          <ImageWithSkeleton src={beanbag} alt="Relaxing on a beanbag" />
        </div>
      </div>
    </section>
  );
}