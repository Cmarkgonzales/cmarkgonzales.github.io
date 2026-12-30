import { isValidUrl } from '@/utils/url';

export const asList = (value) => (Array.isArray(value) ? value : []);

export const asRecord = (value) => (
    value && typeof value === 'object' && !Array.isArray(value) ? value : {}
);

export const cleanText = (value, fallback = '') => {
    if (typeof value === 'number' && Number.isFinite(value)) return String(value);
    if (typeof value !== 'string') return fallback;
    return value.replace(/\s+/g, ' ').trim() || fallback;
};

// An explicit empty string hides optional copy; a missing field uses the fallback.
export const optionalText = (value, fallback = '') => (
    typeof value === 'string' ? cleanText(value) : fallback
);

export const cleanTextList = (value) => [...new Set(asList(value).map((item) => cleanText(item)).filter(Boolean))];

export const cleanUrl = (value) => {
    const url = cleanText(value);
    return isValidUrl(url) ? url : '';
};

// Accepts an absolute http(s) URL or a path relative to public/.
export const resolveAssetUrl = (value, fallback = '') => {
    const path = cleanText(value);
    if (!path) return fallback;
    if (isValidUrl(path)) return path;
    if (/^[a-z][a-z\d+.-]*:|^\/\/|\.\./i.test(path)) return fallback;
    return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;
};
