<template>
  <AppLayout>
    <div class="space-y-6">
      <!-- Commercial Developer Workspace Hero -->
      <section
        class="relative overflow-hidden rounded-[24px] border border-[#dce6fb] bg-gradient-to-br from-white via-[#f7faff] to-[#edf3ff] p-6 text-slate-900 shadow-[0_20px_48px_-28px_rgba(37,99,235,0.2)] dark:border-dark-700 dark:from-dark-900 dark:via-dark-900 dark:to-dark-800 dark:text-white sm:p-7"
      >
        <div class="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-blue-500/10 blur-3xl"></div>
        <div class="pointer-events-none absolute -bottom-20 left-1/4 h-56 w-56 rounded-full bg-indigo-500/10 blur-3xl"></div>
        <div class="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(37,99,235,0.08)_1px,transparent_1px)] bg-[size:22px_22px] opacity-60 dark:opacity-20"></div>

        <div class="relative z-10 grid gap-6 lg:grid-cols-12 lg:items-center">
          <!-- Left: Greeting, Commercial Value & Quick CTAs -->
          <div class="min-w-0 space-y-4 lg:col-span-7">
            <div class="flex flex-wrap items-center gap-2">
              <span class="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[11px] font-bold text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-300">
                <span class="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500"></span>
                <span>多模型算力网关 · 实时在线</span>
              </span>
              <span class="inline-flex items-center gap-1 rounded-full border border-blue-200 bg-blue-50/90 px-2.5 py-1 text-[11px] font-semibold text-blue-700 dark:border-blue-500/30 dark:bg-blue-500/15 dark:text-blue-200">
                <Icon name="shield" size="xs" />
                企业级高可用保障
              </span>
            </div>

            <div>
              <h2 class="text-[24px] font-black tracking-tight text-slate-900 dark:text-white sm:text-[26px]">
                欢迎回到 {{ siteName }} 开发者工作台
              </h2>
              <p class="mt-1.5 max-w-2xl text-[13.5px] leading-relaxed text-slate-600 dark:text-slate-300">
                一套密钥统一调度 Claude、OpenAI、Gemini、DeepSeek 等全系前沿模型。原厂协议直连不降智，自动命中长上下文缓存，支持单路异常毫秒级无感容灾。
              </p>
            </div>

            <!-- Commercial Guarantees Strip -->
            <div class="flex flex-wrap items-center gap-x-5 gap-y-2 text-[12px] font-medium text-slate-600 dark:text-slate-300">
              <span class="inline-flex items-center gap-1.5">
                <Icon name="checkCircle" size="xs" class="text-blue-600 dark:text-blue-400" />
                99.95% 全链路高可用保障
              </span>
              <span class="inline-flex items-center gap-1.5">
                <Icon name="checkCircle" size="xs" class="text-indigo-600 dark:text-indigo-400" />
                官方原生协议 100% 兼容
              </span>
              <span class="inline-flex items-center gap-1.5">
                <Icon name="checkCircle" size="xs" class="text-emerald-600 dark:text-emerald-400" />
                透明按量计费 · 支持对公与发票
              </span>
            </div>

            <!-- Action Buttons -->
            <div class="flex flex-wrap items-center gap-2.5 pt-0.5">
              <router-link
                to="/keys"
                class="inline-flex h-10 items-center justify-center gap-1.5 rounded-[12px] bg-gradient-to-r from-[#2563eb] via-[#4f46e5] to-[#6366f1] px-4 text-[13px] font-bold text-white shadow-md shadow-blue-500/20 transition-all hover:brightness-105"
              >
                <Icon name="key" size="xs" />
                <span>创建 API 密钥</span>
              </router-link>
              <router-link
                to="/purchase"
                class="inline-flex h-10 items-center justify-center gap-1.5 rounded-[12px] border border-[#dce6fb] bg-white px-4 text-[13px] font-bold text-slate-700 shadow-sm transition-colors hover:border-blue-300 hover:bg-blue-50/50 hover:text-blue-700 dark:border-dark-600 dark:bg-dark-800 dark:text-slate-200 dark:hover:bg-dark-700"
              >
                <Icon name="creditCard" size="xs" />
                <span>余额充值</span>
              </router-link>
              <router-link
                to="/affiliate"
                class="inline-flex h-10 items-center justify-center gap-1.5 rounded-[12px] border border-[#dce6fb] bg-white px-4 text-[13px] font-bold text-slate-700 shadow-sm transition-colors hover:border-blue-300 hover:bg-blue-50/50 hover:text-blue-700 dark:border-dark-600 dark:bg-dark-800 dark:text-slate-200 dark:hover:bg-dark-700"
              >
                <Icon name="gift" size="xs" />
                <span>邀请返利</span>
              </router-link>
              <router-link
                to="/use-cases"
                class="inline-flex h-10 items-center justify-center gap-1.5 rounded-[12px] border border-slate-200 bg-white/80 px-3.5 text-[13px] font-semibold text-slate-600 transition-colors hover:bg-white hover:text-slate-900 dark:border-dark-600 dark:bg-dark-800/80 dark:text-slate-300 dark:hover:text-white"
              >
                <span>接入指南</span>
                <Icon name="arrowRight" size="xs" />
              </router-link>
            </div>
          </div>

          <!-- Right: Interactive Multi-Protocol Quick Integration Card -->
          <div class="lg:col-span-5">
            <div
              class="rounded-2xl border border-[#dce6fb] bg-white/95 p-4 shadow-[0_14px_34px_-22px_rgba(37,99,235,0.28)] backdrop-blur-md dark:border-dark-700 dark:bg-dark-800/90 sm:p-5"
            >
              <div class="flex flex-wrap items-center justify-between gap-2">
                <span class="inline-flex items-center gap-1.5 text-xs font-bold text-slate-800 dark:text-white">
                  <Icon name="terminal" size="xs" class="text-blue-600 dark:text-blue-400" />
                  两行配置快速接入
                </span>
                <div class="inline-flex rounded-xl bg-slate-100 p-0.5 dark:bg-dark-900">
                  <button
                    v-for="tab in protocolTabs"
                    :key="tab.id"
                    type="button"
                    class="rounded-lg px-2.5 py-1 text-[11px] font-semibold transition"
                    :class="
                      activeProtocol === tab.id
                        ? 'bg-white text-blue-600 shadow-sm dark:bg-dark-700 dark:text-blue-300'
                        : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white'
                    "
                    @click="activeProtocol = tab.id"
                  >
                    {{ tab.label }}
                  </button>
                </div>
              </div>

              <!-- Endpoint Copy Row -->
              <div class="mt-3 flex items-center gap-2 rounded-xl border border-[#dce6fb] bg-[#f7faff] px-3 py-2 font-mono text-xs dark:border-dark-700 dark:bg-dark-900">
                <span class="shrink-0 font-bold text-blue-600 dark:text-blue-400">{{ currentProtocolConfig.envKey }}</span>
                <span class="min-w-0 flex-1 truncate text-slate-700 dark:text-slate-200">{{ currentProtocolConfig.endpoint }}</span>
                <button
                  type="button"
                  class="shrink-0 rounded-lg bg-blue-50 px-2.5 py-1 font-sans text-[11px] font-bold text-blue-700 transition-colors hover:bg-blue-100 dark:bg-blue-500/20 dark:text-blue-300 dark:hover:bg-blue-500/30"
                  @click="copyEndpoint"
                >
                  {{ copiedUrl ? '已复制 ✓' : '复制地址' }}
                </button>
              </div>

              <!-- Snippet Preview -->
              <div class="mt-2.5 rounded-xl border border-slate-200/80 bg-slate-50/90 px-3.5 py-2.5 font-mono text-[11.5px] leading-relaxed text-slate-700 dark:border-dark-700 dark:bg-dark-900/70 dark:text-slate-300">
                <div class="truncate">
                  <span class="text-slate-400">export</span> {{ currentProtocolConfig.envKey }}="<span class="text-blue-600 dark:text-blue-400">{{ currentProtocolConfig.endpoint }}</span>"
                </div>
                <div class="truncate">
                  <span class="text-slate-400">export</span> {{ currentProtocolConfig.keyVar }}="<span class="text-indigo-600 dark:text-indigo-400">sk-your-api-key</span>"
                </div>
              </div>

              <div class="mt-3 flex items-center justify-between text-[11px] text-slate-500 dark:text-dark-400">
                <span>{{ currentProtocolConfig.hint }}</span>
                <button
                  type="button"
                  class="font-semibold text-blue-600 hover:underline dark:text-blue-400"
                  @click="copyFullSnippet"
                >
                  {{ copiedSnippet ? '配置已复制 ✓' : '复制完整配置' }}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div v-if="loading" class="flex items-center justify-center py-12"><LoadingSpinner /></div>
      <template v-else-if="stats">
        <UserDashboardStats :stats="stats" :balance="user?.balance || 0" :is-simple="authStore.isSimpleMode" :platform-quotas="platformQuotas" />
        <UserDashboardCharts v-model:startDate="startDate" v-model:endDate="endDate" v-model:granularity="granularity" :loading="loadingCharts" :trend="trendData" :models="modelStats" @dateRangeChange="loadCharts" @granularityChange="loadCharts" @refresh="refreshAll" />
        <div class="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div class="lg:col-span-2"><UserDashboardRecentUsage :data="recentUsage" :loading="loadingUsage" /></div>
          <div class="lg:col-span-1"><UserDashboardQuickActions /></div>
        </div>
      </template>
    </div>
  </AppLayout>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { useAppStore } from '@/stores/app'
