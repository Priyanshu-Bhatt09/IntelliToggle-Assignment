<script setup lang="ts">
definePageMeta({
  headerTheme: 'transparent'
})

useHead({
  title: 'Home',
  meta: [
    {
      name: 'description',
      content: 'IntelliToggle home page with feature flag product overview, AI capabilities, and pricing preview.'
    }
  ]
})

const tableRows = [
  ['Dart-native SDK & server', true, false],
  ['End-to-end type safety', true, false],
  ['AI-assisted roll-outs & cleanup', true, false],
  ['A/B testing built-in', true, false],
  ['Dart-powered SDKs', true, false]
] as const

import { comparisonRows, pricingPlans } from '../data/site'

const reasons = [
  {
    title: 'Safer, faster rollouts',
    description:
      'Control feature releases in minutes, not weeks, without risking production stability.',
    icon: '/slider.svg'
  },
  {
    title: 'Confidence to ship',
    description:
      'Flip, target, and roll back. Engineers ship more often knowing they can undo mistakes.',
    icon: '/para.svg'
  },
  {
    title: 'Future-ready with AI delivery',
    description:
      'Built for Dart workflows and already prepared for AI-powered rollout automation tomorrow.',
    icon: '/human_ai.svg'
  }
] as const
</script>

<template>
  <div>
    <section
      class="relative overflow-hidden bg-gradient-to-b from-[#443BA4] to-[#171836] pb-20 pt-[122px] sm:pt-[138px] lg:pb-24">

      <div class="absolute bottom-[20%] lg:bottom-[34%] md:bottom-[34%]
      left-[-18%] h-[80px] w-[135%]  bg-[#DBDDF0] opacity-95 sm:h-[90px] lg:w-[148%] 
      lg:rotate-[-20deg] md:rotate-[-20deg] rotate-[-22deg]">

      </div>

      <div class="absolute lg:bottom-[-210px] md:bottom-[-210px] bottom-[-350px]
       right-[-28%] lg:right-[-16%] md:right-[-16%] 
       lg:h-[520px] md:h-[520px] h-[580px]
        w-[130%] rotate-[-18deg] bg-white sm:h-[640px] md:w-[120%] lg:w-[120%]">
      </div>

      <div class="relative z-10 mx-auto w-full max-w-container px-4 text-center sm:px-6">
        <h1 class="mx-auto max-w-[980px] font-inter text-[2rem] font-bold text-white sm:text-[3.4rem] lg:text-[4rem]">
          The First
          <span
            class="mx-1 inline-flex lg:h-[68px] h-[60px] items-center justify-center rounded-[10px] bg-[#F9A71E] px-3 align-middle sm:h-[82px]">
            <span
              class="bg-gradient-to-b from-[#42389E] to-[#0F1026] bg-clip-text font-inter text-[2rem] font-bold  text-transparent sm:text-[3.4rem] lg:text-[4rem]">
              Dart-Native
            </span>
          </span>
          Feature Flag With DartCodeAI
        </h1>

        <!-- for tablet + -->
        <p
          class="hidden md:block mx-auto mt-6 max-w-[860px] font-body text-[1.08rem] font-bold leading-[1.45] text-white/90 sm:text-[1.3rem] lg:text-[1.8rem]">
          Feature flags built for Dart. Ship faster, roll back safely, and scale with AI-powered delivery
          <strong class="text-gold">starting at just $1/month </strong>
        </p>
        <!-- for mobile  -->
        <p class="mx-auto block md:hidden mt-6 max-w-[860px] font-body text-[1.08rem] font-thin text-white/90">
          Ship faster, roll back safely, and scale with AI-powered delivery
          <strong class="text-gold">starting at just $1/month for a limited time</strong>
        </p>

        <div class="mt-8 grid gap-4 sm:flex sm:flex-wrap sm:justify-center sm:gap-5">
          <div class="flex flex-col items-center">
            <p class="hidden md:block mb-2 text-[0.92rem] text-white/80 md:text-[0.92rem] sm:text-[0.98rem]">Valid till
              15th September, 2025</p>
            <NuxtLink to="/pricing"
              class="inline-flex min-h-[46px] items-center justify-center rounded-[8px] bg-[#F9A71E] 
            w-full 
            font-inter text-[1.3rem] lg:text-[1.3rem] font-bold transition hover:-translate-y-0.5 lg:min-h-[50px] px-14 lg:px-14 md:px-14 md:text-[1.3rem]">
              <span class="bg-gradient-to-b from-[#42389E] to-[#0F1026] bg-clip-text text-transparent">
                Get Access
              </span>
            </NuxtLink>
          </div>

          <NuxtLink
            class="inline-flex min-h-[50px] lg:text-[1.3rem] items-center justify-center rounded-[10px] border-2 border-[#F9A71E] px-4 font-inter text-[1.3rem] font-semibold text-[#F9A71E] transition hover:-translate-y-0.5 sm:self-end cursor-pointer">
            Join AI Early Access
          </NuxtLink>
        </div>

        <div class="relative mx-auto mt-16 w-full max-w-[980px] aspect-[16/9] sm:mt-20">
          <img src="/dashboard.png" alt="" loading="eager" class="absolute inset-0 z-0 
            md:h-full md:w-full lg:h-full lg:w-full
            scale-[1.08] rounded-lg object-cover blur-sm opacity-60" />
          <img src="/dashboard.png" alt="IntelliToggle dashboard" loading="eager" class="relative z-10 
            md:h-full md:w-full lg:h-full lg:w-full
            rounded-lg shadow-soft" />
        </div>
      </div>
    </section>

    <section class="relative z-10 pt-8 text-center sm:pt-10">
      <div class="mx-auto w-full max-w-container px-4 sm:px-6">
        <p class="bg-gradient-to-b from-[#42389E] to-[#0F1026] bg-clip-text text-center font-inter text-[1rem] 
        lg:font-semibold md:font-semibold font-thin
        sm:text-[1.15rem] leading-[1.12] text-transparent">Trusted by various engineering teams</p>
        <div class="mt-8 flex lg:flex-wrap md:flex-wrap
        items-center 
        lg:justify-center md:justify-center
        gap-x-8 gap-y-5 sm:gap-x-10 overflow-x-auto snap-x snap-mandatory">
          <img src="/googleCloud.svg" alt="Google Cloud" class="h-12 lg:h-16 md:h-16 w-auto sm:h-9 shrink-0">
          <img src="/amazon_aws.svg" alt="Amazon AWS" class="h-12 lg:h-16 md:h-16 w-auto sm:h-9 shrink-0">
          <img src="/microsoft_azure.svg" alt="Microsoft Azure" class="h-12 lg:h-16 md:h-16 w-auto sm:h-9 shrink-0">
          <img src="/digitalocean.svg" alt="DigitalOcean" class="h-12 lg:h-16 md:h-16 w-auto sm:h-9 shrink-0">
          <img src="/ibm.svg" alt="IBM" class="h-12 lg:h-16 md:h-16 w-auto sm:h-9 shrink-0">
        </div>
      </div>
    </section>

    <section class="px-4 pb-[72px] pt-[96px] sm:px-6 sm:pb-[88px] sm:pt-[112px]">
      <div class="mx-auto w-full max-w-container">
        <h2
          class="hidden md:block bg-gradient-to-b from-[#42389E] to-[#0F1026] bg-clip-text text-center font-inter text-[1.95rem] font-bold leading-[1.12] text-transparent sm:text-[2.35rem] lg:text-[3rem]">
          What Is IntelliToggle
        </h2>

        <div class="mt-12 grid items-center gap-10 md:grid-cols-[0.95fr_1.05fr]">
          <div class=" rounded-[18px] bg-white p-1 md:p-0">
            <h3
              class="hidden md:block font-inter text-[1.6rem] font-bold leading-[1.2] text-[#0E121B] sm:text-[1.85rem]">
              Your AI Dart App&apos;s Control Panel For Feature Releases
            </h3>
            <h2
              class="block md:hidden bg-gradient-to-b from-[#42389E] to-[#0F1026] bg-clip-text  font-inter text-[1.6rem] text-left font-bold text-transparent">
              Your AI Dart App&apos;s Control Panel For Feature Releases
            </h2>
            <p class="mt-5 font-inter text-[0.98rem] leading-[1.75] text-[#5F5F60]">
              IntelliToggle is a Dart-powered feature flag platform that lets you turn features on and off instantly
              in your application without redeploying code. It helps you control rollouts, run experiments, and fix
              bugs faster.
            </p>
            <h4 class="mt-6 font-inter text-[1.15rem] font-semibold text-[#0E121B]">Benefits</h4>
            <ul class="mt-3 list-disc lg:space-y-2 md:space-y-2 space-y-0.5
             pl-5 font-inter text-[0.98rem] leading-[1.65] text-[#5F5F60]">
              <li>Toggle new features without app updates</li>
              <li>Roll out to specific users or regions</li>
              <li>Instantly roll back when needed</li>
            </ul>
          </div>

          <img src="/analytic.svg" alt="IntelliToggle analytics" class="mx-auto w-full max-w-[640px]" />
        </div>
      </div>
    </section>

    <section class="bg-[#EDECF6] px-4 py-[72px] sm:px-6 sm:py-[88px]">

      <div
        class="mx-auto grid w-full max-w-container items-center gap-10 md:grid-cols-[0.96fr_1.04fr] md:gap-12  md:flex md:flex-col  lg:flex-row">

        <div class="order-1 flex justify-center md:order-1 md:w-full lg:w-full ">

          <div
            class="flex min-h-[280px] w-full md:w-full md:mx-20 lg:mx-2 lg:w-full items-center justify-center rounded-[18px] bg-white px-6 py-10 shadow-soft sm:min-h-[340px]">
            <img src="/openfeature.svg" alt="OpenFeature" class="w-full max-w-[320px]" />
          </div>
        </div>

        <div class="order-1 md:order-2">
          <h2
            class="font-inter md:text-center md:text-[1.4rem] lg:text-[1.4rem] text-[1.2rem] font-bold leading-[1.18] text-[#0E121B] sm:text-[2rem]">
            Seamless Feature Management with OpenFeature
          </h2>
          <p
            class="mt-5 font-inter md:text-center text-[0.9rem] md:text-[0.98rem] lg:text-[0.98rem] leading-[1.75] text-[#5F5F60]">
            AORTEM now integrates with OpenFeature to provide developers with a powerful, standardized approach to
            feature flagging and dynamic configuration. Ship features faster, test safely, and optimize user
            experiences effortlessly.
          </p>
          <div class="mt-6">

            <div class="flex items-center justify-center">
              <NuxtLink to="/pricing"
                class="hidden md:flex min-h-[46px] items-center justify-center rounded-[8px] bg-[#F9A71E] px-4 py-2 font-inter text-sm lg:text-[1.3rem] font-bold transition hover:-translate-y-0.5 lg:min-h-[50px] lg:px-4 md:px-10 md:text-[1.1rem] ">
                <span class="bg-gradient-to-b from-[#42389E] to-[#0F1026] bg-clip-text text-transparent">
                  Learn More
                </span>
                <img src="/arrow-right.svg" alt="arrow-right" class="px-2">
              </NuxtLink>

              <NuxtLink to="/pricing" class="block md:hidden inline-flex min-h-[46px] items-center justify-center rounded-[8px] 
              bg-gradient-to-b from-[#42389E] to-[#0F1026] 
              px-4 font-inter text-[1.2rem]  font-bold w-full
            text-white transition hover:-translate-y-0.5 ">
                <span>
                  Learn More
                </span>
                <img src="/arrow-right-white.svg" alt="arrow-right" class="px-2 ">
              </NuxtLink>
            </div>

          </div>
        </div>
      </div>
    </section>

    <WorkflowSection />

    <section class="px-4 pb-[72px] pt-[76px] sm:px-6 sm:pb-[88px]">
      <div class="mx-auto w-full max-w-container">
        <h2
          class="bg-gradient-to-b from-[#42389E] to-[#0F1026] bg-clip-text lg:text-center md:text-center text-left font-inter text-[1.8rem] font-bold leading-[1.12] text-transparent sm:text-[2.35rem] lg:text-[3rem]">
          Dart-Powered Feature Flag
        </h2>
        <h3 class="mt-4 lg:mt-10 md:mt-10
          lg:text-center md:text-center text-left
           font-inter text-[1.55rem] font-bold leading-[1.18] text-[#1A1C3D] sm:text-[1.9rem] lg:text-[2rem]">
          Not Another Generic Feature Flag Tool
        </h3>
        <p class="mx-auto mt-4 max-w-[760px] text-left lg:text-center md:text-center
           font-inter text-[1rem] leading-[1.75] text-[#5F5F60] sm:text-[1.06rem]">
          Most tools are built for every language, which means extra layers and slower toggles.
          IntelliToggle is built in Dart, for Dart, so it is faster, safer, and built for your stack.
        </p>

        <div class="mt-8 overflow-x-auto rounded-lg">
          <table class="min-w-[860px] w-full border-collapse bg-[#EDECF6]">
            <thead>
              <tr>
                <th
                  class="border border-[#B2B0C8] bg-gradient-to-b from-[#3F3AA8] to-[#171739] px-4 py-[14px] text-left font-inter text-[1rem] font-bold text-white">
                  Features
                </th>
                <th v-for="column in ['IntelliToggle', 'Other Feature Flag']" :key="column"
                  class="border border-[#B2B0C8] bg-gradient-to-b from-[#3F3AA8] to-[#171739] px-4 py-[14px] font-inter text-[1rem] font-bold text-white">
                  {{ column }}
                </th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="row in tableRows" :key="row[0]">
                <td
                  class="border border-[#C6C4DA] px-4 py-[14px] font-inter text-left text-[0.95rem] leading-[1.4] text-[#5F5F60]">
                  {{ row[0] }}
                </td>
                <td
                  class="border border-[#C6C4DA] px-4 py-[14px] text-center font-inter text-[0.95rem] leading-[1.4] text-[#5F5F60]"
                  v-html="row[1] ? '&check;' : '&times;'"></td>
                <td
                  class="border border-[#C6C4DA] px-4 py-[14px] text-center font-inter text-[0.95rem] leading-[1.4] text-[#5F5F60]"
                  v-html="row[2] ? '&check;' : '&times;'"></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <SharedAiSection />

    <section class="bg-brand-surface px-4 py-[72px] sm:px-6 sm:py-[88px]">
      <div class="mx-auto w-full max-w-container">
        <h2
          class="hidden md:block bg-gradient-to-b from-[#42389E] to-[#0F1026] bg-clip-text text-center font-inter text-[1.95rem] font-bold leading-[1.12] text-transparent sm:text-[2.35rem] lg:text-[3rem]">
          Plans Built For Every Stage Of Growth
        </h2>
        <h2
          class="block md:hidden bg-gradient-to-b from-[#42389E] to-[#0F1026] bg-clip-text text-center font-inter text-[1.8rem] font-bold leading-[1.12] text-transparent">
          Control &amp; Power-focused
        </h2>

        <section class="block md:hidden  px-4 pb-[30px] pt-[28px] ">
          <div class="mx-auto w-full max-w-container ">


            <div class="mt-[5px] flex snap-x snap-mandatory  overflow-x-auto pb-2">
              <article v-for="plan in pricingPlans.filter(p => p.name === 'Enhance')" :key="plan.name" :class="[
                'flex min-h-[730px] w-[100%] shrink-0 snap-center flex-col rounded-[14px] border p-[22px] pt-8 ',
                plan.accent === 'featured'
                  ? 'border-[rgba(97,91,208,0.7)] bg-gradient-to-b from-[#42389E] to-[#0F1026] text-white'
                  : 'border-[rgba(152,153,193,0.45)] '
              ]">
                <div class="relative">
                  <!-- Popular badge above Enhance card -->
                  <span v-if="plan.name === 'Enhance' && 'spotlight' in plan"
                    class="inline-flex min-h-[34px] items-center absolute mt-1 left-[30%] -translate-x-1/2 w-fit justify-center rounded-full bg-gradient-to-b from-gold to-gold-deep px-4 text-[0.92rem] font-extrabold text-[#23245f] z-10">
                    {{ plan.spotlight }}
                  </span>
                  <!-- icon with name -->
                  <div class="flex flex-col items-start gap-4  w-full">
                    <img src="/icon-flower.svg" alt="" width="24" height="24" class="w-fit">
                    <h2 v-if="plan.name == 'Enhance'"
                      class="font-inter text-[1.24rem] w-fit font-bold tracking-[-0.03em]">
                      {{ plan.name }}
                    </h2>

                  </div>

                  <!-- badge -->
                  <div class="flex justify-end ml-auto  w-fit">
                    <div
                      class="inline-flex min-h-[34px] rotate-[-12deg] bg-[#E1E2F0] items-center justify-center rounded-[20px] px-2 font-semibold text-[0.81rem] ">
                      <span
                        class="bg-gradient-to-b font-inter from-[#42389E] to-[#0F1026] bg-clip-text text-transparent">
                        {{ plan.badge }}
                      </span>
                    </div>
                  </div>

                  <div class="flex flex-row items-end gap-4 ">


                    <h2 v-if="plan.name == 'Enhance'"
                      class="text-white text-[2.5rem] font-inter leading-[1.12]  font-bold text-center">
                      {{ plan.price }}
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

          </div>
        </section>

        <div
          class="hidden md:block mx-auto mt-7 w-full max-w-[280px] rounded-xl bg-gradient-to-b from-[#42389E] to-[#0F1026] px-[22px] py-[18px] text-center text-white shadow-soft">
          <p class="font-inter text-[0.96rem] font-bold opacity-90">Prices start at</p>
          <div class="mt-[10px] font-inter text-[2.3rem] font-bold tracking-[-0.05em]">
            $10 <span class="mx-2 text-[1.1rem] font-normal tracking-normal">/month</span>
          </div>
        </div>

        <div class="mt-4 flex justify-center">

          <NuxtLink to="/pricing"
            class="hidden md:flex min-h-[46px] items-center justify-center rounded-[8px] bg-[#F9A71E] px-4 font-inter text-sm lg:text-[1.3rem] font-bold transition hover:-translate-y-0.5 lg:min-h-[50px] lg:px-14 md:px-10 md:text-[1.1rem]">

            <!-- Tablet / Mobile -->
            <span
              class="bg-gradient-to-b from-[#42389E] to-[#0F1026] bg-clip-text text-transparent block lg:hidden">View
              Full Price Comparison</span>

            <!-- Desktop -->
            <span
              class="bg-gradient-to-b from-[#42389E] to-[#0F1026] bg-clip-text text-transparent hidden lg:block">View
              Subscription Details</span>

          </NuxtLink>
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

    <section class="px-4 py-[72px] sm:px-6 sm:py-[88px]">
      <div class="mx-auto w-full max-w-container">
        <h2
          class="hidden md:block bg-gradient-to-b from-[#42389E] to-[#0F1026] bg-clip-text text-center font-inter text-[1.95rem] font-bold leading-[1.12] text-transparent sm:text-[2.35rem] lg:text-[3rem]">
          Why Teams Use IntelliToggle
        </h2>

        <div class="mt-12 gap-8 md:grid-cols-3 hidden md:flex">
          <article v-for="reason in reasons" :key="reason.title">
            <div class="flex h-16 w-16 items-center justify-center rounded-xl bg-[#EDECF6]">
              <img :src="reason.icon" :alt="reason.title" class="h-7 w-7">
            </div>

            <h3 class="mt-5 font-inter text-[1.25rem] font-semibold text-[#1A1C3D]">
              {{ reason.title }}
            </h3>
            <p class="mt-2 font-inter text-[0.98rem] leading-[1.7] text-[#5F5F60]">
              {{ reason.description }}
            </p>
          </article>
        </div>

        <div
          class="mt-8 hidden md:flex gap-5 justify-between rounded-xl border border-[rgba(69,61,155,0.24)] bg-[#EDECF6] px-5 py-5 md:grid-cols-[1fr_auto] md:items-center">
          <p class="font-inter text-[1rem] font-semibold leading-[1.6] text-[#0E121B]">
            Read a 2-min case note:
            <span class="text-[#5F5F60]">
              How a sample Flutter app shipped faster with IntelliToggle
            </span>
          </p>

          
          <NuxtLink to="/pricing"
              class="inline-flex min-h-[46px] items-center justify-center rounded-[8px] bg-[#F9A71E] px-4 font-inter text-sm lg:text-[1rem] font-bold transition hover:-translate-y-0.5 lg:min-h-[50px] lg:px-14 md:px-5 md:text-[1rem]">
              <span class="bg-gradient-to-b from-[#42389E] to-[#0F1026] bg-clip-text text-transparent">Read Now</span>
            </NuxtLink>
        </div>
      </div>
    </section>

    <LaunchBanner />
  </div>
</template>
