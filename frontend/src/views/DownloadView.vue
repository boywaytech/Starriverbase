<template>
  <PublicSiteChrome>
    <div class="relative overflow-hidden bg-gradient-to-b from-[#f3f7ff] via-[#fbfcff] to-white pb-20 pt-[104px] dark:from-[#070d1d] dark:via-[#0a1022] dark:to-[#070c1a]">
      <!-- Ambient Glow -->
      <div class="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[960px] -translate-x-1/2 rounded-full bg-gradient-to-r from-blue-500/12 via-indigo-500/14 to-cyan-400/12 blur-3xl" />

      <div class="relative mx-auto max-w-[1200px] px-5 sm:px-8">
        <!-- ==================== HERO BANNER ==================== -->
        <section class="rounded-[28px] border border-[#dce6fb] bg-white/95 p-7 shadow-[0_24px_64px_-32px_rgba(37,99,235,0.3)] sm:p-11 dark:border-slate-800 dark:bg-slate-900">
          <div class="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div class="lg:col-span-7">
              <div class="inline-flex flex-wrap items-center gap-2 rounded-full border border-indigo-200/80 bg-[#eef3ff] px-3.5 py-1 text-[12px] font-extrabold text-[#2563eb] dark:border-indigo-500/30 dark:bg-indigo-950/70 dark:text-indigo-300">
                <span class="rounded-full bg-gradient-to-r from-[#2563eb] to-[#7c3aed] px-2 py-0.5 text-[10px] font-black text-white">即将上线</span>
                <span>星河基座专属客户端矩阵 · 开启零配置 AI 研发时代</span>
              </div>

              <h1 class="mt-4 text-[clamp(24px,2.5vw,34px)] font-black leading-[1.2] tracking-tight text-[#07111f] lg:whitespace-nowrap dark:text-white">
                星河定制版
                <span class="bg-gradient-to-r from-[#2563eb] via-[#4f46e5] to-[#06b6d4] bg-clip-text text-transparent dark:from-sky-400 dark:via-indigo-300 dark:to-cyan-300">Codex</span>
                桌面与终端套件
              </h1>

              <p class="mt-4 max-w-2xl text-[15.5px] font-medium leading-[1.75] text-[#506176] dark:text-slate-400">
                专为中国开发者深度定制的 AI 编程客户端。告别繁琐的环境变量与代理配置，扫码登录星河账号即可一键直连
                <strong class="text-[#07111f] dark:text-white">Claude、GPT-6、DeepSeek、Grok、Gemini</strong>
                全系旗舰模型，原生内置多 Agent 并发任务与可视化 Diff 审查。
              </p>

              <!-- Platform Support Badges -->
              <div class="mt-6 flex flex-wrap items-center gap-2.5 text-[12.5px] font-bold text-[#334155] dark:text-slate-300">
                <span class="inline-flex items-center gap-1.5 rounded-xl border border-slate-200/80 bg-[#f8faff] px-3 py-1.5 dark:border-slate-700 dark:bg-slate-800">
                  <span>Windows 10 / 11</span>
                </span>
                <span class="inline-flex items-center gap-1.5 rounded-xl border border-slate-200/80 bg-[#f8faff] px-3 py-1.5 dark:border-slate-700 dark:bg-slate-800">
                  <span>macOS (M 系列 / Intel)</span>
                </span>
                <span class="inline-flex items-center gap-1.5 rounded-xl border border-slate-200/80 bg-[#f8faff] px-3 py-1.5 dark:border-slate-700 dark:bg-slate-800">
                  <span>Linux AppImage / CLI</span>
                </span>
              </div>

              <!-- Hero CTAs -->
              <div class="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  class="inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#2563eb] via-[#4f46e5] to-[#7c3aed] px-6 text-[15px] font-extrabold text-white shadow-[0_16px_32px_-14px_rgba(79,70,229,0.75)] transition-all hover:-translate-y-0.5 hover:opacity-95"
                  @click="openWaitlist('星河定制版 Codex 客户端')"
                >
                  <Icon name="download" size="sm" />
                  <span>预约内测首发资格</span>
                </button>
                <router-link
                  to="/docs"
                  class="inline-flex h-12 items-center justify-center gap-1.5 rounded-2xl border border-[#c7d7fe] bg-[#f4f7ff] px-5 text-[14.5px] font-extrabold text-[#2563eb] transition-colors hover:bg-[#e8f0ff] dark:border-slate-700 dark:bg-slate-800 dark:text-indigo-300"
                >
                  <span>30 秒接入现有 Claude Code / Cursor →</span>
                </router-link>
              </div>
            </div>

            <!-- Right Terminal Preview Card -->
            <div class="lg:col-span-5">
              <div class="overflow-hidden rounded-[22px] border border-[#dce6fb] bg-[#0b1224] p-5 text-slate-200 shadow-2xl">
                <div class="flex items-center justify-between border-b border-slate-800 pb-3">
                  <div class="flex items-center gap-1.5">
                    <span class="h-2.5 w-2.5 rounded-full bg-rose-400" />
                    <span class="h-2.5 w-2.5 rounded-full bg-amber-400" />
                    <span class="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  </div>
                  <span class="rounded-full bg-indigo-500/20 px-2.5 py-0.5 font-mono text-[11px] font-bold text-indigo-300">
                    Starriver Codex v1.0 Preview
                  </span>
                </div>

                <div class="mt-4 space-y-2.5 font-mono text-[12.5px] leading-relaxed">
                  <div class="text-slate-400">$ starriver login</div>
                  <div class="text-emerald-400">✓ 已登录星河基座 · 自动同步 6 大专线订阅</div>
                  <div class="text-slate-400">$ codex "重构订单支付模块并补齐单元测试"</div>
                  <div class="rounded-xl border border-indigo-500/30 bg-indigo-950/50 p-3 text-[12px]">
                    <div class="flex items-center justify-between text-indigo-200">
                      <span class="font-bold">当前引擎：claude-opus-4-6</span>
                      <span class="text-emerald-400">Prompt Cache 94%</span>
                    </div>
                    <div class="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                      <div class="h-full w-[94%] rounded-full bg-gradient-to-r from-cyan-400 to-indigo-400" />
                    </div>
                    <div class="mt-2 text-[11px] text-slate-400">
                      自动免代理直连 · 单路异常毫秒无感切线 · 支持一键切换 GPT-6.2 / DeepSeek
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- ==================== 3 CLIENT MATRIX CARDS ==================== -->
        <section class="mt-12">
          <div class="text-center">
            <h2 class="text-[26px] font-black text-[#07111f] dark:text-white">全终端产品路线图</h2>
            <p class="mt-2 text-[14.5px] font-medium text-[#506176] dark:text-slate-400">
              同一星河账号与订阅额度，桌面、终端、网页与移动端全端实时互通
            </p>
          </div>

          <div class="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            <!-- Card 1: Custom Codex -->
            <div class="relative flex flex-col justify-between rounded-[24px] border border-[#4f46e5]/40 bg-gradient-to-b from-[#f5f8ff] via-white to-white p-6 shadow-[0_20px_50px_-28px_rgba(79,70,229,0.35)] dark:border-indigo-500/40 dark:from-indigo-950/30 dark:via-slate-900 dark:to-slate-900">
              <span class="absolute right-5 top-5 rounded-full bg-gradient-to-r from-rose-500 to-orange-500 px-2.5 py-0.5 text-[11px] font-black text-white">
                即将上线
              </span>
              <div>
                <div class="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#2563eb] to-[#7c3aed] text-white shadow-md">
                  <Icon name="terminal" size="md" />
                </div>
                <h3 class="mt-4 text-[19px] font-black text-[#07111f] dark:text-white">星河定制版 Codex</h3>
                <p class="mt-1.5 text-[13px] leading-relaxed text-[#506176] dark:text-slate-400">
                  面向程序员与研发团队的旗舰桌面 + CLI 编程客户端，深度适配国内网络环境。
                </p>
                <ul class="mt-4 space-y-2 text-[12.5px] font-medium text-[#475569] dark:text-slate-300">
                  <li class="flex items-center gap-2"><span class="text-emerald-500">✓</span> 账号一键登录，免手写 API Key 与代理</li>
                  <li class="flex items-center gap-2"><span class="text-emerald-500">✓</span> 内置 Claude / GPT-6 / DeepSeek 秒切面板</li>
                  <li class="flex items-center gap-2"><span class="text-emerald-500">✓</span> 实时展示剩余滚动额度与缓存命中率</li>
                  <li class="flex items-center gap-2"><span class="text-emerald-500">✓</span> 支持可视化代码 Diff 审查与一键回滚</li>
                </ul>
              </div>
              <button
                type="button"
                class="mt-6 w-full rounded-2xl bg-gradient-to-r from-[#2563eb] to-[#4f46e5] py-2.5 text-[13.5px] font-extrabold text-white shadow hover:opacity-95"
                @click="openWaitlist('星河定制版 Codex')"
              >
                预约内测通知
              </button>
            </div>

            <!-- Card 2: Desktop AI Suite -->
            <div class="relative flex flex-col justify-between rounded-[24px] border border-[#dce6fb] bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <span class="absolute right-5 top-5 rounded-full bg-[#eef3ff] px-2.5 py-0.5 text-[11px] font-extrabold text-[#2563eb] dark:bg-indigo-950 dark:text-indigo-300">
                内测打磨中
              </span>
              <div>
                <div class="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500 to-indigo-600 text-white shadow-md">
                  <Icon name="sparkles" size="md" />
                </div>
                <h3 class="mt-4 text-[19px] font-black text-[#07111f] dark:text-white">星河 AI 全能桌面端</h3>
                <p class="mt-1.5 text-[13px] leading-relaxed text-[#506176] dark:text-slate-400">
                  集「AI 对话 + AI 创作生图 + 划词翻译」于一体的轻量级跨平台桌面效率神器。
                </p>
                <ul class="mt-4 space-y-2 text-[12.5px] font-medium text-[#475569] dark:text-slate-300">
                  <li class="flex items-center gap-2"><span class="text-emerald-500">✓</span> 全局快捷键 Alt+Space 随时呼出问答</li>
                  <li class="flex items-center gap-2"><span class="text-emerald-500">✓</span> 内置高速生图画布与本地高清作品库</li>
                  <li class="flex items-center gap-2"><span class="text-emerald-500">✓</span> 支持文档拖拽解析与截图提问</li>
                  <li class="flex items-center gap-2"><span class="text-emerald-500">✓</span> Windows / macOS 双端原生安装包</li>
                </ul>
              </div>
              <button
                type="button"
                class="mt-6 w-full rounded-2xl border border-[#c7d7fe] bg-[#f4f7ff] py-2.5 text-[13.5px] font-extrabold text-[#2563eb] hover:bg-[#2563eb] hover:text-white dark:border-slate-700 dark:bg-slate-800 dark:text-indigo-300"
                @click="openWaitlist('星河 AI 全能桌面端')"
              >
                抢先登记预约
              </button>
            </div>

            <!-- Card 3: Web & Mobile Ready Now -->
            <div class="relative flex flex-col justify-between rounded-[24px] border border-emerald-200/80 bg-white p-6 shadow-sm dark:border-emerald-900/40 dark:bg-slate-900">
              <span class="absolute right-5 top-5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-extrabold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                现已可用
              </span>
              <div>
                <div class="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-md">
                  <Icon name="globe" size="md" />
                </div>
                <h3 class="mt-4 text-[19px] font-black text-[#07111f] dark:text-white">网页端与手机桌面版</h3>
                <p class="mt-1.5 text-[13px] leading-relaxed text-[#506176] dark:text-slate-400">
                  无需等待安装包，现在打开浏览器即可使用全模型流式对话、AI 生图与订阅管理。
                </p>
                <ul class="mt-4 space-y-2 text-[12.5px] font-medium text-[#475569] dark:text-slate-300">
                  <li class="flex items-center gap-2"><span class="text-emerald-500">✓</span> iPhone Safari「添加到主屏幕」即刻变身 App</li>
                  <li class="flex items-center gap-2"><span class="text-emerald-500">✓</span> 安卓浏览器一键安装桌面快捷方式</li>
                  <li class="flex items-center gap-2"><span class="text-emerald-500">✓</span> 在线 AI 对话与 AI 创作工作台零门槛体验</li>
                  <li class="flex items-center gap-2"><span class="text-emerald-500">✓</span> 全平台订阅额度与密钥云端同步</li>
                </ul>
              </div>
              <div class="mt-6 grid grid-cols-2 gap-2">
                <router-link
                  to="/chat"
                  class="rounded-xl bg-[#0f172a] py-2.5 text-center text-[13px] font-extrabold text-white hover:bg-slate-800 dark:bg-indigo-600"
                >
                  打开 AI 对话
                </router-link>
                <router-link
                  to="/create"
                  class="rounded-xl border border-slate-200 bg-white py-2.5 text-center text-[13px] font-extrabold text-[#0f172a] hover:border-[#2563eb] hover:text-[#2563eb] dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                >
                  打开 AI 创作
                </router-link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>

    <!-- Waitlist Reservation Modal -->
    <Teleport to="body">
      <div
        v-if="waitlistOpen"
        class="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/45 p-4 backdrop-blur-sm"
        @click.self="waitlistOpen = false"
      >
        <div class="w-full max-w-[430px] overflow-hidden rounded-[24px] border border-[#dce6fb] bg-white shadow-2xl dark:border-slate-700 dark:bg-slate-900">
          <div class="bg-gradient-to-r from-[#2563eb] via-[#4f46e5] to-[#7c3aed] px-6 py-5 text-white">
            <div class="flex items-start justify-between">
              <div>
                <div class="text-[11.5px] font-bold text-blue-100">优先体验资格登记</div>
                <h3 class="mt-1 text-[18px] font-black">{{ waitlistProduct }}</h3>
              </div>
              <button
                type="button"
                class="flex h-7 w-7 items-center justify-center rounded-full bg-white/15 text-sm font-bold text-white hover:bg-white/25"
                @click="waitlistOpen = false"
              >
                ×
              </button>
            </div>
          </div>

          <div v-if="waitlistSubmitted" class="p-7 text-center">
            <div class="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-xl font-black text-emerald-600">
              ✓
            </div>
            <h4 class="mt-3 text-[17px] font-black text-[#07111f] dark:text-white">预约登记成功！</h4>
            <p class="mt-2 text-[13px] leading-relaxed text-[#506176] dark:text-slate-400">
              定制版客户端开放内测下载时，我们将第一时间通过您预留的联系方式发送专属安装包与内测福利。
            </p>
            <button
              type="button"
              class="mt-5 w-full rounded-xl bg-[#2563eb] py-2.5 text-[13.5px] font-extrabold text-white"
              @click="waitlistOpen = false"
            >
              知道了
            </button>
          </div>

          <form v-else class="space-y-4 p-6" @submit.prevent="submitWaitlist">
            <div>
              <label class="text-[12px] font-bold text-slate-600 dark:text-slate-300">常用系统</label>
              <div class="mt-1.5 grid grid-cols-3 gap-2">
                <button
                  v-for="os in ['Windows', 'macOS', 'Linux']"
                  :key="os"
                  type="button"
                  class="rounded-xl border py-2 text-[12.5px] font-bold transition-colors"
                  :class="
                    waitlistOs === os
                      ? 'border-[#2563eb] bg-[#eef3ff] text-[#2563eb] dark:bg-indigo-950 dark:text-indigo-300'
                      : 'border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300'
                  "
                  @click="waitlistOs = os"
                >
                  {{ os }}
                </button>
              </div>
            </div>
            <div>
              <label class="text-[12px] font-bold text-slate-600 dark:text-slate-300">邮箱或微信号（用于接收首发安装包）</label>
              <input
                v-model="waitlistContact"
                type="text"
                required
                placeholder="例如：dev@company.com 或您的微信号"
                class="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-[13.5px] text-slate-900 focus:border-[#4f46e5] focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </div>
            <button
              type="submit"
              class="w-full rounded-xl bg-gradient-to-r from-[#2563eb] to-[#4f46e5] py-3 text-[14px] font-extrabold text-white shadow hover:opacity-95"
            >
              立即预约首发内测
            </button>
          </form>
        </div>
      </div>
    </Teleport>
  </PublicSiteChrome>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import PublicSiteChrome from './use-cases/PublicSiteChrome.vue'
import Icon from '@/components/icons/Icon.vue'

const waitlistOpen = ref(false)
const waitlistProduct = ref('星河定制版 Codex 客户端')
const waitlistOs = ref('Windows')
const waitlistContact = ref('')
const waitlistSubmitted = ref(false)

function openWaitlist(product: string) {
  waitlistProduct.value = product
  waitlistSubmitted.value = false
  waitlistOpen.value = true
}

function submitWaitlist() {
  if (!waitlistContact.value.trim()) return
  try {
    const key = 'starriver_client_waitlist_v1'
    const list = JSON.parse(localStorage.getItem(key) || '[]')
    list.push({
      product: waitlistProduct.value,
      os: waitlistOs.value,
      contact: waitlistContact.value.trim(),
      at: new Date().toISOString()
    })
    localStorage.setItem(key, JSON.stringify(list))
  } catch {
    // ignore
  }
  waitlistSubmitted.value = true
}
</script>
