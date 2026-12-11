<template>
  <div class="space-y-6">
    <!-- 1. Commercial Stats Strip (Live Aggregated from Backend Groups) -->
    <section
      v-if="!loading && !error && (response?.groups?.length ?? 0) > 0"
      class="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4"
    >
      <div class="card relative overflow-hidden p-4 sm:p-5">
        <div class="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-[#2563eb] to-[#4f46e5]"></div>
        <div class="flex items-center justify-between">
          <div>
            <p class="text-xs font-medium text-slate-500 dark:text-dark-400">公开可用模型</p>
            <p class="mt-1.5 font-mono text-2xl font-black text-slate-900 tabular-nums dark:text-white">
              {{ totalUniqueModels }}
              <span class="font-sans text-xs font-semibold text-slate-400">款</span>
            </p>
          </div>
          <span class="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-[#2563eb] dark:bg-blue-500/15 dark:text-blue-400">
            <Icon name="cube" size="md" />
          </span>
        </div>
      </div>

      <div class="card relative overflow-hidden p-4 sm:p-5">
        <div class="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-[#4f46e5] to-[#7c3aed]"></div>
        <div class="flex items-center justify-between">
          <div>
            <p class="text-xs font-medium text-slate-500 dark:text-dark-400">可用路由分组</p>
            <p class="mt-1.5 font-mono text-2xl font-black text-slate-900 tabular-nums dark:text-white">
              {{ response?.groups.length || 0 }}
              <span class="font-sans text-xs font-semibold text-slate-400">组</span>
            </p>
          </div>
          <span class="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400">
            <Icon name="grid" size="md" />
          </span>
        </div>
      </div>

      <div class="card relative overflow-hidden p-4 sm:p-5">
        <div class="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-emerald-500 to-teal-500"></div>
        <div class="flex items-center justify-between">
          <div>
            <p class="text-xs font-medium text-slate-500 dark:text-dark-400">最低生效倍率</p>
            <p class="mt-1.5 font-mono text-2xl font-black text-emerald-600 tabular-nums dark:text-emerald-400">
              ×{{ lowestRate }}
            </p>
          </div>
          <span class="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400">
            <Icon name="trendingUp" size="md" />
          </span>
        </div>
      </div>

      <div class="card relative overflow-hidden p-4 sm:p-5">
        <div class="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-amber-500 to-orange-500"></div>
        <div class="flex items-center justify-between">
          <div>
            <p class="text-xs font-medium text-slate-500 dark:text-dark-400">覆盖协议与厂商</p>
            <p class="mt-1.5 font-mono text-2xl font-black text-slate-900 tabular-nums dark:text-white">
              {{ platforms.length }}
              <span class="font-sans text-xs font-semibold text-slate-400">类</span>
            </p>
          </div>
          <span class="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400">
            <Icon name="globe" size="md" />
          </span>
        </div>
      </div>
    </section>

    <!-- 2. Admin Configured Global Pricing Notice (Markdown) -->
    <div
      v-if="descriptionHtml"
      class="plaza-description rounded-2xl border border-[#dce6fb] bg-white px-5 py-4 text-sm shadow-sm dark:border-dark-700/70 dark:bg-dark-900/70"
      v-html="descriptionHtml"
    ></div>

    <!-- 3. Anonymous Visitor Conversion Strip -->
    <div
      v-if="!isAuthenticated && !loading"
      class="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#dce6fb] bg-[#f4f7ff] px-5 py-3.5 text-xs text-slate-700 dark:border-indigo-500/25 dark:bg-indigo-950/25 dark:text-slate-300"
    >
      <div class="flex items-center gap-2">
        <Icon name="infoCircle" size="sm" class="shrink-0 text-[#2563eb] dark:text-indigo-400" />
        <span>{{ t('modelPlaza.anonymousHint') }}</span>
      </div>
      <router-link
        to="/login"
        class="inline-flex items-center gap-1 rounded-xl bg-gradient-to-r from-[#2563eb] to-[#4f46e5] px-3.5 py-1.5 text-xs font-bold text-white shadow-xs transition hover:brightness-105"
      >
        <span>登录查看专属倍率</span>
        <Icon name="arrowRight" size="xs" />
      </router-link>
    </div>

    <!-- 4. Loading / Error States -->
    <div v-if="loading" class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <div v-for="i in 6" :key="i" class="h-44 animate-pulse rounded-2xl bg-white/80 dark:bg-dark-800/60"></div>
    </div>

    <div
      v-else-if="error"
      class="rounded-2xl border border-red-200 bg-red-50 px-5 py-10 text-center text-sm text-red-600 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300"
    >
      {{ t('modelPlaza.loadFailed') }}
    </div>

    <!-- 5. Main Interactive Plaza Body -->
    <template v-else>
      <!-- Filter Bar + View Switcher -->
      <div class="space-y-3">
        <div class="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div class="text-xs font-semibold text-slate-500 dark:text-dark-400">
            共筛选出
            <strong class="font-mono text-slate-900 dark:text-white">{{ flattenedModels.length }}</strong>
            条模型计费条目（涵盖 {{ filteredGroups.length }} 个分组）
          </div>
          <div class="inline-flex self-start rounded-xl border border-[#dce6fb] bg-white p-1 shadow-xs dark:border-dark-700 dark:bg-dark-900 sm:self-auto">
            <button
              type="button"
              class="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition"
              :class="viewMode === 'cards' ? 'bg-gradient-to-r from-[#2563eb] to-[#4f46e5] text-white shadow-xs' : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'"
              @click="viewMode = 'cards'"
            >
              <Icon name="grid" size="xs" />
              <span>卡片速览</span>
            </button>
            <button
              type="button"
              class="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition"
              :class="viewMode === 'groups' ? 'bg-gradient-to-r from-[#2563eb] to-[#4f46e5] text-white shadow-xs' : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'"
              @click="viewMode = 'groups'"
            >
              <Icon name="chart" size="xs" />
              <span>分组完整价目表</span>
            </button>
          </div>
        </div>

        <PlazaFilterBar
          :platforms="platforms"
          :groups="groupOptions"
          :rates="rates"
          :platform="selectedPlatform"
          :group-id="selectedGroupId"
          :rate="selectedRate"
          :search="searchQuery"
          @update:platform="selectedPlatform = $event"
          @update:group-id="selectedGroupId = $event"
          @update:rate="selectedRate = $event"
          @update:search="searchQuery = $event"
        />
      </div>

      <!-- Mode A: Commercial Model Cards Grid -->
      <div v-if="filteredGroups.length > 0 && viewMode === 'cards'" class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <article
          v-for="entry in flattenedModels"
          :key="`${entry.group.id}-${entry.model.name}`"
          class="card group flex flex-col justify-between p-5"
        >
          <div>
            <!-- Top Row: Icon + Name + Copy -->
            <div class="flex items-start justify-between gap-2.5">
              <div class="flex min-w-0 items-center gap-3">
                <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#e4ecfb] bg-[#f7faff] dark:border-dark-700 dark:bg-dark-800">
                  <ModelIcon :model="entry.model.name" size="22px" />
                </div>
                <div class="min-w-0">
                  <h3
                    class="truncate font-mono text-sm font-bold text-slate-900 dark:text-white"
                    :title="entry.model.name"
                  >
                    {{ entry.model.name }}
                  </h3>
                  <div class="mt-0.5 flex flex-wrap items-center gap-1.5 text-[11px]">
                    <span class="rounded-md bg-blue-50 px-1.5 py-0.5 font-semibold text-[#2563eb] dark:bg-blue-500/15 dark:text-blue-300">
                      {{ entry.group.name }}
                    </span>
                    <span class="font-mono font-bold text-emerald-600 dark:text-emerald-400">
                      ×{{ effectiveRate(entry.group) }}
                    </span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                class="shrink-0 rounded-lg border border-slate-200 bg-white px-2 py-1 text-[11px] font-semibold text-slate-600 transition hover:border-blue-300 hover:bg-blue-50 hover:text-[#2563eb] dark:border-dark-700 dark:bg-dark-800 dark:text-slate-300"
                @click="copyModelName(entry.model.name)"
              >
                {{ copiedModel === entry.model.name ? '已复制 ✓' : '复制' }}
              </button>
            </div>

            <!-- Pricing Breakdown -->
            <div class="mt-4 grid grid-cols-2 gap-2.5 rounded-xl border border-slate-100 bg-[#f8fbff] p-3 dark:border-dark-700 dark:bg-dark-800/70">
              <div>
                <p class="text-[10.5px] font-medium text-slate-400 dark:text-dark-400">输入 / 百万 Token</p>
                <p class="mt-0.5 font-mono text-sm font-black text-slate-900 tabular-nums dark:text-white">
                  {{ formatPerMillion(entry.inputPerMillion) }}
                </p>
              </div>
              <div class="border-l border-slate-200/70 pl-2.5 dark:border-dark-700">
                <p class="text-[10.5px] font-medium text-slate-400 dark:text-dark-400">输出 / 百万 Token</p>
                <p class="mt-0.5 font-mono text-sm font-black text-[#2563eb] tabular-nums dark:text-indigo-300">
                  {{ formatPerMillion(entry.outputPerMillion) }}
                </p>
              </div>
            </div>
          </div>

          <!-- Footer Tags & Quick Link -->
          <div class="mt-4 flex items-center justify-between gap-2 border-t border-slate-100 pt-3 text-[11px] dark:border-dark-800">
            <div class="flex flex-wrap items-center gap-1.5">
              <span class="rounded-md bg-slate-100 px-2 py-0.5 font-medium text-slate-600 dark:bg-dark-800 dark:text-slate-300">
                {{ entry.model.platform || entry.group.platform }}
              </span>
              <span
                v-if="entry.hasCacheRead"
                class="rounded-md bg-emerald-50 px-2 py-0.5 font-semibold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300"
              >
                支持缓存折扣
              </span>
            </div>
            <router-link
              :to="isAuthenticated ? '/keys' : '/login'"
              class="shrink-0 font-bold text-[#2563eb] transition hover:underline dark:text-indigo-400"
            >
              接入调用 →
            </router-link>
          </div>
        </article>
      </div>

      <!-- Mode B: Detailed Group Pricing Tables -->
      <div v-else-if="filteredGroups.length > 0" class="space-y-5">
        <PlazaGroupSection v-for="g in filteredGroups" :key="g.id" :group="g" />
      </div>

      <!-- Empty State -->
      <div
        v-else
        class="card px-6 py-14 text-center"
      >
        <div class="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-[#2563eb] dark:bg-blue-500/15 dark:text-blue-400">
          <Icon name="cube" size="lg" />
        </div>
        <p class="mt-3 text-sm font-bold text-slate-900 dark:text-white">
          {{ searchActive ? t('modelPlaza.noSearchResult') : t('modelPlaza.empty') }}
        </p>
        <p class="mt-1 text-xs text-slate-500 dark:text-dark-400">
          {{
            searchActive
              ? '尝试更换关键词或清空平台/倍率筛选条件'
              : '管理员可在「渠道管理 → 渠道定价」中关联公开分组并配置模型后自动展示于此'
          }}
        </p>
        <div class="mt-4 flex justify-center gap-2.5">
          <button
            v-if="searchActive || selectedPlatform !== 'all' || selectedGroupId !== 'all' || selectedRate !== 'all'"
            type="button"
            class="btn btn-secondary btn-sm rounded-xl"
            @click="resetFilters"
          >
            重置全部筛选
          </button>
          <router-link
            v-if="authStore.isAdmin && !searchActive"
            to="/admin/channels/pricing"
            class="btn btn-primary btn-sm rounded-xl"
          >
            前往配置渠道与模型
          </router-link>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { marked } from 'marked'
