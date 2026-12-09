import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { Flip } from 'gsap/Flip';

import { initPreloader } from './motion/preloader.js';
import { initHero } from './motion/hero.js';
import { initFlipbooks } from './motion/flipbook.js';
import { initHeadings } from './motion/headings.js';
import { initHeader } from './motion/header.js';
import { initMenu } from './motion/menu.js';
import { initWorkStack, initCountUps } from './motion/workStack.js';
import { initMediaPlayback } from './motion/mediaPlayback.js';
import { initCurvedReel } from './motion/curvedReel.js';
import { initBanner } from './motion/banner.js';
import { initCanvasRuler } from './motion/canvasRuler.js';
import { initServices } from './motion/services.js';
import { initFrameStrip } from './motion/frameStrip.js';
import { initTestimonials } from './motion/testimonials.js';
import { initFooter } from './motion/footer.js';
import { initLightbox } from './motion/lightbox.js';
import { initClock } from './motion/clock.js';
import { initWorkPage } from './motion/workPage.js';
import { initCaseStudy } from './motion/caseStudy.js';
import { initSocialPage } from './motion/socialPage.js';
import { initAboutPage } from './motion/aboutPage.js';
import { initContactPage } from './motion/contactPage.js';

gsap.registerPlugin(ScrollTrigger, SplitText, Flip);

let lenis = null;
let tickerFn = null;
let cleanups = [];

const isReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function registerCleanup(fn) {
  if (typeof fn === 'function') cleanups.push(fn);
}

function teardown() {
  for (const fn of cleanups) {
    try {
      fn();
    } catch {}
  }
  cleanups = [];

  if (tickerFn) {
    gsap.ticker.remove(tickerFn);
    tickerFn = null;
  }

  ScrollTrigger.getAll().forEach((st) => st.kill());

  if (lenis) {
    lenis.destroy();
    lenis = null;
  }
}

function boot() {
  teardown();
  const reduced = isReducedMotion();

  if (!reduced) {
    lenis = new Lenis({ lerp: 0.1 });
    lenis.on('scroll', ScrollTrigger.update);
    tickerFn = (time) => lenis?.raf(time * 1000);
    gsap.ticker.add(tickerFn);
    gsap.ticker.lagSmoothing(0);
  }

  const ctx = { lenis, reduced, onCleanup: registerCleanup };

  initPreloader(ctx, () => {
    initHero(ctx);
  });

  initHeader(ctx);
  initMenu(ctx);
  initFlipbooks(ctx);
  initHeadings(ctx);
  initMediaPlayback(ctx);
  initWorkStack(ctx);
  initCountUps(ctx);
  initCurvedReel(ctx);
  initBanner(ctx);
  initCanvasRuler(ctx);
  initServices(ctx);
  initFrameStrip(ctx);
  initTestimonials(ctx);
  initFooter(ctx);
  initLightbox(ctx);
  initClock(ctx);
  initWorkPage(ctx);
  initCaseStudy(ctx);
  initSocialPage(ctx);
  initAboutPage(ctx);
  initContactPage(ctx);

  ScrollTrigger.refresh();
}

// View Transitions paper panel wipe
document.addEventListener('astro:before-preparation', (event) => {
  if (isReducedMotion()) return;
  const wipe = document.querySelector('[data-page-wipe]');
  if (!wipe) return;

  const originalLoader = event.loader;
  event.loader = async () => {
    wipe.classList.remove('is-entering');
    wipe.classList.add('is-leaving');
    await Promise.all([
      originalLoader(),
      new Promise((resolve) => setTimeout(resolve, 600)),
    ]);
  };
});

document.addEventListener('astro:after-swap', () => {
  if (isReducedMotion()) return;
  const wipe = document.querySelector('[data-page-wipe]');
  if (!wipe) return;

  requestAnimationFrame(() => {
    wipe.classList.remove('is-leaving');
    wipe.classList.add('is-entering');
    setTimeout(() => {
      wipe.classList.remove('is-entering');
    }, 620);
  });
});

document.addEventListener('astro:before-swap', teardown);
document.addEventListener('astro:page-load', boot);
