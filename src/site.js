export const SECTIONS = {
  technical: { title: 'Deep dives', blurb: 'Computer science, mathematics and systems, studied closely.' },
  security: { title: 'Security notes', blurb: 'How software breaks, and how to protect it.' },
  research: { title: 'Research notes', blurb: 'Readings and summaries of research.' },
  perspectives: { title: 'Vision', blurb: 'Ideas and views on where technology is going.' },
};
export const url = (path = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path}`;
