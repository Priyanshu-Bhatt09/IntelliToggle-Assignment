<script setup lang="ts">
import { aiFeatures } from '../data/site'
</script>

<template>
  <section class="relative overflow-hidden bg-gradient-to-b from-[#42389E] to-[#1A1C3D] py-[72px] sm:py-[88px]">
    <img src="/ai.jpg" alt="" class="absolute inset-0 h-full w-full object-cover opacity-10" />

    <div class="relative z-10 mx-auto w-full max-w-container px-4 sm:px-6">
      <div class="flex justify-center">
        <div class="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#F9A71E] px-6 font-inter text-sm font-semibold text-[#1A1C3D] sm:text-base">
          Coming Soon
        </div>
      </div>

      <h2 class="mt-6 text-center font-inter text-[1.95rem] font-bold leading-[1.12] text-white sm:text-[2.35rem] lg:text-[2.5rem]">
        DartCodeAI That Actually Changes Flagging
      </h2>

      <div class="mt-10 grid gap-6 md:grid-cols-2">
        <article
          v-for="feature in aiFeatures"
          :key="feature.title"
          class="rounded-[18px] border border-white/20 bg-white/5 p-6 backdrop-blur-sm"
        >
          <div class="flex flex-col items-center text-center">
            <div v-if="feature.icon === 'flag'" class="flex h-10 w-10 items-center justify-center rounded-md bg-white">
              <img src="/icon_flag.svg" alt="" height="24" width="24">
            </div>
            <div v-else-if="feature.icon === 'briefcase'" class="flex h-10 w-10 items-center justify-center rounded-md bg-white">
              <img src="/icon_toy.svg" alt="" height="24" width="24">
            </div>
            <div v-else-if="feature.icon === 'spark'" class="flex h-10 w-10 items-center justify-center rounded-md bg-white">
              <img src="/icon_search.svg" alt="" height="24" width="24">
            </div>
            <div v-else class="flex h-10 w-10 items-center justify-center rounded-md bg-white">
              <img src="/icon_line.svg" alt="" height="24" width="24">
            </div>

            <h3 class="mt-5 font-inter text-[1.2rem] font-semibold leading-[1.35] text-white sm:text-[1.3rem]">
              {{ feature.title }}
            </h3>
            <p class="mt-3 font-inter text-[0.98rem] leading-[1.7] text-[#EDECF6]">
              {{ feature.description }}
            </p>
          </div>
        </article>
      </div>

      <p class="my-8 text-center font-inter text-[1.55rem] font-semibold text-[#F9A71E] sm:text-[1.9rem]">
        Enterprise Only
      </p>

      <form class="rounded-[18px] border border-white/20 bg-white/5 p-5 backdrop-blur-sm sm:p-6 lg:grid lg:grid-cols-[1fr_auto] lg:items-center lg:gap-6">
        <p class="text-center font-inter text-[1rem] font-semibold leading-[1.6] text-white lg:text-left">
          <span class="text-[#F9A71E]">Be The First</span> To Try Out Our New AI Features.
        </p>

        <div class="mt-5 grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto] lg:mt-0 lg:min-w-[430px]">
          <input
            class="min-h-[52px] w-full rounded-[10px] border border-white/25 bg-[rgba(18,19,49,0.35)] px-4 font-inter text-white outline-none placeholder:text-white/60"
            type="email"
            placeholder="Enter email address"
            aria-label="Enter email address"
          />
          <button
            type="submit"
            class="inline-flex min-h-[52px] items-center justify-center rounded-[10px] bg-[#F9A71E] px-5 font-inter text-sm font-bold text-[#1A1C3D]"
          >
            Join AI Early Access
          </button>
        </div>
      </form>
    </div>
  </section>
</template>
