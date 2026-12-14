import React, { useEffect, useRef } from 'react';
import { photos, site } from '../content';
import { gsap, prefersReduced, scrollToId } from '../lib/motion';
import { MenuIcon } from './Header';
import Scene from './Scene';

const Hero = ({ onOpenChapters, onOpenMenu, skipIntro }) => {
  const mainRef = useRef(null);
  const introRef = useRef(null);
  const edgeRef = useRef(null);
  const logoRef = useRef(null);
  const bgRef = useRef(null);
  const navRef = useRef(null);
  const textWrapperRef = useRef(null);
  const nameRef = useRef(null);
  const portraitRef = useRef(null);
  const baseTextRef = useRef(null);
  const highlightLayerRef = useRef(null);

  useEffect(() => {
    const overlays = [introRef.current, edgeRef.current];

    // Reduced motion: no opening, no colour loop.
    if (prefersReduced()) {
      overlays.forEach((el) => { el.style.display = 'none'; });
      baseTextRef.current.style.color = '#E32219';
      return undefined;
    }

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

        gsap.timeline()
          .from(logoRef.current.children, { yPercent: 110, duration: 0.45, ease: 'power3.out', stagger: 0.06 }, 0)
          .to(logoRef.current, { x: -60, opacity: 0, duration: 0.35, ease: 'power2.in' }, 0.65)
          .to(introRef.current, { clipPath: edge(-18), duration: 0.75, ease: 'power3.inOut' }, 0.75)
          .to(edgeRef.current, { clipPath: edge(-15.5), duration: 0.75, ease: 'power3.inOut' }, 0.75)
          .to(bgRef.current, { scale: 1, borderRadius: 0, duration: 1, ease: 'power3.inOut' }, 1.2)
          .to(portraitRef.current, { yPercent: 0, scale: 1, duration: 1, ease: 'power3.out' }, 1.25)
          .to(nameRef.current, { clipPath: 'inset(0% 0% 0% 0%)', y: 0, duration: 0.85, ease: 'power3.inOut' }, 1.45)
          .to(navRef.current, { opacity: 1, duration: 0.4 }, 1.9)
          .set(overlays, { display: 'none' }, 1.7)
          .set(nameRef.current, { clearProps: 'clipPath' }, 2.35);
      }

      // --- 2. THE INFINITE COLOR SWEEP LOOP ---
      // waits for the opening to finish
      const loopTl = gsap.timeline({ repeat: -1, delay: skipIntro ? 0 : 2.6 }); 
      
      const base = baseTextRef.current;
      const overlay = highlightLayerRef.current;

      const schemes = [
        { bg: 'transparent', text: '#E32219' }, // 0: Start (Red Text, Transparent BG)
        { bg: '#2563EB', text: '#ffffff' },     // 1: Racing Blue
        { bg: '#F97316', text: '#ffffff' },     // 2: McLaren Orange
        { bg: '#111111', text: '#ffffff' },     // 3: Carbon Black
        { bg: '#16A34A', text: '#ffffff' },     // 4: Aston Green
        { bg: '#1be8da', text: '#ffffff' },
        { bg: '#ffffff', text: '#E32219' },     // 5: Ferrari Red (Solid BG)
      ];

      gsap.set(base, { backgroundColor: schemes[0].bg, color: schemes[0].text });
      gsap.set(overlay, { clipPath: "inset(0% 100% 0% 0%)" }); 

      schemes.forEach((_, index) => {
        const nextScheme = schemes[(index + 1) % schemes.length];
        
        loopTl.to({}, { duration: 2 });
        loopTl.set(overlay, {
          backgroundColor: nextScheme.bg,
          color: nextScheme.text,
          clipPath: "inset(0% 100% 0% 0%)" 
        });
        
        loopTl.to(overlay, {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.5,
          ease: "power3.inOut" 
        });
        
        loopTl.set(base, {
          backgroundColor: nextScheme.bg,
          color: nextScheme.text
        });
      });

    }, mainRef);

    return () => ctx.revert();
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
          <div ref={logoRef} className="flex overflow-hidden font-heading text-8xl md:text-[150px] leading-none text-white tracking-widest">
            {[...site.initials].map((letter) => <span key={letter} className="inline-block">{letter}</span>)}
            <span className="inline-block text-[#E32219]">.</span>
          </div>
        </div>

        {/* --- MAIN HERO SECTION --- */}
        <section ref={bgRef} className="relative w-full h-screen bg-[#F7F7F7] overflow-hidden flex items-center justify-center">

          {/* Top Right Navigation */}
          <div ref={navRef} className="absolute top-8 w-full px-8 md:px-12 flex justify-between items-center z-50">
            <button type="button" onClick={() => scrollToId('top')} className="font-heading text-4xl font-bold tracking-widest text-[#111111]" aria-label="Back to top">
              {site.initials}<span className="text-[#E32219]">.</span>
            </button>

            <div className="flex items-center gap-12">
              <button
                type="button"
                onClick={onOpenChapters}
                className="hidden md:flex items-center gap-2 font-heading text-2xl tracking-widest text-[#111111] uppercase hover:text-[#E32219] transition-colors"
              >
                Chapters <span className="text-sm">▼</span>
              </button>

              <a
                href={site.resume.href}
                download
                className="px-8 py-3 font-heading text-xl tracking-widest text-[#F7F7F7] bg-[#111111] hover:bg-[#E32219] transition-colors duration-300 uppercase"
              >
                {site.resume.label}
              </a>
              <button type="button" onClick={onOpenMenu} aria-label="Open menu" className="md:hidden -ml-8 text-[#111111]">
                <MenuIcon />
              </button>
            </div>
          </div>

          {/* The Giant Text Layers */}
          <div ref={textWrapperRef} className="absolute z-10 w-full h-full flex justify-center items-center pointer-events-none">
          <div ref={nameRef} className="relative flex justify-center items-center">
            {/* THE FIX: Increased text size up to 23vw / 20vw to make the layout a little bit bigger, exactly as requested */}
            <h1 ref={baseTextRef} className="text-[23vw] md:text-[20vw] font-bold leading-none tracking-tight whitespace-nowrap px-4 py-2" style={{ fontFamily: '"F1 Torque", "Impact", "Bebas Neue", sans-serif', textTransform: 'uppercase' }}>
              UDAY KIRAN
            </h1>
            {/* Highlight Sweeping Layer */}
            <h1 ref={highlightLayerRef} className="absolute left-0 top-0 w-full h-full text-[23vw] md:text-[20vw] font-bold leading-none tracking-tight whitespace-nowrap px-4 py-2" style={{ clipPath: 'inset(0% 100% 0% 0%)', fontFamily: '"F1 Torque", "Impact", "Bebas Neue", sans-serif', textTransform: 'uppercase' }}>
              UDAY KIRAN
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

          {/* Scroll Down Indicator */}
          <div className="absolute bottom-6 z-30 flex flex-col items-center drop-shadow-md">
            <span className="text-sm font-body tracking-widest text-[#111111] md:text-white mb-3 uppercase font-bold">Scroll to Explore</span>
            <div className="w-px h-16 bg-[#E32219] animate-bounce"></div>
          </div>

        </section>
      </div>
    </Scene>
  );
};

export default Hero;