import DOMPurify from 'dompurify'
import Icon from '@/components/icons/Icon.vue'
import ModelIcon from '@/components/common/ModelIcon.vue'
import PlazaFilterBar from './PlazaFilterBar.vue'
import PlazaGroupSection from './PlazaGroupSection.vue'
import type { ModelPlazaGroup, ModelPlazaResponse, PlazaModel } from '@/api/modelPlaza'
import { useAuthStore } from '@/stores/auth'

const props = defineProps<{
  response: ModelPlazaResponse | null
  loading: boolean
  error?: boolean
  embedded?: boolean
}>()

const { t } = useI18n()
const authStore = useAuthStore()
const isAuthenticated = computed(() => authStore.isAuthenticated)

const viewMode = ref<'cards' | 'groups'>('cards')
const selectedPlatform = ref<string>('all')
const selectedGroupId = ref<number | 'all'>('all')
const selectedRate = ref<number | 'all'>('all')
const searchQuery = ref('')
const copiedModel = ref('')

const searchActive = computed(() => searchQuery.value.trim() !== '')

const descriptionHtml = computed(() => {
  const md = props.response?.description?.trim()
  if (!md) return ''
  return DOMPurify.sanitize(marked.parse(md) as string)
})

function effectiveRate(g: ModelPlazaGroup): number {
  return g.user_rate_multiplier ?? g.rate_multiplier
}

