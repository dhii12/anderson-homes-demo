import { useEffect, useRef, useState } from 'react';
import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { HERO, SITE } from '../data/content';
import { asset } from '../lib/assets';
import { drive, easeOutCubic, lerp, range, scrollToTarget, smoothstep } from '../lib/scroll';

export function HeroStage() {
  const stageRef = useRef<HTMLElement>(null);
  const frameWrapRef = useRef<HTMLDivElement>(null);
  const imgPrimaryRef = useRef<HTMLImageElement>(null);
  const imgSecondaryRef = useRef<HTMLImageElement>(null);
  const scrimRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const captionPrimaryRef = useRef<HTMLSpanElement>(null);
  const captionSecondaryRef = useRef<HTMLSpanElement>(null);
  const scrollHintRef = useRef<HTMLDivElement>(null);
  const apronRef = useRef<HTMLDivElement>(null);

  const [melbourneTime, setMelbourneTime] = useState<string>('');

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-AU', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
          timeZone: 'Australia/Melbourne',
        }).format(new Date());
        setMelbourneTime(`${formatted} AEST · MELBOURNE`);
      } catch {
        setMelbourneTime('MELBOURNE · VIC');
      }
    };
    updateClock();
    const timer = window.setInterval(updateClock, 30_000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Choreographed scroll windows:
    // 0.00–0.65  full-bleed dusk Toorak residence gently frames into an editorial aperture
    // 0.22–0.62  cross-dissolve from Inner Melbourne (Toorak) to Mornington Peninsula (Flinders)
    // 0.00–0.32  hero headline lifts subtly and yields focus to the architecture
    // 0.72–1.00  limestone paper apron rises seamlessly to hand off to #practice
    return drive(stage, (p) => {
      const insetProgress = smoothstep(range(p, 0.05, 0.65));
      const dissolve = smoothstep(range(p, 0.26, 0.60));
      const copyOut = easeOutCubic(range(p, 0.14, 0.44));
      const hintOut = range(p, 0.02, 0.14);
      const apronIn = smoothstep(range(p, 0.72, 1.0));

      if (frameWrapRef.current) {
        const padX = reduced ? 0 : lerp(0, 3.2, insetProgress);
        const padY = reduced ? 0 : lerp(0, 4.2, insetProgress);
        const radius = reduced ? 0 : lerp(0, 14, insetProgress);
        frameWrapRef.current.style.inset = `${padY}svh ${padX}vw`;
        frameWrapRef.current.style.borderRadius = `${radius}px`;
      }

      if (imgPrimaryRef.current) {
        const scale = reduced ? 1 : lerp(1.03, 1.11, insetProgress);
        imgPrimaryRef.current.style.transform = `scale(${scale})`;
      }

      if (imgSecondaryRef.current) {
        imgSecondaryRef.current.style.opacity = String(dissolve);
        const scale = reduced ? 1 : lerp(1.08, 1.01, dissolve);
        imgSecondaryRef.current.style.transform = `scale(${scale})`;
      }

      if (copyRef.current) {
        const copyOpacity = 1 - copyOut;
        copyRef.current.style.opacity = String(copyOpacity);
        copyRef.current.style.visibility = copyOpacity <= 0.005 ? 'hidden' : 'visible';
        copyRef.current.style.pointerEvents = copyOpacity <= 0.05 ? 'none' : 'auto';
        copyRef.current.style.transform = reduced
          ? 'none'
          : `translate3d(0, ${-copyOut * 40}px, 0)`;
      }

      if (scrimRef.current) {
        // Soften the left-side text scrim once the headline clears so the Flinders residence shines cleanly
        scrimRef.current.style.opacity = String(lerp(1, 0.38, copyOut));
      }

      if (captionPrimaryRef.current && captionSecondaryRef.current) {
        captionPrimaryRef.current.style.opacity = String(1 - dissolve);
        captionSecondaryRef.current.style.opacity = String(dissolve);
      }

      if (scrollHintRef.current) {
        scrollHintRef.current.style.opacity = String(1 - hintOut);
      }

      if (apronRef.current) {
        apronRef.current.style.transform = `translate3d(0, ${(1 - apronIn) * 100}%, 0)`;
      }
    });
  }, []);

  return (
    <section
      id="top"
      ref={stageRef}
      className="stage bg-[#111210] text-[#F4F0E8]"
      style={{ height: '215svh' }}
      aria-label="Anderson Homes — Featured Architecture"
    >
      <div className="stage__pin">
        {/* Aperture-framed full-bleed architectural photography */}
        <div
          ref={frameWrapRef}
          className="absolute inset-0 overflow-hidden bg-[#111210] will-change-transform"
        >
          <img
            ref={imgPrimaryRef}
            src={asset('/media/toorak-01.jpg')}
            alt="Restored 1920s architectural residence in Toorak built by Anderson Homes"
            className="absolute inset-0 h-full w-full object-cover object-center will-change-transform"
            fetchPriority="high"
            decoding="async"
          />
          <img
            ref={imgSecondaryRef}
            src={asset('/media/flinders-fed-02.jpg')}
            alt="Flinders Federation farmhouse transformation on five acres in collaboration with Robert Simeoni"
            className="absolute inset-0 h-full w-full object-cover object-center opacity-0 will-change-transform"
            decoding="async"
          />

          {/* Natural architectural directional scrim for effortless editorial legibility */}
          <div
            ref={scrimRef}
            className="absolute inset-0 pointer-events-none will-change-opacity"
            style={{
              background:
                'linear-gradient(105deg, rgba(17,18,16,0.82) 0%, rgba(17,18,16,0.56) 46%, rgba(17,18,16,0.18) 100%), linear-gradient(180deg, rgba(17,18,16,0.52) 0%, rgba(17,18,16,0.18) 34%, rgba(17,18,16,0.58) 76%, rgba(17,18,16,0.88) 100%)',
            }}
            aria-hidden="true"
          />
        </div>

        {/* Live Architectural HUD & Editorial Headline */}
        <div className="relative z-10 h-full flex flex-col justify-between pt-[96px] pb-8 md:pb-12 container-arch pointer-events-none">
          {/* Top instrument row */}
          <div className="flex items-center justify-between gap-4 font-mono-hud text-[#F4F0E8]/75">
            <span>{SITE.registrations}</span>
            <span className="hidden sm:inline" aria-hidden="true">
              {melbourneTime || SITE.coordinates}
            </span>
          </div>

          {/* Main editorial headline + actions */}
          <div ref={copyRef} className="max-w-4xl pb-4 pointer-events-auto">
            <p className="font-mono-hud text-[#C8A46E] mb-5 flex items-center gap-3">
              <span className="inline-block w-6 h-[1px] bg-[#C8A46E]" aria-hidden="true" />
              {HERO.eyebrow}
            </p>
            <h1 className="display-hero text-[#F4F0E8]">
              {HERO.headlineLead}{' '}
              <br className="hidden sm:block" />
              <em className="font-editorial text-[#C8A46E] pr-1">{HERO.headlineAccent}</em>{' '}
              {HERO.headlineTail}
            </h1>
            <p className="mt-6 max-w-[50ch] text-[1.02rem] md:text-[1.125rem] leading-[1.58] text-[#F4F0E8]/82 font-normal">
              {HERO.subcopy}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => scrollToTarget('#residences')}
                className="btn-pill btn-pill-light"
              >
                <span>{HERO.primaryCta}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollToTarget('#contact')}
                className="btn-pill btn-pill-outline-light"
              >
                <span>{HERO.secondaryCta}</span>
              </button>
            </div>
          </div>

          {/* Bottom live caption & scroll cue */}
          <div className="flex items-end justify-between gap-4 border-t border-white/15 pt-4">
            <div className="relative h-5 flex-1 font-mono-hud text-[#F4F0E8]/80 overflow-hidden">
              <span
                ref={captionPrimaryRef}
                className="absolute inset-0 truncate"
              >
                01 · Montalto Avenue, Toorak — Stephen Akehurst &amp; Associates
              </span>
              <span
                ref={captionSecondaryRef}
                className="absolute inset-0 truncate opacity-0"
              >
                02 · Meakins Road, Flinders — Robert Simeoni (HIA Winner)
              </span>
            </div>

            <div
              ref={scrollHintRef}
              className="hidden sm:flex items-center gap-2 font-mono-hud text-[#C8A46E] shrink-0"
              aria-hidden="true"
            >
              <span>Scroll to explore</span>
              <ArrowDownRight className="w-3.5 h-3.5" />
            </div>
          </div>
        </div>

        {/* Seamless ground apron handoff into warm limestone paper (#F2EEE6) */}
        <div
          ref={apronRef}
          className="absolute inset-x-0 bottom-0 h-[14svh] bg-[#F2EEE6] z-20 pointer-events-none will-change-transform"
          style={{ transform: 'translate3d(0, 100%, 0)' }}
          aria-hidden="true"
        />
      </div>
    </section>
  );
}
