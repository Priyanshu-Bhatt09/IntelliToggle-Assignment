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
  <div class="pt-[108px] border-2 border-black">
    <section
      class="mx-auto grid w-full max-w-container items-center gap-12 px-4 py-[72px] sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:py-[96px]"
    >
      <div>
        <!-- <h1
          class="font-heading text-[2.1rem] font-bold leading-[1.08] tracking-[-0.04em] text-brand sm:text-[3rem] lg:text-[4.6rem]"
        >
          About
        </h1> -->
        <h2 class="bg-gradient-to-b font-inter text-left text-[1.95rem] sm:text-[2.35rem] lg:text-[2.5rem] font-bold leading-[1.12] from-[#42389E] to-[#0F1026] bg-clip-text text-transparent">
                About
        </h2>

        <p class="mt-[46px] font-inter text-[1.02rem] leading-[1.6] text-[#5F5F60]">
          IntelliToggle is a developer-first feature management platform crafted by
          <strong class="text-[#42389E] font-semibold">AORTEM</strong>, the powerhouse behind multi-platform backend tools like DartStream, DartCode AI, and DartCloudFunctions. We built IntelliToggle to solve the biggest pain in modern software delivery: the fear of deploying.
        </p>
        <p class="mt-[18px] font-inter text-[1.02rem] leading-[1.6] text-[#5F5F60]">
          With IntelliToggle, product teams gain the confidence to ship faster, experiment safely, and roll out features with surgical precision, all without risky redeploys or release-day chaos.
        </p>
      </div>

      <BrowserMockup variant="welcome" />
    </section>

    <LaunchBanner />
  </div>
</template>
