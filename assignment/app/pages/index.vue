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
  ['Dart-Powered SDKs', true, false]
] as const

const reasons = [
  {
    title: 'Safer, faster rollouts',
    description:
      'Control feature releases in minutes, not weeks without risking production stability.',
    icon: 'sliders'
  },
  {
    title: 'Confidence to ship',
    description:
      'Flip, target, and roll back. Engineers ship more often knowing they can undo mistakes.',
    icon: 'shield'
  },
  {
    title: 'Future-ready with AI delivery',
    description:
      'Built for Dart workflows and already prepared for AI-powered rollout automation tomorrow.',
    icon: 'ai'
  }
]

const logoNames = ['Google Cloud', 'Amazon Web Services', 'Microsoft Azure', 'Digital Ocean', 'IBM']
</script>

<template>
  <div>
    <section
      class="relative  overflow-hidden bg-gradient-to-b from-[#443ba4] to-[#171836] pb-[110px] pt-[130px] sm:pt-[146px]">
      <div
        class="h-[90px] w-[130%] left-[-18%] absolute bg-[#d9dced] bottom-[420px] opacity-95 rotate-[-20deg]">
      </div>

      <div
        class="absolute bottom-[-230px] right-[-16%] h-[700px] w-[130%] rotate-[-18deg] bg-white">
      </div>


      <div class="relative z-10 mx-auto w-full border-2 border-black max-w-container px-4 text-center sm:px-6">
        <h1
          class="mx-auto max-w-[980px] font-body text-[2.45rem] font-bold leading-[1.1] text-white sm:text-[3.7rem] lg:text-[4rem]">
          The First
          <div class="inline-flex bg-[#F9A71E] items-center h-24 justify-center rounded-[10px] px-3 font-extrabold ">
            <span
              class="bg-gradient-to-b font-body text-[2.45rem] font-bold leading-[1.1] sm:text-[3.7rem] lg:text-[4rem] from-[#42389E] to-[#0F1026] bg-clip-text text-transparent">
              Dart-Native
            </span>
          </div>
          Feature Flag With DartCodeAI
        </h1>

        <p
          class="mx-auto font-body mt-[22px] max-w-[760px] text-[1.12rem] font-bold leading-[1.35] text-white/90 sm:text-[1.35rem] lg:text-[2rem]">
          Feature flags built for Dart, Ship faster, roll back safely, and scale with AI-powered delivery
          <strong class="text-gold">Starting at just $1/month</strong>
        </p>



        <div class="mt-2 grid gap-4 sm:flex sm:flex-wrap sm:justify-center">
          <!-- <NuxtLink
            to="/pricing"
            class="inline-flex min-h-[52px] items-center justify-center rounded-[10px] bg-gradient-to-b from-gold to-gold-deep px-6 font-extrabold text-[#23245f] shadow-[0_12px_24px_rgba(255,177,27,0.25)] transition hover:-translate-y-0.5"
          >
            Get Access
          </NuxtLink> -->
          <div class="flex flex-col">
            <p class="mt-[18px] text-[0.98rem] mb-1 text-white/80">Valid till 15th September, 2025</p>
            <NuxtLink to="/pricing"
              class="inline-flex min-h-[52px] bg-[#F9A71E] items-center justify-center rounded-[10px] px-14 font-extrabold text-2xl transition hover:-translate-y-0.5">
              <span class="bg-gradient-to-b from-[#42389E] to-[#0F1026] bg-clip-text text-transparent">
                Get Access
              </span>
            </NuxtLink>
          </div>

          <!-- <a
            href="#"
            class=" rounded-[10px] border border-white/60 px-6 font-extrabold text-white transition hover:-translate-y-0.5"
          >
            Join AI Early Access
          </a> -->
          <NuxtLink
            class="flex h-fit mt-11 min-h-[52px] items-center justify-center rounded-[10px] border-[#F9A71E] px-4 font-extrabold text-2xl transition hover:-translate-y-0.5 border-2 cursor-pointer">
            <span class="text-[#F9A71E]">
              Join AI Early Access
            </span>
          </NuxtLink>
        </div>

        <!-- <div class="relative z-10 mx-auto mt-[78px] w-full max-w-[980px]">
          <div class="absolute inset-x-[24px] bottom-[14px] top-[-20px] rounded-[22px] bg-white/30 blur-[10px] sm:inset-x-[70px] sm:bottom-6 sm:top-[-44px]"></div>
          <div class="relative">
            <BrowserMockup variant="dashboard" />
          </div>
        </div> -->
        <div class="relative z-10 mx-auto mt-60 flex justify-center items-center w-full max-w-[980px]">

          <!-- Background image (bigger + centered) -->
          <img src="/dashboard.png" alt="bg" class="absolute w-[110%] h-[140%] blur-sm  max-w-none rounded-lg " />

          <!--  Foreground image (normal size, centered) -->
          <img src="/dashboard.png" alt="main" class="relative w-full bg-white/30 rounded-lg" />

        </div>
      </div>
    </section>

    <section class="relative z-10 pt-7 text-center">
      <div class="mx-auto w-full max-w-container px-4 sm:px-6">
        <p class="font-inter text-[1.19rem] font-bold text-brand">Trusted by various engineering teams</p>
        <!-- <div
          class="mx-auto mt-7 grid max-w-[900px] gap-[22px] text-brand max-[560px]:grid-cols-1 sm:grid-cols-2 lg:grid-cols-5">
          <span v-for="logo in logoNames" :key="logo"
            class="inline-flex items-center justify-center font-heading text-[1.02rem] font-bold opacity-95">
            {{ logo }}
          </span>
        </div> -->
        <div class="flex flex-grow justify-between gap-7 mt-8 border-2">
          <img src="/googleCloud.svg" alt="google-cloud-logo" class=" w-30 h-30">
          <img src="/amazon_aws.svg" alt="amazon_aws-logo" class=" w-30 h-30">
          <img src="/microsoft_azure.svg" alt="microsoft_azure-logo" class=" w-30 h-30">
          <img src="/digitalocean.svg" alt="digitalocean-logo" class=" w-30 h-30">
          <img src="/ibm.svg" alt="ibm-logo" class=" w-30 h-30">
        </div>
      </div>
    </section>

    <section class="px-4 pb-[72px] pt-[114px] sm:px-6 sm:pb-[88px] border-2 border-black">
      <div
              class="bg-gradient-to-b font-inter text-center p-2 text-[2.45rem] font-bold leading-[1.1] sm:text-[3.7rem] lg:text-[3rem] from-[#42389E] to-[#0F1026] bg-clip-text text-transparent border-2 border-black">
              What Is IntelliToggle
        </div>
      <div class="mx-auto grid w-full items-center border-2 border-black gap-14 lg:grid-cols-[0.9fr_1.1fr]">
        
        <div class="border-2 border-black p-2 py-12 mx-16">
          <!-- <h2
            class="font-inter text-[1.95rem] text-center font-bold leading-[1.12] text-brand sm:text-[2.35rem] lg:text-[3rem]">
            What Is IntelliToggle
          </h2> -->
          
          <h3
            class="mt-14 font-inter text-[1.8rem] font-bold leading-[1.15] tracking-[-0.04em] text-[#0E121B]sm:text-[2.3rem] lg:text-[1.8rem]">
            Your AI Dart App's Control Panel For Feature Releases
          </h3>
          <p class="mt-[18px] text-[0.8rem] leading-[1.2] font-inter text-[#5F5F60]">
            IntelliToggle is a "Dart-Powered" feature flag that lets you turn features on/off instantly in your
            application without redeploying code. It allows you control roll-outs, run experiments, and fix bugs faster.
          </p>
          <h3 class="mt-2 font-heading text-[1.6rem] font-bold text-[#0E121B]">Benefits</h3>
          <ul class="mt-[5px] list-disc  pl-[24px] text-[#5F5F60]">
            <li>Toggle new features without app updates</li>
            <li>Roll out to specific users or regions</li>
            <li>Instantly rollback when needed</li>
          </ul>
        </div>
        <img src="/analytic.svg" alt="analytics image" width="800px" height="800px" class="p-4">
        <!-- <BrowserMockup variant="analytics" /> -->
      </div>
    </section>

    <section class="bg-[#EDECF6] px-4 py-[72px] sm:px-6 sm:py-[88px] border-2 border-black">
      <div class="mx-auto grid w-full p-4 border-2 border-black items-center gap-20 lg:grid-cols-[0.9fr_1.1fr]">
        <!-- <div class="flex min-h-[520px] items-center justify-center rounded-2xl border border-line bg-white shadow-soft">
          <div
            class="font-body text-[2.8rem] font-medium leading-[0.92] tracking-[-0.06em] text-[#171717] sm:text-[4rem] lg:text-[5rem]">
            <span
              class="relative mr-1.5 inline-block h-[0.38em] w-[0.82em] align-middle rounded-full border-[0.12em] border-current">
              <span
                class="absolute right-[0.08em] top-1/2 h-[0.22em] w-[0.22em] -translate-y-1/2 rounded-full bg-current"></span>
            </span>
            Open<br />Feature
          </div>
        </div> -->
        <div class="w-[500px] ml-10 h-[400px] bg-white rounded-lg shadow-md flex justify-center items-center">
          <img src="/openfeature.svg" alt="open_feature_image">
        </div>
        <div class="border-2 border-black flex flex-col px-8">
          <h2
            class=" text-[1.8rem] font-bold leading-[1.15]  text-[#0E121B] sm:text-[2.3rem] lg:text-[1.8rem] font-inter">
            Seamless Feature Management with OpenFeature
          </h2>
          <p class="mt-[18px] text-[0.9rem] leading-[1.2] text-[#5F5F60] text-justify">
            Aortem now integrates with OpenFeature to provide developers with a powerful, standardized approach to
            feature flagging and dynamic configuration. Ship features faster, test safely, and optimize user experiences
            effortlessly.
          </p>
          <div class="mt-6">
            <!-- <a href="#"
              class="inline-flex min-h-[52px] items-center justify-center rounded-[10px] bg-gradient-to-b from-gold to-gold-deep px-6 font-extrabold text-[#23245f] shadow-[0_12px_24px_rgba(255,177,27,0.25)]">
              Learn More
            </a> -->
            <NuxtLink 
              class="inline-flex min-h-[52px] bg-[#F9A71E] cursor-pointer items-center justify-center rounded-[10px] px-10 font-extrabold text-2xl transition hover:-translate-y-0.5">
              <span class="bg-gradient-to-b font-inter from-[#42389E] to-[#0F1026] bg-clip-text text-transparent">
                Learn More
              </span>
              <img src="/arrow-right.svg" alt="arrow-right" class="px-2">
            </NuxtLink>
          </div>
        </div>
      </div>
    </section>

    <WorkflowSection />

    <section class="px-4 pb-[72px] pt-[76px] sm:px-6 sm:pb-[88px] border-2 border-black">
      <div class="mx-auto w-full max-w-container">
        <!-- <h2
          class="text-center font-heading text-[1.95rem] font-bold leading-[1.12] tracking-[-0.04em] text-brand sm:text-[2.35rem] lg:text-[3rem]">
          Dart-Powered Feature Flag
        </h2> -->
        <h2 class="bg-gradient-to-b font-inter text-center text-[1.95rem] sm:text-[2.35rem] lg:text-[3rem] font-bold leading-[1.12] from-[#42389E] to-[#0F1026] bg-clip-text text-transparent">
                Dart-Powered Feature Flag
        </h2>
        <h3
          class="mt-16 text-center font-inter text-[1.8rem] font-bold leading-[1.15] text-[#1A1C3D] sm:text-[2.3rem] lg:text-[2rem]">
          Not Another Generic Feature Flag Tool
        </h3>
        <p class="mx-auto mt-[12px] font-inter text-[1.1rem] max-w-[760px] text-center leading-[1.7] text-[#5F5F60]">
          Most tools are built for every language, which means extra layers and slower toggles.
          IntelliToggle is built in Dart, for Dart - so it's faster, safer, and built for your stack.
        </p>

        <div class="mt-[34px] overflow-x-auto rounded-lg">
          <table class="min-w-[860px] w-full border-collapse  bg-[#EDECF6]">
            <thead>
              <tr>
                <th
                  class="border  bg-gradient-to-b from-[#3f3aa8] to-[#171739] px-4 py-[14px] text-left font-inter text-[1.08rem] font-bold text-[#FEFEFF]">
                  Features
                </th>
                <th v-for="column in ['IntelliToggle', 'Other Feature Flag']" :key="column"
                  class=" bg-gradient-to-b from-[#3f3aa8] to-[#171739] px-4 py-[14px] font-inter text-[1.08rem] font-bold text-[#FEFEFF]">
                  {{ column }}
                </th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="row in tableRows" :key="row[0]">
                <td
                  class=" px-4 py-[14px] font-inter text-left text-[0.98rem] leading-[1.32] text-[#5F5F60]">
                  {{ row[0] }}
                </td>
                <td
                  class=" px-4 py-[14px] text-center font-inter text-[0.98rem] leading-[1.32] text-[#5F5F60]"
                  v-html="row[1] ? '&check;' : '&times;'"></td>
                <td
                  class=" px-4 py-[14px] text-center font-inter text-[0.98rem] leading-[1.32] text-[#5F5F60]"
                  v-html="row[2] ? '&check;' : '&times;'"></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <SharedAiSection />

    <section class="bg-brand-surface border-2 border-black px-4 py-[72px] sm:px-6 sm:py-[88px]">
      <div class="mx-auto w-full max-w-container border-2 border-black">
        <!-- <h2
          class="text-center font-heading text-[1.95rem] font-bold leading-[1.12] tracking-[-0.04em] text-brand sm:text-[2.35rem] lg:text-[3rem]">
          Plans Built For Every Stage Of Growth
        </h2> -->
        <h2 class="bg-gradient-to-b font-inter text-center text-[1.95rem] sm:text-[2.35rem] lg:text-[3rem] font-bold leading-[1.12] from-[#42389E] to-[#0F1026] bg-clip-text text-transparent">
                Plans Built For Every Stage Of Growth
        </h2>

        <div
          class="mx-auto mt-7 w-full max-w-[280px] rounded-xl bg-gradient-to-b from-[#42389E] to-[#0F1026] px-[22px] py-[18px] text-center text-white shadow-soft">
          <p class="text-[0.98rem] font-bold font-inter opacity-90">Prices starts at</p>
          <div class="mt-[10px] font-inter text-[2.4rem] font-bold tracking-[-0.05em]">
            $10 <span class=" text-[1.2rem] font-thin tracking-normal mx-3">/month</span>
          </div>
        </div>

        <div class="mt-3 flex justify-center">
          <!-- <NuxtLink to="/pricing"
            class="inline-flex min-h-[52px] min-w-[244px] items-center justify-center rounded-[10px] bg-gradient-to-b from-gold to-gold-deep px-6 font-extrabold text-[#23245f] shadow-[0_12px_24px_rgba(255,177,27,0.25)]">
            View Subscription Details
          </NuxtLink> -->
          <NuxtLink to="/pricing"
              class="inline-flex min-h-[52px] bg-[#F9A71E] cursor-pointer items-center justify-center rounded-[5px] px-10 font-semibold text-xl transition hover:-translate-y-0.5">
              <span class="bg-gradient-to-b font-inter from-[#42389E] to-[#0F1026] bg-clip-text text-transparent">
                View Subscription Details
              </span>
            </NuxtLink>
        </div>

        <div
          class="mt-[34px] grid gap-7 rounded-xl border border-[rgba(152,153,193,0.3)] bg-white/95 px-[22px] py-[28px] shadow-soft sm:px-[30px] sm:py-[34px] lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <h3
              class="font-inter text-[1.6rem] font-bold text-[#1A1C3D] sm:text-[2rem] lg:text-[1.8rem]">
              Start Your 7-Day Free Sandbox Plan
            </h3>
            <p class="mt-[5px] leading-[1.6] text-[#5F5F60]">
              Join over 1,000+ startups already growing with Untitled.
            </p>
          </div>

          <div class="grid gap-4 sm:flex sm:flex-wrap">
            <!-- <NuxtLink to="/pricing"
              class="inline-flex min-h-[52px] items-center justify-center rounded-[10px] bg-gradient-to-b from-gold to-gold-deep px-6 font-extrabold text-[#23245f] shadow-[0_12px_24px_rgba(255,177,27,0.25)]">
              Get Started
            </NuxtLink>
            <NuxtLink to="/pricing"
              class="inline-flex min-h-[52px] items-center justify-center rounded-[10px] border border-[rgba(255,177,27,0.7)] px-6 font-extrabold text-gold">
              Learn More
            </NuxtLink> -->
            <NuxtLink to="/pricing"
              class="inline-flex h-fit min-h-[52px] bg-[#F9A71E] items-center justify-center rounded-[10px] px-14 font-extrabold text-xl transition hover:-translate-y-0.5">
              <span class="bg-gradient-to-b from-[#42389E] to-[#0F1026] bg-clip-text text-transparent">
                Get Started
              </span>
            </NuxtLink>
            <NuxtLink
            class="flex h-fit  min-h-[52px] items-center justify-center rounded-[10px] border-[#F9A71E] px-4 font-semibold text-xl transition hover:-translate-y-0.5 border-2 cursor-pointer">
            <span class="text-[#F9A71E]">
              Learn More
            </span>
          </NuxtLink>
          </div>
        </div>
      </div>
    </section>

    <section class="px-4 py-[72px] sm:px-6 sm:py-[88px] border-2 border-black">
      <div class="mx-auto w-full max-w-container">
        <!-- <h2
          class="text-center font-heading text-[1.95rem] font-bold leading-[1.12] tracking-[-0.04em] text-brand sm:text-[2.35rem] lg:text-[3rem]">
          Why Teams Use IntelliToggle
        </h2> -->
        <h2 class="bg-gradient-to-b font-inter text-center text-[1.95rem] sm:text-[2.35rem] lg:text-[3rem] font-bold leading-[1.12] from-[#42389E] to-[#0F1026] bg-clip-text text-transparent">
                Why Teams Use IntelliToggle
        </h2>

        <div class="mt-[50px] grid gap-[34px] lg:grid-cols-3 border-2 border-black">
          <article v-for="reason in reasons" :key="reason.title">
            <!-- <span
              class="inline-flex h-[88px] w-[88px] items-center justify-center rounded-xl border border-[rgba(69,61,155,0.42)] text-brand">
              <svg v-if="reason.icon === 'sliders'" viewBox="0 0 24 24" class="h-[34px] w-[34px] stroke-current"
                fill="none" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
                <path d="M6 5v14" />
                <path d="M18 5v14" />
                <path d="M12 5v14" />
                <path d="M4 9h4" />
                <path d="M10 15h4" />
                <path d="M16 8h4" />
              </svg>
              <svg v-else-if="reason.icon === 'shield'" viewBox="0 0 24 24" class="h-[34px] w-[34px] stroke-current"
                fill="none" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 3l7 3v5c0 4.5-2.7 8.6-7 10-4.3-1.4-7-5.5-7-10V6z" />
                <path d="M9 12l2 2 4-5" />
              </svg>
              <svg v-else viewBox="0 0 24 24" class="h-[34px] w-[34px] stroke-current" fill="none" stroke-width="1.7"
                stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 3v4" />
                <path d="M7 21v-4" />
                <path d="M17 21v-4" />
                <rect x="5" y="7" width="14" height="10" rx="2" />
                <path d="M9 11h.01" />
                <path d="M15 11h.01" />
                <path d="M9 15c1 .7 2 .99 3 .99S14 15.7 15 15" />
              </svg>
            </span> -->
            <div v-if="reason.icon === 'sliders'" class="w-20 h-20 bg-[#EDECF6] rounded-md flex items-center justify-center">
              <img src="/slider.svg" alt="slider_icon" width="30" height="30">
            </div>

            <div v-if="reason.icon === 'shield'" class="w-20 h-20 bg-[#EDECF6] rounded-md flex items-center justify-center">
              <img src="/para.svg" alt="para_icon" width="30" height="30">
            </div>

            <div v-if="reason.icon === 'ai'" class="w-20 h-20 bg-[#EDECF6] rounded-md flex items-center justify-center">
              <img src="/human_ai.svg" alt="ai_icon" width="30" height="30">
            </div>

            <h3 class="mt-[22px] font-inter text-[1.3rem] font-semibold text-[#1A1C3D]">{{ reason.title }}</h3>
            <p class="mt-[5px] font-inter leading-[1.6] text-[#5F5F60]">{{ reason.description }}</p>
          </article>
        </div>

        <div
          class="mt-7 grid gap-5 rounded-xl border border-[rgba(69,61,155,0.24)] bg-[#EDECF6] px-5 py-4 lg:grid-cols-[1fr_auto] lg:items-center">
          <p class="font-inter text-base font-semibold leading-[1.6] text-[#0E121B]">
            Read a 2-min case note:
            <span class="text-[#5F5F60]">
              How a sample Flutter app shipped faster with IntelliToggle
            </span>
          </p>
          <!-- <a href="#"
            class="inline-flex min-h-[44px] items-center justify-center rounded-[10px] bg-gradient-to-b from-gold to-gold-deep px-[18px] text-sm font-extrabold text-[#23245f] shadow-[0_12px_24px_rgba(255,177,27,0.25)]">
            Read Now
          </a> -->
          <NuxtLink
              to="/case-note"
              class="inline-flex h-fit min-h-[52px] bg-[#F9A71E] cursor-pointer items-center justify-center rounded-[10px] px-14 font-extrabold text-xl transition hover:-translate-y-0.5">
              <span class="bg-gradient-to-b from-[#42389E] to-[#0F1026] bg-clip-text text-transparent">
                Read Now
              </span>
          </NuxtLink>
        </div>
      </div>
    </section>

    <LaunchBanner />
  </div>
</template>
