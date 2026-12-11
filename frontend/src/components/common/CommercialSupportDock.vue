<template>
  <!-- Floating Chinese Commercial Support & Conversion Dock -->
  <div class="fixed bottom-6 right-5 z-40 flex flex-col items-end gap-2.5">
    <!-- Quick Dock Pill Stack -->
    <div class="flex flex-col overflow-hidden rounded-2xl border border-[#dce6fb] bg-white/95 shadow-[0_18px_42px_-16px_rgba(37,99,235,0.32)] backdrop-blur-xl dark:border-slate-700 dark:bg-slate-900/95">
      <!-- Pre-sales / Invoice / WeChat Support -->
      <button
        type="button"
        class="group flex flex-col items-center justify-center gap-1 px-3 py-3 text-[#1e293b] transition-colors hover:bg-[#f2f6ff] hover:text-[#2563eb] dark:text-slate-200 dark:hover:bg-slate-800"
        title="售前咨询与对公开票"
        @click="contactOpen = true"
      >
        <span class="relative flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#2563eb] to-[#4f46e5] text-white shadow-sm">
          <Icon name="chat" size="sm" />
          <span class="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-emerald-400 dark:border-slate-900" />
        </span>
        <span class="text-[10.5px] font-extrabold leading-none">商务咨询</span>
      </button>

      <div class="mx-2.5 h-px bg-slate-100 dark:bg-slate-800" />

      <!-- Subscription Promo Shortcut -->
      <router-link
        to="/home#pricing"
        class="flex flex-col items-center justify-center gap-1 px-3 py-2.5 text-[#ea580c] transition-colors hover:bg-orange-50/80 dark:text-amber-400 dark:hover:bg-slate-800"
        title="查看包月特惠"
      >
        <span class="flex h-7 w-7 items-center justify-center rounded-xl bg-gradient-to-br from-rose-500 to-orange-500 text-[10px] font-black text-white shadow-sm">
          6折
        </span>
        <span class="text-[10.5px] font-extrabold leading-none">包月特惠</span>
      </router-link>

      <template v-if="showBackTop">
        <div class="mx-2.5 h-px bg-slate-100 dark:bg-slate-800" />
        <button
          type="button"
          class="flex flex-col items-center justify-center gap-0.5 px-3 py-2.5 text-slate-500 transition-colors hover:bg-slate-50 hover:text-[#2563eb] dark:text-slate-400 dark:hover:bg-slate-800"
          title="返回顶部"
          @click="scrollToTop"
        >
          <Icon name="chevronUp" size="sm" />
          <span class="text-[10px] font-bold leading-none">顶部</span>
        </button>
      </template>
    </div>
  </div>

  <!-- Commercial Consultation & Enterprise Invoice Modal -->
  <Teleport to="body">
    <div
      v-if="contactOpen"
      class="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/45 p-4 backdrop-blur-sm"
      @click.self="contactOpen = false"
    >
      <div class="w-full max-w-[440px] overflow-hidden rounded-[24px] border border-[#dce6fb] bg-white shadow-2xl dark:border-slate-700 dark:bg-slate-900">
        <!-- Header -->
        <div class="bg-gradient-to-r from-[#2563eb] via-[#4f46e5] to-[#6366f1] px-6 py-5 text-white">
          <div class="flex items-start justify-between gap-3">
            <div>
              <span class="inline-flex rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-bold backdrop-blur-sm">
                7×24h 专属服务
              </span>
              <h3 class="mt-2 text-[19px] font-black">星河基座 · 商务与售前顾问</h3>
              <p class="mt-1 text-[12.5px] text-blue-100">
                企业采购对公转账、增值税专票、高并发定制与白标代理洽谈
              </p>
            </div>
            <button
              type="button"
              class="flex h-7 w-7 items-center justify-center rounded-full bg-white/15 text-sm font-bold text-white hover:bg-white/25"
              @click="contactOpen = false"
            >
              ×
            </button>
          </div>
        </div>

        <!-- Body -->
        <div class="space-y-4 p-6">
          <div class="grid grid-cols-2 gap-2.5 text-[12px] font-bold text-[#334155] dark:text-slate-200">
            <div class="flex items-center gap-2 rounded-xl border border-slate-100 bg-[#f8faff] px-3 py-2.5 dark:border-slate-800 dark:bg-slate-800/60">
              <span class="text-emerald-500">✓</span>
              <span>增值税电子专票/普票</span>
            </div>
            <div class="flex items-center gap-2 rounded-xl border border-slate-100 bg-[#f8faff] px-3 py-2.5 dark:border-slate-800 dark:bg-slate-800/60">
              <span class="text-emerald-500">✓</span>
              <span>企业对公转账与合同</span>
            </div>
            <div class="flex items-center gap-2 rounded-xl border border-slate-100 bg-[#f8faff] px-3 py-2.5 dark:border-slate-800 dark:bg-slate-800/60">
              <span class="text-emerald-500">✓</span>
              <span>团购季卡 / 年卡折上折</span>
            </div>
            <div class="flex items-center gap-2 rounded-xl border border-slate-100 bg-[#f8faff] px-3 py-2.5 dark:border-slate-800 dark:bg-slate-800/60">
              <span class="text-emerald-500">✓</span>
              <span>独立域名白标代理</span>
            </div>
          </div>

          <div class="rounded-2xl border border-[#dce6fb] bg-[#f5f8ff] p-4 dark:border-slate-700 dark:bg-slate-800/70">
            <div class="text-[11.5px] font-bold text-slate-500 dark:text-slate-400">官方商务联系方式</div>
            <div class="mt-1.5 flex items-center justify-between gap-2">
              <span class="truncate font-mono text-[14px] font-extrabold text-[#07111f] dark:text-white">
                {{ displayContact }}
              </span>
              <button
                type="button"
                class="shrink-0 rounded-lg bg-[#2563eb] px-3 py-1 text-[12px] font-bold text-white hover:bg-[#1d4ed8]"
                @click="copyContact"
              >
                {{ copied ? '已复制' : '复制' }}
              </button>
            </div>
            <p class="mt-2 text-[11.5px] text-slate-500 dark:text-slate-400">
              运营主体：星河基座（浙江）人工智能应用软件有限公司
            </p>
          </div>

          <div class="flex gap-2.5">
            <router-link
              to="/partner"
              class="flex-1 rounded-xl border border-[#c7d7fe] bg-white py-2.5 text-center text-[13px] font-extrabold text-[#2563eb] hover:bg-[#f4f7ff] dark:border-slate-700 dark:bg-slate-800 dark:text-indigo-300"
              @click="contactOpen = false"
            >
              了解招商代理
            </router-link>
            <router-link
              to="/home#pricing"
              class="flex-1 rounded-xl bg-gradient-to-r from-[#2563eb] to-[#4f46e5] py-2.5 text-center text-[13px] font-extrabold text-white shadow hover:opacity-95"
              @click="contactOpen = false"
            >
              查看订阅套餐
            </router-link>
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useAppStore } from '@/stores'
import Icon from '@/components/icons/Icon.vue'

const appStore = useAppStore()
const contactOpen = ref(false)
const showBackTop = ref(false)
const copied = ref(false)

const displayContact = computed(
  () => appStore.cachedPublicSettings?.contact_info?.trim() || '商务微信 / 企业邮箱：bd@starriver.ai'
)

function onScroll() {
  showBackTop.value = window.scrollY > 360
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

async function copyContact() {
  try {
    await navigator.clipboard.writeText(displayContact.value)
    copied.value = true
    setTimeout(() => {
      copied.value = false
    }, 1800)
  } catch {
    // ignore
  }
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
})
</script>
