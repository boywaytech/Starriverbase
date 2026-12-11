<template>
  <PublicSiteChrome>
    <main id="public-use-cases-hub" class="uc-page pt-[72px]">
      <!-- Section 1: Grid BG Hero + Top 2 Cosmic Cards + Bottom 8 Mini Cards -->
      <section class="uc-grid-bg pb-[60px] pt-11">
        <div class="uc-wrap">
          <!-- Centered Header -->
          <div class="mx-auto max-w-4xl text-center">
            <h1 class="text-[clamp(30px,3.1vw,42px)] font-black leading-[1.2] text-[#07111f] dark:text-white">
              面向核心行业，<span class="uc-grad-text">从研发到创作的 AI 落地方案</span>
            </h1>
            <p class="mx-auto mt-4 max-w-3xl text-[16.5px] font-medium leading-[1.68] text-[#506176] dark:text-slate-400">
              同一个账户打通原生多协议 API、网页 AI 对话与免代码 AI 创作模板，覆盖研发、科研、内容生产与商业视觉全链路。
            </p>
          </div>

          <!-- Tier 1: 2 Cosmic Feature Cards (1.05fr : 1fr) -->
          <div class="mt-8 grid grid-cols-1 gap-[18px] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
            <!-- Card 1: AI Coding -->
            <router-link
              to="/use-cases/coding"
              class="uc-cosmic group flex min-h-[348px] flex-col justify-between p-7 text-white transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div>
                <div class="text-[12px] font-extrabold tracking-wide text-[#93c5fd]">AI 编程 · 终端与 IDE</div>
                <h2 class="mt-2 text-[24px] font-black leading-[1.25] text-white">
                  改两行配置，接通全部编程模型
                </h2>
                <p class="mt-2.5 text-[14px] leading-[1.6] text-[#cbd5e1]">
                  一个 API Key 驱动 Claude Code、Codex 与 Cursor，原生支持长仓库 Prompt Cache，单路异常自动无缝换线。
                </p>

                <div class="mt-5 rounded-[14px] border border-white/10 bg-[#020617]/60 px-[15px] py-3 font-mono text-[12px] leading-[1.7] text-[#6ee7b7]">
                  <div class="truncate text-slate-200">$ export ANTHROPIC_BASE_URL="{{ displayApiOrigin }}"</div>
                  <div class="mt-0.5">✓ Claude Code · Codex · Cursor 同余额通用</div>
                </div>
              </div>

              <div class="mt-6 flex flex-wrap items-center justify-between gap-3 text-[13px] font-bold text-[#38bdf8]">
                <span>Claude Code Router · Serena · superpowers-zh</span>
                <span class="rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-[12px] font-bold text-white transition-colors group-hover:bg-white/20">
                  进入编程方案
                </span>
              </div>
            </router-link>

            <!-- Card 2: Media Creation -->
            <router-link
              to="/use-cases/media-creation"
              class="uc-cosmic group flex min-h-[348px] flex-col justify-between p-7 text-white transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div>
                <div class="text-[12px] font-extrabold tracking-wide text-[#c4b5fd]">媒体创作 · 图 / 视频 / 剪辑</div>
                <h2 class="mt-2 text-[24px] font-black leading-[1.25] text-white">
                  文案、出图、生视频，一站出片失败全退
                </h2>
                <p class="mt-2.5 text-[14px] leading-[1.6] text-[#cbd5e1]">
                  同一工作台串联文案构思、高质量图像与异步视频生成；失败任务自动退回，个人作品仅本人可见。
                </p>

                <div class="mt-5 grid h-[112px] grid-cols-[1.2fr_0.8fr_0.8fr] gap-2">
                  <div class="overflow-hidden rounded-[12px] ring-1 ring-white/15">
                    <img src="/use-case-art/story-video.webp" alt="故事视频" class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" />
                  </div>
                  <div class="overflow-hidden rounded-[12px] ring-1 ring-white/15">
                    <img src="/use-case-art/wechat-3d.webp" alt="3D 海报" class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" />
                  </div>
                  <div class="overflow-hidden rounded-[12px] ring-1 ring-white/15">
                    <img src="/use-case-art/v-crane.webp" alt="图生视频" class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" />
                  </div>
                </div>
              </div>

              <div class="mt-6 flex flex-wrap items-center justify-between gap-3 text-[13px] font-bold text-[#c4b5fd]">
                <span>AI 创作工作台 + MoneyPrinterTurbo / AutoClip</span>
                <span class="rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-[12px] font-bold text-white transition-colors group-hover:bg-white/20">
                  进入媒体方案
                </span>
              </div>
            </router-link>
          </div>

          <!-- Tier 2: 8 White Mini Cards (4x2 Grid) -->
          <div class="mt-[18px] grid grid-cols-1 gap-[14px] sm:grid-cols-2 lg:grid-cols-4">
            <!-- 1. Research -->
            <router-link to="/use-cases/research" class="uc-mini-card group">
              <div class="uc-hub-thumb flex flex-col justify-between bg-gradient-to-br from-[#eef4ff] to-[#f8faff] p-2.5 text-[10.5px]">
                <div class="flex items-center justify-between font-bold text-[#2563eb]">
                  <span>双模型复核</span>
                  <span class="rounded bg-white px-1.5 py-0.5 text-[9.5px] shadow-xs">双核校验</span>
                </div>
                <div class="truncate font-mono text-[10px] text-[#334155]">L(θ) = −Σ log Pθ(xt)</div>
                <div class="flex items-center gap-1.5 text-[9.5px] font-bold text-emerald-600">
                  <span class="rounded bg-white px-1.5 py-0.5">GPT-6.2 ✓</span>
                  <span class="rounded bg-white px-1.5 py-0.5">Gemini-4 ✓</span>
                </div>
              </div>
              <div class="uc-mini-foot">
                <div>
                  <strong class="block text-[15.5px] font-extrabold text-[#07111f] dark:text-white">科研学术</strong>
                  <small class="text-[12px] text-[#64748b] dark:text-slate-400">双模型核验</small>
                </div>
                <span class="uc-m-pill-btn">查看方案</span>
              </div>
            </router-link>

            <!-- 2. Education -->
            <router-link to="/use-cases/education" class="uc-mini-card group">
              <div class="uc-hub-thumb overflow-hidden">
                <img src="/use-case-art/book-watercolor.webp" alt="教育绘本" class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" />
              </div>
              <div class="uc-mini-foot">
                <div>
                  <strong class="block text-[15.5px] font-extrabold text-[#07111f] dark:text-white">教育学习</strong>
                  <small class="text-[12px] text-[#64748b] dark:text-slate-400">辅导与绘本课件</small>
                </div>
                <span class="uc-m-pill-btn">查看方案</span>
              </div>
            </router-link>

            <!-- 3. Automation Agent -->
            <router-link to="/use-cases/automation" class="uc-mini-card group">
              <div class="uc-hub-thumb flex flex-col justify-between bg-[#0a1126] p-2.5 text-[10px] text-slate-200">
                <div class="flex items-center justify-between font-bold">
                  <span class="text-indigo-300">网关容灾</span>
                  <span class="text-emerald-400">● 7×24</span>
                </div>
                <div class="flex items-center justify-between rounded bg-white/10 px-2 py-1 font-mono text-[9.5px]">
                  <span>主线 · gpt-6.2-sol</span>
                  <span class="text-emerald-400">OK</span>
                </div>
                <div class="truncate text-[9.5px] text-cyan-300">备线 · 自动换线热备</div>
              </div>
              <div class="uc-mini-foot">
                <div>
                  <strong class="block text-[15.5px] font-extrabold text-[#07111f] dark:text-white">自动化 Agent</strong>
                  <small class="text-[12px] text-[#64748b] dark:text-slate-400">多路自动换线</small>
                </div>
                <span class="uc-m-pill-btn">查看方案</span>
              </div>
            </router-link>

            <!-- 4. RAG Embeddings -->
            <router-link to="/use-cases/rag-embeddings" class="uc-mini-card group">
              <div class="uc-hub-thumb flex flex-col justify-between bg-gradient-to-br from-[#eef4ff] to-[#f8faff] p-2.5 text-[10px]">
                <div class="font-mono font-bold text-[#2563eb]">BGE-M3 + Rerank/v1</div>
                <div class="flex items-center justify-between rounded bg-white px-2 py-0.5 text-[#334155]">
                  <span>[1] 命中段落</span>
                  <span class="font-bold text-emerald-600">0.96</span>
                </div>
                <div class="flex items-center justify-between rounded bg-white px-2 py-0.5 text-[#334155]">
                  <span>[2] 引用条款</span>
                  <span class="font-bold text-emerald-600">0.91</span>
                </div>
              </div>
              <div class="uc-mini-foot">
                <div>
                  <strong class="block text-[15.5px] font-extrabold text-[#07111f] dark:text-white">知识库检索</strong>
                  <small class="text-[12px] text-[#64748b] dark:text-slate-400">嵌入 · 重排 · 生成</small>
                </div>
                <span class="uc-m-pill-btn">查看方案</span>
              </div>
            </router-link>

            <!-- 5. Ecommerce -->
            <router-link to="/use-cases/ecommerce" class="uc-mini-card group">
              <div class="uc-hub-thumb overflow-hidden">
                <img src="/use-case-art/scene-ecommerce.webp" alt="电商视觉" class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" />
              </div>
              <div class="uc-mini-foot">
                <div>
                  <strong class="block text-[15.5px] font-extrabold text-[#07111f] dark:text-white">电商视觉</strong>
                  <small class="text-[12px] text-[#64748b] dark:text-slate-400">商业视觉模板</small>
                </div>
                <span class="uc-m-pill-btn">查看方案</span>
              </div>
            </router-link>

            <!-- 6. Cross-Border -->
            <router-link to="/use-cases/cross-border" class="uc-mini-card group">
              <div class="uc-hub-thumb flex flex-col justify-between bg-gradient-to-br from-[#eef4ff] to-[#f8faff] p-2.5 text-[10px]">
                <div class="font-bold text-[#2563eb]">多语种精译 EN · JA · DE</div>
                <div class="text-[#334155]">SKU · 字幕配音 · 海报换字</div>
                <div class="font-mono font-bold text-emerald-600">pyVideoTrans / SmartSub ✓</div>
              </div>
              <div class="uc-mini-foot">
                <div>
                  <strong class="block text-[15.5px] font-extrabold text-[#07111f] dark:text-white">出海本地化</strong>
                  <small class="text-[12px] text-[#64748b] dark:text-slate-400">多语种与海外素材</small>
                </div>
                <span class="uc-m-pill-btn">查看方案</span>
              </div>
            </router-link>

            <!-- 7. Customer Support -->
            <router-link to="/use-cases/customer-support" class="uc-mini-card group">
              <div class="uc-hub-thumb flex flex-col justify-between bg-[#0a1126] p-2.5 text-[10px] text-slate-200">
                <div class="flex items-center justify-between font-bold">
                  <span class="text-cyan-300">智能客服</span>
                  <span class="text-emerald-400">● 380ms</span>
                </div>
                <div class="truncate rounded bg-white/10 px-2 py-1 text-[9.5px]">售前导购 · 政策召回 0.97</div>
                <div class="font-mono text-[9.5px] text-emerald-400">大促高并发换线 200 OK</div>
              </div>
              <div class="uc-mini-foot">
                <div>
                  <strong class="block text-[15.5px] font-extrabold text-[#07111f] dark:text-white">智能客服</strong>
                  <small class="text-[12px] text-[#64748b] dark:text-slate-400">售前导购与增长</small>
                </div>
                <span class="uc-m-pill-btn">查看方案</span>
              </div>
            </router-link>

            <!-- 8. Short Drama & Gaming -->
            <router-link to="/use-cases/short-drama" class="uc-mini-card group">
              <div class="uc-hub-thumb overflow-hidden">
                <img src="/use-case-art/fig-turnaround.webp" alt="漫剧与游戏" class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" />
              </div>
              <div class="uc-mini-foot">
                <div>
                  <strong class="block text-[15.5px] font-extrabold text-[#07111f] dark:text-white">漫剧与游戏</strong>
                  <small class="text-[12px] text-[#64748b] dark:text-slate-400">分镜与美术原画</small>
                </div>
                <span class="uc-m-pill-btn">查看方案</span>
              </div>
            </router-link>
          </div>
        </div>
      </section>

      <!-- Section 2: More Technical Interface Guides -->
      <section class="bg-white py-12 dark:bg-[#060b18]">
        <div class="uc-wrap">
          <h2 class="text-[22px] font-black text-[#07111f] dark:text-white">更多专项技术接口指南</h2>
          <div class="mt-4 flex flex-wrap gap-2.5">
            <router-link
              v-for="guide in guideLinks"
              :key="guide.label"
              :to="guide.to"
              class="inline-flex items-center rounded-full bg-[#f4f6fb] px-3.5 py-2 text-[12.5px] font-semibold text-[#334155] transition-colors hover:bg-[#e8f0ff] hover:text-[#2563eb] dark:bg-slate-800 dark:text-slate-300 dark:hover:text-indigo-300"
            >
              {{ guide.label }}
            </router-link>
          </div>
        </div>
      </section>
    </main>
  </PublicSiteChrome>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useAppStore } from '@/stores'