const platforms = computed(() =>
  [...new Set((props.response?.groups ?? []).map((g) => g.platform).filter(Boolean))].sort()
)

const groupOptions = computed(() =>
  (props.response?.groups ?? []).map((g) => ({
    id: g.id,
    name: g.name,
    platform: g.platform,
    rate: effectiveRate(g)
  }))
)

const rates = computed(() =>
  [...new Set((props.response?.groups ?? []).map(effectiveRate))].sort((a, b) => a - b)
)

const totalUniqueModels = computed(() => {
  const set = new Set<string>()
  for (const g of props.response?.groups ?? []) {
    for (const m of g.models ?? []) {
      set.add(m.name)
    }
  }
  return set.size
})

const lowestRate = computed(() => {
  if (rates.value.length === 0) return 1
  return rates.value[0]
})

watch(rates, (list) => {
  if (selectedRate.value !== 'all' && !list.includes(selectedRate.value)) {
    selectedRate.value = 'all'
  }
})

const filteredGroups = computed(() => {
  let groups = props.response?.groups ?? []
  if (selectedPlatform.value !== 'all') {
    groups = groups.filter((g) => g.platform === selectedPlatform.value)
  }
  if (selectedGroupId.value !== 'all') {
    groups = groups.filter((g) => g.id === selectedGroupId.value)
  }
  if (selectedRate.value !== 'all') {
    groups = groups.filter((g) => effectiveRate(g) === selectedRate.value)
  }
  const q = searchQuery.value.trim().toLowerCase()
  if (q) {
    groups = groups
      .map((g) => ({ ...g, models: g.models.filter((m) => m.name.toLowerCase().includes(q)) }))
      .filter((g) => g.models.length > 0)
  }
  return [...groups].sort(
    (a, b) => effectiveRate(a) - effectiveRate(b) || a.name.localeCompare(b.name)
  )
})

