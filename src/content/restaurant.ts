import metadata from './metadata.json';

export const isEnglish = ['/en', '/en/', '/en.html'].includes(window.location.pathname);
export const language = isEnglish ? 'en' : 'it';
export const restaurant = metadata[language];
