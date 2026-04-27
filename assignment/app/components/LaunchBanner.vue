<template>
  <section class="py-[72px] sm:py-[88px] border-2 border-black">
    <div class="mx-auto w-full max-w-container px-4 sm:px-6 border-2 border-black">
      <div
        class="relative overflow-hidden rounded-[10px] bg-gradient-to-b from-[#42389E] to-[#0F1026] px-5 py-16 text-center shadow-strong sm:px-6"
      >
        <!-- <div
          class="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[length:32px_32px] opacity-20"
        ></div> -->
        <!-- <div
          class="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.12),transparent_36%),linear-gradient(90deg,transparent_0_48%,rgba(255,255,255,0.03)_48%_52%,transparent_52%_100%)]"
        ></div> -->
        <img src="/bg_pattern.svg" alt="" class="absolute inset-0 object-cover h-full w-full">
        <div class="relative z-10">
          <h2
            class="mx-auto max-w-[720px] font-inter text-[2rem] font-semibold leading-[1.14]  text-white sm:text-[2.3rem] lg:text-[2.5rem]"
          >
            Launch Features Confidently With AI Driven Feature Flags
          </h2>
          <p class="mt-[18px] text-[1.05rem] text-white/75 font-inter">
            Start for free, scale as your team grows
          </p>
          <div class="mt-[30px] grid gap-4 sm:flex sm:flex-wrap sm:justify-center">
            <!-- <NuxtLink
              to="/pricing"
              class="inline-flex min-h-[52px] items-center justify-center rounded-[10px] bg-gradient-to-b from-gold to-gold-deep px-6 font-extrabold text-[#23245f] shadow-[0_12px_24px_rgba(255,177,27,0.25)] transition hover:-translate-y-0.5"
            >
              Start for $1/mo
            </NuxtLink>
            <a
              href="#"
              class="inline-flex min-h-[52px] items-center justify-center rounded-[10px] border border-[rgba(255,177,27,0.7)] px-6 font-extrabold text-gold transition hover:-translate-y-0.5"
            >
              Join AI Early Access
            </a> -->
            <NuxtLink to="/pricing"
              class="inline-flex h-fit min-h-[52px] bg-[#F9A71E] items-center justify-center rounded-[5px] px-14 font-extrabold text-xl transition hover:-translate-y-0.5">
              <span class="bg-gradient-to-b from-[#42389E] to-[#0F1026] bg-clip-text text-transparent">
                Start for $1/mo
              </span>
            </NuxtLink>
            <NuxtLink
            class="flex h-fit  min-h-[52px] items-center justify-center rounded-[5px] border-[#F9A71E] px-4 font-semibold text-xl transition hover:-translate-y-0.5 border-2 cursor-pointer">
            <span class="text-[#F9A71E]">
              Join AI Early Access
            </span>
          </NuxtLink>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
