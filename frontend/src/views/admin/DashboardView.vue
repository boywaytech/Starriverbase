<template>
  <AppLayout>
    <div class="space-y-6">
      <!-- Loading State -->
      <div v-if="loading" class="flex items-center justify-center py-12">
        <LoadingSpinner />
      </div>

      <template v-else-if="stats">
        <!-- Executive Light Commercial Command Banner -->
        <section class="relative overflow-hidden rounded-[24px] border border-[#dce6fb] bg-gradient-to-br from-white via-[#f7faff] to-[#edf3ff] p-6 text-slate-900 shadow-[0_20px_48px_-28px_rgba(37,99,235,0.2)] dark:border-dark-700 dark:from-dark-900 dark:via-dark-900 dark:to-dark-800 dark:text-white sm:p-7">
          <div class="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-blue-500/10 blur-3xl"></div>
          <div class="pointer-events-none absolute -bottom-20 left-1/4 h-56 w-56 rounded-full bg-indigo-500/10 blur-3xl"></div>
          <div class="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(37,99,235,0.08)_1px,transparent_1px)] bg-[size:22px_22px] opacity-60 dark:opacity-20"></div>

          <div class="relative z-10 grid gap-6 xl:grid-cols-12 xl:items-center">
            <!-- Left Status, Commercial Positioning & Quick Ops -->
            <div class="space-y-4 xl:col-span-7">
              <div class="flex flex-wrap items-center gap-2">
                <span class="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[11px] font-bold text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-300">
                  <span class="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500"></span>
                  <span>全站算力网关 · 实时在线</span>
                </span>
                <span class="rounded-full border border-blue-200 bg-blue-50/90 px-2.5 py-1 text-[11px] font-semibold text-blue-700 dark:border-blue-500/30 dark:bg-blue-500/15 dark:text-blue-200">
                  活跃客户 {{ stats.active_users }}
                </span>
                <span class="hidden rounded-full border border-slate-200 bg-white/90 px-2.5 py-1 text-[11px] font-medium text-slate-600 dark:border-dark-600 dark:bg-dark-800 dark:text-slate-300 sm:inline-flex">
                  多节点容灾 · 账单实时对账
                </span>
              </div>

              <div>
                <h2 class="text-[24px] font-black tracking-tight text-slate-900 dark:text-white sm:text-[26px]">
                  星河算力中枢 · 平台运营指挥台
                </h2>
                <p class="mt-1.5 max-w-2xl text-[13.5px] leading-relaxed text-slate-600 dark:text-slate-300">
                  全局统筹多模型 Token 吞吐、实收与上游渠道成本毛利、上游账号池健康度及用户消费排行，助力企业级中转服务稳健商业化运营。
                </p>
              </div>

              <div class="flex flex-wrap items-center gap-2 pt-0.5">
                <button
                  type="button"
                  class="inline-flex h-9 items-center gap-1.5 rounded-[11px] bg-gradient-to-r from-[#2563eb] via-[#4f46e5] to-[#6366f1] px-4 text-[12.5px] font-bold text-white shadow-md shadow-blue-500/20 transition-all hover:brightness-105"
                  @click="router.push('/admin/accounts')"
                >
                  <Icon name="server" size="xs" />
                  <span>账号池调度</span>
                </button>
                <button
                  type="button"
                  class="inline-flex h-9 items-center gap-1.5 rounded-[11px] border border-[#dce6fb] bg-white px-3.5 text-[12.5px] font-bold text-slate-700 shadow-sm transition-colors hover:border-blue-300 hover:bg-blue-50/50 hover:text-blue-700 dark:border-dark-600 dark:bg-dark-800 dark:text-slate-200 dark:hover:bg-dark-700"
                  @click="router.push('/admin/groups')"
                >
                  <Icon name="grid" size="xs" />
                  <span>{{ t('admin.dashboard.groupPricing') }}</span>
                </button>
                <button
                  type="button"
                  class="inline-flex h-9 items-center gap-1.5 rounded-[11px] border border-[#dce6fb] bg-white px-3.5 text-[12.5px] font-bold text-slate-700 shadow-sm transition-colors hover:border-blue-300 hover:bg-blue-50/50 hover:text-blue-700 dark:border-dark-600 dark:bg-dark-800 dark:text-slate-200 dark:hover:bg-dark-700"
                  @click="router.push('/admin/users')"
                >
                  <Icon name="users" size="xs" />
                  <span>客户与余额</span>
                </button>
                <button
                  type="button"
                  class="inline-flex h-9 items-center gap-1.5 rounded-[11px] border border-amber-200 bg-amber-50/80 px-3.5 text-[12.5px] font-bold text-amber-800 shadow-sm transition-colors hover:bg-amber-100 dark:border-amber-500/30 dark:bg-amber-500/15 dark:text-amber-300"
                  @click="router.push('/admin/partners')"
                >
                  <Icon name="globe" size="xs" />
                  <span>招商与白标</span>
                </button>
                <button
                  v-if="canUseBatchImage"
                  type="button"
                  class="inline-flex h-9 items-center gap-1.5 rounded-[11px] border border-[#dce6fb] bg-white px-3.5 text-[12.5px] font-bold text-slate-700 shadow-sm transition-colors hover:border-blue-300 hover:bg-blue-50/50 hover:text-blue-700 dark:border-dark-600 dark:bg-dark-800 dark:text-slate-200 dark:hover:bg-dark-700"
                  @click="router.push('/batch-image')"
                >
                  <Icon name="sparkles" size="xs" />
                  <span>{{ t('admin.dashboard.batchImage') }}</span>
                </button>
                <button
                  type="button"
                  :disabled="chartsLoading"
                  class="inline-flex h-9 items-center gap-1.5 rounded-[11px] border border-slate-200 bg-white/80 px-3.5 text-[12.5px] font-semibold text-slate-600 transition-colors hover:bg-white hover:text-slate-900 disabled:opacity-50 dark:border-dark-600 dark:bg-dark-800/80 dark:text-slate-300 dark:hover:text-white"
                  @click="loadDashboardStats"
                >
                  <Icon name="refresh" size="xs" :class="{ 'animate-spin': chartsLoading }" />
                  <span>{{ t('common.refresh') }}</span>
                </button>
              </div>
            </div>

            <!-- Right 2x2 Live Telemetry & Revenue Panel -->
            <div class="grid grid-cols-2 gap-3 xl:col-span-5">
              <div class="rounded-[18px] border border-[#dce6fb] bg-white/95 p-4 shadow-sm backdrop-blur-md dark:border-dark-700 dark:bg-dark-800/90">
                <div class="flex items-center justify-between">
                  <span class="text-[11px] font-bold text-blue-600 dark:text-blue-400">实时请求速率</span>
                  <span class="h-2 w-2 rounded-full bg-blue-500"></span>
                </div>
                <div class="mt-2 font-mono text-[24px] font-black leading-none tabular-nums text-slate-900 dark:text-white">
                  {{ formatTokens(stats.rpm) }}
                </div>
                <div class="mt-1.5 text-[11px] text-slate-500 dark:text-slate-400">每分钟并发请求</div>
              </div>

              <div class="rounded-[18px] border border-[#dce6fb] bg-white/95 p-4 shadow-sm backdrop-blur-md dark:border-dark-700 dark:bg-dark-800/90">
                <div class="flex items-center justify-between">
                  <span class="text-[11px] font-bold text-indigo-600 dark:text-indigo-400">实时吞吐速率</span>
                  <span class="h-2 w-2 rounded-full bg-indigo-500"></span>
                </div>
                <div class="mt-2 font-mono text-[24px] font-black leading-none tabular-nums text-indigo-600 dark:text-indigo-300">
                  {{ formatTokens(stats.tpm) }}
                </div>
                <div class="mt-1.5 text-[11px] text-slate-500 dark:text-slate-400">每分钟 Token 吞吐</div>
              </div>

              <div class="rounded-[18px] border border-[#dce6fb] bg-white/95 p-4 shadow-sm backdrop-blur-md dark:border-dark-700 dark:bg-dark-800/90">
                <div class="flex items-center justify-between">
                  <span class="text-[11px] font-bold text-emerald-600 dark:text-emerald-400">平均响应</span>
                  <span class="h-2 w-2 rounded-full bg-emerald-500"></span>
                </div>
                <div class="mt-2 font-mono text-[24px] font-black leading-none tabular-nums text-emerald-600 dark:text-emerald-300">
                  {{ formatDuration(stats.average_duration_ms) }}
                </div>
                <div class="mt-1.5 text-[11px] text-slate-500 dark:text-slate-400">端到端平均耗时</div>
              </div>

              <div class="rounded-[18px] border border-[#dce6fb] bg-white/95 p-4 shadow-sm backdrop-blur-md dark:border-dark-700 dark:bg-dark-800/90">
                <div class="flex items-center justify-between">
                  <span class="text-[11px] font-bold text-amber-600 dark:text-amber-400">今日实收</span>
                  <span class="text-[10.5px] font-semibold text-slate-400">成本 ${{ formatCost(stats.today_account_cost) }}</span>
                </div>
                <div class="mt-2 font-mono text-[24px] font-black leading-none tabular-nums text-slate-900 dark:text-white">
                  ${{ formatCost(stats.today_actual_cost) }}
                </div>
                <div class="mt-1.5 text-[11px] text-slate-500 dark:text-slate-400">标准价 ${{ formatCost(stats.today_cost) }}</div>
              </div>
            </div>
          </div>
        </section>

        <!-- Primary 4-Column Executive KPI Bento Grid -->
        <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <!-- KPI 1: Today Cost & Tokens -->
          <div class="card card-hover flex flex-col justify-between p-5">
            <div class="flex items-center justify-between">
              <span class="text-[13px] font-bold text-[#506176] dark:text-slate-400">
                {{ t('admin.dashboard.todayTokens') }}
              </span>
              <span class="flex h-9 w-9 items-center justify-center rounded-[11px] bg-gradient-to-br from-[#2563eb] to-[#4f46e5] text-white shadow-sm">
                <Icon name="cube" size="sm" />
              </span>
            </div>
            <div class="mt-3 flex items-baseline gap-2">
              <span class="text-[28px] font-black leading-none tabular-nums text-[#07111f] dark:text-white">
                {{ formatTokens(stats.today_tokens) }}
              </span>
              <span class="rounded-full bg-emerald-50 px-2 py-0.5 text-[11.5px] font-extrabold text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400" :title="t('admin.dashboard.actual')">
                ${{ formatCost(stats.today_actual_cost) }}
              </span>
            </div>
            <div class="mt-3 flex items-center justify-between border-t border-[#eef2f8] pt-2.5 text-[11.5px] text-[#64748b] dark:border-dark-700">
              <span>账号成本 <strong class="text-orange-500">${{ formatCost(stats.today_account_cost) }}</strong></span>
              <span>标准价 ${{ formatCost(stats.today_cost) }}</span>
            </div>
          </div>

          <!-- KPI 2: Total Cost & Tokens -->
          <div class="card card-hover flex flex-col justify-between p-5">
            <div class="flex items-center justify-between">
              <span class="text-[13px] font-bold text-[#506176] dark:text-slate-400">
                {{ t('admin.dashboard.totalTokens') }}
              </span>
              <span class="flex h-9 w-9 items-center justify-center rounded-[11px] bg-gradient-to-br from-[#4f46e5] to-[#7c3aed] text-white shadow-sm">
                <Icon name="database" size="sm" />
              </span>
            </div>
            <div class="mt-3 flex items-baseline gap-2">
              <span class="text-[28px] font-black leading-none tabular-nums text-[#07111f] dark:text-white">
                {{ formatTokens(stats.total_tokens) }}
              </span>
              <span class="rounded-full bg-indigo-50 px-2 py-0.5 text-[11.5px] font-extrabold text-[#2563eb] dark:bg-indigo-950/60 dark:text-indigo-300" :title="t('admin.dashboard.actual')">
                ${{ formatCost(stats.total_actual_cost) }}
              </span>
            </div>
            <div class="mt-3 flex items-center justify-between border-t border-[#eef2f8] pt-2.5 text-[11.5px] text-[#64748b] dark:border-dark-700">
              <span>账号成本 <strong class="text-orange-500">${{ formatCost(stats.total_account_cost) }}</strong></span>
              <span>标准价 ${{ formatCost(stats.total_cost) }}</span>
            </div>
          </div>

          <!-- KPI 3: Requests -->
          <div class="card card-hover flex flex-col justify-between p-5">
            <div class="flex items-center justify-between">
              <span class="text-[13px] font-bold text-[#506176] dark:text-slate-400">
                {{ t('admin.dashboard.todayRequests') }}
              </span>
              <span class="flex h-9 w-9 items-center justify-center rounded-[11px] bg-gradient-to-br from-[#0284c7] to-[#06b6d4] text-white shadow-sm">
                <Icon name="chart" size="sm" />
              </span>
            </div>
            <div class="mt-3 flex items-baseline gap-2">
              <span class="text-[28px] font-black leading-none tabular-nums text-[#07111f] dark:text-white">
                {{ formatNumber(stats.today_requests) }}
              </span>
              <span class="text-[12px] font-semibold text-[#64748b]">次</span>
            </div>
            <div class="mt-3 flex items-center justify-between border-t border-[#eef2f8] pt-2.5 text-[11.5px] text-[#64748b] dark:border-dark-700">
              <span>{{ t('common.total') }}请求</span>
              <strong class="tabular-nums text-[#07111f] dark:text-slate-200">{{ formatNumber(stats.total_requests) }}</strong>
            </div>
          </div>

          <!-- KPI 4: Users & API Keys -->
          <div class="card card-hover flex flex-col justify-between p-5">
            <div class="flex items-center justify-between">
              <span class="text-[13px] font-bold text-[#506176] dark:text-slate-400">
                {{ t('admin.dashboard.users') }} &amp; {{ t('admin.dashboard.apiKeys') }}
              </span>
              <span class="flex h-9 w-9 items-center justify-center rounded-[11px] bg-gradient-to-br from-[#059669] to-[#10b981] text-white shadow-sm">
                <Icon name="users" size="sm" />
              </span>
            </div>
            <div class="mt-3 flex items-baseline gap-2">
              <span class="text-[28px] font-black leading-none tabular-nums text-[#07111f] dark:text-white">
                {{ formatNumber(stats.total_users) }}
              </span>
              <span class="rounded-full bg-emerald-50 px-2 py-0.5 text-[11.5px] font-extrabold text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400">
                +{{ stats.today_new_users }} 今日
              </span>
            </div>
            <div class="mt-3 flex items-center justify-between border-t border-[#eef2f8] pt-2.5 text-[11.5px] text-[#64748b] dark:border-dark-700">
              <span>活跃密钥</span>
              <strong class="tabular-nums text-[#2563eb] dark:text-indigo-400">{{ stats.active_api_keys }} / {{ stats.total_api_keys }}</strong>
            </div>
          </div>
        </div>

        <!-- Upstream Account Pool Health & Compact Filter Bar -->
        <div class="grid grid-cols-1 gap-4 xl:grid-cols-12">
          <!-- Account Pool Health with Capacity Bar -->
          <div class="card flex flex-col justify-between gap-3 px-5 py-4 xl:col-span-5">
            <div class="flex flex-wrap items-center justify-between gap-3">
              <div class="flex items-center gap-3">
                <span class="flex h-10 w-10 items-center justify-center rounded-[12px] bg-[#eef2ff] text-[#2563eb] dark:bg-indigo-950 dark:text-indigo-300">
                  <Icon name="server" size="md" />
                </span>
                <div>
                  <div class="text-[13px] font-extrabold text-[#07111f] dark:text-white">
                    上游{{ t('admin.dashboard.accounts') }}池健康度
                  </div>
                  <div class="mt-0.5 flex items-center gap-2 text-[12px]">
                    <span class="font-bold text-emerald-600 dark:text-emerald-400">{{ stats.normal_accounts }} {{ t('common.active') }}</span>
                    <span v-if="stats.error_accounts > 0" class="font-bold text-rose-500">· {{ stats.error_accounts }} {{ t('common.error') }}</span>
                    <span class="text-[#64748b]">· 共 {{ stats.total_accounts }} 个节点</span>
                  </div>
                </div>
              </div>
              <router-link
                to="/admin/accounts"
                class="rounded-full bg-[#eef2ff] px-3.5 py-1.5 text-[12px] font-bold text-[#2563eb] transition-colors hover:bg-[#2563eb] hover:text-white dark:bg-indigo-950 dark:text-indigo-300"
              >
                调度管理 →
              </router-link>
            </div>
            <div class="space-y-1">
              <div class="h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-dark-800">
                <div
                  class="h-full rounded-full bg-gradient-to-r from-emerald-500 to-blue-500 transition-all duration-500"
                  :style="{
                    width: `${stats.total_accounts > 0 ? Math.min(100, Math.round((stats.normal_accounts / stats.total_accounts) * 100)) : 100}%`,
                  }"
                ></div>
              </div>
              <div class="flex items-center justify-between text-[11px] text-slate-400 dark:text-dark-400">
                <span>自动健康巡检与异常熔断已开启</span>
                <span class="font-mono font-semibold text-emerald-600 dark:text-emerald-400">
                  {{ stats.total_accounts > 0 ? Math.round((stats.normal_accounts / stats.total_accounts) * 100) : 100 }}% 可用
                </span>
              </div>
            </div>
          </div>

          <!-- Date Range & Granularity Toolbar -->
          <div class="card flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 xl:col-span-7">
            <div class="flex flex-wrap items-center gap-2.5">
              <span class="text-[12.5px] font-bold text-[#506176] dark:text-slate-300">{{ t('admin.dashboard.timeRange') }}</span>
              <DateRangePicker
                v-model:start-date="startDate"
                v-model:end-date="endDate"
                @change="onDateRangeChange"
              />
            </div>
            <div class="flex items-center gap-2">
              <span class="text-[12.5px] font-bold text-[#506176] dark:text-slate-300">{{ t('admin.dashboard.granularity') }}</span>
              <div class="w-28">
                <Select
                  v-model="granularity"
                  :options="granularityOptions"
                  @change="loadChartData"
                />
              </div>
            </div>
          </div>
        </div>

        <!-- Charts Section -->
        <div class="space-y-6">
          <!-- Charts Grid -->
          <div class="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <ModelDistributionChart
              :model-stats="modelStats"
              :enable-ranking-view="true"
              :ranking-items="rankingItems"
              :ranking-total-actual-cost="rankingTotalActualCost"
              :ranking-total-requests="rankingTotalRequests"
              :ranking-total-tokens="rankingTotalTokens"
              :loading="chartsLoading"
              :ranking-loading="rankingLoading"
              :ranking-error="rankingError"
              :start-date="startDate"
              :end-date="endDate"
              @ranking-click="goToUserUsage"
            />
            <TokenUsageTrend :trend-data="trendData" :loading="chartsLoading" />
          </div>

          <!-- User Usage Trend (Full Width) -->
          <div class="card p-4">
            <div class="mb-4 flex items-center justify-between gap-3">
              <h3 class="text-sm font-semibold text-gray-900 dark:text-white">{{ t('admin.dashboard.recentUsage') }} (Top 12)</h3>
              <div class="flex gap-1" role="group" :aria-label="t('admin.dashboard.recentUsage')">
                <button v-for="metric in (['tokens', 'actual_cost'] as const)" :key="metric" type="button"
                  class="rounded px-2 py-1 text-xs" :class="userTrendMetric === metric ? 'bg-blue-600 text-white' : 'text-gray-600 dark:text-gray-300'"
                  :aria-pressed="userTrendMetric === metric" @click="setUserTrendMetric(metric)">
                  {{ t(metric === 'tokens' ? 'admin.dashboard.tokens' : 'admin.dashboard.actualSpending') }}
                </button>
              </div>
            </div>
            <div class="h-64">
              <div v-if="userTrendLoading" class="flex h-full items-center justify-center">
                <LoadingSpinner size="md" />
              </div>
              <Line v-else-if="userTrendChartData" :data="userTrendChartData" :options="lineOptions" />
              <div
                v-else
                class="flex h-full items-center justify-center text-sm text-gray-500 dark:text-gray-400"
              >
                {{ t('admin.dashboard.noDataAvailable') }}
              </div>
            </div>
          </div>
        </div>
      </template>
    </div>
  </AppLayout>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'
