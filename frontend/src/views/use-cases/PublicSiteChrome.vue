<template>
  <div class="public-chrome min-h-screen bg-white text-[#07111f] dark:bg-[#060b18] dark:text-slate-100">
    <!-- Dual-State Fixed Header (Exact Infistar Spec + 2x5 Industry Dropdown) -->
    <header
      class="fixed inset-x-0 top-0 z-40 flex justify-center transition-all duration-300 ease-out"
      :class="isScrolled ? 'px-4 pt-2' : 'px-0 pt-0'"
    >
      <div
        class="w-full transition-all duration-300 ease-out"
        :class="
          isScrolled
            ? 'h-14 max-w-[1240px] rounded-full border border-slate-200/70 bg-white/85 shadow-[0_12px_32px_-16px_rgba(15,23,42,0.35)] backdrop-blur-xl dark:border-slate-800/80 dark:bg-[#0a0e18]/85'
            : 'h-[72px] max-w-full rounded-none border-b border-slate-100 bg-white dark:border-slate-800/80 dark:bg-[#0a0e18]'
        "
      >
        <nav class="mx-auto flex h-full max-w-[1600px] items-center gap-6 px-6">
          <!-- Left Brand -->
          <router-link to="/home" class="flex shrink-0 items-center gap-2.5 focus:outline-none">
            <div class="chrome-brand-tile relative flex h-[38px] w-[38px] shrink-0 items-center justify-center overflow-hidden rounded-[11px] shadow-[0_8px_18px_-10px_rgba(79,70,229,0.7)]">
              <img
                v-if="siteLogo"
                :src="siteLogo"
                alt="Logo"
                class="relative z-10 h-[28px] w-[28px] rounded-[7px] bg-white/95 object-contain p-0.5"
              />
              <svg v-else viewBox="0 0 32 32" class="relative z-10 h-[30px] w-[30px]" fill="none">
                <circle cx="16" cy="16" r="6.5" fill="#ffffff" />
                <ellipse cx="16" cy="16" rx="13" ry="4.8" transform="rotate(-24 16 16)" stroke="#e0e7ff" stroke-width="2" />
              </svg>
            </div>
            <div class="flex flex-col">
              <span class="chrome-brand-word text-[19px] font-black leading-[19px] tracking-[0.02em]">
                {{ siteName }}
              </span>
              <span class="mt-1 hidden text-[9.5px] font-semibold uppercase leading-[9.5px] tracking-[0.24em] text-[#8b93a8] xl:block">
                STARRIVER
              </span>
            </div>
          </router-link>

          <!-- Center Navigation Links -->
          <div class="ml-4 hidden items-center gap-6 whitespace-nowrap text-[14px] font-medium leading-5 text-[#0a0a0a] lg:flex xl:ml-8 dark:text-slate-200">
            <router-link to="/home" class="transition-colors hover:text-[#4f46e5] dark:hover:text-indigo-400">
              首页
            </router-link>
            <router-link
              to="/chat"
              class="inline-flex items-center gap-1.5 font-bold text-[#4f46e5] transition-colors hover:text-[#10b981] dark:text-indigo-400"
            >
              <svg viewBox="0 0 24 24" class="h-4 w-4 shrink-0" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                <path d="M13 8H7" />
                <path d="M17 12H7" />
              </svg>
              <span>AI 对话</span>
            </router-link>
            <router-link
              to="/create"
              class="chrome-nav-plaque inline-flex min-h-[26px] items-center justify-center px-4 py-[3px] text-[13px] font-extrabold leading-[18px] tracking-[0.02em] text-white"
            >
              <span>AI 创作</span>
            </router-link>

            <!-- Industry Solutions 2x5 Dropdown -->
            <div
              class="relative"
              @mouseenter="openMenu"
              @mouseleave="scheduleCloseMenu"
            >
              <button
                type="button"
                class="inline-flex items-center gap-1 font-bold text-[#2563eb] transition-colors hover:text-[#4f46e5] dark:text-indigo-400"
                @click="menuOpen = !menuOpen"
              >
                <span>行业方案</span>
                <svg
                  viewBox="0 0 24 24"
                  class="h-3.5 w-3.5 transition-transform duration-200"
                  :class="{ 'rotate-180': menuOpen }"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                >
                  <path d="m6 9 6 6 6-6" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </button>

              <!-- 610px 2x5 Popover -->
              <div
                v-if="menuOpen"
                class="absolute left-1/2 top-full z-50 mt-3 w-[min(620px,calc(100vw-24px))] -translate-x-1/2 rounded-[18px] border border-slate-200/80 bg-white p-2.5 shadow-2xl ring-1 ring-slate-900/5 dark:border-slate-800 dark:bg-slate-900"
                @mouseenter="openMenu"
                @mouseleave="scheduleCloseMenu"
              >
                <div class="grid grid-cols-1 gap-1 sm:grid-cols-2">
                  <router-link
                    v-for="item in USE_CASES_LIST"
                    :key="item.slug"
                    :to="`/use-cases/${item.slug}`"
                    class="flex items-start gap-3 rounded-[12px] px-2.5 py-2 transition-colors hover:bg-[#f4f7ff] dark:hover:bg-slate-800"
                    @click="menuOpen = false"
                  >
                    <span class="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#eef2ff] text-[#2563eb] dark:bg-indigo-950 dark:text-indigo-300">
                      <Icon :name="(item.iconName as any)" size="sm" />
                    </span>
                    <span class="min-w-0 whitespace-normal">
                      <span class="block text-[13.5px] font-bold text-[#07111f] dark:text-white">{{ item.label }}</span>
                      <span class="mt-0.5 block text-[11.5px] leading-[1.45] text-[#64748b] dark:text-slate-400">
                        {{ item.navDesc }}
                      </span>
                    </span>
                  </router-link>
                </div>
                <div class="-mx-1 my-1.5 h-px bg-slate-100 dark:bg-slate-800"></div>
                <router-link
                  to="/use-cases"
                  class="flex items-center gap-3 rounded-[12px] px-2.5 py-2 transition-colors hover:bg-[#f4f7ff] dark:hover:bg-slate-800"
                  @click="menuOpen = false"
                >
                  <span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#2563eb] text-white">
                    <Icon name="grid" size="sm" />
                  </span>
                  <span class="min-w-0 whitespace-normal">
                    <span class="block text-[13.5px] font-bold text-[#07111f] dark:text-white">全部行业方案</span>
                    <span class="block text-[11.5px] text-[#64748b] dark:text-slate-400">
                      覆盖编程、科研、创作、出海、客服与漫剧的全栈方案
                    </span>
                  </span>
                </router-link>
              </div>
            </div>

            <router-link
              to="/home#models"
              class="inline-flex items-center gap-1.5 font-extrabold text-[#f97316] transition-colors hover:text-[#e11d48]"
            >
              <span>模型覆盖</span>
              <span class="inline-flex h-4 min-w-[26px] items-center justify-center rounded-full bg-[#ef4444] px-1.5 text-[9.5px] font-black leading-none text-white">
                热门
              </span>
            </router-link>
            <router-link
              to="/home#pricing"
              class="font-bold text-[#2563eb] transition-colors hover:text-[#4f46e5] dark:text-indigo-400"
            >
              订阅套餐
            </router-link>
            <router-link
              to="/partner"
              class="inline-flex items-center gap-1.5 font-extrabold text-[#d97706] transition-colors hover:text-[#ea580c] dark:text-amber-400"
            >
              <span>招商加盟</span>
              <span class="inline-flex h-4 min-w-[26px] items-center justify-center rounded-full bg-gradient-to-r from-[#f59e0b] to-[#ea580c] px-1.5 text-[9.5px] font-bold leading-none text-white">
                代理
              </span>
            </router-link>
            <router-link
              to="/download"
              class="inline-flex items-center gap-1.5 font-bold text-[#0f172a] transition-colors hover:text-[#2563eb] dark:text-slate-200 dark:hover:text-indigo-400"
            >
              <Icon name="download" size="xs" class="text-[#2563eb] dark:text-indigo-400" />
              <span>客户端下载</span>
              <span class="inline-flex h-4 items-center justify-center rounded-full bg-indigo-100 px-1.5 text-[9px] font-extrabold leading-none text-[#4f46e5] dark:bg-indigo-950 dark:text-indigo-300">
                新
              </span>
            </router-link>
            <a
              v-if="docUrl"
              :href="docUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="transition-colors hover:text-[#4f46e5] dark:hover:text-indigo-400"
            >
              {{ t('home.docs') }}
            </a>
            <router-link
              v-else
              to="/docs"
              class="transition-colors hover:text-[#4f46e5] dark:hover:text-indigo-400"
            >
              接入文档
            </router-link>
          </div>

          <!-- Right Controls -->
          <div class="chrome-nav-right ml-auto flex shrink-0 items-center gap-2.5">
            <button
              type="button"
              class="flex h-8 w-8 items-center justify-center rounded-full bg-[#f5f5f5]/80 text-[#0a0a0a] transition-colors hover:bg-slate-200/80 dark:bg-slate-800 dark:text-slate-300"
              @click="toggleTheme"
            >
              <Icon v-if="isDark" name="sun" size="sm" />
              <Icon v-else name="moon" size="sm" />
            </button>
            <template v-if="isAuthenticated">
              <router-link
                :to="dashboardPath"
                class="inline-flex h-8 items-center gap-1.5 rounded-full bg-[#4f39f6] px-3.5 text-xs font-semibold text-white"
              >
                <span>{{ t('home.dashboard') }}</span>
              </router-link>
            </template>
            <template v-else>
              <div class="flex items-center gap-2">
                <button
                  type="button"
                  class="inline-flex h-8 items-center justify-center rounded-full bg-[#f5f5f5]/80 px-3.5 text-xs font-semibold text-[#0a0a0a] hover:bg-slate-200/80 dark:bg-slate-800 dark:text-slate-200"
                  @click="openAuthModal('login')"
                >
                  {{ t('home.login') }}
                </button>
                <button
                  type="button"
                  class="inline-flex h-8 items-center justify-center rounded-full bg-[#4f39f6] px-3.5 text-xs font-semibold text-white hover:bg-[#4330d8]"
                  @click="openAuthModal('register')"
                >
                  {{ t('auth.signUp') }}
                </button>
              </div>
            </template>
          </div>
        </nav>
      </div>
    </header>

    <!-- Page Body -->
    <slot />

    <!-- Shared Footer -->
    <footer class="border-t border-[#e8eef8] bg-white py-[54px] dark:border-slate-800 dark:bg-[#060b18]">
      <div class="mx-auto w-[min(1240px,100%-32px)] space-y-7 md:w-[min(1240px,100%-64px)]">
        <div class="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div class="space-y-2.5">
            <div class="flex items-center gap-2.5">
              <div class="chrome-brand-tile relative flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-[8px] shadow-sm">
                <img v-if="siteLogo" :src="siteLogo" alt="Logo" class="relative z-10 h-5 w-5 rounded-[4px] bg-white/95 object-contain p-0.5" />
                <svg v-else viewBox="0 0 32 32" class="relative z-10 h-5 w-5" fill="none">
                  <circle cx="16" cy="16" r="6.5" fill="#ffffff" />
                  <ellipse cx="16" cy="16" rx="13" ry="4.8" transform="rotate(-24 16 16)" stroke="#e0e7ff" stroke-width="2" />
                </svg>
              </div>
              <span class="text-[18px] font-extrabold text-[#07111f] dark:text-white">{{ siteName }}</span>
            </div>
            <p class="max-w-md text-[14px] font-medium leading-[1.75] text-[#506176] dark:text-slate-400">
              让主流 AI 模型以更透明、可解释、低成本的方式服务个人与企业。
            </p>
          </div>

          <div class="flex flex-wrap items-center gap-2.5">
            <router-link
              :to="isAuthenticated ? dashboardPath : '/register'"
              class="inline-flex items-center gap-1.5 rounded-full border border-[#dce6fb] bg-[#f6f8ff] px-4 py-2 text-[13px] font-semibold text-[#1d4ed8] hover:bg-[#e8f0ff] dark:border-slate-700 dark:bg-slate-800 dark:text-indigo-300"
            >
              <span>{{ isAuthenticated ? '进入控制台' : '免费试用' }}</span>
            </router-link>
            <router-link
              to="/use-cases"
              class="inline-flex items-center gap-1.5 rounded-full border border-[#dce6fb] bg-[#f6f8ff] px-4 py-2 text-[13px] font-semibold text-[#1d4ed8] hover:bg-[#e8f0ff] dark:border-slate-700 dark:bg-slate-800 dark:text-indigo-300"
            >
              <span>全部行业方案</span>
            </router-link>
          </div>
        </div>

        <nav aria-label="行业方案" class="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[#eef2f8] pt-5 text-[12px] dark:border-slate-800/80">
          <router-link to="/use-cases" class="font-bold text-[#07111f] hover:text-[#2563eb] dark:text-white">行业方案</router-link>
          <router-link
            v-for="item in USE_CASES_LIST"
            :key="item.slug"
            :to="`/use-cases/${item.slug}`"
            class="text-[#506176] transition-colors hover:text-[#2563eb] dark:text-slate-400 dark:hover:text-indigo-400"
          >
            {{ item.label }}
          </router-link>
        </nav>

        <div class="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 border-t border-[#eef2f8] pt-5 text-[12px] text-[#64748b] dark:border-slate-800/80 dark:text-slate-500">
          <span>&copy; {{ currentYear }} 运营主体：星河基座（浙江）人工智能应用软件有限公司</span>
          <router-link to="/legal/terms" class="transition-colors hover:text-[#2563eb]">服务条款</router-link>
          <router-link to="/legal/usage-policy" class="transition-colors hover:text-[#2563eb]">使用政策</router-link>
          <router-link to="/legal/supported-regions" class="transition-colors hover:text-[#2563eb]">支持的国家和地区</router-link>
          <router-link to="/legal/service-terms" class="transition-colors hover:text-[#2563eb]">服务特定条款</router-link>
          <router-link to="/legal/privacy" class="transition-colors hover:text-[#2563eb]">隐私政策</router-link>
        </div>
      </div>
    </footer>

    <AuthModal v-model:open="authModalOpen" :mode="authModalMode" />
    <CommercialSupportDock />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { useAuthStore, useAppStore } from '@/stores'
import Icon from '@/components/icons/Icon.vue'
import AuthModal from '@/components/auth/AuthModal.vue'
import CommercialSupportDock from '@/components/common/CommercialSupportDock.vue'
import { sanitizeUrl } from '@/utils/url'
import { USE_CASES_LIST } from './useCasesData'

const { t } = useI18n()
const authStore = useAuthStore()
const appStore = useAppStore()

const siteName = computed(() => appStore.cachedPublicSettings?.site_name || appStore.siteName || 'Sub2API')
const siteLogo = computed(() =>
  sanitizeUrl(appStore.cachedPublicSettings?.site_logo || appStore.siteLogo || '', {
    allowRelative: true,
    allowDataUrl: true
  })
)
const docUrl = computed(() => sanitizeUrl(appStore.cachedPublicSettings?.doc_url || appStore.docUrl || ''))
const isAuthenticated = computed(() => authStore.isAuthenticated)
const isAdmin = computed(() => authStore.isAdmin)
const dashboardPath = computed(() => (isAdmin.value ? '/admin/dashboard' : '/dashboard'))
const currentYear = computed(() => new Date().getFullYear())

const isDark = ref(document.documentElement.classList.contains('dark'))
const isScrolled = ref(false)
const menuOpen = ref(false)
const authModalOpen = ref(false)
const authModalMode = ref<'login' | 'register'>('login')
let closeTimer: ReturnType<typeof setTimeout> | null = null

function openAuthModal(mode: 'login' | 'register') {
  authModalMode.value = mode
  authModalOpen.value = true
}

function openMenu() {
  if (closeTimer) {
    clearTimeout(closeTimer)
    closeTimer = null
  }
  menuOpen.value = true
}

function scheduleCloseMenu() {
  closeTimer = setTimeout(() => {
    menuOpen.value = false
  }, 150)
}

function handleScroll() {
  isScrolled.value = window.scrollY > 16
}

function toggleTheme() {
  isDark.value = !isDark.value
  document.documentElement.classList.toggle('dark', isDark.value)
  localStorage.setItem('theme', isDark.value ? 'dark' : 'light')
}

onMounted(() => {
  handleScroll()
  window.addEventListener('scroll', handleScroll, { passive: true })
  if (!appStore.publicSettingsLoaded) {
    appStore.fetchPublicSettings()
  }
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
  if (closeTimer) clearTimeout(closeTimer)
})
</script>

<style scoped>
.public-chrome {
  font-family: 'Inter', 'HarmonyOS Sans SC', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
}

.chrome-brand-tile {
  background: linear-gradient(135deg, #2563eb, #6366f1 60%, #8b5cf6);
}

.chrome-brand-word {
  background: linear-gradient(92deg, #2563eb, #6366f1);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.dark .chrome-brand-word {
  background: linear-gradient(92deg, #60a5fa, #a5b4fc);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.chrome-nav-plaque {
  position: relative;
  overflow: hidden;
  clip-path: polygon(9px 0, 100% 0, calc(100% - 9px) 100%, 0 100%);
  background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 58%, #2563eb 100%);
  border: 1px solid rgba(165, 180, 252, 0.52);
  filter: drop-shadow(0 3px 6px rgba(79, 70, 229, 0.24));
}

.chrome-nav-right :deep(button) {
  height: 32px;
  border-radius: 9999px;
}
</style>
