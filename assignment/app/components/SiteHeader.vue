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
    <div class="mx-auto w-full max-w-container px-4 sm:px-6">
      <div class="flex min-h-[78px] items-center justify-between gap-4 md:min-h-[86px]">
        <NuxtLink to="/" class="inline-flex items-center">
          <img :src="isOverlay && !menuOpen ? '/icon-white.svg' : '/icon-dark.svg'" alt="icon"
            class="h-9 w-auto sm:h-10" width="54" height="50" />
          <span class="font-heading text-[1.25rem] font-bold tracking-[-0.04em] sm:text-[1.45rem]">
            IntelliToggle
          </span>
        </NuxtLink>

        <nav class="hidden items-center gap-6 md:inline-flex lg:gap-8">
          <NuxtLink v-for="item in navigation" :key="item.to" :to="item.to" :class="[
            'relative text-sm font-semibold font-body after:absolute after:-bottom-2 after:left-0 after:h-0.5 after:w-full after:origin-center after:scale-x-30 after:rounded-full after:bg-current after:opacity-0 after:transition lg:text-base md:text-base',
            isOverlay && !menuOpen ? 'text-white' : 'bg-gradient-to-b from-[#42389E] to-[#0F1026] bg-clip-text text-transparent',
            isActive(item.to) && 'font-extrabold after:scale-x-100 after:opacity-100',
            !isActive(item.to) && 'hover:after:scale-x-100 font-thin hover:after:opacity-100'
          ]">
            {{ item.label }}
          </NuxtLink>
        </nav>

        <div class="hidden md:block">
          <NuxtLink to="/pricing"
            class="inline-flex min-h-[46px] items-center justify-center rounded-[8px] bg-[#F9A71E] px-4 font-inter text-sm lg:text-[1.3rem] font-bold transition hover:-translate-y-0.5 lg:min-h-[50px] lg:px-8">
            <span class="bg-gradient-to-b from-[#42389E] to-[#0F1026] bg-clip-text text-transparent">
              Start Sandbox
            </span>
          </NuxtLink>
        </div>

        <button type="button" class="inline-flex h-[46px] w-[46px] items-center justify-center rounded-xl  md:hidden"
          aria-label="Toggle navigation" :aria-expanded="menuOpen" @click="menuOpen = !menuOpen">

          <img :src="isOverlay && !menuOpen ? '/menu-icon.svg' : '/menu-blue.svg'" alt="menu-icon" />
        </button>
      </div>

      <div v-if="menuOpen" class="grid gap-3 border-t border-line/50 pb-5 pt-4 md:hidden">
        <NuxtLink v-for="item in navigation" :key="`mobile-${item.to}`" :to="item.to"
          class="text-base font-bold bg-gradient-to-b from-[#42389E] to-[#0F1026] bg-clip-text text-transparent">
          {{ item.label }}
        </NuxtLink>
        
        <NuxtLink to="/pricing"
          class="inline-flex min-h-[46px] items-center justify-center rounded-[8px] bg-[#F9A71E] px-4 font-inter text-sm font-bold transition hover:-translate-y-0.5">
          <span class="bg-gradient-to-b from-[#42389E] to-[#0F1026] bg-clip-text text-transparent">
            Start Sandbox
          </span>
        </NuxtLink>
      </div>
    </div>
  </header>
</template>
