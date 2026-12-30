<template>
    <Section id="experience" bg="muted">
        <SectionHeader
            title="My Journey"
            subTitle="Work Experience"
            subTitleColor="text-text-primary"
        />
        <ol class="relative mx-auto max-w-6xl space-y-8 md:space-y-10 md:pl-10">
            <li
                v-for="(item, index) in experiences"
                :key="`exp-item-${index}`"
                class="relative"
            >
                <span
                    v-if="index < experiences.length - 1"
                    class="timeline-line absolute -left-[33px] top-10 -bottom-[4.5rem] hidden md:block"
                    aria-hidden="true"
                ></span>
                <span
                    class="timeline-dot absolute -left-10 top-8 z-10 hidden md:block"
                    aria-hidden="true"
                ></span>
                <ExperienceCard :item="item" :index="index" />
            </li>
        </ol>
    </Section>
</template>

<script setup>
    import { computed } from 'vue';
    import { constantsStore } from '@/store';
    import { normalizeExperiences } from '@/utils/experience';
    import SectionHeader from '@/generics/SectionHeader.vue';
    import ExperienceCard from '@/generics/ExperienceCard.vue';
    import Section from '@/components/ui/Section.vue';

    const experiences = computed(() => normalizeExperiences(constantsStore.experiences));
</script>
