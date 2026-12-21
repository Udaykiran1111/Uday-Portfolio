import React, { useEffect, useRef } from 'react';
import { photos, site } from '../content';
import { gsap, prefersReduced, scrollToId } from '../lib/motion';
import { HeaderTabs } from './Header';
import Scene from './Scene';

// The greeting under "UK." on the opening screen. Order matters.
// latin: true  -> wide letter-spacing + uppercase (never for Indian scripts / CJK)
const GREETINGS = [
  { t: 'Hello', lang: 'en', latin: true, hold: 0.6 },
  { t: 'నమస్కారం', lang: 'te', hold: 0.5 },
  { t: 'ನಮಸ್ಕಾರ', lang: 'kn' },
  { t: 'നമസ്കാരം', lang: 'ml' },
  { t: 'வணக்கம்', lang: 'ta' },
  { t: 'नमस्ते', lang: 'hi' },
  { t: 'Hola', lang: 'es', latin: true },
  { t: 'Bonjour', lang: 'fr', latin: true },
  { t: 'Ciao', lang: 'it', latin: true },
  { t: 'Olá', lang: 'pt', latin: true },
  { t: 'Hallo', lang: 'de', latin: true },
  { t: 'こんにちは', lang: 'ja' },
  { t: '你好', lang: 'zh' },
  { t: 'Hello', lang: 'en', latin: true, hold: 0.25 },
];
const FAST = 0.18; // seconds per quick word