import { useAppStore } from '@/stores/app'

const { t } = useI18n()
import { adminAPI } from '@/api/admin'
import type {
  DashboardStats,
  TrendDataPoint,
  ModelStat,
  UserUsageTrendPoint,
  UserSpendingRankingItem
} from '@/types'
import AppLayout from '@/components/layout/AppLayout.vue'
import LoadingSpinner from '@/components/common/LoadingSpinner.vue'
import Icon from '@/components/icons/Icon.vue'
import DateRangePicker from '@/components/common/DateRangePicker.vue'
import Select from '@/components/common/Select.vue'
import ModelDistributionChart from '@/components/charts/ModelDistributionChart.vue'
import TokenUsageTrend from '@/components/charts/TokenUsageTrend.vue'
import { useBatchImageAccess } from '@/composables/useBatchImageAccess'

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler
} from 'chart.js'
import { Line } from 'vue-chartjs'

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler
)

const appStore = useAppStore()
const router = useRouter()
const { canUseBatchImage, refreshBatchImageAccess } = useBatchImageAccess()
const stats = ref<DashboardStats | null>(null)
const loading = ref(false)
const chartsLoading = ref(false)
const userTrendLoading = ref(false)
const rankingLoading = ref(false)
const rankingError = ref(false)

// Chart data
const trendData = ref<TrendDataPoint[]>([])
const modelStats = ref<ModelStat[]>([])
const userTrend = ref<UserUsageTrendPoint[]>([])
const userTrendMetric = ref<'tokens' | 'actual_cost'>('tokens')
const rankingItems = ref<UserSpendingRankingItem[]>([])
const rankingTotalActualCost = ref(0)
const rankingTotalRequests = ref(0)
const rankingTotalTokens = ref(0)
let chartLoadSeq = 0
let usersTrendLoadSeq = 0
let rankingLoadSeq = 0
const rankingLimit = 12

