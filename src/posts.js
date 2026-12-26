import { getCollection } from 'astro:content';

export const getPosts = async () =>
  (await getCollection('posts', ({ data }) => import.meta.env.DEV || !data.draft)).sort((a, b) => b.data.date - a.data.date);
export const readingTime = (text = '') => Math.max(1, Math.round(text.split(/\s+/).length / 200));
export const formatDate = (d) => d.toLocaleDateString('en-GB', { dateStyle: 'medium', timeZone: 'UTC' });
