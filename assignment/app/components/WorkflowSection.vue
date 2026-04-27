<script setup lang="ts">
import { workflowCards } from '../data/site'
</script>

<template>
  <section class="py-[72px] sm:py-[88px] border-2 border-black">
    <div class="mx-auto w-full  px-4 sm:px-6 border-2 border-black">
      <!-- <h2
        class="text-center font-heading text-[1.95rem] font-bold leading-[1.12] tracking-[-0.04em] text-brand sm:text-[2.35rem] lg:text-[3rem]"
      >
        Control &amp; Power-focused
      </h2> -->
      <h2 class="bg-gradient-to-b font-inter text-center text-[1.95rem] sm:text-[2.35rem] lg:text-[3rem] font-bold leading-[1.12] from-[#42389E] to-[#0F1026] bg-clip-text text-transparent">
                Control &amp; Power-focused
      </h2>

      <!-- <div class="mt-14 grid gap-[34px] lg:grid-cols-3">
        <article v-for="card in workflowCards" :key="card.title">
          <div class="overflow-hidden rounded-2xl border border-[rgba(63,58,168,0.16)] bg-white shadow-soft">
            <div class="grid grid-cols-[auto_1fr_auto] items-center gap-3 bg-[#202252] px-[14px] py-[10px]">
              <div class="relative inline-grid h-[14px] w-5 grid-cols-2 gap-[3px]">
                <span
                  v-for="index in 2"
                  :key="index"
                  class="h-[14px] w-1 rounded-full bg-white"
                ></span>
                <span class="absolute left-[-1px] top-0 h-1 w-[18px] rounded-full bg-white"></span>
              </div>
              <div class="h-[10px] rounded-full bg-white/15"></div>
              <div class="h-[10px] w-[46px] rounded-full bg-white/15"></div>
            </div>

            <div class="grid min-h-[260px] bg-[#f8f8ff] max-[560px]:grid-cols-1 min-[561px]:grid-cols-[72px_1fr]">
              <div class="grid content-start gap-2.5 border-r border-black/5 bg-[#f2f3fa] px-3 py-4 max-[560px]:hidden">
                <span v-for="index in 6" :key="index" class="h-2 rounded-full bg-[#202252]/10"></span>
              </div>

              <div class="relative overflow-hidden p-[14px]">
                <template v-if="card.layout === 'connect'">
                  <div class="absolute inset-0 bg-[linear-gradient(90deg,rgba(24,25,74,0.72)_0%,rgba(24,25,74,0.44)_62%,rgba(24,25,74,0.06)_62%)]"></div>
                  <div class="relative grid gap-2.5 min-[561px]:w-[42%]">
                    <span class="h-[10px] w-[55%] rounded-full bg-white/30"></span>
                    <span class="h-[10px] rounded-full bg-white/25"></span>
                    <span class="h-[10px] rounded-full bg-white/25"></span>
                    <span class="h-[10px] rounded-full bg-white/25"></span>
                    <span class="h-[10px] rounded-full bg-white/25"></span>
                  </div>
                  <div class="relative mt-[14px] rounded-[10px] bg-white p-[14px] shadow-[0_18px_32px_rgba(16,17,46,0.15)] min-[561px]:absolute min-[561px]:right-3 min-[561px]:top-3 min-[561px]:mt-0 min-[561px]:w-[39%]">
                    <span class="block h-[10px] w-[55%] rounded-full bg-[#222452]/10"></span>
                    <span class="mt-3 block h-8 rounded-lg border border-black/10 bg-white"></span>
                    <span class="mt-2.5 block h-8 rounded-lg border border-black/10 bg-white"></span>
                    <span class="mt-2.5 block h-8 w-[64%] rounded-lg border border-black/10 bg-white"></span>
                    <div class="my-3 flex gap-2">
                      <span v-for="index in 3" :key="index" class="h-[14px] w-[14px] rounded-full border border-black/20"></span>
                    </div>
                    <div class="mt-4 flex gap-2">
                      <span class="block h-7 flex-1 rounded-[7px] bg-[#eef0f8]"></span>
                      <span class="block h-7 flex-1 rounded-[7px] bg-[#4d49cb]"></span>
                    </div>
                  </div>
                </template>

                <template v-else-if="card.layout === 'create'">
                  <div class="absolute inset-0 bg-[linear-gradient(90deg,rgba(24,25,74,0.72)_0%,rgba(24,25,74,0.44)_62%,rgba(24,25,74,0.06)_62%)]"></div>
                  <div class="relative grid gap-2.5 min-[561px]:w-[42%]">
                    <span class="h-[10px] w-[55%] rounded-full bg-white/30"></span>
                    <span class="h-[10px] rounded-full bg-white/25"></span>
                    <span class="h-[10px] rounded-full bg-white/25"></span>
                    <span class="h-[10px] rounded-full bg-white/25"></span>
                    <span class="h-[10px] rounded-full bg-white/25"></span>
                  </div>
                  <div class="relative mt-[14px] rounded-[10px] bg-white p-[14px] shadow-[0_18px_32px_rgba(16,17,46,0.15)] min-[561px]:absolute min-[561px]:right-3 min-[561px]:top-3 min-[561px]:mt-0 min-[561px]:w-[39%]">
                    <span class="block h-[10px] w-[55%] rounded-full bg-[#222452]/10"></span>
                    <span class="mt-3 block h-8 rounded-lg border border-black/10 bg-white"></span>
                    <span class="mt-2.5 block h-[54px] rounded-lg border border-black/10 bg-white"></span>
                    <span class="mt-2.5 block h-8 rounded-lg border border-black/10 bg-white"></span>
                    <span class="mt-2.5 block h-8 rounded-lg border border-[#b6d974] bg-[#dff5b9]"></span>
                    <div class="mt-3 grid gap-2">
                      <span class="block h-6 rounded-lg bg-[#f4f6fb]"></span>
                      <span class="block h-6 rounded-lg bg-[#f4f6fb]"></span>
                    </div>
                    <div class="mt-4 flex gap-2">
                      <span class="block h-7 flex-1 rounded-[7px] bg-[#eef0f8]"></span>
                      <span class="block h-7 flex-1 rounded-[7px] bg-[#4d49cb]"></span>
                    </div>
                  </div>
                </template>

                <template v-else>
                  <div class="grid gap-2.5">
                    <div class="flex items-center gap-2.5">
                      <span class="block h-[10px] w-[55%] rounded-full bg-[#222452]/10"></span>
                      <span class="h-[22px] w-14 rounded-full bg-[#f0f2f9]"></span>
                      <span class="h-[22px] w-[92px] rounded-full bg-[#f0f2f9]"></span>
                    </div>
                    <div
                      v-for="index in 4"
                      :key="index"
                      class="flex items-center justify-between gap-3 rounded-xl border border-black/5 bg-white p-3"
                    >
                      <div>
                        <span class="block h-[10px] rounded-full bg-[#222452]/10"></span>
                        <span class="mt-[10px] block h-[10px] w-[55%] rounded-full bg-[#222452]/10"></span>
                      </div>
                      <span
                        :class="[
                          'h-[14px] w-6 rounded-full',
                          index % 2 === 0 ? 'bg-[#e15d5d]' : 'bg-[#79cc49]'
                        ]"
                      ></span>
                    </div>
                  </div>
                </template>
              </div>
            </div>
          </div>

          <h3 class="mt-[22px] font-heading text-[1.32rem] font-bold text-brand">{{ card.title }}</h3>
          <p class="mb-6 mt-2 text-base leading-[1.55] text-muted">{{ card.description }}</p>
          <a
            href="#"
            class="inline-flex min-h-[44px] items-center justify-center rounded-[10px] border border-[rgba(255,177,27,0.7)] px-[18px] text-sm font-extrabold text-gold"
          >
            View Documentation
          </a>
        </article>
      </div> -->
      <div class="flex flex-row gap-8 border-2 border-black mx-16">
        <div class="flex flex-col mt-2">
          <img src="/connect.svg" alt="connect-img" class="border-2 border-black w-81"/>
          <h2 class="bg-gradient-to-b font-inter text-[1.5rem] font-semibold from-[#42389E] to-[#0F1026] bg-clip-text text-transparent">
                Connect
          </h2>
          <p class="mt-[1px] text-[1.1rem] text-[#5F5F60] text-justify mx-1 font-inter">
            Install SDK in your Dart project in 2 mins.
          </p>
          <div
            class="flex h-fit w-fit mt-8 min-h-[52px] items-center justify-center rounded-[10px] px-6 border-[#F9A71E]  font-extrabold text-xl transition hover:-translate-y-0.5 border-2 cursor-pointer">
            <span class="text-[#F9A71E]">
              View Documentation
            </span>
          </div>
        </div>
        <div class="flex flex-col mt-2">
          <img src="/create-flags.svg" alt="connect-img" class="border-2 border-black w-81"/>
          <h2 class="bg-gradient-to-b font-inter text-[1.5rem] font-semibold from-[#42389E] to-[#0F1026] bg-clip-text text-transparent">
                Create Flags
          </h2>
          <p class="mt-[1px] text-[1.1rem] text-[#5F5F60] text-justify font-inter mx-1">
            Define features in IntelliToggle dashboard.
          </p>
          <div
            class="flex h-fit w-fit mt-8 min-h-[52px] items-center justify-center rounded-[10px] px-6 border-[#F9A71E]  font-extrabold text-xl transition hover:-translate-y-0.5 border-2 cursor-pointer">
            <span class="text-[#F9A71E]">
              View Documentation
            </span>
          </div>
        </div>
        <div class="flex flex-col mt-2">
          <img src="/ship.svg" alt="connect-img" class="border-2 border-black w-81"/>
          <h2 class="bg-gradient-to-b font-inter text-[1.5rem] font-semibold from-[#42389E] to-[#0F1026] bg-clip-text text-transparent">
                Ship &amp; Control
          </h2>
          <p class="mt-[1px] text-[1.1rem] text-[#5F5F60] font-inter text-justify mx-1">
            Flip switches anytime, see instant results.
          </p>
          <div
            class="flex h-fit w-fit mt-8 min-h-[52px] items-center justify-center rounded-[10px] px-6 border-[#F9A71E]  font-extrabold text-xl transition hover:-translate-y-0.5 border-2 cursor-pointer">
            <span class="text-[#F9A71E]">
              View Documentation
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
