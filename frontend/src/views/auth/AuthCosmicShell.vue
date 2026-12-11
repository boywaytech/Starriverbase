<template>
  <div class="auth-cosmic-shell relative flex min-h-screen w-full flex-col bg-white text-[#07111f] lg:grid lg:grid-cols-12 dark:bg-[#060b18] dark:text-slate-100">
    <!-- Left Cosmic Brand Showcase (Matches Homepage HeroFilmStage & Use-Cases Cosmic Palette) -->
    <aside class="auth-cosmic-panel relative hidden overflow-hidden text-white lg:col-span-6 lg:flex lg:flex-col lg:justify-between lg:p-10 xl:col-span-7 xl:p-14">
      <!-- Cosmic Grid & Nebula Orbs -->
      <div class="pointer-events-none absolute inset-0">
        <div class="absolute inset-0 bg-[linear-gradient(rgba(129,140,248,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(129,140,248,0.06)_1px,transparent_1px)] bg-[size:56px_56px]"></div>
        <div class="absolute -left-24 -top-24 h-96 w-96 rounded-full bg-[#4f46e5]/30 blur-[110px]"></div>
        <div class="absolute -bottom-32 right-0 h-[28rem] w-[28rem] rounded-full bg-[#06b6d4]/20 blur-[120px]"></div>
        <div class="absolute left-1/2 top-1/3 h-72 w-72 -translate-x-1/2 rounded-full bg-[#7c3aed]/20 blur-[110px]"></div>
      </div>

      <!-- Top Brand Bar -->
      <div class="relative z-10 flex items-center justify-between gap-4">
        <router-link to="/home" class="group inline-flex items-center gap-3 focus:outline-none">
          <div class="auth-brand-tile relative flex h-[40px] w-[40px] shrink-0 items-center justify-center overflow-hidden rounded-[12px] shadow-[0_10px_24px_-10px_rgba(79,70,229,0.8)] transition-transform duration-200 group-hover:scale-105">
            <img
              v-if="siteLogo"
              :src="siteLogo"
              alt="Logo"
              class="relative z-10 h-[30px] w-[30px] rounded-[7px] bg-white/95 object-contain p-0.5"
            />
            <svg v-else viewBox="0 0 32 32" class="relative z-10 h-[30px] w-[30px]" fill="none">
              <circle cx="16" cy="16" r="6.5" fill="#ffffff" />
              <ellipse cx="16" cy="16" rx="13" ry="4.8" transform="rotate(-24 16 16)" stroke="#e0e7ff" stroke-width="2" />
            </svg>
          </div>
          <div class="flex flex-col">
            <span class="text-[20px] font-black leading-[20px] tracking-[0.02em] text-white">{{ siteName }}</span>
            <span class="mt-1 text-[10px] font-semibold uppercase leading-none tracking-[0.26em] text-indigo-200/75">
              INFISTAR
            </span>
          </div>
        </router-link>

        <div class="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.07] px-3.5 py-1.5 text-[12px] font-semibold text-indigo-100 backdrop-blur-md">
          <span class="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]"></span>
          <span>211+ 官方纯血模型 · 在线服务中</span>
        </div>
      </div>

      <!-- Centerpiece Value Prop + Model Matrix Pills + Live Gateway Card -->
      <div class="relative z-10 my-auto space-y-7 py-8">
        <div class="space-y-4">
          <div class="inline-flex items-center gap-2 rounded-full border border-indigo-400/25 bg-indigo-500/15 px-3.5 py-1 text-[12px] font-bold text-indigo-200">
            <Icon name="sparkles" size="xs" />
            <span>{{ badgeText }}</span>
          </div>
          <h1 class="max-w-2xl text-3xl font-black leading-[1.15] tracking-tight text-white xl:text-[2.75rem]">
            一个 API Key，<br />
            <span class="bg-gradient-to-r from-[#60a5fa] via-[#c084fc] to-[#22d3ee] bg-clip-text text-transparent">
              调用全平台主流大模型
            </span>
          </h1>
          <p class="max-w-xl text-[15px] leading-[1.7] text-slate-300">
            {{ subtitleText }}
          </p>
        </div>

        <!-- Real Brand Model Pills (White rounded-square icons matching HeroFilmStage) -->
        <div class="flex flex-wrap items-center gap-2.5">
          <div
            v-for="brand in brandPills"
            :key="brand.name"
            class="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.06] py-1.5 pl-2 pr-3 text-[12.5px] font-bold text-white/95 backdrop-blur-md"
          >
            <span class="flex h-6 w-6 items-center justify-center rounded-md bg-white p-0.5 shadow-xs">
              <ModelIcon :model="brand.iconModel" size="15px" />
            </span>
            <span>{{ brand.name }}</span>
          </div>
        </div>

        <!-- Unified Gateway Live Preview Card -->
        <div class="max-w-xl rounded-[20px] border border-white/12 bg-[#070e24]/80 p-5 shadow-2xl backdrop-blur-xl">
          <div class="mb-3.5 flex items-center justify-between border-b border-white/10 pb-3">
            <div class="flex items-center gap-2">
              <span class="h-2.5 w-2.5 rounded-full bg-rose-400/80"></span>
              <span class="h-2.5 w-2.5 rounded-full bg-amber-300/80"></span>
              <span class="h-2.5 w-2.5 rounded-full bg-emerald-400/80"></span>
              <span class="ml-2 font-mono text-[12px] font-semibold text-indigo-200">
                main.py · 统一多协议网关
              </span>
            </div>
            <span class="rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[11px] font-bold text-emerald-300">
              200 OK · 0.7s
            </span>
          </div>

          <div class="space-y-2 font-mono text-[12px]">
            <div class="flex items-center justify-between gap-3 rounded-xl bg-white/[0.04] px-3.5 py-2">
              <span class="shrink-0 text-indigo-300">BASE_URL</span>
              <span class="truncate text-cyan-200">{{ displayGatewayUrl }}</span>
            </div>
            <div class="flex items-center justify-between gap-3 rounded-xl bg-white/[0.04] px-3.5 py-2">
              <span class="shrink-0 text-indigo-300">PROTOCOLS</span>
              <span class="truncate text-slate-200">OpenAI · Anthropic · Gemini 原生兼容</span>
            </div>
            <div class="flex items-center justify-between gap-3 rounded-xl bg-white/[0.04] px-3.5 py-2">
              <span class="shrink-0 text-indigo-300">ROUTING</span>
              <span class="truncate text-emerald-300">多源号池自动换线 · Prompt Cache 透传</span>
            </div>
          </div>
        </div>

        <!-- 3 Commercial KPIs -->
        <div class="grid max-w-xl grid-cols-3 gap-3.5">
          <div class="rounded-2xl border border-white/10 bg-white/[0.05] p-4 backdrop-blur-md">
            <div class="text-[22px] font-black tracking-tight text-white">211+</div>
            <div class="mt-0.5 text-[12px] font-medium text-slate-300">在售纯血模型</div>
          </div>
          <div class="rounded-2xl border border-white/10 bg-white/[0.05] p-4 backdrop-blur-md">
            <div class="text-[22px] font-black tracking-tight text-cyan-300">0.1 折起</div>
            <div class="mt-0.5 text-[12px] font-medium text-slate-300">官方价封顶 · 省 99%</div>
          </div>
          <div class="rounded-2xl border border-white/10 bg-white/[0.05] p-4 backdrop-blur-md">
            <div class="text-[22px] font-black tracking-tight text-emerald-300">失败全退</div>
            <div class="mt-0.5 text-[12px] font-medium text-slate-300">余额永不过期</div>
          </div>
        </div>
      </div>

      <!-- Bottom Strip -->
      <div class="relative z-10 flex items-center justify-between border-t border-white/10 pt-5 text-[12px] text-slate-400">
        <span>&copy; {{ currentYear }} 运营主体：星河基座（浙江）人工智能应用软件有限公司</span>
      </div>
    </aside>

    <!-- Right Homepage-Matched Light-Blue Grid Auth Canvas -->
    <main class="auth-grid-bg relative flex flex-1 flex-col justify-between overflow-y-auto px-5 py-6 sm:px-10 lg:col-span-6 lg:px-12 xl:col-span-5 xl:px-14">
      <!-- Top Utility Bar -->
      <header class="relative z-10 flex items-center justify-between gap-3">
        <router-link
          to="/home"
          class="inline-flex h-8 items-center gap-1.5 rounded-full border border-[#dce6fb] bg-white/90 px-3.5 text-[12.5px] font-semibold text-[#334155] shadow-xs transition-colors hover:border-[#2563eb]/40 hover:text-[#2563eb] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-indigo-400"
        >
          <Icon name="arrowLeft" size="xs" />
          <span>返回首页</span>
        </router-link>

        <button
          type="button"
          class="inline-flex h-8 items-center gap-1.5 rounded-full border border-[#dce6fb] bg-white/90 px-3.5 text-[12px] font-semibold text-[#334155] shadow-xs transition-colors hover:border-[#2563eb]/40 hover:text-[#2563eb] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
          @click="$emit('toggle-language')"
        >
          <span>{{ currentLocale === 'zh' ? '中文' : 'EN' }}</span>
          <span class="text-slate-300 dark:text-slate-600">/</span>
          <span class="text-[#2563eb] dark:text-indigo-400">{{ currentLocale === 'zh' ? 'EN' : '中文' }}</span>
        </button>
      </header>

      <!-- Centered Elevated White Auth Card -->
      <div class="relative z-10 mx-auto my-auto w-full max-w-[440px] py-6">
        <!-- Mobile Brand Banner -->
        <div class="auth-cosmic-panel mb-5 flex items-center gap-3 rounded-2xl p-4 text-white shadow-lg lg:hidden">
          <div class="auth-brand-tile flex h-10 w-10 shrink-0 items-center justify-center rounded-[11px]">
            <img v-if="siteLogo" :src="siteLogo" alt="Logo" class="h-7 w-7 rounded bg-white/95 object-contain p-0.5" />
            <svg v-else viewBox="0 0 32 32" class="h-7 w-7" fill="none">
              <circle cx="16" cy="16" r="6.5" fill="#ffffff" />
              <ellipse cx="16" cy="16" rx="13" ry="4.8" transform="rotate(-24 16 16)" stroke="#e0e7ff" stroke-width="2" />
            </svg>
          </div>
          <div class="min-w-0">
            <div class="truncate text-[16px] font-black">{{ siteName }}</div>
            <div class="truncate text-[12px] text-indigo-200/85">一个 API Key，调用全平台主流大模型</div>
          </div>
        </div>

        <div class="rounded-[28px] border border-[#dce6fb] bg-white/95 p-7 shadow-[22px_28px_70px_-42px_rgba(37,99,235,0.45)] backdrop-blur-md sm:p-8 dark:border-slate-800 dark:bg-slate-900/95">
          <!-- Unified Login / Register Commercial Tab Bar -->
          <div
            v-if="showRegisterTab"
            class="mb-6 grid grid-cols-2 gap-1 rounded-[14px] bg-[#f4f7ff] p-1 dark:bg-slate-800/80"
          >
            <router-link
              to="/login"
              class="flex h-9 items-center justify-center rounded-[11px] text-[13.5px] font-extrabold transition-all"
              :class="
                mode === 'login'
                  ? 'bg-white text-[#2563eb] shadow-xs dark:bg-slate-900 dark:text-indigo-400'
                  : 'text-[#64748b] hover:text-[#07111f] dark:text-slate-400 dark:hover:text-white'
              "
            >
              账号登录
            </router-link>
            <router-link
              to="/register"
              class="flex h-9 items-center justify-center rounded-[11px] text-[13.5px] font-extrabold transition-all"
              :class="
                mode === 'register'
                  ? 'bg-white text-[#2563eb] shadow-xs dark:bg-slate-900 dark:text-indigo-400'
                  : 'text-[#64748b] hover:text-[#07111f] dark:text-slate-400 dark:hover:text-white'
              "
            >
              免费注册
            </router-link>
          </div>
          <slot />
        </div>
      </div>

      <!-- Bottom Security Footer -->
      <footer class="relative z-10 flex flex-col items-center justify-between gap-1 text-center text-[12px] text-[#64748b] sm:flex-row dark:text-slate-500">
        <span class="inline-flex items-center gap-1.5">
          <Icon name="shield" size="xs" class="text-[#2563eb] dark:text-indigo-400" />
          <span>全链路 TLS 加密传输 · 租户数据严格隔离</span>
        </span>
        <span class="lg:hidden">&copy; {{ currentYear }} {{ siteName }}</span>
      </footer>
    </main>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import Icon from '@/components/icons/Icon.vue'
