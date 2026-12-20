import { training } from '../content';
import Label from './Label';
import Title from './Title';

export default function Training() {
  return (
    <div id="training" className="paper strip-panel px-6 md:px-14 py-20">
      <div className="max-w-[1400px] mx-auto">
        <Label>Training</Label>
        <div className="mt-8 grid gap-8 lg:grid-cols-[2fr_1fr] items-end">
          <Title as="h2" className="text-[min(8.5vw,4rem)] md:text-[min(4rem,8vh)] leading-[1.05]" lines={[[training.title]]} />
          <p className="text-xl">
            {training.org}
            <span className="block mt-2 text-xs font-bold uppercase tracking-widest text-red">{training.dates}</span>
          </p>
        </div>
        <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:pb-16">
          {training.points.map((point, i) => (
            <li key={point} data-lag={60 + i * 90} className="step">
              <div className="navy-card min-h-[min(18rem,32vh)]">
                <span className="font-display text-5xl leading-none">{String(i + 1).padStart(2, '0')}</span>
                <p className="mt-auto pt-6 leading-relaxed">{point}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
