// GitHub Pages 프로젝트 경로. 모든 내부 링크는 trailing slash로 통일한다.
export const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
export const channel = 'https://www.youtube.com/@kmoon9668';
export const firstVideo = 'https://youtu.be/UoXw2m8YNYw';
export const livesVideo = 'https://youtu.be/oPPPfg_Pyww';
export const email = 'daolmk@gmail.com';

export const dateLabel = (date: Date) => date.toISOString().slice(0, 10).replace(/-/g, '.');
