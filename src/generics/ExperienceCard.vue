<template>
    <article
        class="surface-glass grid gap-6 rounded-xl border border-border-subtle p-5 shadow-soft-dark transition-shadow hover:shadow-[0_0_0_1px_rgba(4,138,191,0.28),0_12px_32px_rgba(2,10,18,0.55)] sm:p-7 lg:grid-cols-[minmax(0,17rem)_minmax(0,1fr)] lg:gap-10 lg:p-8"
        data-reveal="fade-up"
        :style="{ '--reveal-delay': `${100 + index * 100}ms` }"
    >
        <header class="min-w-0">
            <p v-if="item.company" class="text-base font-semibold text-chinese-bronze">
                <a
                    v-if="item.companyUrl"
                    :href="item.companyUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="focus-ring inline-flex items-center gap-2 rounded-md hover:underline"
                >
                    {{ item.company }}
                    <font-awesome-icon class="text-xs" icon="fas fa-external-link-alt" aria-hidden="true" />
                </a>
                <template v-else>{{ item.company }}</template>
            </p>
            <h3 v-if="item.position" class="mt-1 text-xl font-bold leading-snug text-text-primary sm:text-2xl">
                {{ item.position }}
            </h3>

            <div v-if="item.duration || item.location" class="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2">
                <span
                    v-if="item.duration"
                    class="inline-block rounded-full border border-sky-cyan/20 bg-sky-cyan/10 px-3 py-1 text-xs font-medium tracking-wide text-sky-cyan"
                >
                    {{ item.duration }}
                </span>
                <span v-if="item.location" class="inline-flex items-center gap-1.5 text-xs text-text-muted">
                    <font-awesome-icon icon="fas fa-map-marker-alt" aria-hidden="true" />
                    {{ item.location }}
                </span>
            </div>

            <div v-if="item.progression.length" class="mt-5">
                <h4 class="font-mono text-xs uppercase tracking-[0.14em] text-text-muted">Career progression</h4>
                <ol class="mt-3 ml-1 border-l border-sky-cyan/30">
                    <li
                        v-for="(role, roleIndex) in item.progression"
                        :key="`role-${roleIndex}`"
                        class="relative pb-3 pl-4 last:pb-0"
                    >
                        <span
                            class="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full"
                            :class="roleIndex === item.progression.length - 1 ? 'bg-chinese-bronze' : 'bg-ncs-blue'"
                            aria-hidden="true"
                        ></span>
                        <span class="block text-sm font-medium text-text-primary">{{ role.position }}</span>
                        <span v-if="role.duration" class="block text-xs text-text-muted">{{ role.duration }}</span>
                    </li>
                </ol>
            </div>

            <div v-if="item.projects.length" class="mt-5">
                <h4 class="font-mono text-xs uppercase tracking-[0.14em] text-text-muted">
                    {{ item.projects.length > 1 ? 'Products' : 'Product' }}
                </h4>
                <ul class="mt-2 flex flex-wrap gap-2">
                    <li v-for="project in item.projects" :key="project.name">
                        <component
                            :is="project.url ? 'a' : 'span'"
                            :href="project.url || undefined"
                            :target="project.url ? '_blank' : undefined"
                            :rel="project.url ? 'noopener noreferrer' : undefined"
                            class="inline-flex items-center gap-1.5 rounded-md bg-sky-cyan/5 px-3 py-1 text-xs font-medium text-sky-cyan"
                            :class="{ 'focus-ring transition hover:bg-sky-cyan/10': project.url }"
                        >
                            <font-awesome-icon v-if="project.url" icon="fas fa-link" aria-hidden="true" />
                            {{ project.name }}
                        </component>
                    </li>
                </ul>
            </div>
        </header>

        <div class="min-w-0 space-y-5 lg:border-l lg:border-border-subtle lg:pl-10">
            <p v-if="item.summary" class="text-base font-medium leading-relaxed text-text-primary">
                {{ item.summary }}
            </p>

            <dl v-if="item.metrics.length" class="grid grid-cols-[repeat(auto-fit,minmax(8.5rem,1fr))] gap-3">
                <div
                    v-for="(metric, metricIndex) in item.metrics"
                    :key="`metric-${metricIndex}`"
                    class="flex flex-col-reverse justify-end rounded-lg border border-border-subtle bg-ncs-blue/10 px-4 py-3"
                >
                    <dt class="mt-1 text-xs leading-snug text-text-secondary">{{ metric.label }}</dt>
                    <dd class="text-2xl font-bold leading-tight text-chinese-bronze">{{ metric.value }}</dd>
                </div>
            </dl>

            <div v-if="item.responsibilities.length">
                <ul :id="listId" class="space-y-3 text-sm leading-relaxed text-text-secondary sm:text-[0.95rem]">
                    <li
                        v-for="(responsibility, respIndex) in visibleResponsibilities"
                        :key="`res-${respIndex}`"
                        class="relative pl-5 before:absolute before:left-0 before:top-[0.65em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-sky-cyan/70"
                    >
                        <strong v-if="responsibility.title" class="font-semibold text-text-primary">
                            {{ responsibility.title }}{{ responsibility.description ? ': ' : '' }}
                        </strong>{{ responsibility.description }}
                    </li>
                </ul>
                <button
                    v-if="item.responsibilities.length > maxResponsibilities"
                    type="button"
                    class="focus-ring mt-3 cursor-pointer rounded-md text-sm font-medium text-sky-cyan hover:underline"
                    :aria-expanded="showAll"
                    :aria-controls="listId"
                    @click="showAll = !showAll"
                >
                    {{ showAll ? 'Show less' : `Show ${item.responsibilities.length - maxResponsibilities} more` }}
                </button>
            </div>

            <ul v-if="item.technologies.length" class="flex flex-wrap gap-2" aria-label="Technologies">
                <li
                    v-for="tech in item.technologies"
                    :key="`stack-${tech}`"
                    class="inline-flex items-center rounded-full border border-sky-cyan/30 bg-ncs-blue/20 px-2.5 py-0.5 text-xs font-medium text-sky-cyan"
                >
                    {{ tech }}
                </li>
            </ul>
        </div>
    </article>
</template>

<script setup>
    import { ref, computed } from 'vue';

    const props = defineProps({
        item: { type: Object, required: true },
        index: { type: Number, required: true },
    });

    const showAll = ref(false);
    const maxResponsibilities = 5;
    const listId = computed(() => `experience-${props.index}-responsibilities`);

    const visibleResponsibilities = computed(() => (
        showAll.value
            ? props.item.responsibilities
            : props.item.responsibilities.slice(0, maxResponsibilities)
    ));
</script>