import { usageAPI, type UserDashboardStats as UserStatsType } from '@/api/usage'
import AppLayout from '@/components/layout/AppLayout.vue'
import LoadingSpinner from '@/components/common/LoadingSpinner.vue'
import Icon from '@/components/icons/Icon.vue'
import UserDashboardStats from '@/components/user/dashboard/UserDashboardStats.vue'
import UserDashboardCharts from '@/components/user/dashboard/UserDashboardCharts.vue'
import UserDashboardRecentUsage from '@/components/user/dashboard/UserDashboardRecentUsage.vue'
import UserDashboardQuickActions from '@/components/user/dashboard/UserDashboardQuickActions.vue'
import type { UsageLog, TrendDataPoint, ModelStat, PlatformQuotaItem } from '@/types'
import { getMyPlatformQuotas } from '@/api/user'
import { formatDateLocalInput } from '@/utils/format'

const authStore = useAuthStore()
const appStore = useAppStore()
const user = computed(() => authStore.user)
const siteName = computed(() => appStore.cachedPublicSettings?.site_name || appStore.siteName || '星河基座')

const apiOrigin = computed(() => {
  const configured = (appStore.cachedPublicSettings?.api_base_url || '').trim().replace(/\/v1\/?$/, '').replace(/\/+$/, '')
  return configured || (typeof window !== 'undefined' && window.location?.origin ? window.location.origin : 'https://api.example.com')
})

