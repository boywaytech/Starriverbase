<template>
  <!-- 后台内嵌形态:?embedded=1 且已登录,套完整后台布局 -->
  <AppLayout v-if="isEmbedded">
    <ModelPlazaContent :response="data" :loading="loading" :error="loadFailed" embedded />
  </AppLayout>

  <!-- 独立形态: 统一复用官网 PublicSiteChrome 与商业化定价主视觉 -->
  <PublicSiteChrome v-else>
    <div class="relative min-h-screen overflow-x-clip bg-[#f6f8ff] pb-16 pt-24 dark:bg-dark-950 lg:pt-28">
      <div class="pointer-events-none absolute inset-x-0 top-0 h-[420px] overflow-hidden">
        <div class="animate-orb-float absolute -left-24 -top-20 h-[380px] w-[480px] rounded-full bg-[#dbeafe]/80 blur-[100px] dark:bg-indigo-900/25"></div>
        <div class="animate-orb-float-reverse absolute right-0 top-6 h-[340px] w-[440px] rounded-full bg-[#e0e7ff]/75 blur-[100px] dark:bg-blue-900/20"></div>
      </div>

      <main class="relative mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <section class="mb-6 flex flex-col justify-between gap-4 rounded-[24px] border border-[#dce6fb] bg-gradient-to-br from-white via-[#f7faff] to-[#edf3ff] p-6 shadow-[0_20px_48px_-28px_rgba(37,99,235,0.2)] dark:border-dark-700 dark:from-dark-900 dark:via-dark-900 dark:to-dark-800 sm:p-7 lg:flex-row lg:items-center">
          <div class="space-y-2">
            <span class="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50/90 px-3 py-0.5 text-[11px] font-bold text-[#2563eb] dark:border-indigo-500/30 dark:bg-indigo-500/15 dark:text-indigo-300">
              <span class="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500"></span>
              全系模型实时透明定价
            </span>
            <h1 class="text-2xl font-black tracking-tight text-slate-900 dark:text-white sm:text-[28px]">
              模型广场与费率明细
            </h1>
            <p class="max-w-2xl text-sm text-slate-600 dark:text-slate-300">
              统一按量计费、官方原厂协议直连不降智，支持按厂商与能力快速筛选并一键复制模型标识。
            </p>
          </div>
          <div class="flex shrink-0 flex-wrap items-center gap-2.5">
            <router-link to="/docs" class="btn btn-secondary rounded-xl text-xs font-bold">
              快速接入文档
            </router-link>
            <router-link to="/keys" class="btn btn-primary rounded-xl text-xs font-bold">
              获取 API 密钥
            </router-link>
          </div>
        </section>

        <ModelPlazaContent :response="data" :loading="loading" :error="loadFailed" />
      </main>
    </div>
  </PublicSiteChrome>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import AppLayout from '@/components/layout/AppLayout.vue'
import PublicSiteChrome from '@/views/use-cases/PublicSiteChrome.vue'
import ModelPlazaContent from '@/components/modelPlaza/ModelPlazaContent.vue'
import { getModelPlaza, type ModelPlazaResponse } from '@/api/modelPlaza'
import { useAppStore } from '@/stores/app'
import { useAuthStore } from '@/stores/auth'

const route = useRoute()
const appStore = useAppStore()
const authStore = useAuthStore()

// embedded=1 但未登录(如转发的链接)自动降级为独立形态。
const isEmbedded = computed(() => route.query.embedded === '1' && authStore.isAuthenticated)

const data = ref<ModelPlazaResponse | null>(null)
const loading = ref(true)
const loadFailed = ref(false)

onMounted(async () => {
  // 独立形态导航条需要站点名/Logo;有 __APP_CONFIG__ 注入时同步命中缓存。
  void appStore.fetchPublicSettings()
  try {
    data.value = await getModelPlaza()
  } catch {
    loadFailed.value = true
  } finally {
    loading.value = false
  }
})
</script>
