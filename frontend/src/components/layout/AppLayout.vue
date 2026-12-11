<template>
  <div class="min-h-screen bg-[#f4f7fc] dark:bg-dark-950">
    <!-- Homepage-Matched Living Atmospheric Background -->
    <div class="pointer-events-none fixed inset-0 bg-[linear-gradient(rgba(37,99,235,0.022)_1px,transparent_1px),linear-gradient(90deg,rgba(37,99,235,0.02)_1px,transparent_1px)] bg-[size:64px_64px] dark:opacity-20"></div>
    <div class="pointer-events-none fixed inset-x-0 top-16 h-64 bg-gradient-to-b from-[#eaf1ff]/70 via-[#f4f7fc]/40 to-transparent dark:from-indigo-950/20 dark:via-transparent"></div>
    <div class="animate-orb-float pointer-events-none fixed -left-24 top-16 h-80 w-80 rounded-full bg-blue-400/10 blur-3xl dark:bg-blue-500/10"></div>
    <div class="animate-orb-float-reverse pointer-events-none fixed -right-24 top-28 h-96 w-96 rounded-full bg-indigo-400/10 blur-3xl dark:bg-indigo-500/10"></div>

    <!-- Unified Full-Width Commercial Topbar (Single-Row Console Nav for Users) -->
    <AppHeader />

    <!-- Admin: Docked Mini Floating Sidebar (Regular Users Have Zero Sidebar) -->
    <AppSidebar v-if="isAdmin" />

    <!-- Main Content Area (100% Full-Width Fluid) -->
    <div
      class="relative min-h-screen transition-all duration-300"
      :class="[
        isAdmin ? 'pt-16' : 'pt-[112px] lg:pt-[72px]',
        isAdmin ? (sidebarCollapsed ? 'lg:ml-[76px]' : 'lg:ml-[204px]') : ''
      ]"
    >
      <!-- Main Content (Wide Centered Container with Staggered Entrance) -->
      <main class="mx-auto w-full max-w-[1400px] p-4 md:p-5 lg:px-6 lg:pb-10 lg:pt-5">
        <div :key="route.path" class="console-stage">
          <ConsoleHubTabs />
          <slot />
        </div>
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import '@/styles/onboarding.css'
import { computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useAppStore } from '@/stores'
import { useAuthStore } from '@/stores/auth'
import { useOnboardingTour } from '@/composables/useOnboardingTour'
import { useOnboardingStore } from '@/stores/onboarding'
import AppSidebar from './AppSidebar.vue'
import AppHeader from './AppHeader.vue'
import ConsoleHubTabs from './ConsoleHubTabs.vue'

const route = useRoute()
const appStore = useAppStore()
const authStore = useAuthStore()
const sidebarCollapsed = computed(() => appStore.sidebarCollapsed)
const isAdmin = computed(() => authStore.user?.role === 'admin')

const { replayTour } = useOnboardingTour({
  storageKey: isAdmin.value ? 'admin_guide' : 'user_guide',
  autoStart: true
})

const onboardingStore = useOnboardingStore()

onMounted(() => {
  onboardingStore.setReplayCallback(replayTour)
})

defineExpose({ replayTour })
</script>
