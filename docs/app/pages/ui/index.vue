<template>
  <div class="container mx-auto px-4 py-8">
    <h1 class="text-3xl font-bold mb-8">Max UI Components</h1>
    <p class="text-lg text-muted-foreground mb-8">
      A collection of reusable Vue 3 components built with UnoCSS.
    </p>
    
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <NuxtLink to="/ui/button" class="block p-6 border border-border rounded-lg hover:bg-muted/50 transition-colors">
        <h3 class="text-xl font-semibold mb-2">Button</h3>
        <p class="text-muted-foreground">Interactive button component with multiple variants.</p>
      </NuxtLink>
      
      <NuxtLink to="/ui/card" class="block p-6 border border-border rounded-lg hover:bg-muted/50 transition-colors">
        <h3 class="text-xl font-semibold mb-2">Card</h3>
        <p class="text-muted-foreground">Flexible card component for content display.</p>
      </NuxtLink>
      
      <NuxtLink to="/ui/input" class="block p-6 border border-border rounded-lg hover:bg-muted/50 transition-colors">
        <h3 class="text-xl font-semibold mb-2">Input</h3>
        <p class="text-muted-foreground">Form input component with validation support.</p>
      </NuxtLink>
      
      <NuxtLink to="/ui/dialog" class="block p-6 border border-border rounded-lg hover:bg-muted/50 transition-colors">
        <h3 class="text-xl font-semibold mb-2">Dialog</h3>
        <p class="text-muted-foreground">Modal dialog component for user interactions.</p>
      </NuxtLink>
      
      <NuxtLink to="/ui/select" class="block p-6 border border-border rounded-lg hover:bg-muted/50 transition-colors">
        <h3 class="text-xl font-semibold mb-2">Select</h3>
        <p class="text-muted-foreground">Dropdown select component with search.</p>
      </NuxtLink>
      
      <NuxtLink to="/ui/badge" class="block p-6 border border-border rounded-lg hover:bg-muted/50 transition-colors">
        <h3 class="text-xl font-semibold mb-2">Badge</h3>
        <p class="text-muted-foreground">Small status indicator component.</p>
      </NuxtLink>
    </div>
  </div>
</template>

<script setup>
useHead({
  title: 'UI Components - Max UI',
  meta: [
    { name: 'description', content: 'A collection of reusable Vue 3 components built with UnoCSS.' }
  ]
})
</script>