// Helper function to format date in local timezone
const formatLocalDate = (date: Date): string => {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}

const getLast24HoursRangeDates = (): { start: string; end: string } => {
  const end = new Date()
  const start = new Date(end.getTime() - 24 * 60 * 60 * 1000)
  return {
    start: formatLocalDate(start),
    end: formatLocalDate(end)
  }
}

// Date range
const granularity = ref<'day' | 'hour'>('hour')
const defaultRange = getLast24HoursRangeDates()
const startDate = ref(defaultRange.start)
const endDate = ref(defaultRange.end)

// Granularity options for Select component
const granularityOptions = computed(() => [
  { value: 'day', label: t('admin.dashboard.day') },
  { value: 'hour', label: t('admin.dashboard.hour') }
])

// Dark mode detection
const isDarkMode = computed(() => {
  return document.documentElement.classList.contains('dark')
})

// Chart colors
const chartColors = computed(() => ({
  text: isDarkMode.value ? '#e5e7eb' : '#374151',
  grid: isDarkMode.value ? '#374151' : '#e5e7eb'
}))

// Line chart options (for user trend chart)
const lineOptions = computed(() => ({
  responsive: true,
  maintainAspectRatio: false,
  interaction: {
    intersect: false,
    mode: 'index' as const
  },
  plugins: {
    legend: {
      position: 'top' as const,
      labels: {
        color: chartColors.value.text,
        usePointStyle: true,
        pointStyle: 'circle',
        padding: 15,
        font: {
          size: 11
        }
      }
    },
    tooltip: {
      itemSort: (a: any, b: any) => {
        const aValue = typeof a?.raw === 'number' ? a.raw : Number(a?.parsed?.y ?? 0)
        const bValue = typeof b?.raw === 'number' ? b.raw : Number(b?.parsed?.y ?? 0)
        return bValue - aValue
      },
      callbacks: {
        label: (context: any) => {
          return `${context.dataset.label}: ${formatUserTrendValue(Number(context.raw))}`
        }
      }
    }
  },
  scales: {
    x: {
      grid: {
        color: chartColors.value.grid
      },
      ticks: {
        color: chartColors.value.text,
        font: {
          size: 10
        }
      }
    },
    y: {
      grid: {
        color: chartColors.value.grid
      },
      ticks: {
        color: chartColors.value.text,
        font: {
          size: 10
        },
        callback: (value: string | number) => formatUserTrendValue(Number(value))
      }
    }
  }
}))

