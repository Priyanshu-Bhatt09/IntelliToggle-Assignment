<script setup lang="ts">
import { companyLinks, resourceLinks } from '../data/site'
</script>

<template>
  <footer class="border-t border-line bg-[#f0efff] py-[60px] sm:py-[72px]">
    <div
      class="mx-auto grid w-full max-w-container gap-10 px-4 sm:px-6 md:grid-cols-2 xl:grid-cols-[1.15fr_0.8fr_0.8fr_1fr]">
      <div>
        <NuxtLink to="/" class="inline-flex items-center">
          <img src="/icon-dark.svg" alt="icon" class="h-9 w-auto sm:h-10" width="54" height="50">
          <span class="font-heading text-[1.15rem] font-bold tracking-[-0.04em] text-brand sm:text-[1.25rem]">
            IntelliToggle
          </span>
        </NuxtLink>

        <p class="mt-4 max-w-[330px] font-inter text-[0.96rem] leading-6 text-[#263238]">
          IntelliToggle is built by AORTEM, a company focused on powering scalable,
          multi-platform developer tools.
        </p>

        <a class="mt-[18px] inline-flex h-[30px] w-[30px] items-center justify-center rounded-full text-white" href="#"
          aria-label="GitHub">
          
          <img src="/git-icon.svg" alt="git-icon" width="26" height="26">
        </a>
      </div>

      <div class="grid content-start gap-3">
        <h3 class="mb-1 mt-2 font-inter text-[0.96rem] font-medium text-[#5F5F60]">Resources</h3>
        <a v-for="item in resourceLinks" :key="item" href="#"
          class="font-inter text-[0.96rem] font-semibold text-[#323338]">
          {{ item }}
        </a>
      </div>

      <div class="grid content-start gap-3">
        <h3 class="mb-1 mt-2 font-inter text-[0.96rem] font-medium text-[#5F5F60]">Company</h3>
        <NuxtLink v-for="item in companyLinks" :key="item" :to="item === 'Pricing' ? '/pricing' : '/about'"
          class="font-inter text-[0.96rem] font-semibold text-[#323338]">
          {{ item }}
        </NuxtLink>
      </div>

      <div class="grid content-start gap-3">
        <h3 class="mb-1 mt-2 font-inter text-[0.96rem] font-medium text-[#5F5F60]">Subscribe to Newsletter</h3>
        <form class="grid gap-2 sm:flex sm:gap-0">
          <input
            class="min-h-[52px] w-full rounded-[10px] border border-line bg-white px-4 text-brand-deep text-sm outline-none sm:rounded-r-none"
            type="email" placeholder="Enter email address" aria-label="Subscribe email" />
          <button type="submit"
            class="inline-flex min-h-[44px] items-center justify-center rounded-[10px] bg-[#F9A71E] px-4 font-inter text-sm font-bold text-[#1A1C3D] sm:min-h-[52px] sm:rounded-l-none">
            <!-- Tablet / Mobile -->
            <span class="block lg:hidden">Join</span>

            <!-- Desktop -->
            <span class="hidden lg:block">Subscribe</span>
          </button>
        </form>
      </div>
    </div>
  </footer>
</template>
