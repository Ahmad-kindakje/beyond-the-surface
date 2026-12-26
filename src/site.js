export const SECTIONS = {
  technical: { title: 'Technical deep dives', blurb: 'Concepts I take apart until I understand how they work.' },
  ai: { title: 'AI, society and future', blurb: 'Where artificial intelligence is going and what it changes.' },
  ideas: { title: 'Ideas and perspectives', blurb: 'Intelligence, science, philosophy and civilization.' },
};
export const url = (path = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path}`;