import ModelIcon from '@/components/common/ModelIcon.vue'

interface Props {
  siteName: string
  siteLogo?: string
  gatewayUrl?: string
  currentLocale?: string
  badgeText?: string
  subtitleText?: string
  mode?: 'login' | 'register'
  showRegisterTab?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  siteLogo: '',
  gatewayUrl: '',
  currentLocale: 'zh',
  badgeText: '统一多模型 API 网关与聚合对话站',
  subtitleText:
    '面向个人和企业，提供主流 AI 模型 API 调用入口和聚合对话站。注册即可创建一个 API Key 接入全平台模型，按量透明计费。',
  mode: 'login',
  showRegisterTab: true
})

defineEmits<{
  (e: 'toggle-language'): void
}>()

const currentYear = computed(() => new Date().getFullYear())
const displayGatewayUrl = computed(() => {
  if (props.gatewayUrl) return props.gatewayUrl
  if (typeof window !== 'undefined' && window.location?.origin) return `${window.location.origin}/v1`
  return 'https://api.starriver.ai/v1'
})

const brandPills = [
  { name: 'ChatGPT', iconModel: 'gpt-4o' },
  { name: 'Claude', iconModel: 'claude-3' },
  { name: 'Gemini', iconModel: 'gemini-2.5' },
  { name: 'DeepSeek', iconModel: 'deepseek-chat' },
  { name: '通义千问', iconModel: 'qwen-max' },
  { name: 'Kimi', iconModel: 'moonshot-v1' }
]
</script>

<style scoped>
.auth-cosmic-shell {
  font-family: 'Inter', 'HarmonyOS Sans SC', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
}

.auth-cosmic-panel {
  background:
    radial-gradient(90% 55% at 50% 0%, rgba(49, 46, 129, 0.48) 0%, rgba(49, 46, 129, 0) 70%),
    radial-gradient(80% 45% at 50% 108%, rgba(79, 70, 229, 0.35) 0%, rgba(79, 70, 229, 0) 70%),
    linear-gradient(145deg, #04060d 0%, #0b122b 54%, #18143e 100%);
}

.auth-brand-tile {
  background: linear-gradient(135deg, #2563eb, #6366f1 60%, #8b5cf6);
}

.auth-grid-bg {
  background:
    linear-gradient(135deg, rgba(37, 99, 235, 0.08) 0%, transparent 40%),
    linear-gradient(rgba(37, 99, 235, 0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(37, 99, 235, 0.025) 1px, transparent 1px),
    linear-gradient(115deg, #f8fbff 0%, #ffffff 54%, #eff6ff 100%);
  background-size: auto, 72px 72px, 72px 72px, auto;
}

.dark .auth-grid-bg {
  background: #060b18;
}
</style>
