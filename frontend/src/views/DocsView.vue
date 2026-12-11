<template>
  <PublicSiteChrome>
    <div ref="docsMotionRef" class="relative overflow-x-clip bg-white text-[#08111f] dark:bg-[#060b18] dark:text-slate-100">
      <!-- Atmospheric Top Radial Glow -->
      <div class="pointer-events-none absolute inset-x-0 top-0 h-[560px] overflow-hidden">
        <div class="animate-orb-float absolute -left-24 -top-24 h-[460px] w-[580px] rounded-full bg-[#dbeafe]/90 blur-[110px] dark:bg-indigo-900/35"></div>
        <div class="animate-orb-float-reverse absolute right-0 top-8 h-[420px] w-[520px] rounded-full bg-[#e0e7ff]/85 blur-[110px] dark:bg-blue-900/25"></div>
        <div class="absolute inset-0 bg-[linear-gradient(rgba(79,70,229,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(79,70,229,0.035)_1px,transparent_1px)] bg-[size:64px_64px]"></div>
      </div>

      <!-- 1. Hero Header + Live Gateway Endpoint Strip -->
      <section class="relative mx-auto max-w-[1260px] px-4 pb-12 pt-28 sm:px-6 lg:pt-32">
        <div class="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div class="max-w-2xl space-y-4">
            <div class="inline-flex items-center gap-2 rounded-full border border-[#c7d7fe] bg-[#eef4ff] px-3.5 py-1 text-xs font-bold text-[#2563eb] dark:border-indigo-500/30 dark:bg-indigo-500/15 dark:text-indigo-300">
              <span class="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500"></span>
              <span>{{ siteName }} · 开发者快速接入中心</span>
            </div>
            <h1 class="text-3xl font-black tracking-tight text-[#07111f] dark:text-white sm:text-[42px]">
              改两行配置，30 秒接入全平台前沿模型
            </h1>
            <p class="text-[15px] leading-relaxed text-[#475569] dark:text-slate-300">
              完全兼容 OpenAI 与 Anthropic 原生协议，无需改造现有业务代码。选择下方你正在使用的工具或开发语言，直接复制配置即可发起首次调用。
            </p>
          </div>

          <div class="flex shrink-0 flex-wrap items-center gap-2.5">
            <router-link
              to="/keys"
              class="btn btn-primary h-11 rounded-xl px-5 text-sm font-bold shadow-md shadow-blue-500/20"
            >
              <Icon name="key" size="sm" class="mr-1.5" />
              获取 API 密钥
            </router-link>
            <router-link
              to="/home#models"
              class="inline-flex h-11 items-center justify-center rounded-xl border border-[#dce6fb] bg-white px-5 text-sm font-bold text-slate-700 transition hover:border-blue-400 hover:text-[#2563eb] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
            >
              查看模型与价格
            </router-link>
          </div>
        </div>

        <!-- Base URL Quick Strip -->
        <div class="mt-8 grid gap-4 md:grid-cols-2">
          <div class="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#dce6fb] bg-white/95 px-5 py-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div class="min-w-0">
              <p class="text-[11px] font-bold text-[#2563eb] dark:text-indigo-400">OpenAI 兼容接口地址</p>
              <p class="mt-1 truncate font-mono text-sm font-bold text-slate-900 dark:text-white">{{ openaiBaseUrl }}</p>
            </div>
            <button
              type="button"
              class="rounded-xl bg-[#eff4ff] px-3.5 py-1.5 text-xs font-bold text-[#2563eb] transition hover:bg-[#dfeaff] dark:bg-indigo-500/20 dark:text-indigo-300"
              @click="copyText(openaiBaseUrl, 'openai')"
            >
              {{ copiedKey === 'openai' ? '已复制 ✓' : '复制地址' }}
            </button>
          </div>
          <div class="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#dce6fb] bg-white/95 px-5 py-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div class="min-w-0">
              <p class="text-[11px] font-bold text-indigo-600 dark:text-indigo-400">Anthropic 原生接口地址</p>
              <p class="mt-1 truncate font-mono text-sm font-bold text-slate-900 dark:text-white">{{ anthropicBaseUrl }}</p>
            </div>
            <button
              type="button"
              class="rounded-xl bg-indigo-50 px-3.5 py-1.5 text-xs font-bold text-indigo-700 transition hover:bg-indigo-100 dark:bg-indigo-500/20 dark:text-indigo-300"
              @click="copyText(anthropicBaseUrl, 'anthropic')"
            >
              {{ copiedKey === 'anthropic' ? '已复制 ✓' : '复制地址' }}
            </button>
          </div>
        </div>
      </section>

      <!-- 2. Interactive Multi-Client Quick Start Workbench -->
      <section class="mx-auto max-w-[1260px] px-4 py-8 sm:px-6">
        <div class="overflow-hidden rounded-[24px] border border-[#dce6fb] bg-white shadow-[0_20px_50px_-30px_rgba(37,99,235,0.22)] dark:border-slate-800 dark:bg-slate-900">
          <!-- Client Tabs -->
          <div class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 bg-[#f7faff] px-5 py-3.5 dark:border-slate-800 dark:bg-slate-900/80">
            <div class="flex flex-wrap items-center gap-1.5">
              <button
                v-for="guide in clientGuides"
                :key="guide.id"
                type="button"
                class="rounded-xl px-3.5 py-2 text-xs font-bold transition-all"
                :class="
                  activeGuideId === guide.id
                    ? 'bg-gradient-to-r from-[#2563eb] to-[#4f46e5] text-white shadow-sm'
                    : 'text-slate-600 hover:bg-white hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                "
                @click="activeGuideId = guide.id"
              >
                {{ guide.label }}
              </button>
            </div>
            <button
              type="button"
              class="inline-flex items-center gap-1.5 rounded-xl border border-[#d6e3ff] bg-white px-3.5 py-1.5 text-xs font-bold text-[#2563eb] transition hover:bg-[#eff4ff] dark:border-slate-700 dark:bg-slate-800 dark:text-indigo-300"
              @click="copyText(activeGuide.code, 'snippet')"
            >
              <Icon name="copy" size="xs" />
              <span>{{ copiedKey === 'snippet' ? '代码已复制 ✓' : '一键复制代码' }}</span>
            </button>
          </div>

          <div class="grid lg:grid-cols-12">
            <!-- Left Steps -->
            <div class="border-b border-slate-100 p-6 dark:border-slate-800 lg:col-span-5 lg:border-b-0 lg:border-r">
              <span class="inline-flex rounded-lg bg-blue-50 px-2.5 py-1 text-[11px] font-bold text-[#2563eb] dark:bg-blue-500/15 dark:text-blue-300">
                {{ activeGuide.protocol }}
              </span>
              <h2 class="mt-3 text-lg font-black text-slate-900 dark:text-white">{{ activeGuide.title }}</h2>
              <p class="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {{ activeGuide.summary }}
              </p>

              <ol class="mt-5 space-y-3">
                <li
                  v-for="(step, idx) in activeGuide.steps"
                  :key="step"
                  class="flex items-start gap-2.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300"
                >
                  <span class="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#eff4ff] font-mono text-[10.5px] font-bold text-[#2563eb] dark:bg-indigo-500/20 dark:text-indigo-300">
                    {{ idx + 1 }}
                  </span>
                  <span>{{ step }}</span>
                </li>
              </ol>
            </div>

            <!-- Right Code Block -->
            <div class="bg-[#f8fbff] p-6 dark:bg-[#090f1d] lg:col-span-7">
              <div class="flex items-center justify-between text-[11px] font-semibold text-slate-400">
                <span>{{ activeGuide.filename }}</span>
                <span>请将 sk-your-api-key 替换为你的真实密钥</span>
              </div>
              <pre class="mt-3 overflow-x-auto rounded-2xl border border-[#dce6fb] bg-white p-4 font-mono text-xs leading-relaxed text-slate-800 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200"><code>{{ activeGuide.code }}</code></pre>
            </div>
          </div>
        </div>
      </section>

      <!-- 3. Error Codes & Troubleshooting Table -->
      <section class="mx-auto max-w-[1260px] px-4 py-14 sm:px-6">
        <div class="grid gap-6 lg:grid-cols-12">
          <!-- Best Practices -->
          <div class="space-y-4 lg:col-span-5">
            <h2 class="text-xl font-black text-slate-900 dark:text-white">接入最佳实践</h2>
            <div class="space-y-3">
              <div class="rounded-2xl border border-[#dce6fb] bg-[#f8fbff] p-4 dark:border-slate-800 dark:bg-slate-900">
                <h3 class="text-sm font-bold text-slate-900 dark:text-white">长上下文缓存自动命中</h3>
                <p class="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  在 Claude Code 或多轮代码对话中保持系统提示词稳定，网关会自动透传并命中官方缓存，最高可节省 90% 输入费用。
                </p>
              </div>
              <div class="rounded-2xl border border-[#dce6fb] bg-[#f8fbff] p-4 dark:border-slate-800 dark:bg-slate-900">
                <h3 class="text-sm font-bold text-slate-900 dark:text-white">按项目隔离 API 密钥</h3>
                <p class="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  建议为本地开发、生产服务与团队成员分别创建独立密钥，并设置单密钥预算上限，便于在用量明细中按维度核算成本。
                </p>
              </div>
              <div class="rounded-2xl border border-[#dce6fb] bg-[#f8fbff] p-4 dark:border-slate-800 dark:bg-slate-900">
                <h3 class="text-sm font-bold text-slate-900 dark:text-white">启用流式输出提升响应体感</h3>
                <p class="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  推荐在请求体中开启 <span class="font-mono font-semibold text-[#2563eb] dark:text-indigo-300">stream: true</span>，首字延迟显著降低，并可避免长文本生成时客户端超时。
                </p>
              </div>
            </div>
          </div>

          <!-- Status Codes Table -->
          <div class="lg:col-span-7">
            <h2 class="text-xl font-black text-slate-900 dark:text-white">常见状态码说明</h2>
            <div class="mt-4 overflow-hidden rounded-2xl border border-[#dce6fb] bg-white dark:border-slate-800 dark:bg-slate-900">
              <table class="w-full text-left text-xs">
                <thead>
                  <tr class="border-b border-slate-100 bg-[#f7faff] text-slate-500 dark:border-slate-800 dark:bg-slate-900/80">
                    <th class="px-4 py-3 font-bold">状态码</th>
                    <th class="px-4 py-3 font-bold">常见原因</th>
                    <th class="px-4 py-3 font-bold">排查与处理建议</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100 dark:divide-slate-800">
                  <tr v-for="err in errorReference" :key="err.code">
                    <td class="px-4 py-3 font-mono font-bold text-[#2563eb] dark:text-indigo-300">{{ err.code }}</td>
                    <td class="px-4 py-3 font-semibold text-slate-900 dark:text-white">{{ err.cause }}</td>
                    <td class="px-4 py-3 text-slate-600 dark:text-slate-400">{{ err.fix }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </div>
  </PublicSiteChrome>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useAppStore } from '@/stores/app'
import PublicSiteChrome from '@/views/use-cases/PublicSiteChrome.vue'
import Icon from '@/components/icons/Icon.vue'
import { useScrollReveal } from '@/composables/useScrollReveal'

const appStore = useAppStore()
const docsMotionRef = ref<HTMLElement | null>(null)
useScrollReveal(docsMotionRef)

const siteName = computed(() => appStore.cachedPublicSettings?.site_name || appStore.siteName || '星河基座')
const apiOrigin = computed(() => {
  const configured = (appStore.cachedPublicSettings?.api_base_url || '').trim().replace(/\/v1\/?$/, '').replace(/\/+$/, '')
  return configured || (typeof window !== 'undefined' && window.location?.origin ? window.location.origin : 'https://api.example.com')
})
const openaiBaseUrl = computed(() => `${apiOrigin.value}/v1`)
const anthropicBaseUrl = computed(() => apiOrigin.value)

const activeGuideId = ref<'claudeCode' | 'cursor' | 'python' | 'node' | 'curl'>('claudeCode')
const copiedKey = ref('')

const clientGuides = computed(() => [
  {
    id: 'claudeCode' as const,
    label: 'Claude Code',
    protocol: 'Anthropic 原生协议',
    title: 'Claude Code 终端极速接入',
    summary: '原生支持 Anthropic Messages 协议与长仓库缓存，终端内两行环境变量即可启动。',
    filename: 'Shell / Terminal',
    steps: [
      '在控制台「API 密钥」页面创建一个新密钥并复制',
      '在终端中设置下方两行环境变量（可写入 ~/.zshrc 或系统环境变量）',
      '直接运行 claude 命令，即可享受高速稳定的编程体验',
    ],
    code: `export ANTHROPIC_BASE_URL="${anthropicBaseUrl.value}"
export ANTHROPIC_AUTH_TOKEN="sk-your-api-key"

# 启动 Claude Code
claude`,
  },
  {
    id: 'cursor' as const,
    label: 'Cursor / IDE',
    protocol: 'OpenAI 兼容协议',
    title: 'Cursor 与主流 AI 编辑器接入',
    summary: '兼容 Cursor、Continue、Cline、Roo Code 等所有支持自定义接口地址的 IDE 插件。',
    filename: 'IDE Settings',
    steps: [
      '打开 Cursor 设置 → Models → 展开 OpenAI API Key 配置区',
      '打开 Override OpenAI Base URL 开关，填入下方接口地址',
      '粘贴你在控制台创建的 API 密钥并点击 Verify 即可生效',
    ],
    code: `Base URL: ${openaiBaseUrl.value}
API Key:  sk-your-api-key

推荐模型名称：
- claude-sonnet-4-5
- gpt-4o
- deepseek-reasoner`,
  },
  {
    id: 'python' as const,
    label: 'Python SDK',
    protocol: 'OpenAI Python SDK',
    title: 'Python 官方 SDK 无缝迁移',
    summary: '无需更换第三方依赖，沿用官方 openai 库，仅修改 base_url 与 api_key 即可。',
    filename: 'main.py',
    steps: [
      '安装官方库：pip install openai',
      '将 base_url 指向本平台 OpenAI 兼容接口地址',
      '传入模型名称即可统一调用 Claude、GPT、Gemini 等全系模型',
    ],
    code: `from openai import OpenAI

client = OpenAI(
    base_url="${openaiBaseUrl.value}",
    api_key="sk-your-api-key",
)

resp = client.chat.completions.create(
    model="claude-sonnet-4-5",
    messages=[{"role": "user", "content": "用三句话介绍多模型智能路由的优势"}],
)
print(resp.choices[0].message.content)`,
  },
  {
    id: 'node' as const,
    label: 'Node.js / TS',
    protocol: 'OpenAI Node SDK',
    title: 'Node.js 与 TypeScript 业务接入',
    summary: '适用于后端微服务、Next.js、自动化工作流与智能体应用。',
    filename: 'index.ts',
    steps: [
      '安装依赖：npm install openai',
      '初始化客户端时指定 baseURL 与 apiKey',
      '建议开启 stream: true 获得更低首字延迟',
    ],
    code: `import OpenAI from 'openai'

const client = new OpenAI({
  baseURL: '${openaiBaseUrl.value}',
  apiKey: process.env.OPENAI_API_KEY || 'sk-your-api-key',
})

const completion = await client.chat.completions.create({
  model: 'gpt-4o',
  messages: [{ role: 'user', content: '你好，请验证接口连通性' }],
})
console.log(completion.choices[0].message.content)`,
  },
  {
    id: 'curl' as const,
    label: 'cURL 测试',
    protocol: 'HTTP REST',
    title: '命令行一键验证连通性',
    summary: '无需任何开发环境，直接用 curl 测试密钥是否有效、线路是否畅通。',
    filename: 'curl.sh',
    steps: [
      '替换 Authorization 中的 sk-your-api-key 为你的真实密钥',
      '在终端执行命令，返回 200 JSON 即表示接入成功',
    ],
    code: `curl -X POST "${openaiBaseUrl.value}/chat/completions" \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer sk-your-api-key" \\
  -d '{
    "model": "gpt-4o-mini",
    "messages": [{"role": "user", "content": "ping"}]
  }'`,
  },
])

const activeGuide = computed(() => clientGuides.value.find((g) => g.id === activeGuideId.value) ?? clientGuides.value[0])

const errorReference = [
  { code: '401', cause: '密钥无效或已禁用', fix: '检查 API 密钥是否复制完整、未包含多余空格，且在控制台处于启用状态' },
  { code: '402', cause: '账户余额或密钥额度不足', fix: '前往「钱包与充值」补充余额，或检查该密钥是否触及单密钥额度上限' },
  { code: '404', cause: '接口路径或模型名错误', fix: '确认 OpenAI 协议已带 /v1 后缀，Anthropic 协议不带 /v1，并核对模型广场中的模型 ID' },
  { code: '429', cause: '触发并发或速率限制', fix: '适当增加客户端重试退避时间，或在控制台查看当前账户并发上限' },
  { code: '503', cause: '上游临时抖动', fix: '网关会自动切线重试，若持续出现可在「渠道与监控」查看节点实时健康状态' },
]

function copyText(text: string, key: string) {
  if (typeof navigator !== 'undefined' && navigator.clipboard) {
    navigator.clipboard.writeText(text).catch(() => {})
  }
  copiedKey.value = key
  setTimeout(() => {
    if (copiedKey.value === key) copiedKey.value = ''
  }, 1800)
}
</script>
