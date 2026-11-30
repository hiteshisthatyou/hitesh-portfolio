'use client';

import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function PortfolioMotion() {
  useEffect(() => {
    let context: gsap.Context | undefined;
    let gridObserver: MutationObserver | undefined;
    const root = document.documentElement;

    const mountMotion = () => {
      context?.revert();
      context = undefined;
      if (root.classList.contains('motion-off') || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        ScrollTrigger.refresh();
        return;
      }

      context = gsap.context(() => {
        const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
        intro
          .from('.hero-copy .eyebrow', { autoAlpha: 0, y: 18, duration: 0.65 })
          .from('.hero-copy .hero-kicker, .hero-edition', { autoAlpha: 0, y: 22, duration: 0.7, stagger: 0.12 }, '-=0.35')
          .from('.hero-copy h1', { autoAlpha: 0, y: 54, duration: 1.05, clearProps: 'all' }, '-=0.25')
          .from('.hero-copy .descriptor, .hero-copy .lede, .hero-copy .actions, .hero-copy .hero-meta', { autoAlpha: 0, y: 20, duration: 0.7, stagger: 0.1 }, '-=0.55')
          .from('.poster-line span', { yPercent: 115, rotateX: -35, duration: 0.8, stagger: 0.035, ease: 'power4.out' }, '-=1.1');

        gsap.utils.toArray<HTMLElement>('.section-head, .story-grid > div, .metric, .skill-group, .photo-tile, .lens-panel, .lab-grid, .decision-grid, .dashboard').forEach((element) => {
          gsap.fromTo(element,
            { autoAlpha: 0, y: 34 },
            { autoAlpha: 1, y: 0, duration: 0.85, ease: 'power3.out', clearProps: 'transform',
              scrollTrigger: { trigger: element, start: 'top 88%', once: true } }
          );
        });

        const marquee = document.querySelector<HTMLElement>('.identity-marquee-track');
        if (marquee) {
          const ticker = gsap.to(marquee, { xPercent: -50, duration: 42, ease: 'none', repeat: -1 });
          marquee.addEventListener('mouseenter', () => ticker.pause());
          marquee.addEventListener('mouseleave', () => ticker.resume());
        }

        const progress = document.querySelector<HTMLElement>('.scroll-progress');
        if (progress) {
          gsap.fromTo(progress, { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: document.body, start: 'top top', end: 'bottom bottom', scrub: 0.2 } });
        }

        const media = gsap.matchMedia();
        media.add('(min-width: 1024px)', () => {
          const section = document.querySelector<HTMLElement>('#work');
          const track = section?.querySelector<HTMLElement>('.project-grid');
          if (!section || !track || track.children.length < 2) return;
          gsap.to(track, {
            x: () => -Math.max(0, track.scrollWidth - section.clientWidth + 72),
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top top',
              end: () => '+=' + Math.max(0, track.scrollWidth - section.clientWidth + 72),
              pin: true,
              scrub: 0.8,
              anticipatePin: 1,
              invalidateOnRefresh: true
            }
          });
        });
      }, document.body);
    };

    mountMotion();
    const classObserver = new MutationObserver(mountMotion);
    classObserver.observe(root, { attributes: true, attributeFilter: ['class'] });

    const projectGrid = document.querySelector('.project-grid');
    if (projectGrid) {
      gridObserver = new MutationObserver(() => requestAnimationFrame(() => ScrollTrigger.refresh()));
      gridObserver.observe(projectGrid, { childList: true, subtree: true });
    }

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh, { once: true });
    window.addEventListener('resize', refresh, { passive: true });

    return () => {
      classObserver.disconnect();
      gridObserver?.disconnect();
      window.removeEventListener('resize', refresh);
      context?.revert();
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return null;
}
