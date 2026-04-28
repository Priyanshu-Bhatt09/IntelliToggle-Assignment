<script setup lang="ts">
useHead({
  title: 'Case Note',
  meta: [
    {
      name: 'description',
      content: 'Why teams choose IntelliToggle over other feature flag tools.'
    }
  ]
})

const benefits = [
  {
    title: 'Built Natively for Dart & Flutter',
    description:
      'No wrappers. No hacks. IntelliToggle is the first feature flag platform built ground-up for Dart, ideal for Flutter teams.'
  },
  {
    title: 'Part of a Unified Dart Backend Stack',
    description:
      'Deep integration with DartStream, DartCloud Functions, and DartCode AI. Not just flags, but full backend control.'
  },
  {
    title: 'Faster Setup, Cleaner UX',
    description:
      'Forget bloated dashboards. IntelliToggle is lightweight, focused, and developer-friendly, from sandbox to production.'
  },
  {
    title: 'OpenFeature Compliant',
    description:
      'Modern, flexible, portable, fully aligned with the OpenFeature standard.'
  }
] as const

const comparisonRows = [
  ['Dart & Flutter Native Support', '✓ Built-in', '△ SDK wrapper', '✕ Not supported'],
  ['Developer-first UX', '✓ Fast, clean', '✕ Enterprise-heavy', '✓ Simple'],
  ['Integrated Backend Ecosystem', '✓ Full support', '△ Partial', '△ Partial'],
  ['Pricing Transparency', '✓ DartStream', '✕ Standalone', '✕ Standalone'],
  ['Free Tier (Sandbox)', '✓ Yes (no credit card)', '△ Limited access', '✓ Yes'],
  ['Pricing Transparency', '✓ Public, no sales call', '✕ Sales team required', '✓ Open'],
  ['Rollout Strategies & Targeting', '✓ Granular and fast', '✓ Good', '✓ Good'],
  ['Use-case Focus', '✓ Dart/Flutter-centric', '✓ All languages', '✓ General-purpose']
] as const

// const iconPaths = [
//   'M5 6.5h4',
//   'M5 10.5h8',
//   'M5 14.5h6',
//   'M15.5 8.5h3',
//   'M15.5 12.5h3',
//   'M8 5v11',
//   'M14 7v7'
// ] as const
</script>

<template>
  <div class="pt-[108px]">
    <section class="px-4 py-[72px] sm:px-6 sm:py-[88px]">
      <div class="mx-auto w-full max-w-container">
        <div class="mx-auto max-w-[820px] text-center">
          <h1
            class="bg-gradient-to-b from-[#42389E] to-[#0F1026] bg-clip-text font-inter text-[2rem] font-semibold leading-[1.12] text-transparent sm:text-[2.5rem] lg:text-[2.1rem]"
          >
            IntelliToggle vs Other Competitors
          </h1>
          <p class="mt-5 font-inter text-[1.35rem] font-semibold leading-[1.3] text-[#0E121B] sm:text-[1.55rem]">
            Why Teams Choose IntelliToggle
          </p>
        </div>

        <div class="mx-auto mt-14 grid max-w-[1080px] gap-x-16 border-2 border-black gap-y-10 md:grid-cols-2">
          <article
            v-for="benefit in benefits"
            :key="benefit.title"
            class="flex items-start gap-4 border-2 border-black"
          >
            <span
              class=" inline-flex h-fit w-12 shrink-0 items-center justify-center bg-none "
              aria-hidden="true"
            >
              <!-- <svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round">
                <path v-for="path in iconPaths" :key="path" :d="path" />
              </svg> -->
              <img src="/double-arrow-icon.png" alt="icon" width="28" height="28">
            </span>

            <div>
              <h2 class="font-inter text-[1.1rem] font-bold leading-[1.25] text-[#0E121B]">
                {{ benefit.title }}
              </h2>
              <p class="mt-2 font-inter text-[0.98rem] leading-[1.7] text-[#5F5F60]">
                {{ benefit.description }}
              </p>
            </div>
          </article>
        </div>

        <div class="mt-16 overflow-x-auto rounded-[10px] border border-[#5F5F60]">
          <table class="min-w-[920px] w-full border-collapse bg-white">
            <thead>
              <tr class="bg-gradient-to-b from-[#42389E] to-[#0F1026]">
                <th
                  v-for="column in ['Features', 'IntelliToggle', 'LaunchDarkly', 'Configcat']"
                  :key="column"
                  class="border border-[#5F5F60] px-4 py-3 text-center font-inter text-[1.2rem] font-semibold text-white"
                >
                  {{ column }}
                </th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="row in comparisonRows"
                :key="row[0]"
                class="bg-[#EDECF6]"
              >
                <td class="border border-[#5F5F60] px-4 py-3 font-inter text-center text-[0.94rem] font-medium text-[#5F5F60]">
                  {{ row[0] }}
                </td>
                <td
                  v-for="value in row.slice(1)"
                  :key="`${row[0]}-${value}`"
                  class="border border-[#5F5F60] px-4 py-3 text-center font-inter text-[0.94rem] text-[#5F5F60]"
                >
                  <span
                    :class="[
                      'inline-block',
                      value.startsWith('✓') && ' text-[#5F5F60]',
                      value === '✓ DartStream' && 'underline decoration-[#3B3E8F] underline-offset-2 bg-gradient-to-b from-[#42389E] to-[#0F1026] bg-clip-text font-inter font-bold leading-[1.12] text-transparent ',
                      value.startsWith('✕') && 'text-[#5F5F60]',
                      value.startsWith('△') && 'text-[#5F5F60]'
                    ]"
                  >
                    {{ value }}
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <LaunchBanner />
  </div>
</template>
