import { useRef } from 'react';
import { contact, footer, site } from '../content';
import { chapters } from '../chapters';
import { scrollToId, useReducedMotion, useReveal } from '../lib/motion';
import Label from './Label';
import Scene from './Scene';
import Title from './Title';

const external = { target: '_blank', rel: 'noopener noreferrer' };

export default function Contact() {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  useReveal(ref, reduced);

  return (
    <Scene id="contact" className="dark-grid" mode="push" lead="#050a1f">
      <div ref={ref} className="w-full max-w-[1400px] mx-auto px-6 md:px-14 pt-20 pb-8">
        <Label>Let&apos;s collaborate</Label>
        <Title className="mt-6 text-[19vw] lg:text-[min(11rem,19vh)] leading-[0.95]" lines={[['Get in'], ['touch.', 'text-red']]} />

        <div className="mt-10 grid gap-12 lg:grid-cols-2">
          <dl className="flex flex-col gap-8">
            <div data-reveal className="contact-row">
              <dt>Email</dt>
              <dd><a href={`mailto:${contact.email}`}>{contact.email}</a></dd>
            </div>
            <div data-reveal className="contact-row">
              <dt>Phone</dt>
              <dd><a href={`tel:${contact.phone.replace(/\s/g, '')}`}>{contact.phone}</a></dd>
            </div>
            <div data-reveal className="flex flex-wrap gap-4">
              <a className="pill" href={contact.linkedin} {...external}>LinkedIn ↗</a>
              <a className="pill" href={contact.github} {...external}>GitHub ↗</a>
              <a className="pill" href={site.resume.href} download>{site.resume.label}</a>
            </div>
          </dl>

          <form data-reveal action={contact.formAction} method="POST" className="paper-card flex flex-col gap-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="field">Name<input type="text" name="name" autoComplete="name" required /></label>
              <label className="field">Email<input type="email" name="email" autoComplete="email" required /></label>
            </div>
            <label className="field">Message<textarea name="message" rows="4" required /></label>
            <button type="submit" className="pill self-start">Send message</button>
          </form>
        </div>

        <footer className="mt-24 border-t border-white/20 pt-10">
          <div className="grid gap-10 md:grid-cols-[2fr_1fr_1fr]">
            <p className="font-display uppercase text-6xl leading-none">
              {site.name}
              <span className="block mt-3 font-sans text-xs font-bold tracking-widest text-red">{site.title}</span>
            </p>
            <ul className="columns-2 text-lg">
              {chapters.map((chapter) => (
                <li key={chapter.id}>
                  <button type="button" className="hover:text-red" onClick={() => scrollToId(chapter.id)}>{chapter.name}</button>
                </li>
              ))}
            </ul>
            <ul className="text-lg">
              <li><a className="hover:text-red" href={contact.linkedin} {...external}>LinkedIn ↗</a></li>
              <li><a className="hover:text-red" href={contact.github} {...external}>GitHub ↗</a></li>
              <li><button type="button" className="hover:text-red" onClick={() => scrollToId('top')}>Back to top ↑</button></li>
            </ul>
          </div>
          <div className="mt-10 flex flex-wrap justify-between gap-3 text-xs uppercase tracking-widest opacity-60">
            <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
            <p>{footer.tagline}</p>
          </div>
        </footer>
      </div>
    </Scene>
  );
}