const Hero = ({ onOpenChapters, onOpenMenu, skipIntro }) => {
  const mainRef = useRef(null);
  const introRef = useRef(null);
  const edgeRef = useRef(null);
  const logoRef = useRef(null);
  const greetRef = useRef(null);
  const bgRef = useRef(null);
  const navRef = useRef(null);
  const textWrapperRef = useRef(null);
  const nameRef = useRef(null);
  const portraitRef = useRef(null);
  const baseTextRef = useRef(null);

  useEffect(() => {
    const overlays = [introRef.current, edgeRef.current];

    // Reduced motion: no opening, no colour loop.
    if (prefersReduced()) {
      // no fast changing: show "Hello" briefly, then hide the opening
      const hide = () => overlays.forEach((el) => { el.style.display = 'none'; });
      if (skipIntro) { hide(); return undefined; }
      overlays[1].style.display = 'none';
      showWord(greetRef.current, GREETINGS[0]);
      const id = setTimeout(hide, 900);
      return () => clearTimeout(id);
    }

    let cleanup = () => {};
    let ctx = gsap.context(() => {

      // --- 1. THE OPENING: logo, slanted wipe, the screen grows to full size ---
      // Opening straight on a project link skips it.
      if (skipIntro) {
        gsap.set(overlays, { display: 'none' });
      } else {
        // a slanted edge; the red one trails a constant sliver behind the navy
        const edge = (x) => `polygon(0% 0%, ${x + 18}% 0%, ${x}% 100%, 0% 100%)`;
        gsap.set(introRef.current, { clipPath: edge(102) });
        gsap.set(edgeRef.current, { clipPath: edge(104.5) });
        gsap.set(bgRef.current, { scale: 0.8, borderRadius: 28 });
        gsap.set(nameRef.current, { clipPath: 'inset(0% 100% 0% 0%)', y: 40 });
        gsap.set(portraitRef.current, { yPercent: 10, scale: 1.04 });
        gsap.set(navRef.current, { opacity: 0 });

        // the greeting: one hard swap per word, then the original exit starts
        const greet = greetRef.current;
        GREETINGS.forEach((g) => { if (!g.latin) document.fonts?.load?.('16px "Montserrat", sans-serif', g.t); });
        ['Telugu', 'Kannada', 'Malayalam', 'Tamil', 'Devanagari'].forEach((f, i) => {
          document.fonts?.load?.(`400 16px "Noto Sans ${f}"`, GREETINGS[[1, 2, 3, 4, 5][i]].t);
        });
        showWord(greet, GREETINGS[0]);
        const tl = gsap.timeline();
        let t = 0.35; // let "UK." appear first
        GREETINGS.forEach((g, i) => {
          if (i > 0) tl.call(showWord, [greet, g], t);
          t += g.hold ?? FAST;
        });
        const X = t; // greeting finished: the original exit, moved to this time
        tl.from(logoRef.current.children, { yPercent: 110, duration: 0.45, ease: 'power3.out', stagger: 0.06 }, 0)
          .from(greet.parentElement, { opacity: 0, duration: 0.2 }, 0.2)
          .to([logoRef.current, greet.parentElement], { x: -60, opacity: 0, duration: 0.35, ease: 'power2.in' }, X - 0.1)
          .to(introRef.current, { clipPath: edge(-18), duration: 0.75, ease: 'power3.inOut' }, X)
          .to(edgeRef.current, { clipPath: edge(-15.5), duration: 0.75, ease: 'power3.inOut' }, X)
          .to(bgRef.current, { scale: 1, borderRadius: 0, duration: 1, ease: 'power3.inOut' }, X + 0.45)
          .to(portraitRef.current, { yPercent: 0, scale: 1, duration: 1, ease: 'power3.out' }, X + 0.5)
          .to(nameRef.current, { clipPath: 'inset(0% 0% 0% 0%)', y: 0, duration: 0.85, ease: 'power3.inOut' }, X + 0.7)
          .to(navRef.current, { opacity: 1, duration: 0.4 }, X + 1.15)
          .set(overlays, { display: 'none' }, X + 0.95)
          .set(nameRef.current, { clearProps: 'clipPath' }, X + 1.6);
      }

      // --- 2. THE LETTER COLOUR WAVE: left to right, endless ---
      // Timing and easing of the original wipe (1.5 s power3.inOut, then a hold),
      // spread over the letters: 0.12 s apart, 0.45 s each.
      const letters = baseTextRef.current.querySelectorAll('.hero-letter');
      const colours = ['#e0241b', '#0b0b0c', '#ff6a00', '#2563eb', '#e0241b'];
      gsap.set(letters, { color: colours[0] });
      const loop = gsap.timeline({ repeat: -1 });
      colours.slice(1).forEach((colour) => {
        loop.to(letters, { color: colour, duration: 0.45, ease: 'power3.inOut', stagger: 0.12 });
        loop.to({}, { duration: 1.2 });
      });
      // no wasted work while the tab is hidden
      const onVisibility = () => loop.paused(document.hidden);
      document.addEventListener('visibilitychange', onVisibility);
      cleanup = () => document.removeEventListener('visibilitychange', onVisibility);

    }, mainRef);

    return () => { cleanup(); ctx.revert(); };
    // the opening plays once, on first load
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // the name sinks and fades as the next section slides over
  const onFrame = ({ exit, mode }) => {
    if (mode === 'plain' || !textWrapperRef.current) return;
    textWrapperRef.current.style.transform = `translate3d(0, ${exit * 200}px, 0)`;
    textWrapperRef.current.style.opacity = 1 - exit;
  };

  return (
    <Scene id="top" className="hero-scene" onFrame={onFrame}>
      <div ref={mainRef} className="relative">

        {/* --- OPENING: navy screen with the logo, and a red edge behind it --- */}
        <div ref={edgeRef} className="fixed inset-0 z-[200] bg-[#E32219] pointer-events-none" />
        <div ref={introRef} className="fixed inset-0 z-[201] flex items-center justify-center bg-[#050a1f] pointer-events-none">
          <div ref={logoRef} className="flex overflow-hidden font-heading text-7xl md:text-[130px] leading-none text-white tracking-widest">
            {[...site.initials].map((letter) => <span key={letter} className="inline-block">{letter}</span>)}
            <span className="inline-block -mr-[0.1em] text-[#E32219]">.</span>
          </div>
          {/* greeting: fixed-height box, absolutely placed so "UK." never moves */}
          <div className="greet-box"><span ref={greetRef} className="greet" /><span className="greet-from">from</span></div>
        </div>

        {/* --- MAIN HERO SECTION --- */}
        <section ref={bgRef} className="relative w-full h-screen bg-[#F7F7F7] overflow-hidden flex items-center justify-center">

          {/* Same header as every other section */}
          <div ref={navRef} className="absolute inset-x-0 top-0 z-50 flex justify-between">
            <HeaderTabs resume onTop={() => scrollToId('top')} setPanel={(panel) => (panel === 'menu' ? onOpenMenu() : onOpenChapters())} />
          </div>

          {/* The Giant Text Layers */}
          <div ref={textWrapperRef} className="absolute z-10 w-full h-full flex justify-center items-center pointer-events-none">
          <div ref={nameRef} className="relative flex justify-center items-center">
            {/* THE FIX: Increased text size up to 23vw / 20vw to make the layout a little bit bigger, exactly as requested */}
            <h1 ref={baseTextRef} className="hero-name" aria-label={site.name.toUpperCase()}>
              {['UDAY', 'KIRAN'].map((word, w) => (
                <span key={word} aria-hidden="true" className="hero-word">
                  {w > 0 && <><br className="md:hidden" />{' '}</>}
                  {[...word].map((letter, i) => <span key={i} className="hero-letter">{letter}</span>)}
                </span>
              ))}
            </h1>
          </div>
          </div>

          {/* Foreground Portrait */}
          <div ref={portraitRef} className="absolute z-20 bottom-0 w-full h-[95vh] flex justify-center items-end pointer-events-none">
            <img
              src={photos.opening}
              alt={site.name}
              className="h-full w-auto object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)] grayscale contrast-125"
            />
          </div>

        </section>
      </div>
    </Scene>
  );
};

// hard swap: set the text, the language and the script-safe styling
function showWord(el, g) {
  if (!el) return;
  el.textContent = g.t;
  el.lang = g.lang;
  el.dataset.latin = g.latin ? '1' : '0';
}

export default Hero;
