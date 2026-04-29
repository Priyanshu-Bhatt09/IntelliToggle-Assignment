<script setup lang="ts">
import { workflowCards } from '../data/site'

const workflowVisuals = {
  Connect: '/connect.svg',
  'Create Flags': '/create-flags.svg',
  'Ship & Control': '/ship.svg'
} as const
</script>

<template>
  <section class="py-[72px] sm:py-[88px]">
    <div class="mx-auto w-full max-w-container px-4 sm:px-6">
      <h2
        class="bg-gradient-to-b from-[#42389E] to-[#0F1026] bg-clip-text text-center font-inter text-[1.95rem] font-bold leading-[1.12] text-transparent sm:text-[2.35rem] lg:text-[3rem]"
      >
        Control &amp; Power-focused
      </h2>

      <div class="mt-12 grid gap-8 md:grid-cols-3">
        <article
          v-for="card in workflowCards"
          :key="card.title"
          class="flex h-full flex-col"
        >
          <div class="overflow-hidden rounded-[16px] border border-[rgba(66,56,158,0.14)] bg-white shadow-soft">
            <img
              :src="workflowVisuals[card.title]"
              :alt="`${card.title} preview`"
              class="h-auto w-full"
            />
          </div>

          <h3 class="mt-5 bg-gradient-to-b from-[#42389E] to-[#0F1026] bg-clip-text font-inter text-[1.3rem] font-semibold text-transparent">
            {{ card.title }}
          </h3>
          <p class="mt-2 font-inter text-[1rem] leading-[1.65] text-[#5F5F60]">
            {{ card.description }}
          </p>

          <NuxtLink
            to="/about"
            class="mt-6 inline-flex min-h-[48px] w-fit items-center justify-center rounded-[10px] border-2 border-[#F9A71E] px-5 font-inter text-sm font-semibold text-[#F9A71E] transition hover:-translate-y-0.5"
          >
            View Documentation
          </NuxtLink>
        </article>
      </div>
    </div>
  </section>
</template>
