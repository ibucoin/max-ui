<script setup>
import { toast, Toaster } from 'vue-sonner'
import '@unocss/reset/tailwind.css'

import '~/assets/css/theme.css'
import 'vue-sonner/style.css'
</script>

<template>
  <Toaster />
  <div>
    <NuxtPage />
  </div>
</template>
