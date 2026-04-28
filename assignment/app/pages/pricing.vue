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
  <div class=" border-2 border-black">
    <section class="bg-[#EDECF6] px-4 pb-[54px] pt-[68px] sm:px-6 border-2 border-black">
      <div class="mx-auto w-full max-w-container">
        <!-- <h1
          class="text-center font-heading text-[1.95rem] font-bold leading-[1.12] tracking-[-0.04em] text-brand sm:text-[2.35rem] lg:text-[3rem]"
        >
          Plans Built For Every Stage Of Growth
        </h1> -->
        <h2
          class="bg-gradient-to-b font-inter text-center text-[1.95rem] sm:text-[2.35rem] lg:text-[3rem] font-bold leading-[1.12] from-[#42389E] to-[#0F1026] bg-clip-text text-transparent">
          Plans Built For Every Stage Of Growth
        </h2>

        <div class="mt-[52px] grid gap-6 xl:grid-cols-4 md:grid-cols-2">
          <article v-for="plan in pricingPlans" :key="plan.name" :class="[
            'flex min-h-[730px] flex-col rounded-[14px] border p-[22px] pt-8 shadow-soft',
            plan.accent === 'featured'
              ? 'border-[rgba(97,91,208,0.7)] bg-gradient-to-b from-[#42389E] to-[#0F1026] text-white'
              : 'border-[rgba(152,153,193,0.45)] bg-white'
          ]">
            <!-- <div class="flex min-h-[42px] border-2 border-black items-center justify-between gap-3"> -->
            <!-- <span class="relative inline-flex h-7 w-7 items-center justify-center" aria-hidden="true">
                <span class="absolute h-[22px] w-[3px] rounded-full bg-[#8fd858]"></span>
                <span class="absolute h-[22px] w-[3px] rotate-90 rounded-full bg-[#8fd858]"></span>
                <span class="absolute h-4 w-[3px] rotate-45 rounded-full bg-[#8fd858]"></span>
                <span class="absolute h-4 w-[3px] -rotate-45 rounded-full bg-[#8fd858]"></span>
              </span> -->
            <!-- <img src="/icon-flower.svg" alt="" width="24" height="24"> -->
            <!-- <span
                v-if="'spotlight' in plan"
                class="inline-flex min-h-[34px] items-center justify-center rounded-full bg-gradient-to-b from-gold to-gold-deep px-4 text-[0.92rem] font-extrabold text-[#23245f]"
              >
                {{ plan.spotlight }}
              </span> -->
            <!-- <div
              v-if="'spotlight' in plan"
              class="flex items-start w-full">
              <div
              class="inline-flex min-h-[34px] bg-[#F9A71E] items-center justify-center rounded-[20px] px-2 font-semibold text-[0.92rem] ">
              <span class="bg-gradient-to-b font-inter from-[#42389E] to-[#0F1026] bg-clip-text text-transparent">
                {{ plan.spotlight }}
              </span>
              </div>
              </div>
              
            </div> -->

            <!-- <div class="mt-[10px] flex items-center justify-between gap-3 border-2 border-black"> -->
            <!-- <h2 class="font-heading text-[1.24rem] font-bold tracking-[-0.03em]">
                {{ plan.name }}
              </h2> -->
            <!-- <h2 v-if="plan.name != 'Enhance'" class="bg-gradient-to-b font-inter text-center text-[1.24rem] font-bold leading-[1.12] tracking-[-0.03em] from-[#42389E] to-[#0F1026] bg-clip-text text-transparent">
                {{ plan.name }}
              </h2>
              <h2 v-if="plan.name == 'Enhance'" class="font-inter text-[1.24rem] font-bold tracking-[-0.03em]">
                {{ plan.name }}
              </h2> -->

            <!-- <span
                class="inline-flex min-h-[34px] rotate-[-10deg] items-center justify-center rounded-full bg-[#E1E2F0] px-4 text-[0.92rem] font-extrabold text-[#4e4f87]"
              >
                {{ plan.badge }}
              </span> -->
            <!-- <div
              class="inline-flex min-h-[34px] rotate-[-12deg] bg-[#E1E2F0] items-center justify-center rounded-[20px] px-2 font-semibold text-[0.81rem] ">
              <span class="bg-gradient-to-b font-inter from-[#42389E] to-[#0F1026] bg-clip-text text-transparent">
                {{ plan.badge }}
              </span>
              </div>
            </div> -->

            <!-- <div class="mt-[22px] flex items-end gap-2.5">
              <span
                :class="[
                  'font-heading font-bold leading-[0.95] tracking-[-0.06em]',
                  plan.unit ? 'text-[3rem] sm:text-[4rem]' : 'text-[3.2rem] sm:text-[4.3rem]'
                ]"
              >
                {{ plan.price }}
              </span>
              <span v-if="plan.unit" class="pb-1.5 text-base font-semibold">{{ plan.unit }}</span>
            </div> -->

            <div>
              <!-- icon with name -->
              <div class="flex flex-col items-start gap-4 border-2 border-black w-fit">
                <img src="/icon-flower.svg" alt="" width="24" height="24">
                <h2 v-if="plan.name == 'Enhance'" class="font-inter text-[1.24rem] font-bold tracking-[-0.03em]">
                  {{ plan.name }}
                </h2>
                <h2 v-if="plan.name != 'Enhance'"
                  class="bg-gradient-to-b font-inter text-center text-[1.24rem] font-bold leading-[1.12] tracking-[-0.03em] from-[#42389E] to-[#0F1026] bg-clip-text text-transparent">
                  {{ plan.name }}
                </h2>
              </div>

              <!-- badge -->
              <div class="flex justify-end ml-auto border-2 border-black w-fit">
                <div
                  class="inline-flex min-h-[34px] rotate-[-12deg] bg-[#E1E2F0] items-center justify-center rounded-[20px] px-2 font-semibold text-[0.81rem] ">
                  <span class="bg-gradient-to-b font-inter from-[#42389E] to-[#0F1026] bg-clip-text text-transparent">
                    {{ plan.badge }}
                  </span>
                </div>
              </div>

              <div class="flex flex-row items-end gap-4 border-2 border-black">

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
          <!-- <a
            href="#comparison"
            class="inline-flex min-h-[44px] items-center justify-center rounded-[10px] border border-[rgba(69,61,155,0.5)] px-[18px] text-sm font-extrabold text-brand"
          >
            View full price comparison
          </a> -->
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
          class="mt-[34px] grid gap-7 rounded-xl border border-[rgba(152,153,193,0.3)] bg-white/95 px-[22px] py-[28px] shadow-soft sm:px-[30px] sm:py-[34px] lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <!-- <h3 class="font-heading text-[1.6rem] font-bold tracking-[-0.04em] text-[#23255d] sm:text-[2rem] lg:text-[2.4rem]">
              Start your 7-day- free Sandbox Plan
            </h3> -->
            <h3
              class="bg-gradient-to-b font-inter text-[1rem] sm:text-[1.6rem] lg:text-[2rem] font-bold leading-[1.12] from-[#42389E] to-[#0F1026] bg-clip-text text-transparent">
              Start your 7-day- free Sandbox Plan
            </h3>
            <p class="mt-[10px] leading-[1.6] text-[#5F5F60]">
              Join over 1,000+ startups already growing with Untitled.
            </p>
          </div>

          <div class="grid gap-4 sm:flex sm:flex-wrap">
            <!-- <a href="#"
              class="inline-flex min-h-[52px] items-center justify-center rounded-[10px] bg-gradient-to-b from-gold to-gold-deep px-6 font-extrabold text-[#23245f] shadow-[0_12px_24px_rgba(255,177,27,0.25)]">
              Get Started
            </a>
            <a href="#comparison"
              class="inline-flex min-h-[52px] items-center justify-center rounded-[10px] border border-[rgba(255,177,27,0.7)] px-6 font-extrabold text-gold">
              Learn More
            </a> -->
            <a href="#"
              class="inline-flex h-fit min-h-[52px] bg-[#F9A71E] items-center justify-center rounded-[10px] px-7 font-extrabold text-xl transition hover:-translate-y-0.5">
              <span class="bg-gradient-to-b from-[#42389E] to-[#0F1026] bg-clip-text text-transparent">
                Get Started
              </span>
            </a>
            <a href="#comparison"
            class="flex h-fit  min-h-[52px] items-center justify-center rounded-[10px] border-[#F9A71E] px-7 font-semibold text-xl transition hover:-translate-y-0.5 border-2 cursor-pointer">
            <span class="text-[#F9A71E]">
              Learn More
            </span>
          </a>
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
    </section>

    <SharedAiSection />
    <WorkflowSection />
    <LaunchBanner />
  </div>
</template>
