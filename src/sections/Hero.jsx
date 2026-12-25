import { useEffect, useRef } from 'react';
import FaceIcon from '../components/FaceIcon.jsx';
import '../styles/hero.css';

const beforeFace = ['P', 'O', 'R', 'T', 'F'];
const afterFace = ['L', 'I', 'O'];

export default function Hero() {
  const heroRef = useRef(null);

  useEffect(() => {
    const svg = heroRef.current?.querySelector('.face svg');
    if (!svg) return;
    const eyes = svg.querySelectorAll('.ball');
    const centers = [475, 758];

    const onPointerMove = (event) => {
      const matrix = svg.getScreenCTM();
      if (!matrix) return;
      const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse());
      eyes.forEach((eye, index) => {
        const dx = point.x - centers[index];
        const dy = point.y - 697;
        const distance = Math.hypot(dx, dy) || 1;
        const amount = Math.min(distance / 180, 1);
        const maxY = dy < 0 ? 9 : 14;
        const x = (dx / distance) * 28 * amount;
        const y = (dy / distance) * maxY * amount;
        eye.style.transform = `translate(${x}px, ${y}px)`;
      });
    };

    const onPointerLeave = () => {
      eyes.forEach((eye) => {
        eye.style.transform = 'translate(0px, 0px)';
      });
    };

    window.addEventListener('pointermove', onPointerMove);
    document.addEventListener('pointerleave', onPointerLeave);
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  return (
    <section className="hero-page" ref={heroRef} aria-label="Portfolio 2027">
      <div className="portfolio-wordmark">
        {beforeFace.map((letter, i) => (
          <span className="reveal-letter" style={{ animationDelay: `${0.2 + i * 0.2}s` }} key={`${letter}-${i}`}>
            <span className="portfolio-letter" style={{ '--i': i }}>{letter}</span>
          </span>
        ))}
        <div className="face reveal-letter" style={{ animationDelay: '1.8s' }}><FaceIcon /></div>
        {afterFace.map((letter, i) => (
          <span className="reveal-letter" style={{ animationDelay: `${1.2 + i * 0.2}s` }} key={`${letter}-${i}`}>
            <span className="portfolio-letter" style={{ '--i': beforeFace.length + i }}>{letter}</span>
          </span>
        ))}
        <span className="year-label">2027</span>
      </div>
    </section>
  );
}
