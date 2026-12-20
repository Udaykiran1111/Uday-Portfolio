import { useRef } from 'react';
import { profile, site } from '../content';
import { useReducedMotion, useReveal } from '../lib/motion';
import Label from './Label';
import Scene from './Scene';
import Title from './Title';

// Rises over the opening screen.
export default function Profile() {
  const ref = useRef(null);
  useReveal(ref, useReducedMotion());

  const [first, ...rest] = site.title.split(' ML ');

  return (
    <Scene id="profile" className="paper" lead="#F2F2F2" hold={(vw, vh) => vh * 0.3}>
      <div ref={ref} className="flex-1 flex items-center px-6 md:px-14 py-20">
        <div className="w-full max-w-[1400px] mx-auto">
          <Label>{profile.label}</Label>
          <Title className="leading-[1.05] text-[9.4vw] lg:text-[min(8.4vw,16vh)] mt-8" lines={[[first], [`ML ${rest.join(' ')}`, 'text-red']]} />
          <div className="mt-10 grid gap-6 lg:gap-16 lg:grid-cols-[1.7fr_1fr] items-start">
            <p data-reveal className="text-xl md:text-[min(2.6rem,5.2vh,3.1vw)] leading-snug">{profile.lead}</p>
            <p data-reveal className="text-base md:text-[min(1.5rem,3vh)] leading-relaxed opacity-80 lg:border-t-2 lg:border-red lg:pt-5">{profile.body}</p>
          </div>
        </div>
      </div>
    </Scene>
  );
}
