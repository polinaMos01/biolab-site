import n1 from '../assets/img/news-1.jpg';
import n2 from '../assets/img/news-2.jpg';
import n3 from '../assets/img/news-3.jpg';
import n4 from '../assets/img/news-4.jpg';

export const newsImages = {
  'super-resolution-record': n1,
  'digital-microscopes-classrooms': n2,
  'inverted-microscopes-pharma': n3,
  'portable-field-microscopes': n4,
} as const;
export type NewsSlug = keyof typeof newsImages;