const protocolTabs = [
  { id: 'openai' as const, label: 'OpenAI 兼容' },
  { id: 'anthropic' as const, label: 'Anthropic' },
  { id: 'claudeCode' as const, label: 'Claude Code' },
]
const activeProtocol = ref<'openai' | 'anthropic' | 'claudeCode'>('openai')

const currentProtocolConfig = computed(() => {
  if (activeProtocol.value === 'anthropic' || activeProtocol.value === 'claudeCode') {
    return {
      envKey: 'ANTHROPIC_BASE_URL',
      keyVar: 'ANTHROPIC_AUTH_TOKEN',
      endpoint: apiOrigin.value,
      hint: activeProtocol.value === 'claudeCode' ? '适配 Claude Code 终端与长仓库缓存' : '原生支持 Anthropic 协议与上下文缓存',
    }
  }
  return {
    envKey: 'OPENAI_BASE_URL',
    keyVar: 'OPENAI_API_KEY',
    endpoint: `${apiOrigin.value}/v1`,
    hint: '适配 Cursor、Codex、OpenAI SDK 与全部兼容客户端',
  }
})

const copiedUrl = ref(false)
const copiedSnippet = ref(false)

function copyEndpoint() {
  if (typeof navigator !== 'undefined' && navigator.clipboard) {
    navigator.clipboard.writeText(currentProtocolConfig.value.endpoint).catch(() => {})
  }
  copiedUrl.value = true
  setTimeout(() => { copiedUrl.value = false }, 1800)
}

function copyFullSnippet() {
  const cfg = currentProtocolConfig.value
  const text = `export ${cfg.envKey}="${cfg.endpoint}"\nexport ${cfg.keyVar}="sk-your-api-key"`
  if (typeof navigator !== 'undefined' && navigator.clipboard) {
    navigator.clipboard.writeText(text).catch(() => {})
  }
  copiedSnippet.value = true
  setTimeout(() => { copiedSnippet.value = false }, 1800)
}

const stats = ref<UserStatsType | null>(null)
const loading = ref(false)
const loadingUsage = ref(false)
const loadingCharts = ref(false)
const trendData = ref<TrendDataPoint[]>([])
const modelStats = ref<ModelStat[]>([])
const recentUsage = ref<UsageLog[]>([])
const platformQuotas = ref<PlatformQuotaItem[] | null>(null)

const startDate = ref(formatDateLocalInput(new Date(Date.now() - 6 * 86400000)))
const endDate = ref(formatDateLocalInput(new Date()))
const granularity = ref('day')

const loadStats = async () => {
  loading.value = true
  try {
    await authStore.refreshUser()
    stats.value = await usageAPI.getDashboardStats()
  } catch (error) {
    console.error('Failed to load dashboard stats:', error)
  } finally {
    loading.value = false
  }
}

const loadCharts = async () => {
  loadingCharts.value = true
  try {
    const res = await Promise.all([
      usageAPI.getDashboardTrend({ start_date: startDate.value, end_date: endDate.value, granularity: granularity.value as any }),
      usageAPI.getDashboardModels({ start_date: startDate.value, end_date: endDate.value }),
    ])
    trendData.value = res[0].trend || []
    modelStats.value = res[1].models || []
  } catch (error) {
    console.error('Failed to load charts:', error)
  } finally {
    loadingCharts.value = false
  }
}

const loadRecent = async () => {
  loadingUsage.value = true
  try {
    const res = await usageAPI.getByDateRange(startDate.value, endDate.value)
    recentUsage.value = res.items.slice(0, 5)
  } catch (error) {
    console.error('Failed to load recent usage:', error)
  } finally {
    loadingUsage.value = false
  }
}

const loadPlatformQuotas = async () => {
  try {
    const data = await getMyPlatformQuotas()
    platformQuotas.value = data.platform_quotas ?? []
  } catch (error) {
    console.warn('Failed to load platform quotas:', error)
    platformQuotas.value = []
  }
}

const refreshAll = () => {
  loadStats()
  loadCharts()
  loadRecent()
  loadPlatformQuotas()
}

onMounted(() => {
  refreshAll()
})
</script>
