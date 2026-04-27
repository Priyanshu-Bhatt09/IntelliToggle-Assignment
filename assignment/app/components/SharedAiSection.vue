<script setup lang="ts">
import { aiFeatures } from '../data/site'
</script>

<template>
  <section class="relative border-2 border-black overflow-hidden bg-gradient-to-b from-[#42389E] to-[#1A1C3D] py-[84px] sm:py-[90px]">
    <!-- <div
      class="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(143,140,255,0.2),transparent_36%),linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(180deg,rgba(88,83,208,0.1),rgba(88,83,208,0.04))] bg-[length:auto,96px_96px,96px_96px,auto] opacity-[0.88]"
    ></div> -->
    <div>
      <img src="/ai.jpg" alt="ai_image" class="absolute inset-0 opacity-10 object-cover h-full w-full" />
    </div>

    <div class="relative z-10 mx-auto w-full border-2 border-black max-w-container px-4 sm:px-6">
      <!-- <h2
        class="mx-auto inline-flex min-h-[34px] text-center items-center justify-center rounded-full bg-gradient-to-b from-gold to-gold-deep px-4 text-[0.92rem] font-extrabold text-[#23245f]"
      >
        Coming Soon
      </h2> -->
      <div class="border-2 w-full flex justify-center items-center mt-14">
        <div
              class="inline-flex h-12 bg-[#F9A71E] items-center justify-center rounded-[20px] px-7 font-semibold text-xl ">
              <span class="bg-gradient-to-b font-inter from-[#42389E] to-[#0F1026] bg-clip-text text-transparent">
                Coming Soon
              </span>
              
      </div>
      </div>
      

      <h2
        class="mt-[10px] text-center font-inter text-[1.95rem] font-bold leading-[1.12] text-[#FEFEFF] sm:text-[2.35rem] lg:text-[2.35rem]"
      >
        DartCodeAI That Actually Changes Flagging
      </h2>

      <div class="mt-[42px] grid gap-[26px] md:grid-cols-2 md:gap-x-[34px]">
        <article
          v-for="feature in aiFeatures"
          :key="feature.title"
          class="relative overflow-hidden rounded-[18px] border border-white/30  p-[26px] backdrop-blur-sm"
        >
          <!-- <div
            class="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_14%,rgba(150,167,255,0.24),transparent_22%),linear-gradient(120deg,rgba(255,255,255,0.09),transparent_48%)]"
          ></div> -->

          <!-- <div class="relative z-10 border-2 border-black">
            <span class="inline-flex h-[46px] w-[46px] items-center justify-center rounded-[10px] bg-white/95 text-brand">
              <svg v-if="feature.icon === 'flag'" viewBox="0 0 24 24" class="h-[22px] w-[22px] stroke-current" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"> -->
                <!-- <path d="M7 4v16" />
                <path d="M8 5h8l-2.4 3L16 11H8z" /> -->
                <!-- <image href="/icon_flag.svg" x="0" y="0" height="24" width="24" />
              </svg>
              <svg v-else-if="feature.icon === 'briefcase'" viewBox="0 0 24 24" class="h-[22px] w-[22px] stroke-current" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                <path d="M8 8V6.8c0-.99.81-1.8 1.8-1.8h4.4c.99 0 1.8.81 1.8 1.8V8" />
                <rect x="4" y="8" width="16" height="11" rx="2" />
                <path d="M10 12h4" />
              </svg>
              <svg v-else-if="feature.icon === 'spark'" viewBox="0 0 24 24" class="h-[22px] w-[22px] stroke-current" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 4v4" />
                <path d="M12 16v4" />
                <path d="M4 12h4" />
                <path d="M16 12h4" />
                <path d="M7 7l3 3" />
                <path d="M14 14l3 3" />
                <path d="M17 7l-3 3" />
                <path d="M10 14l-3 3" />
              </svg>
              <svg v-else viewBox="0 0 24 24" class="h-[22px] w-[22px] stroke-current" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                <path d="M5 17l4-5 4 3 6-8" />
                <circle cx="5" cy="17" r="1.5" />
                <circle cx="9" cy="12" r="1.5" />
                <circle cx="13" cy="15" r="1.5" />
                <circle cx="19" cy="7" r="1.5" />
              </svg>
            </span>

            <h3 class="mt-[18px] font-heading text-[1.08rem] font-bold leading-[1.3] text-white">
              {{ feature.title }}
            </h3>
            <p class="mt-[10px] leading-[1.55] text-white/85">
              {{ feature.description }}
            </p>
          </div> -->
          <div class="flex flex-col items-center">
            <div v-if="feature.icon === 'flag'" class="w-10 h-10 bg-white rounded-sm flex items-center justify-center">
              <img src="/icon_flag.svg" alt="icon_flag" height="24" width="24">
            </div>

            <div v-if="feature.icon === 'briefcase'" class="w-10 h-10 bg-white rounded-sm flex items-center justify-center">
              <img src="/icon_toy.svg" alt="icon_flag" height="24" width="24">
            </div>

            <div v-if="feature.icon === 'spark'" class="w-10 h-10 bg-white rounded-sm flex items-center justify-center">
              <img src="/icon_search.svg" alt="icon_flag" height="24" width="24">
            </div>

            <div v-if="feature.icon === 'chart'" class="w-10 h-10 bg-white rounded-sm flex items-center justify-center">
              <img src="/icon_line.svg" alt="icon_flag" height="24" width="24">
            </div>

            <h3 class="mt-[26px] font-inter text-[1.35rem] font-semibold leading-[1.3] text-white">
              {{ feature.title }}
            </h3>

            <p class="mt-[5px] leading-[1.55] font-inter text-[#EDECF6] text-justify">
              {{ feature.description }}
            </p>

          </div>
        </article>
      </div>

      <p
        class="my-[30px] text-center font-inter text-[1.9rem] font-semibold text-[#F9A71E] sm:my-[34px] sm:text-[2.4rem] lg:text-[2.1rem]"
      >
        Enterprise Only
      </p>

      <form
        class="grid gap-5 rounded-[18px] border border-white/25 bg-gradient-to-b from-white/10 to-white/5 p-[24px] md:grid-cols-[1fr_minmax(0,620px)] md:items-center md:gap-6 md:p-[26px]"
      >
        <p class="text-[1.04rem] font-bold text-white">
          <span class="text-[#F9A71E]">Be The First</span> To Try Out Our New AI Features.
        </p>

        <div class="grid gap-[10px] sm:flex">
          <input
            class="min-h-[52px] w-[28vw] rounded-[10px] border border-white/30 bg-[rgba(18,19,49,0.32)] px-4 text-white outline-none placeholder:text-white/60"
            type="email"
            placeholder="Enter email address"
            aria-label="Enter email address"
          />
          <button
            type="submit"
            class="inline-flex min-h-[52px] text-[rem] items-center justify-center rounded-[10px] bg-[#F9A71E] px-2 font-extrabold text-[#1A1C3D] "
          >
            Join AI Early Access
          </button>
          <!-- <div 
              class="inline-flex min-h-[52px] w-70 bg-[#F9A71E] cursor-pointer items-center justify-center rounded-[10px] px-3 font-semibold text-xl transition hover:-translate-y-0.5">
              <span class="bg-gradient-to-b font-inter from-[#42389E] to-[#0F1026] bg-clip-text text-transparent">
                Join AI Early Access
              </span>
              
          </div> -->
        </div>
      </form>
    </div>
  </section>
</template>
