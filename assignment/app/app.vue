<script setup lang="ts">
useHead({
  titleTemplate: (titleChunk) =>
    titleChunk ? `${titleChunk} | IntelliToggle` : 'IntelliToggle',
  link: [
    { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
    { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
    {
      rel: 'stylesheet',
      href: 'https://fonts.googleapis.com/css2?family=Merriweather+Sans:wght@300;400;500;600;700&family=DM+Sans:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap'
      
    }
    
  ]
})
</script>

<template>
  <div class="min-h-screen bg-white text-brand-deep">
    <NuxtLoadingIndicator color="#ffb11b" />
    <SiteHeader />
    <main class="overflow-hidden">
      <NuxtPage />
    </main>
    <SiteFooter />
  </div>
</template>
