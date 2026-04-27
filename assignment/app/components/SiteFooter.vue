<script setup lang="ts">
import { companyLinks, resourceLinks } from '../data/site'
</script>

<template>
  <footer class="border-t border-line bg-[#f0efff] py-[60px] sm:py-[72px]">
    <div
      class="mx-auto grid w-full border-2 border-black max-w-container gap-10 px-4 sm:px-6 lg:grid-cols-[1.15fr_0.8fr_0.8fr_1fr]"
    >
      <div>
        <NuxtLink to="/" class="inline-flex items-center">
          <!-- <span class="relative inline-grid h-[38px] w-[34px] grid-cols-2 gap-[5px]" aria-hidden="true">
            <span
              v-for="index in 2"
              :key="index"
              class="h-[38px] w-2 rounded-full bg-gradient-to-b from-[#2c2a74] to-[#18194a]"
            />
            <span
              class="absolute left-[-2px] top-0 h-2 w-[30px] rounded-full bg-gradient-to-r from-[#2c2a74] to-[#4643c3]"
            />
          </span> -->
          <img src="/icon-dark.svg" alt="icon" width="54" height="50">
          <span class="font-heading text-[1.5rem] font-bold tracking-[-0.04em] text-brand sm:text-[1.1rem]">
            IntelliToggle
          </span>
        </NuxtLink>

        <p class="mt-4 max-w-[330px] text-base font-inter leading-6 text-[#263238]">
          IntelliToggle is built by AORTEM, a company focused on powering scalable,
          multi-platform developer tools.
        </p>

        <a
          class="mt-[18px] inline-flex h-[30px] w-[30px] items-center justify-center rounded-full text-white"
          href="#"
          aria-label="GitHub"
        >
          <!-- <svg viewBox="0 0 24 24" class="h-4 w-4 fill-current">
            <path
              d="M12 3.5a8.5 8.5 0 0 0-2.7 16.56c.43.08.58-.18.58-.41v-1.43c-2.36.51-2.86-1-2.86-1-.39-.99-.95-1.25-.95-1.25-.78-.54.06-.53.06-.53.86.06 1.31.88 1.31.88.76 1.31 1.99.93 2.48.71.08-.56.3-.94.55-1.15-1.88-.21-3.86-.94-3.86-4.18 0-.92.33-1.68.87-2.27-.09-.21-.38-1.08.08-2.25 0 0 .71-.23 2.33.87a8.1 8.1 0 0 1 4.24 0c1.61-1.1 2.33-.87 2.33-.87.46 1.17.17 2.04.08 2.25.54.59.87 1.35.87 2.27 0 3.25-1.99 3.97-3.89 4.17.31.27.58.79.58 1.59v2.36c0 .23.15.5.59.41A8.5 8.5 0 0 0 12 3.5Z"
            />
          </svg> -->
          <img src="/git-icon.svg" alt="git-icon" width="26" height="26">
        </a>
      </div>

      <div class="grid content-start gap-3.5">
        <h3 class="mb-1 mt-2 text-base font-inter font-medium text-[#5F5F60]">Resources</h3>
        <a v-for="item in resourceLinks" :key="item" href="#" class="font-semibold font-inter text-[#323338]">
          {{ item }}
        </a>
      </div>

      <div class="grid content-start gap-3.5">
        <h3 class="mb-1 mt-2 text-base font-medium font-inter text-[#5F5F60]">Company</h3>
        <NuxtLink
          v-for="item in companyLinks"
          :key="item"
          :to="item === 'Pricing' ? '/pricing' : '/about'"
          class="font-semibold font-inter text-[#323338]"
        >
          {{ item }}
        </NuxtLink>
      </div>

      <div class="grid content-start gap-3.5">
        <h3 class="mb-1 mt-2 text-base font-medium font-inter text-[#5F5F60]">Subscribe to Newsletter</h3>
        <form class="grid gap-2 sm:flex sm:gap-0">
          <input
            class="min-h-[52px] w-full rounded-[10px] border border-line bg-white px-4 text-brand-deep outline-none sm:rounded-r-none"
            type="email"
            placeholder="Enter email address"
            aria-label="Subscribe email"
          />
          <!-- <button
            type="submit"
            class="inline-flex min-h-[44px] items-center justify-center rounded-[10px] bg-gradient-to-b from-gold to-gold-deep px-[18px] text-sm font-extrabold text-[#23245f]  sm:min-h-[52px] sm:rounded-l-none"
          >
            Subscribe
          </button> -->
          <NuxtLink
              class="inline-flex w-fit h-fit min-h-[44px] sm:min-h-[52px] sm:rounded-l-none bg-[#F9A71E] items-center justify-center rounded-[10px] px-2 font-extrabold cursor-pointer">
              <span class="bg-gradient-to-b from-[#42389E] to-[#0F1026] bg-clip-text text-transparent">
                Subscribe
              </span>
          </NuxtLink>
        </form>
      </div>
    </div>
  </footer>
</template>
