<template>
    <Section id="skills" bg="surface">
        <SectionHeader
            class="!mb-10 md:!mb-12"
            :title="skills.eyebrow"
            :subTitle="skills.title"
            subTitleColor="text-text-primary"
        />

        <div class="mx-auto max-w-6xl space-y-8 md:space-y-10">
            <ul
                v-if="skills.groups.length"
                class="surface-glass divide-y divide-border-subtle rounded-xl border border-border-subtle shadow-soft-dark"
                aria-label="Production technologies"
                data-reveal="fade-up"
            >
                <li
                    v-for="(group, index) in skills.groups"
                    :key="`group-${index}`"
                    class="grid gap-3 px-5 py-4 sm:px-7 lg:grid-cols-[minmax(0,24rem)_minmax(0,1fr)] lg:items-center lg:gap-8"
                >
                    <div class="flex items-start gap-4">
                        <span
                            class="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-ncs-blue/35 bg-ncs-blue/15 text-sky-cyan"
                            aria-hidden="true"
                        >
                            <font-awesome-icon :icon="['fas', group.icon]" />
                        </span>
                        <div class="min-w-0">
                            <h3 class="text-base font-semibold text-text-primary">{{ group.title }}</h3>
                            <p v-if="group.description" class="mt-0.5 text-sm leading-relaxed text-text-secondary">
                                {{ group.description }}
                            </p>
                        </div>
                    </div>
                    <ul class="flex flex-wrap gap-2" :aria-label="`${group.title} technologies`">
                        <li
                            v-for="tech in group.technologies"
                            :key="tech"
                            class="rounded-md border border-border-subtle bg-white/5 px-2.5 py-1 font-mono text-xs text-text-primary sm:text-[0.8rem]"
                        >
                            {{ tech }}
                        </li>
                    </ul>
                </li>
            </ul>

            <div
                v-if="skills.workflow.steps.length"
                class="surface-glass rounded-xl border border-border-subtle p-5 shadow-soft-dark sm:p-7 lg:p-8"
                data-reveal="fade-up"
            >
                <div class="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between lg:gap-8">
                    <div class="min-w-0 max-w-2xl flex-1">
                        <h3 class="text-xl font-bold text-text-primary sm:text-2xl">{{ skills.workflow.title }}</h3>
                        <p v-if="skills.workflow.summary" class="mt-2 text-sm leading-relaxed text-text-secondary sm:text-base">
                            {{ skills.workflow.summary }}
                        </p>
                    </div>
                    <ul v-if="skills.workflow.tools.length" class="flex flex-wrap gap-2 lg:max-w-sm lg:shrink-0 lg:justify-end" aria-label="AI development tools">
                        <li
                            v-for="tool in skills.workflow.tools"
                            :key="tool"
                            class="inline-flex items-center gap-2 rounded-full border border-sky-cyan/30 bg-ncs-blue/20 px-3 py-1 text-sm font-medium text-sky-cyan"
                        >
                            <font-awesome-icon class="text-xs" icon="fas fa-terminal" aria-hidden="true" />
                            {{ tool }}
                        </li>
                    </ul>
                </div>

                <ol class="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(10rem,1fr))]">
                    <li
                        v-for="(step, index) in skills.workflow.steps"
                        :key="`step-${index}`"
                        class="rounded-lg border border-border-subtle border-t-2 border-t-ncs-blue bg-surface-1/60 p-4 sm:max-lg:odd:last:col-span-2"
                    >
                        <h4 class="flex items-baseline gap-2 text-base font-semibold text-text-primary">
                            <span class="font-mono text-xs text-text-muted" aria-hidden="true">{{ String(index + 1).padStart(2, '0') }}</span>
                            {{ step.title }}
                        </h4>
                        <dl class="mt-3 space-y-3 text-sm leading-relaxed">
                            <div v-if="step.ai">
                                <dt class="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-sky-cyan">
                                    <font-awesome-icon icon="fas fa-robot" aria-hidden="true" />
                                    AI assists
                                </dt>
                                <dd class="mt-1 text-text-secondary">{{ step.ai }}</dd>
                            </div>
                            <div v-if="step.human">
                                <dt class="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-chinese-bronze">
                                    <font-awesome-icon icon="fas fa-user-check" aria-hidden="true" />
                                    I own
                                </dt>
                                <dd class="mt-1 text-text-primary">{{ step.human }}</dd>
                            </div>
                        </dl>
                    </li>
                </ol>
            </div>
        </div>
    </Section>
</template>

<script setup>
    import { computed } from 'vue';
    import { constantsStore } from '@/store';
    import { normalizeSkillsSection } from '@/utils/skills';
    import SectionHeader from '@/generics/SectionHeader.vue';
    import Section from '@/components/ui/Section.vue';

    const skills = computed(() => normalizeSkillsSection(constantsStore.skillsSection));
</script>
