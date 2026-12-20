import { skills } from '../content';
import Label from './Label';
import Scene from './Scene';
import Title from './Title';

export default function Skills() {
  return (
    <Scene id="skills" className="paper" mode="push" hold={(vw, vh) => vh * 0.3}>
      <div className="flex-1 flex items-center px-6 md:px-14 py-20">
        <div className="w-full max-w-[1400px] mx-auto">
          <Label>Skills</Label>
          <Title className="mt-6 text-[min(8.2vw,4.5rem)] md:text-[min(4.5rem,8vh)] leading-none" lines={[['The toolkit']]} />
          <div className="mt-10 grid items-start gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((group, i) => (
              // each column arrives at its own speed
              <div key={group.label} data-lag={90 + i * 80} className="skill-card">
                <div className="skill-tab">
                  <span className="label-dot" />
                  {group.label}
                </div>
                <ul className="skill-body">
                  {group.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
                {group.quote && (
                  <blockquote className="skill-quote">
                    &ldquo;{group.quote.text}&rdquo;
                    <cite>{group.quote.author}</cite>
                  </blockquote>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </Scene>
  );
}