import PublicSiteChrome from './PublicSiteChrome.vue'

const appStore = useAppStore()

const displayApiOrigin = computed(() => {
  const configured = (appStore.cachedPublicSettings?.api_base_url || '').trim().replace(/\/v1\/?$/, '').replace(/\/+$/, '')
  if (configured) return configured
  if (typeof window !== 'undefined' && window.location?.origin) return window.location.origin
  return 'https://api.starriver.ai'
})

const modelPlazaTarget = computed(() => '/home#models')

const guideLinks = computed(() => [
  { label: 'AI 图片生成与批量出图 API', to: '/use-cases/media-creation' },
  { label: 'AI 视频生成异步任务 API', to: '/use-cases/short-drama' },
  { label: 'OpenAI 兼容 API 指南', to: '/use-cases/coding' },
  { label: 'Anthropic 兼容 API 指南', to: '/use-cases/coding' },
  { label: 'Gemini 兼容 API 指南', to: '/use-cases/research' },
  { label: '全部模型实时价格广场', to: modelPlazaTarget.value }
])
</script>

<style scoped>
.uc-wrap {
  width: min(1240px, 100% - 32px);
  margin: 0 auto;
}

@media (min-width: 768px) {
  .uc-wrap {
    width: min(1240px, 100% - 64px);
  }
}

