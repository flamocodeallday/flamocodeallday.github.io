const base = import.meta.env.BASE_URL.replace(/\/$/, '');
/** Internal link that also works when the site lives in a subfolder. */
export const href = (path = '/') => `${base}${path}`;
