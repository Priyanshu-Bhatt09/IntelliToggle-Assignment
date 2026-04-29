<template>
  <section class="py-[50px] sm:py-[88px]">
    <div class="mx-auto w-full max-w-container px-4 sm:px-6">
      <div
        class="relative overflow-hidden rounded-[14px] bg-gradient-to-b from-[#42389E] to-[#0F1026] px-5 py-10 text-center shadow-strong sm:px-8 sm:py-12 lg:px-10"
      >
        <img src="/bg_pattern.svg" alt="" class="absolute inset-0 object-cover h-full w-full">
        <div class="relative z-10">
          <h2
            class="mx-auto max-w-[720px] font-inter text-[1.8rem] font-semibold leading-[1.18] text-white sm:text-[2.2rem] lg:text-[2.45rem]"
          >
            Launch Features Confidently With AI Driven Feature Flags
          </h2>
          <p class="mt-4 font-inter text-[0.98rem] text-white/75 sm:text-[1.05rem]">
            Start for free, scale as your team grows
          </p>
          <div class="mt-7 grid gap-3 sm:flex sm:flex-wrap sm:justify-center">
            <NuxtLink
              to="/pricing"
              class="inline-flex min-h-[50px] items-center justify-center rounded-[8px] bg-[#F9A71E] px-8 font-inter text-sm font-bold text-[#1A1C3D] transition hover:-translate-y-0.5 sm:px-10"
            >
              <span class="bg-gradient-to-b from-[#42389E] to-[#0F1026] bg-clip-text text-transparent">
                Start for $1/mo
              </span>
            </NuxtLink>
            <NuxtLink
              to="/pricing"
              class="inline-flex min-h-[50px] items-center justify-center rounded-[8px] border-2 border-[#F9A71E] px-6 font-inter text-sm font-semibold text-[#F9A71E] transition hover:-translate-y-0.5 sm:px-8"
            >
              Join AI Early Access
            </NuxtLink>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