// User trend chart data
const userTrendChartData = computed(() => {
  if (!userTrend.value?.length) return null

  const getDisplayName = (point: UserUsageTrendPoint): string => {
    const username = point.username?.trim()
    if (username) {
      return username
    }

    const email = point.email?.trim()
    if (email) {
      return email
    }

    return t('admin.redeem.userPrefix', { id: point.user_id })
  }

  // Group by user_id to avoid merging different users with the same display name
  const userGroups = new Map<number, { name: string; data: Map<string, number> }>()
  const allDates = new Set<string>()

  userTrend.value.forEach((point) => {
    allDates.add(point.date)
    const key = point.user_id
    if (!userGroups.has(key)) {
      userGroups.set(key, { name: getDisplayName(point), data: new Map() })
    }
    userGroups.get(key)!.data.set(point.date, userTrendMetric.value === 'tokens' ? point.tokens : point.actual_cost)
  })

  const sortedDates = Array.from(allDates).sort()
  const colors = [
    '#3b82f6',
    '#10b981',
    '#f59e0b',
    '#ef4444',
    '#8b5cf6',
    '#ec4899',
    '#0284c7',
    '#f97316',
    '#6366f1',
    '#84cc16',
    '#06b6d4',
    '#a855f7'
  ]

  const datasets = Array.from(userGroups.values()).map((group, idx) => ({
    label: group.name,
    data: sortedDates.map((date) => group.data.get(date) || 0),
    borderColor: colors[idx % colors.length],
    backgroundColor: `${colors[idx % colors.length]}20`,
    fill: false,
    tension: 0.3
  }))

  return {
    labels: sortedDates,
    datasets
  }
})

