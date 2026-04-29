<script setup lang="ts">
import { comparisonRows, pricingPlans } from '../data/site'

useHead({
  title: 'Pricing',
  meta: [
    {
      name: 'description',
      content: 'IntelliToggle pricing plans, feature comparison, AI features, and onboarding workflow.'
    }
  ]
})

const renderComparisonValue = (value: string) => {
  if (value.startsWith('check')) {
    return value.replace('check', '&check;')
  }

  if (value === 'cross') {
    return '&times;'
  }

  return value
}
</script>

<template>
  <div class=" ">
    <section class="bg-[#EDECF6] px-4 pb-[54px] pt-[68px] sm:px-6 ">
      <div class="mx-auto w-full max-w-container">

        <h2
          class="bg-gradient-to-b font-inter text-center text-[1.95rem] sm:text-[2.35rem] lg:text-[3rem] font-bold leading-[1.12] from-[#42389E] to-[#0F1026] bg-clip-text text-transparent">
          Plans Built For Every Stage Of Growth
        </h2>

        <div
          class="mt-[52px] flex snap-x snap-mandatory gap-6 overflow-x-auto pb-2 pr-4 md:pr-6 xl:grid xl:grid-cols-4 xl:overflow-visible xl:pb-0 xl:pr-0">
          <article v-for="plan in pricingPlans" :key="plan.name" :class="[
            'flex min-h-[730px] w-[84%] shrink-0 snap-center flex-col rounded-[14px] border p-[22px] pt-8  sm:w-[72%] md:w-[58%] xl:w-auto xl:min-w-0',
            plan.accent === 'featured'
              ? 'border-[rgba(97,91,208,0.7)] bg-gradient-to-b from-[#42389E] to-[#0F1026] text-white'
              : 'border-[rgba(152,153,193,0.45)] bg-white'
          ]">
            <div class="relative">
              <!-- Popular badge above Enhance card -->
              <span v-if="plan.name === 'Enhance' && 'spotlight' in plan"
                class="inline-flex min-h-[34px] items-center absolute mt-1 
                md:left-[20%] lg:left-[50%] left-[40%]
                -translate-x-1/2 w-fit justify-center rounded-full bg-gradient-to-b from-gold to-gold-deep px-4 text-[0.92rem] font-extrabold text-[#23245f] z-10">
                {{ plan.spotlight }}
              </span>
              <!-- icon with name -->
              <div class="flex flex-col items-start gap-4  w-full">
                <img src="/icon-flower.svg" alt="" width="24" height="24" class="w-fit">
                <h2 v-if="plan.name == 'Enhance'" class="font-inter text-[1.24rem] w-fit font-bold tracking-[-0.03em]">
                  {{ plan.name }}
                </h2>
                <h2 v-if="plan.name != 'Enhance'"
                  class="bg-gradient-to-b font-inter text-center text-[1.24rem] font-bold leading-[1.12] tracking-[-0.03em] from-[#42389E] to-[#0F1026] bg-clip-text text-transparent">
                  {{ plan.name }}
                </h2>
              </div>

              <!-- badge -->
              <div class="flex justify-end ml-auto  w-fit">
                <div
                  class="inline-flex min-h-[34px] rotate-[-12deg] bg-[#E1E2F0] items-center justify-center rounded-[20px] px-2 font-semibold text-[0.81rem] ">
                  <span class="bg-gradient-to-b font-inter from-[#42389E] to-[#0F1026] bg-clip-text text-transparent">
                    {{ plan.badge }}
                  </span>
                </div>
              </div>

              <div class="flex flex-row items-end gap-4 ">

                <h2 v-if="plan.name != 'Enhance'" :class="['bg-gradient-to-b font-inter text-center text-[1.24rem] font-bold leading-[1.12]  from-[#42389E] to-[#0F1026] bg-clip-text text-transparent',
                  plan.unit ? 'text-[2.5rem]' : 'text-[2.5rem] '
                ]">
                  {{ plan.price }}
                </h2>
                <h2 v-if="plan.name == 'Enhance'"
                  class="text-white text-[2.5rem] font-inter leading-[1.12]  font-bold text-center">
                  {{ plan.price }}
                </h2>

                <!-- <span v-if="plan.unit" class=" text-base font-semibold">{{ plan.unit }}</span> -->
                <h2 v-if="plan.name !== 'Enhance' && plan.unit" :class="['bg-gradient-to-b font-inter text-center py-1 font-thin leading-[1.12]  from-[#42389E] to-[#0F1026] bg-clip-text text-transparent text-[1.24rem]',

                ]">
                  {{ plan.unit }}
                </h2>
                <h2 v-if="plan.name == 'Enhance' && plan.unit"
                  class=" font-inter leading-[1.12] text-[1.24rem] font-thin text-center py-1">
                  {{ plan.unit }}
                </h2>
              </div>
            </div>

            <div class="my-7 h-px bg-[rgba(153,152,198,0.55)]"></div>

            <ul class="mb-7 grid gap-4">
              <li v-for="feature in plan.features" :key="feature" :class="[
                'grid grid-cols-[18px_1fr] font-inter gap-3 leading-[1.48]',
                plan.accent === 'featured' ? 'text-white' : 'text-muted'
              ]">
                <span>&check;</span>
                <span>{{ feature }}</span>
              </li>
            </ul>

            <a :class="[
              'mt-auto inline-flex min-h-[52px] font-inter items-center justify-center rounded-md border px-6 font-bold',
              plan.accent === 'featured'
                ? 'border-white/60 text-white'
                : 'border-[rgba(69,61,155,0.5)] text-brand'
            ]" href="#">
              {{ plan.cta }}
            </a>
          </article>
        </div>

        <div class="mt-7 flex justify-center">

          <a href="#comparison"
            class="inline-flex h-fit min-h-[52px]
                border-[#0F1026]
               items-center justify-center rounded-[10px] px-14 font-extrabold text-xl transition hover:-translate-y-0.5 border-2">
            <span class="bg-gradient-to-b from-[#42389E] to-[#0F1026] bg-clip-text text-transparent ">
              View full price comparison
            </span>
          </a>
        </div>


        <div
          class="mt-8 grid gap-6 rounded-xl border border-[rgba(152,153,193,0.3)] bg-white/95 px-5 py-6 shadow-soft sm:px-7 sm:py-7 lg:grid-cols-[1fr_auto] lg:items-center md:flex md:flex-row">

          <div class="md:flex md:flex-col">

            <h2
              class="bg-gradient-to-b from-[#42389E] to-[#0F1026] bg-clip-text md:text-left text-center font-inter text-[1.6rem] font-bold leading-[1.12] text-transparent sm:text-[1.75rem] md:text-[2rem] lg:text-[2.35rem] md:w-fit">
              Start Your 7-Day Free Sandbox Plan
            </h2>

            <p
              class="bg-gradient-to-b from-[#42389E] to-[#0F1026] bg-clip-text md:text-left text-center font-inter text-[0.98rem] font-extrathin leading-[1.12] text-transparent sm:text-[0.98rem] md:text-[1rem] lg:text-[1.2rem] mt-4 md:w-fit">
              Join over 1,000+ startups already growing with Untitled.
            </p>
          </div>


          <div class="grid gap-3 sm:flex sm:flex-wrap md:flex-col md:w-fit md:mx-auto lg:flex-row">

            <NuxtLink to="/pricing"
              class="inline-flex min-h-[46px] items-center justify-center rounded-[8px] bg-[#F9A71E] px-4 font-inter text-sm lg:text-[1rem] font-bold transition hover:-translate-y-0.5 lg:min-h-[50px] lg:px-14 md:px-5 md:text-[1rem]">
              <span class="bg-gradient-to-b from-[#42389E] to-[#0F1026] bg-clip-text text-transparent">Get
                Started</span>
            </NuxtLink>

            <NuxtLink to="/case-note"
              class="inline-flex min-h-[48px] items-center justify-center rounded-[10px] border-2 border-[#F9A71E] px-6 font-inter text-sm font-semibold text-[#F9A71E] transition hover:-translate-y-0.5 lg:px-14">
              Learn More
            </NuxtLink>

          </div>

        </div>
      </div>
    </section>

    <section id="comparison" class="px-4 pb-[72px] pt-7 sm:px-6 sm:pb-[88px]">
      <div class="mx-auto w-full max-w-container overflow-x-auto">
        <table class="min-w-[930px] w-full border-collapse border border-[#5F5F60] bg-[#f9f8ff]">
          <thead>
            <tr>
              <th v-for="column in ['Features', 'Standard', 'Enhanced', 'Enterprise']" :key="column" :class="[
                'border border-[#5F5F60] bg-gradient-to-b from-[#42389E] to-[#0F1026] px-4 py-[14px] font-inter text-[1.18rem] font-bold text-white'
              ]">
                {{ column }}
              </th>
            </tr>
          </thead>

          <tbody>
            <tr v-for="row in comparisonRows" :key="row.feature">
              <td :class="[
                'border-2 border-[#5F5F60] px-4 py-[14px] text-center text-[0.98rem] leading-[1.32]',
                row.highlight ? 'font-extrabold bg-gradient-to-b from-[#42389E] to-[#0F1026] bg-clip-text text-transparent text-[1.12rem]' : 'text-[#5F5F60]'
              ]">
                {{ row.feature }}
              </td>
              <td :class="[
                'border-2 border-[#5F5F60] px-4 py-[14px] text-center text-[0.98rem] leading-[1.32]',
                row.highlight ? 'font-extrabold text-brand text-[1.12rem]' : 'text-[#5F5F60]'
              ]" v-html="renderComparisonValue(row.standard)"></td>

              <td :class="[
                'border-2 border-[#5F5F60] px-4 py-[14px] text-center text-[0.98rem] leading-[1.32]',
                row.highlight ? 'font-extrabold text-brand text-[1.12rem]' : 'text-[#5F5F60]'
              ]" v-html="renderComparisonValue(row.enhanced)"></td>
              <td :class="[
                'border-2 border-[#5F5F60] px-4 py-[14px] text-center text-[0.98rem] leading-[1.32]',
                row.highlight ? 'font-extrabold text-brand text-[1.12rem]' : 'text-[#5F5F60]'
              ]" v-html="renderComparisonValue(row.enterprise)"></td>

            </tr>
          </tbody>
        </table>
      </div>
      <div class="flex justify-center items-center mt-4 lg:hidden">
        <div class="flex md:flex-row flex-col md:gap-8 gap-2 ">
        <NuxtLink to="/pricing"
          class="inline-flex min-h-[46px] items-center justify-center rounded-[8px] bg-[#F9A71E] px-14 font-inter text-[1.2rem] lg:text-[1rem] font-bold transition hover:-translate-y-0.5 lg:min-h-[50px] lg:px-14 md:px-5 md:text-[1rem]">
          <span class="bg-gradient-to-b from-[#42389E] to-[#0F1026] bg-clip-text text-transparent">Explore Enhance Features</span>
        </NuxtLink>

        <a 
          class="inline-flex min-h-[48px] items-center justify-center rounded-[10px] border-2 border-[#F9A71E] px-6 font-inter text-[1.2rem] font-semibold text-[#F9A71E] transition hover:-translate-y-0.5 lg:px-14 cursor-pointer">
          Get Early AI Access
        </a>
      </div>
      </div>
      

    </section>

    <SharedAiSection />
    <WorkflowSection />
    <LaunchBanner />
  </div>
</template>
