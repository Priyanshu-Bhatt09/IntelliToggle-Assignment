<script setup lang="ts">
import { navigation } from '../data/site'

const route = useRoute()
const menuOpen = ref(false)

const isOverlay = computed(() => route.meta.headerTheme === 'transparent')

const headerClasses = computed(() =>
  isOverlay.value && !menuOpen.value
    ? 'absolute inset-x-0 top-0 z-30 bg-transparent text-white'
    : 'sticky top-0 z-30 border-b border-line bg-white/95 text-brand backdrop-blur-xl'
)

const isActive = (to: string) => route.path === to

watch(
  () => route.fullPath,
  () => {
    menuOpen.value = false
  }
)
</script>

<template>
  <header :class="headerClasses">
    <div class="border-2 mx-auto w-full max-w-container px-4 sm:px-6">
      <div class="flex min-h-[84px] items-center justify-between gap-6 md:min-h-[94px]">
        <NuxtLink to="/" class="inline-flex items-center">
          <!-- <span class="relative inline-grid h-[38px] w-[34px] grid-cols-2 gap-[5px]" aria-hidden="true">
            <span
              v-for="index in 2"
              :key="index"
              :class="[
                'h-[38px] w-2 rounded-full',
                isOverlay && !menuOpen
                  ? 'bg-gradient-to-b from-white to-[#efefff]'
                  : 'bg-gradient-to-b from-[#2c2a74] to-[#18194a]'
              ]"
            />
            <span
              :class="[
                'absolute left-[-2px] top-0 h-2 w-[30px] rounded-full',
                isOverlay && !menuOpen
                  ? 'bg-gradient-to-r from-white to-[#f4f4ff]'
                  : 'bg-gradient-to-r from-[#2c2a74] to-[#4643c3]'
              ]"
            />
          </span> -->
          <img :src="isOverlay && !menuOpen ? '/icon-white.svg' : '/icon-dark.svg'" alt="icon" width="54" height="50" />
          <span class="font-heading text-[1.5rem] font-bold tracking-[-0.04em] sm:text-[1.5rem]">
            IntelliToggle
          </span>
        </NuxtLink>

        <nav class="hidden items-center gap-8 md:inline-flex">
          <NuxtLink v-for="item in navigation" :key="item.to" :to="item.to" :class="[
            'relative text-base font-semibold font-body after:absolute after:-bottom-2 after:left-0 after:h-0.5 after:w-full after:origin-center after:scale-x-30 after:rounded-full after:bg-current after:opacity-0 after:transition',
            isOverlay && !menuOpen ? 'text-white' : 'text-brand',
            isActive(item.to) && 'font-extrabold after:scale-x-100 after:opacity-100',
            !isActive(item.to) && 'hover:after:scale-x-100 font-thin hover:after:opacity-100'
          ]">
            {{ item.label }}
          </NuxtLink>
        </nav>

        <div class="hidden md:block">
          <NuxtLink to="/pricing"
            class="inline-flex min-h-[52px] bg-[#F9A71E] items-center justify-center rounded-[10px] px-6 font-extrabold text-2xl transition hover:-translate-y-0.5">
            <span class="bg-gradient-to-b from-[#42389E] to-[#0F1026] bg-clip-text text-transparent">
              Start Sandbox
            </span>
          </NuxtLink>
        </div>

        <button type="button"
          class="inline-flex h-[46px] w-[46px] items-center justify-center rounded-xl border border-[rgba(69,61,155,0.18)] bg-white/90 md:hidden"
          aria-label="Toggle navigation" :aria-expanded="menuOpen" @click="menuOpen = !menuOpen">
          <span class="relative h-3 w-[18px]" aria-hidden="true">
            <span class="absolute left-0 top-0 h-0.5 w-full rounded-full bg-[#23245f]"></span>
            <span class="absolute left-0 top-[5px] h-0.5 w-full rounded-full bg-[#23245f]"></span>
            <span class="absolute bottom-0 left-0 h-0.5 w-full rounded-full bg-[#23245f]"></span>
          </span>
        </button>
      </div>

      <div v-if="menuOpen" class="grid gap-3 pb-5 md:hidden">
        <NuxtLink v-for="item in navigation" :key="`mobile-${item.to}`" :to="item.to"
          class="text-base font-bold text-brand">
          {{ item.label }}
        </NuxtLink>
        <NuxtLink to="/pricing"
          class="inline-flex min-h-[52px] items-center justify-center rounded-[10px] bg-gradient-to-b from-gold to-gold-deep px-6 font-extrabold text-[#23245f] shadow-[0_12px_24px_rgba(255,177,27,0.25)]">
          Start Sandbox
        </NuxtLink>
      </div>
    </div>
  </header>
</template>