.uc-grid-bg {
  background:
    linear-gradient(135deg, rgba(37, 99, 235, 0.09) 0%, transparent 40%),
    linear-gradient(rgba(37, 99, 235, 0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(37, 99, 235, 0.025) 1px, transparent 1px),
    linear-gradient(115deg, #f8fbff 0%, #ffffff 54%, #eff6ff 100%);
  background-size: auto, 72px 72px, 72px 72px, auto;
}

.dark .uc-grid-bg {
  background: #060b18;
}

.uc-grad-text {
  background: linear-gradient(90deg, #2563eb 0%, #7c3aed 52%, #0891b2 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.uc-cosmic {
  border-radius: 26px;
  background:
    radial-gradient(circle at 82% 16%, rgba(124, 58, 237, 0.34), transparent 44%),
    radial-gradient(circle at 18% 88%, rgba(6, 182, 212, 0.22), transparent 46%),
    linear-gradient(145deg, #070d1f 0%, #0d1633 56%, #1b1745 100%);
  box-shadow: 0 32px 72px -36px rgba(15, 23, 42, 0.68);
}

.uc-mini-card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  border-radius: 20px;
  background: #ffffff;
  border: 1px solid rgba(124, 143, 181, 0.16);
  padding: 16px;
  box-shadow: 0 12px 30px -22px rgba(37, 99, 235, 0.24);
  transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
}

.dark .uc-mini-card {
  background: #0f172a;
  border-color: rgba(148, 163, 184, 0.14);
}

.uc-mini-card:hover {
  transform: translateY(-2px);
  border-color: rgba(37, 99, 235, 0.35);
  box-shadow: 0 18px 36px -22px rgba(37, 99, 235, 0.36);
}

.uc-hub-thumb {
  height: 86px;
  border-radius: 14px;
}

.uc-mini-foot {
  margin-top: 12px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.uc-m-pill-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 30px;
  padding: 0 11px;
  border-radius: 9px;
  background: #2563eb;
  color: #ffffff;
  font-size: 12px;
  font-weight: 700;
  white-space: nowrap;
}
</style>