// Format helpers
const formatUserTrendValue = (value: number): string =>
  userTrendMetric.value === 'tokens' ? formatTokens(value) : `$${formatCost(value)}`

const formatTokens = (value: number | undefined): string => {
  if (value === undefined || value === null) return '0'
  if (value >= 1_000_000_000) {
    return `${(value / 1_000_000_000).toFixed(2)}B`
  } else if (value >= 1_000_000) {
    return `${(value / 1_000_000).toFixed(2)}M`
  } else if (value >= 1_000) {
    return `${(value / 1_000).toFixed(2)}K`
  }
  return value.toLocaleString()
}

const toFiniteNumber = (value: unknown): number => {
  const numberValue = Number(value)
  return Number.isFinite(numberValue) ? numberValue : 0
}

const formatNumber = (value: number | null | undefined): string => {
  return toFiniteNumber(value).toLocaleString()
}

const formatCost = (value: number | null | undefined): string => {
  const safeValue = toFiniteNumber(value)
  if (safeValue >= 1000) {
    return (safeValue / 1000).toFixed(2) + 'K'
  } else if (safeValue >= 1) {
    return safeValue.toFixed(2)
  } else if (safeValue >= 0.01) {
    return safeValue.toFixed(3)
  }
  return safeValue.toFixed(4)
}

