import { asList, asRecord, cleanText, cleanTextList, optionalText } from '@/utils/content';

export const DEFAULT_SKILLS_SECTION = {
    eyebrow: 'My Expertise',
    title: 'Stack & Workflow',
    groups: [
        {
            title: 'AI & Voice',
            icon: 'robot',
            description: 'Conversational voice and LLM features built into business workflows.',
            technologies: ['LLM Integration', 'Vapi', 'Ultravox', 'ElevenLabs', 'Twilio'],
        },
        {
            title: 'Backend & Data',
            icon: 'server',
            description: 'APIs, async job pipelines, and third-party integrations.',
            technologies: ['TypeScript', 'Node.js', 'NestJS', 'Python', 'Django', 'PostgreSQL', 'Supabase', 'BullMQ'],
        },
        {
            title: 'Frontend',
            icon: 'desktop',
            description: 'Responsive, maintainable interfaces for CRM and B2B products.',
            technologies: ['React', 'Next.js', 'Vue.js', 'Vuex/Pinia', 'Tailwind CSS'],
        },
        {
            title: 'Delivery & Reliability',
            icon: 'gauge-high',
            description: 'Repeatable releases and visibility into production behavior.',
            technologies: ['Docker', 'CI/CD', 'GitHub', 'Sentry', 'Grafana'],
        },
    ],
    workflow: {
        title: 'How I Build with AI',
        summary: 'AI agents speed up every stage of delivery. I stay accountable for the architecture, the code, and what reaches production.',
        tools: ['Cursor', 'Claude Code', 'MCP'],
        steps: [
            {
                title: 'Define',
                ai: 'Explores the codebase, drafts specs, and surfaces edge cases.',
                human: 'Set the goal, scope, and acceptance criteria.',
            },
            {
                title: 'Plan',
                ai: 'Proposes implementation plans and compares approaches.',
                human: 'Choose the architecture and weigh the tradeoffs.',
            },
            {
                title: 'Build',
                ai: 'Implements scoped changes using project rules and live docs over MCP.',
                human: 'Direct the work and keep changes small.',
            },
            {
                title: 'Verify',
                ai: 'Writes and runs tests, checks the UI, and does a first-pass review.',
                human: 'Review every diff for correctness and security.',
            },
            {
                title: 'Ship & Learn',
                ai: 'Helps investigate logs, errors, and incidents.',
                human: 'Own the release and feed lessons back into agent rules.',
            },
        ],
    },
};

const normalizeGroups = (value) => asList(value)
    .map((entry) => {
        const group = asRecord(entry);
        return {
            title: cleanText(group.title),
            icon: cleanText(group.icon, 'gear'),
            description: cleanText(group.description),
            technologies: cleanTextList(group.technologies),
        };
    })
    .filter((group) => group.title && group.technologies.length);

const normalizeSteps = (value) => asList(value)
    .map((entry) => {
        const step = asRecord(entry);
        return { title: cleanText(step.title), ai: cleanText(step.ai), human: cleanText(step.human) };
    })
    .filter((step) => step.title);

export const normalizeSkillsSection = (value) => {
    const section = asRecord(value);
    const workflow = asRecord(section.workflow);
    const defaults = DEFAULT_SKILLS_SECTION;

    return {
        eyebrow: cleanText(section.eyebrow, defaults.eyebrow),
        title: cleanText(section.title, defaults.title),
        groups: normalizeGroups(Array.isArray(section.groups) ? section.groups : defaults.groups),
        workflow: {
            title: cleanText(workflow.title, defaults.workflow.title),
            summary: optionalText(workflow.summary, defaults.workflow.summary),
            tools: cleanTextList(Array.isArray(workflow.tools) ? workflow.tools : defaults.workflow.tools),
            steps: normalizeSteps(Array.isArray(workflow.steps) ? workflow.steps : defaults.workflow.steps),
        },
    };
};
