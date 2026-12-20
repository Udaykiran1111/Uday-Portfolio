import { milestones } from '../content';
import Label from './Label';
import Title from './Title';

export default function Milestones() {
  return (
    <div id="milestones" className="dark-grid strip-panel relative px-6 md:px-14 py-20">
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <span className="chapter-word">Milestones</span>
      </div>
      <div className="relative max-w-[1400px] mx-auto">
        <Label>Milestones</Label>
        <Title className="mt-6 text-[min(9vw,5rem)] md:text-[min(6rem,10vh)] leading-none" lines={[['Milestones']]} />
        <ul className="mt-12 grid gap-6 md:grid-cols-2">
          {milestones.map((item) => (
            <li key={item.title} data-reveal className="step">
              <article className="paper-card">
                <p className="font-display text-[min(10vw,4rem)] md:text-[min(4.2vw,4.5rem,11vh)] uppercase leading-none text-red">{item.date}</p>
                <h3 className="font-display uppercase text-lg md:text-xl leading-tight mt-6 border-t border-current pt-5">{item.title}</h3>
                <p className="mt-4 leading-relaxed">{item.text}</p>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
