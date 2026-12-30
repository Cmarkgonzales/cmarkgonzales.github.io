import { asList, asRecord, cleanText, cleanTextList, cleanUrl } from '@/utils/content';

const normalizeResponsibility = (entry) => {
    if (typeof entry === 'string') {
        return { title: '', description: cleanText(entry) };
    }
    const { title, description } = asRecord(entry);
    return { title: cleanText(title), description: cleanText(description) };
};

const normalizeProjects = (item) => {
    const seen = new Set();
    return [item.project, ...asList(item.projects)]
        .map((entry) => {
            const { name, url } = asRecord(entry);
            return { name: cleanText(name), url: cleanUrl(url) };
        })
        .filter(({ name }) => {
            if (!name || seen.has(name)) return false;
            seen.add(name);
            return true;
        });
};

export const normalizeExperience = (entry) => {
    const item = asRecord(entry);

    return {
        company: cleanText(item.company),
        companyUrl: cleanUrl(item.companyUrl),
        position: cleanText(item.position),
        duration: cleanText(item.duration),
        location: cleanText(item.location),
        summary: cleanText(item.summary),
        progression: asList(item.progression)
            .map((role) => (typeof role === 'string'
                ? { position: cleanText(role), duration: '' }
                : { position: cleanText(role?.position), duration: cleanText(role?.duration) }))
            .filter((role) => role.position),
        projects: normalizeProjects(item),
        metrics: asList(item.metrics)
            .map((metric) => ({ value: cleanText(metric?.value), label: cleanText(metric?.label) }))
            .filter((metric) => metric.value && metric.label),
        responsibilities: asList(item.responsibilities)
            .map(normalizeResponsibility)
            .filter((responsibility) => responsibility.title || responsibility.description),
        technologies: cleanTextList([...asList(item.technologies), ...asList(item.stack)]),
    };
};

export const normalizeExperiences = (value) => asList(value)
    .map(normalizeExperience)
    .filter((item) => item.company || item.position);