const formatDuration = (ms: number): string => {
  if (ms >= 1000) {
    return `${(ms / 1000).toFixed(2)}s`
  }
  return `${Math.round(ms)}ms`
}

const goToUserUsage = (item: UserSpendingRankingItem) => {
  void router.push({
    path: '/admin/usage',
    query: {
      user_id: String(item.user_id),
      start_date: startDate.value,
      end_date: endDate.value
    }
  })
}

// Date range change handler
const onDateRangeChange = (range: {
  startDate: string
  endDate: string
  preset: string | null
}) => {
  // Auto-select granularity based on date range
  const start = new Date(range.startDate)
  const end = new Date(range.endDate)
  const daysDiff = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24))

  // If range is 1 day, use hourly granularity
  if (daysDiff <= 1) {
    granularity.value = 'hour'
  } else {
    granularity.value = 'day'
  }

  loadChartData()
}

// Load data
const loadDashboardSnapshot = async (includeStats: boolean) => {
  const currentSeq = ++chartLoadSeq
  if (includeStats && !stats.value) {
    loading.value = true
  }
  chartsLoading.value = true
  try {
    const response = await adminAPI.dashboard.getSnapshotV2({
      start_date: startDate.value,
      end_date: endDate.value,
      granularity: granularity.value,
      include_stats: includeStats,
      include_trend: true,
      include_model_stats: true,
      include_group_stats: false,
      include_users_trend: false
    })
    if (currentSeq !== chartLoadSeq) return
    if (includeStats && response.stats) {
      stats.value = response.stats
    }
    trendData.value = response.trend || []
    modelStats.value = response.models || []
  } catch (error) {
    if (currentSeq !== chartLoadSeq) return
    appStore.showError(t('admin.dashboard.failedToLoad'))
    console.error('Error loading dashboard snapshot:', error)
  } finally {
    if (currentSeq === chartLoadSeq) {
      loading.value = false
      chartsLoading.value = false
    }
  }
}

