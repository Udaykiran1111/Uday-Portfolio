import { useRef } from 'react';
import { certificates } from '../content';
import Label from './Label';
import Scene from './Scene';
import Title from './Title';

const clamp = (v) => Math.min(1, Math.max(0, v));

// Pushes in from the right; the fan opens as you keep scrolling.
export default function Certificates() {
  const ref = useRef(null);
  const middle = (certificates.length - 1) / 2;

  const onFrame = ({ enter, p, mode }) => {
    const slots = ref.current?.querySelectorAll('.fan-slot') ?? [];
    const fanned = mode !== 'plain' && window.innerWidth >= 1024;
    const k = clamp(enter * 0.9 + p * 0.6);
    slots.forEach((slot, i) => {
      slot.style.translate = fanned ? `${(middle - i) * slot.offsetWidth * 0.92 * (1 - k)}px ${(1 - k) * 90}px` : '';
    });
  };

  return (
    <Scene id="certificates" className="paper" enter="left" mode="push" lead="#F2F2F2" hold={(vw, vh) => vh * 0.6} onFrame={onFrame}>
      <div ref={ref} className="cert-wrap flex-1 flex flex-col justify-center py-16">
        <div className="px-6 md:px-14 text-center">
          <Label className="max-w-[1400px] mx-auto justify-center">Credentials</Label>
          <Title className="mt-6 text-[min(8vw,4.5rem)] leading-none" lines={[['Certificates']]} />
        </div>
      <ul className="fan" data-lenis-prevent-touch>
        {certificates.map((cert, i) => (
          <li key={cert.title} className="fan-slot" style={{ '--r': `${(i - middle) * 7}deg`, '--y': `${(i - middle) ** 2 * 18}px`, zIndex: i }}>
            <article className="cert">
              <div className="cert-logo">
                {cert.logo
                  ? <img src={cert.logo} alt={`${cert.issuer} logo`} loading="lazy" />
                  : <span className="font-display text-2xl uppercase">{cert.issuer}</span>}
              </div>
              <h3 className="font-display uppercase text-base md:text-lg leading-tight mt-5">{cert.title}</h3>
              <p className="mt-auto pt-4 text-xs font-bold uppercase tracking-widest opacity-60">{[cert.issuer, cert.date].filter(Boolean).join(' · ')}</p>
              {cert.link && (
                <a className="pill self-start mt-4" href={cert.link} target="_blank" rel="noopener noreferrer">Verify ↗</a>
              )}
            </article>
          </li>
        ))}
      </ul>
      <p className="lg:hidden text-center text-xs font-bold uppercase tracking-widest opacity-60">Swipe →</p>
      </div>
    </Scene>
  );
}
