<template>
    <Section id="about" bg="default">
        <SectionHeader
            class="!mb-10 md:!mb-12 lg:!mb-14"
            :title="aboutProfile.eyebrow"
            :subTitle="aboutProfile.headline"
            subTitleColor="text-text-primary"
        />

        <div class="grid items-center gap-8 md:grid-cols-[minmax(16rem,22rem)_minmax(0,1fr)] md:gap-10 lg:gap-14">
            <figure
                class="mx-auto w-full max-w-md md:max-w-none"
                data-reveal="fade-right"
                :style="{ '--reveal-delay': '120ms' }"
            >
                <div class="overflow-hidden rounded-2xl border border-border-subtle bg-light-cyan shadow-soft-dark">
                    <img
                        :src="aboutProfile.imageUrl"
                        :alt="aboutProfile.imageAlt"
                        class="h-[22rem] w-full object-cover sm:h-[26rem] md:h-[28rem]"
                    />
                </div>
                <figcaption
                    v-if="aboutProfile.caption"
                    class="mt-3 text-center font-mono text-xs uppercase tracking-[0.14em] text-text-muted md:text-left"
                >
                    {{ aboutProfile.caption }}
                </figcaption>
            </figure>

            <div
                class="min-w-0"
                data-reveal="fade-left"
                :style="{ '--reveal-delay': '180ms' }"
            >
                <p class="max-w-3xl text-lg font-medium leading-relaxed text-text-primary sm:text-xl lg:text-2xl">
                    {{ aboutProfile.valueProposition }}
                </p>
                <p
                    v-if="aboutProfile.experienceSummary"
                    class="mt-5 max-w-3xl text-base leading-relaxed text-text-secondary sm:text-lg"
                >
                    {{ aboutProfile.experienceSummary }}
                </p>

                <blockquote v-if="aboutProfile.quote" class="mt-6 max-w-3xl border-l-2 border-chinese-bronze pl-4">
                    <p class="text-base font-medium leading-relaxed text-text-primary">
                        “{{ aboutProfile.quote }}”
                    </p>
                </blockquote>

                <a
                    :href="resumeLink"
                    download
                    :aria-label="`${aboutProfile.resumeLabel} (PDF)`"
                    class="focus-ring mt-6 inline-flex items-center rounded-xl bg-chinese-bronze px-5 py-2.5 text-sm font-medium text-white shadow-[0_0_0_1px_rgba(217,128,50,0.28),0_0_20px_rgba(217,128,50,0.2)] transition duration-300 hover:bg-dark-bronze hover:shadow-[0_0_0_1px_rgba(217,128,50,0.45),0_0_26px_rgba(217,128,50,0.32)]"
                >
                    <span>{{ aboutProfile.resumeLabel }}</span>
                    <font-awesome-icon class="ml-2" icon="fas fa-download" aria-hidden="true" />
                </a>
            </div>
        </div>

        <ul
            v-if="aboutProfile.highlights.length"
            class="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
            aria-label="Engineering strengths"
            data-reveal="fade-up"
            :style="{ '--reveal-delay': '200ms' }"
        >
            <li
                v-for="(highlight, index) in aboutProfile.highlights"
                :key="`highlight-${index}`"
                class="surface-glass rounded-xl border border-border-subtle p-5"
            >
                <h3 class="text-base font-semibold text-sky-cyan">{{ highlight.title }}</h3>
                <p v-if="highlight.description" class="mt-2 text-sm leading-relaxed text-text-secondary">
                    {{ highlight.description }}
                </p>
            </li>
        </ul>
    </Section>
</template>

<script setup>
    import { computed } from 'vue';
    import { constantsStore, DEFAULT_RESUME_LINK } from '@/store';
    import { asRecord, cleanText, optionalText, resolveAssetUrl } from '@/utils/content';
    import SectionHeader from '@/generics/SectionHeader.vue';
    import Section from '@/components/ui/Section.vue';

    const DEFAULT_ABOUT_PROFILE = {
        eyebrow: 'Who I Am',
        headline: 'Full Stack Software Engineer',
        caption: 'Architecture. Delivery. AI systems.',
        imageAlt: 'Portrait of Christian Mark Gonzales',
        valueProposition: 'I own software from architecture to production, building AI-powered products and reliable backend systems that automate complex business workflows.',
        experienceSummary: 'Across 5+ years, I have grown from frontend intern to full-stack engineer with ownership of technical decisions. I built and optimized B2B and workforce platforms, then owned the design and delivery of core features for an AI-powered CRM with conversational voice automation.',
        highlights: [
            {
                title: 'Technical ownership',
                description: 'Turn business requirements into architecture and carry features through to production.',
            },
            {
                title: 'AI & voice integration',
                description: 'Connect LLMs and conversational voice AI to real CRM and customer workflows.',
            },
            {
                title: 'Backend & APIs',
                description: 'Build maintainable APIs, async job pipelines, and integrations in TypeScript and Python.',
            },
            {
                title: 'Production reliability',
                description: 'Improve performance, observability, and code quality so systems hold up in production.',
            },
        ],
        quote: "Great software isn't measured by the amount of code written. It's measured by how reliably it solves real problems.",
        resumeLabel: 'Download Resume',
    };

    const DEFAULT_PROFILE_IMAGE = `${import.meta.env.BASE_URL}assets/profile.png`;

    const normalizeHighlights = (value) => {
        if (!Array.isArray(value)) return DEFAULT_ABOUT_PROFILE.highlights;

        return value
            .map((entry) => ({
                title: cleanText(entry?.title),
                description: cleanText(entry?.description),
            }))
            .filter((highlight) => highlight.title);
    };

    const aboutProfile = computed(() => {
        const aboutMe = asRecord(constantsStore.aboutMe);
        const defaults = DEFAULT_ABOUT_PROFILE;

        return {
            eyebrow: cleanText(aboutMe.eyebrow, defaults.eyebrow),
            headline: cleanText(aboutMe.headline, defaults.headline),
            caption: optionalText(aboutMe.caption, defaults.caption),
            imageUrl: resolveAssetUrl(aboutMe.imageUrl, DEFAULT_PROFILE_IMAGE),
            imageAlt: cleanText(aboutMe.imageAlt, defaults.imageAlt),
            valueProposition: cleanText(aboutMe.valueProposition, defaults.valueProposition),
            experienceSummary: optionalText(aboutMe.experienceSummary, defaults.experienceSummary),
            highlights: normalizeHighlights(aboutMe.highlights),
            quote: optionalText(aboutMe.quote, defaults.quote),
            resumeLabel: cleanText(aboutMe.resumeLabel, defaults.resumeLabel),
        };
    });

    const resumeLink = computed(() => constantsStore.resumeLink || DEFAULT_RESUME_LINK);
</script>
