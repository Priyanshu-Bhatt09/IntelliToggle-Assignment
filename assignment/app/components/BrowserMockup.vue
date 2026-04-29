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
  <div class="mx-auto w-full max-w-[620px] rounded-[18px] bg-gradient-to-b from-[#42389E] to-[#0F1026] p-3 shadow-strong sm:p-4">
     <img src="/about-signup.svg" alt="signup preview" class="w-full rounded-[12px]">
  </div>
</template>