const setUserTrendMetric = (metric: 'tokens' | 'actual_cost') => {
  if (userTrendMetric.value === metric) return
  userTrendMetric.value = metric
  userTrend.value = []
  loadUsersTrend()
}

const loadUsersTrend = async () => {
  const currentSeq = ++usersTrendLoadSeq
  userTrendLoading.value = true
  try {
    const response = await adminAPI.dashboard.getUserUsageTrend({
      start_date: startDate.value,
      end_date: endDate.value,
      granularity: granularity.value,
      limit: 12,
      metric: userTrendMetric.value
    })
    if (currentSeq !== usersTrendLoadSeq) return
    userTrend.value = response.trend || []
  } catch (error) {
    if (currentSeq !== usersTrendLoadSeq) return
    console.error('Error loading users trend:', error)
    userTrend.value = []
  } finally {
    if (currentSeq === usersTrendLoadSeq) {
      userTrendLoading.value = false
    }
  }
}

const loadUserSpendingRanking = async () => {
  const currentSeq = ++rankingLoadSeq
  rankingLoading.value = true
  rankingError.value = false
  try {
    const response = await adminAPI.dashboard.getUserSpendingRanking({
      start_date: startDate.value,
      end_date: endDate.value,
      limit: rankingLimit
    })
    if (currentSeq !== rankingLoadSeq) return
    rankingItems.value = response.ranking || []
    rankingTotalActualCost.value = response.total_actual_cost || 0
    rankingTotalRequests.value = response.total_requests || 0
    rankingTotalTokens.value = response.total_tokens || 0
  } catch (error) {
    if (currentSeq !== rankingLoadSeq) return
    console.error('Error loading user spending ranking:', error)
    rankingItems.value = []
    rankingTotalActualCost.value = 0
    rankingTotalRequests.value = 0
    rankingTotalTokens.value = 0
    rankingError.value = true
  } finally {
    if (currentSeq === rankingLoadSeq) {
      rankingLoading.value = false
    }
  }
}

const loadDashboardStats = async () => {
  await Promise.all([
    loadDashboardSnapshot(true),
    loadUsersTrend(),
    loadUserSpendingRanking()
  ])
}

const loadChartData = async () => {
  await Promise.all([
    loadDashboardSnapshot(false),
    loadUsersTrend(),
    loadUserSpendingRanking()
  ])
}

onMounted(() => {
  void refreshBatchImageAccess()
  loadDashboardStats()
})
</script>

