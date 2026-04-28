<script setup lang="ts">
withDefaults(
  defineProps<{
    variant?: 'dashboard' | 'analytics' | 'welcome'
  }>(),
  {
    variant: 'dashboard'
  }
)
</script>

<template>
  <div class="relative rounded-[18px] bg-gradient-to-b from-[#42389E] to-[#0F1026] p-[14px] pb-[18px] shadow-strong">
    <!-- <div class="overflow-hidden rounded-[14px] bg-white">
      <div class="grid grid-cols-[auto_1fr_auto] items-center gap-3 bg-[#23255c] px-[14px] py-[10px]">
        <span class="relative inline-grid h-[14px] w-[22px] grid-cols-2 gap-[3px]" aria-hidden="true">
          <span
            v-for="index in 2"
            :key="index"
            class="h-[14px] w-1 rounded-full bg-white"
          />
          <span class="absolute left-[-1px] top-0 h-1 w-[18px] rounded-full bg-white" />
        </span>
        <span class="h-[14px] w-full rounded-full bg-white/15"></span>
        <span class="h-[18px] w-[70px] rounded-full bg-white/15"></span>
      </div>

      <div
        v-if="variant === 'dashboard'"
        class="grid min-h-[340px] bg-[#f9f9ff] max-[560px]:grid-cols-1 min-[561px]:grid-cols-[90px_1fr]"
      >
        <div class="grid content-start gap-3 border-r border-black/5 bg-[#f1f2fa] px-[14px] py-[18px] max-[560px]:hidden">
          <span v-for="index in 8" :key="index" class="block h-[10px] rounded-full bg-[#222452]/10"></span>
        </div>

        <div class="grid gap-[14px] p-[18px] max-[560px]:grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          <div
            v-for="index in 4"
            :key="index"
            class="min-h-[120px] rounded-2xl border border-black/5 bg-white p-4 shadow-[0_10px_22px_rgba(34,36,82,0.06)]"
          >
            <span class="block h-[10px] w-[32%] rounded-full bg-[#222452]/10"></span>
            <span class="mt-[10px] block h-[10px] w-[55%] rounded-full bg-[#222452]/10"></span>
          </div>

          <div
            class="rounded-2xl border border-black/5 bg-white p-4 shadow-[0_10px_22px_rgba(34,36,82,0.06)] max-[560px]:col-span-1 sm:col-span-2"
          >
            <span class="block h-[10px] w-[55%] rounded-full bg-[#222452]/10"></span>
            <div class="mt-5 grid gap-3">
              <span class="block h-[10px] rounded-full bg-[#222452]/10"></span>
              <span class="block h-[10px] rounded-full bg-[#222452]/10"></span>
              <span class="block h-[10px] w-[55%] rounded-full bg-[#222452]/10"></span>
            </div>
          </div>
        </div>
      </div>

      <div
        v-else-if="variant === 'analytics'"
        class="grid min-h-[340px] bg-[#f9f9ff] max-[560px]:grid-cols-1 min-[561px]:grid-cols-[90px_1fr]"
      >
        <div class="grid content-start gap-3 border-r border-black/5 bg-[#f1f2fa] px-[14px] py-[18px] max-[560px]:hidden">
          <span v-for="index in 7" :key="index" class="block h-[10px] rounded-full bg-[#222452]/10"></span>
        </div>

        <div class="grid gap-[18px] p-[18px] lg:grid-cols-[1.1fr_0.44fr]">
          <div class="rounded-2xl border border-black/5 bg-white p-[18px] shadow-[0_10px_22px_rgba(34,36,82,0.06)]">
            <span class="block h-[10px] w-[55%] rounded-full bg-[#222452]/10"></span>
            <div class="mt-5 grid h-[180px] grid-cols-12 items-end gap-2">
              <span
                v-for="height in ['20%','28%','18%','42%','55%','76%','64%','34%','58%','70%','38%','22%']"
                :key="height"
                class="rounded-t-[8px] bg-gradient-to-b from-[#5f5add] to-[#3937a7]"
                :style="{ height }"
              ></span>
            </div>
          </div>

          <div class="grid gap-3 max-lg:grid-cols-3 max-sm:grid-cols-1">
            <div
              v-for="index in 4"
              :key="index"
              class="min-h-[72px] rounded-[14px] border border-black/5 bg-white p-[14px]"
            >
              <span class="block h-[10px] w-[55%] rounded-full bg-[#222452]/10"></span>
              <span class="mt-[10px] block h-[10px] w-[32%] rounded-full bg-[#222452]/10"></span>
            </div>
          </div>
        </div>
      </div>

      <div v-else class="min-h-[380px] bg-[#fafafe] px-6 py-12 sm:px-10 sm:py-[62px]">
        <div class="mx-auto w-full max-w-[520px] rounded-2xl border border-black/5 bg-white p-[18px] shadow-[0_10px_22px_rgba(34,36,82,0.06)]">
          <div class="grid gap-3">
            <span class="mx-auto block h-[10px] w-[55%] rounded-full bg-[#222452]/10"></span>
            <span class="mx-auto block h-[10px] w-4/5 rounded-full bg-[#222452]/10"></span>
          </div>

          <div class="my-[18px] grid gap-3 sm:grid-cols-2 sm:gap-x-4">
            <span
              v-for="item in [
                'Unlimited Flags & Projects',
                'Unlimited API Logs (1 year +)',
                'Full Access To All SaaS modules',
                'Dedicated Customer Success Manager',
                '24/7 Support',
                'Optional On-Premises Deployment'
              ]"
              :key="item"
              class="grid grid-cols-[10px_1fr] items-center gap-2.5 text-[0.82rem] text-[#5f6479]"
            >
              <span class="font-extrabold text-[#5bb953]">&#10003;</span>
              <span>{{ item }}</span>
            </span>
          </div>

          <div class="h-[38px] rounded-[10px] bg-gradient-to-b from-[#4f48c8] to-[#2f2c87]"></div>
        </div> -->
      <!-- </div> -->
    <!-- </div> -->
     <img src="/about-signup.svg" alt="signup-img">
  </div>
</template>
