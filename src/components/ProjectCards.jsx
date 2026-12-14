import { projects } from '../content';
import { Frame } from './Media';
import Label from './Label';
import Scene from './Scene';
import Title from './Title';
import projectMedia from './projectMedia';

// The four projects side by side; each card opens its screen.
export default function ProjectCards({ onOpen }) {
  return (
    <Scene className="paper" lead="#F2F2F2" hold={(vw, vh) => vh * 0.35}>
      <div className="flex-1 flex items-center px-6 md:px-14 py-20">
      <div className="w-full max-w-[1400px] mx-auto">
        <Label>Projects</Label>
        <Title as="h2" className="mt-6 text-6xl md:text-[min(6rem,12vh)] leading-none" lines={[['Selected work']]} />
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:pb-16">
          {projects.map((project, i) => {
            const cover = projectMedia(project).find((item) => item.type === 'image') ?? projectMedia(project)[0];
            return (
              <li key={project.slug} data-lag={70 + i * 100} className="step">
                <div className="navy-card project-card relative !p-3">
                  <div className="thumb"><Frame item={cover} /></div>
                  <h3 className="font-display uppercase text-4xl leading-tight mt-5 px-2">{project.title}</h3>
                  <p className="mt-2 px-2 text-sm opacity-90">{project.summary}</p>
                  <span className="arrow mt-auto self-end px-2 pt-4 text-2xl" aria-hidden="true">→</span>
                  <button type="button" className="absolute inset-0" onClick={() => onOpen(project.slug)} aria-label={`Open ${project.title}`} />
                </div>
              </li>
            );
          })}
        </ul>
      </div>
      </div>
    </Scene>
  );
}
