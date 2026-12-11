<template>
  <div
    v-if="activeHub && visibleTabs.length > 1"
    class="mb-5 flex flex-col justify-between gap-3 rounded-[18px] border border-[#dce6fb] bg-white/95 px-4 py-3 shadow-[0_10px_28px_-20px_rgba(37,99,235,0.22)] backdrop-blur-md dark:border-dark-700 dark:bg-dark-900/90 lg:flex-row lg:items-center"
  >
    <div class="flex items-center gap-3">
      <span
        class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#eff4ff] to-[#e4ecff] text-[#2563eb] dark:from-dark-800 dark:to-dark-700 dark:text-indigo-300"
      >
        <Icon :name="activeHub.icon" size="sm" />
      </span>
      <div class="min-w-0">
        <h1 class="text-sm font-extrabold tracking-tight text-slate-900 dark:text-white">
          {{ activeHub.title }}
        </h1>
        <p class="truncate text-xs text-slate-500 dark:text-dark-400">
          {{ activeHub.subtitle }}
        </p>
      </div>
    </div>

    <nav class="flex flex-wrap items-center gap-1.5 rounded-2xl bg-[#f4f7fc] p-1 dark:bg-dark-800">
      <router-link
        v-for="tab in visibleTabs"
        :key="tab.path"
        :to="tab.path"
        class="inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-bold transition-all duration-150"
        :class="
          isTabActive(tab.path)
            ? 'bg-gradient-to-r from-[#2563eb] to-[#4f46e5] text-white shadow-[0_6px_16px_-8px_rgba(37,99,235,0.8)]'
            : 'text-slate-600 hover:bg-white hover:text-slate-900 dark:text-slate-300 dark:hover:bg-dark-700 dark:hover:text-white'
        "
      >
        <Icon :name="tab.icon" size="xs" />
        <span>{{ tab.label }}</span>
      </router-link>
    </nav>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useAppStore } from '@/stores/app'
import { useAuthStore } from '@/stores/auth'
import Icon from '@/components/icons/Icon.vue'
import { FeatureFlags, isFeatureFlagEnabled } from '@/utils/featureFlags'
import { resolveSiteBillingMode } from '@/utils/siteBillingMode'

type HubIconName = 'creditCard' | 'gift' | 'document' | 'key' | 'terminal' | 'globe' | 'chart' | 'sparkles'

interface HubTab {
  path: string
  label: string
  icon: HubIconName
  visible: boolean
}

interface HubConfig {
  id: 'wallet' | 'channels' | 'keys'
  title: string
  subtitle: string
  icon: HubIconName
  matchPaths: string[]
  tabs: HubTab[]
}

const route = useRoute()
const appStore = useAppStore()
const authStore = useAuthStore()

const paymentEnabled = computed(() => isFeatureFlagEnabled(FeatureFlags.payment) !== false)
const subscriptionEnabled = computed(() => isFeatureFlagEnabled(FeatureFlags.subscription) !== false)
const availableChannelsEnabled = computed(() => isFeatureFlagEnabled(FeatureFlags.availableChannels) !== false)
const channelMonitorEnabled = computed(() => isFeatureFlagEnabled(FeatureFlags.channelMonitor) !== false)
const mcpEnabled = computed(() => isFeatureFlagEnabled(FeatureFlags.mcp) !== false)

const purchaseTabLabel = computed(() => {
  switch (resolveSiteBillingMode(appStore.cachedPublicSettings)) {
    case 'recharge_only':
      return '在线充值'
    case 'subscription_only':
      return '订阅套餐'
    default:
      return '充值与订阅'
  }
})

const hubs = computed<HubConfig[]>(() => [
  {
    id: 'wallet',
    title: '订阅与账单中心',
    subtitle: '一站式管理在线充值、卡密核销、订阅权益与历史订单',
    icon: 'creditCard',
    matchPaths: ['/purchase', '/redeem', '/subscriptions', '/orders'],
    tabs: [
      { path: '/purchase', label: purchaseTabLabel.value, icon: 'creditCard', visible: !authStore.isSimpleMode && paymentEnabled.value },
      { path: '/redeem', label: '卡密兑换', icon: 'gift', visible: !authStore.isSimpleMode },
      { path: '/subscriptions', label: '我的订阅', icon: 'sparkles', visible: !authStore.isSimpleMode && subscriptionEnabled.value },
      { path: '/orders', label: '订单记录', icon: 'document', visible: !authStore.isSimpleMode && paymentEnabled.value },
    ],
  },
  {
    id: 'channels',
    title: '渠道与监控中心',
    subtitle: '查看当前账号可用模型分组、费率规则与实时节点健康状态',
    icon: 'globe',
    matchPaths: ['/available-channels', '/monitor'],
    tabs: [
      { path: '/available-channels', label: '可用渠道与费率', icon: 'globe', visible: !authStore.isSimpleMode && availableChannelsEnabled.value },
      { path: '/monitor', label: '实时健康状态', icon: 'chart', visible: channelMonitorEnabled.value },
    ],
  },
  {
    id: 'keys',
    title: 'API 密钥与接入',
    subtitle: '统一管理调用密钥、分组权限与工具协议接入配置',
    icon: 'key',
    matchPaths: ['/keys', '/settings/mcp'],
    tabs: [
      { path: '/keys', label: 'API 密钥管理', icon: 'key', visible: true },
      { path: '/settings/mcp', label: 'MCP 工具接入', icon: 'terminal', visible: mcpEnabled.value },
    ],
  },
])

const activeHub = computed(() => {
  const current = route.path
  return hubs.value.find((hub) =>
    hub.matchPaths.some((p) => current === p || current.startsWith(`${p}/`)),
  ) ?? null
})

const visibleTabs = computed(() => activeHub.value?.tabs.filter((t) => t.visible) ?? [])

function isTabActive(path: string): boolean {
  return route.path === path || route.path.startsWith(`${path}/`)
}
</script>
