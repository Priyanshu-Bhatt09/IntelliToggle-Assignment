<script setup lang="ts">
useHead({
  title: 'About',
  meta: [
    {
      name: 'description',
      content: 'About IntelliToggle and the team building Dart-native feature flag tooling.'
    }
  ]
})
</script>

<template>
  <div class="pt-[108px]">
    <section class="mx-auto w-full max-w-container px-4 md:py-[72px] py-[4px] sm:px-6 lg:py-[96px]">
      <div class="grid items-center gap-14 lg:grid-cols-[0.92fr_1.08fr]">
        <div class="text-center lg:text-left">
          <h1 class="bg-gradient-to-b from-[#42389E] to-[#0F1026] bg-clip-text font-inter text-[2rem] font-bold leading-[1.12] text-transparent sm:text-[2.35rem] lg:text-[2.6rem]">
            About
          </h1>

          <p class="mx-auto mt-8 max-w-[680px] font-inter text-left text-[1rem] leading-[1.75] text-[#5F5F60] lg:mx-0 md:text-justify">
            IntelliToggle is a developer-first feature management platform crafted by
            <strong class="font-semibold text-[#42389E]">AORTEM</strong>, the powerhouse behind multi-platform backend
            tools like DartStream, DartCode AI, and DartCloudFunctions.
          </p>
          <p class="mx-auto mt-5 max-w-[680px] text-left font-inter md:text-justify text-[1rem] leading-[1.75] text-[#5F5F60] lg:mx-0">
            We built IntelliToggle to solve the biggest pain in modern software delivery: the fear of deploying.
            With IntelliToggle, product teams gain the confidence to ship faster, experiment safely, and roll out
            features with surgical precision, all without risky redeploys or release-day chaos.
          </p>
        </div>

        <BrowserMockup variant="welcome" />
      </div>
    </section>

    <LaunchBanner />
  </div>
</template>
