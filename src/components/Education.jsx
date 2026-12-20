import { useRef } from 'react';
import { education } from '../content';
import Label from './Label';
import Scene from './Scene';
import Title from './Title';

export default function Education() {
  const line = useRef(null);
  const onFrame = ({ enter, p, mode }) => {
    line.current.style.transform = `scaleX(${mode === 'plain' ? 1 : Math.min(1, enter * 0.3 + p)})`;
  };

  return (
    <Scene id="education" className="paper" lead="#F2F2F2" hold={(vw, vh) => vh * 0.5} onFrame={onFrame}>
      <div className="flex-1 flex items-center px-6 md:px-14 py-20">
        <div className="w-full max-w-[1400px] mx-auto">
          <Label>Academic track</Label>
          <Title className="mt-6 text-[min(9vw,5rem)] md:text-[min(5.5rem,10vh)] leading-none" lines={[['Education']]} />
          <div ref={line} className="mt-8 h-1.5 bg-red origin-left" />
          <ol className="mt-8 grid gap-5 lg:grid-cols-3 lg:pb-16">
            {education.map((entry, i) => (
              <li key={entry.school} data-lag={80 + i * 130} className="step">
                <article className="navy-card min-h-[min(21rem,42vh)]">
                  <p className="text-xs font-bold uppercase tracking-widest opacity-70">{entry.dates}</p>
                  <h3 className="font-display uppercase text-xl md:text-2xl leading-tight mt-3">{entry.school}</h3>
                  <p className="mt-2">{entry.level}</p>
                  <p className="text-sm opacity-70">{entry.place}</p>
                  <p className="mt-auto pt-6 border-b border-current/30">
                    <span className="block text-xs font-bold uppercase tracking-widest opacity-70">{entry.score.label}</span>
                    <span className="font-display text-[min(4rem,10vh)] leading-none">{entry.score.value}</span>
                  </p>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Scene>
  );
}
