import menuTabs from './menu-tabs.js';
import menuSearch from './menu-search.js';
import dailySpecials from './daily-specials.js';
import languageSwitch from './language-switch.js';
import headerSocial from './header-social.js';
import scrollMotion from './scroll-motion.js';
import heroVideo from './hero-video.js';
import foodGalleries from './food-galleries.js';

const behaviors = [
  menuTabs, menuSearch, dailySpecials, languageSwitch, headerSocial,
  scrollMotion, heroVideo, foodGalleries,
];

export function enhanceRestaurant() {
  return mountBehaviors(behaviors);
}

export function enhanceMenu() {
  return mountBehaviors([menuTabs, menuSearch]);
}

export function enhanceFoodGalleries() {
  return mountBehaviors([foodGalleries]);
}

function mountBehaviors(modules) {
  const controller = new AbortController();
  const observers = [];
  const timeouts = new Set();
  const intervals = new Set();
  const frames = new Set();
  const cleanups = [];

  const resources = {
    signal: controller.signal,

    listen(target, event, handler, options) {
      target?.addEventListener(event, handler, { ...options, signal: controller.signal });
    },

    observe(Observer, handler, options) {
      const observer = new Observer(handler, options);
      observers.push(observer);
      return observer;
    },

    setTimeout(callback, delay) {
      const id = window.setTimeout(() => {
        timeouts.delete(id);
        callback();
      }, delay);
      timeouts.add(id);
      return id;
    },

    clearTimeout(id) {
      window.clearTimeout(id);
      timeouts.delete(id);
    },

    setInterval(callback, delay) {
      const id = window.setInterval(callback, delay);
      intervals.add(id);
      return id;
    },

    clearInterval(id) {
      window.clearInterval(id);
      intervals.delete(id);
    },

    requestAnimationFrame(callback) {
      const id = window.requestAnimationFrame(time => {
        frames.delete(id);
        callback(time);
      });
      frames.add(id);
      return id;
    },

    onCleanup(callback) {
      cleanups.push(callback);
    },
  };

  function stop() {
    controller.abort();
    observers.forEach(observer => observer.disconnect());
    timeouts.forEach(id => window.clearTimeout(id));
    intervals.forEach(id => window.clearInterval(id));
    frames.forEach(id => window.cancelAnimationFrame(id));
    cleanups.forEach(cleanup => cleanup());
  }

  try {
    modules.forEach(mount => mount(resources));
  } catch (error) {
    stop();
    throw error;
  }

  return stop;
}