function resolvePerMillionPrice(model: PlazaModel, field: 'input' | 'output'): number | null {
  const firstInterval = model.pricing?.intervals?.[0]
  if (firstInterval) {
    const val = field === 'input' ? firstInterval.input_price : firstInterval.output_price
    if (typeof val === 'number' && Number.isFinite(val)) return val * 1_000_000
  }
  const official = model.official_pricing
  if (official) {
    const val = field === 'input' ? official.input_price : official.output_price
    if (typeof val === 'number' && Number.isFinite(val)) return val * 1_000_000
  }
  return null
}

const flattenedModels = computed(() => {
  const list: Array<{
    group: ModelPlazaGroup
    model: PlazaModel
    inputPerMillion: number | null
    outputPerMillion: number | null
    hasCacheRead: boolean
  }> = []
  for (const group of filteredGroups.value) {
    for (const model of group.models) {
      const firstInterval = model.pricing?.intervals?.[0]
      const hasCacheRead = Boolean(
        (firstInterval && typeof firstInterval.cache_read_price === 'number' && firstInterval.cache_read_price > 0) ||
        (model.official_pricing && typeof model.official_pricing.cache_read_price === 'number' && model.official_pricing.cache_read_price > 0)
      )
      list.push({
        group,
        model,
        inputPerMillion: resolvePerMillionPrice(model, 'input'),
        outputPerMillion: resolvePerMillionPrice(model, 'output'),
        hasCacheRead,
      })
    }
  }
  return list
})

function formatPerMillion(val: number | null): string {
  if (val == null) return '按次/待配置'
  if (val === 0) return '免费'
  if (val < 0.01) return `${val.toFixed(4)} Credits`
  return `${Number(val.toFixed(2))} Credits`
}

function copyModelName(name: string) {
  if (typeof navigator !== 'undefined' && navigator.clipboard) {
    navigator.clipboard.writeText(name).catch(() => {})
  }
  copiedModel.value = name
  setTimeout(() => {
    if (copiedModel.value === name) copiedModel.value = ''
  }, 1800)
}

function resetFilters() {
  selectedPlatform.value = 'all'
  selectedGroupId.value = 'all'
  selectedRate.value = 'all'
  searchQuery.value = ''
}
</script>

<style scoped>
.plaza-description {
  line-height: 1.7;
  overflow-wrap: anywhere;
}

.plaza-description :deep(h1),
.plaza-description :deep(h2),
.plaza-description :deep(h3) {
  @apply mb-2 mt-3 font-semibold text-gray-900 first:mt-0 dark:text-white;
}

.plaza-description :deep(p) {
  @apply mb-2 text-gray-700 last:mb-0 dark:text-dark-200;
}

.plaza-description :deep(a) {
  @apply text-primary-600 underline underline-offset-4 hover:text-primary-700 dark:text-primary-300;
}

.plaza-description :deep(ul) {
  @apply mb-2 list-disc pl-5;
}

.plaza-description :deep(ol) {
  @apply mb-2 list-decimal pl-5;
}

.plaza-description :deep(li) {
  @apply mb-0.5 text-gray-700 dark:text-dark-200;
}

.plaza-description :deep(code) {
  @apply rounded bg-gray-100 px-1.5 py-0.5 font-mono text-xs dark:bg-dark-800;
}

.plaza-description :deep(blockquote) {
  @apply my-2 border-l-4 border-gray-300 pl-3 text-gray-600 dark:border-dark-600 dark:text-dark-300;
}
</style>
