<template>
  <div ref="stageRef" class="hf-stage terminal-container">
    <canvas ref="canvasRef" class="hf-canvas"></canvas>

    <div ref="frameRef" class="hf-frame" :class="{ 'is-live': isLive }">
      <!-- ==================== ACT 1: HOOK (0.0s - 4.7s) ==================== -->
      <div ref="hookGroupRef" class="hf-layer hf-hook-group">
        <div ref="hookRowRef" class="hf-hook-row">
          <span ref="hookPrefixRef" class="hf-hook-prefix">今天用</span>
          <div class="hf-hook-slot">
            <div
              v-for="(item, idx) in HOOK_BRANDS"
              :key="item.name"
              :ref="(el) => setRef(hookBrandRefs, idx, el)"
              class="hf-hook-brand"
            >
              <span class="hf-tile hf-tile-lg">
                <ModelIcon :model="item.iconModel" size="22px" />
              </span>
              <span class="hf-hook-brand-name">{{ item.name }}</span>
            </div>
          </div>
        </div>
        <div ref="hookSubRef" class="hf-hook-sub">
          <span
            v-for="(ch, idx) in HOOK_SUB_CHARS"
            :key="idx"
            :ref="(el) => setRef(hookSubCharRefs, idx, el)"
            class="hf-ch"
          >{{ ch }}</span>
        </div>
      </div>

      <!-- ==================== ACT 2: BRAND (4.5s - 8.8s) ==================== -->
      <div ref="brandWordmarkRef" class="hf-layer hf-wordmark">
        <div class="hf-wordmark-cn">{{ brandName }}</div>
        <div class="hf-wordmark-en">{{ brandSub }}</div>
      </div>
      <div ref="brandSubRef" class="hf-layer hf-brand-sub">
        <span
          v-for="(ch, idx) in BRAND_SUB_CHARS"
          :key="idx"
          :ref="(el) => setRef(brandSubCharRefs, idx, el)"
          class="hf-ch"
        >{{ ch }}</span>
      </div>

      <!-- ==================== ACT 3: ASK (8.4s - 10.4s) ==================== -->
      <div ref="askGroupRef" class="hf-layer hf-ask-group">
        <div class="hf-ask-title">
          <span
            v-for="(ch, idx) in ASK_TITLE_CHARS"
            :key="idx"
            :ref="(el) => setRef(askTitleCharRefs, idx, el)"
            class="hf-ch"
          >{{ ch }}</span>
        </div>
        <div class="hf-ask-sub">
          <span
            v-for="(ch, idx) in ASK_SUB_CHARS"
            :key="idx"
            :ref="(el) => setRef(askSubCharRefs, idx, el)"
            class="hf-ch"
          >{{ ch }}</span>
        </div>
      </div>

      <!-- ==================== TOP STATUS PILLS (ACT 4 & 5) ==================== -->
      <div ref="chatPillRef" class="hf-layer hf-top-pill">
        <span class="hf-pill-dot"></span>
        <span>聊到一半，也能换模型</span>
      </div>
      <div ref="codePillRef" class="hf-layer hf-top-pill">
        <span class="hf-pill-dot"></span>
        <span>一个 Key，只改模型名</span>
      </div>

      <!-- ==================== ACT 4: AI CHAT WINDOW (9.9s - 20.1s) ==================== -->
      <div ref="chatWinRef" class="hf-layer hf-window hf-chat">
        <!-- Header -->
        <div class="hf-chat-head">
          <div class="hf-chat-head-left">
            <span class="hf-planet-badge">
              <svg viewBox="0 0 24 24" class="h-3.5 w-3.5" fill="none">
                <circle cx="12" cy="12" r="5" fill="url(#hfPlanetGrad)" />
                <ellipse
                  cx="12"
                  cy="12"
                  rx="10"
                  ry="3.6"
                  transform="rotate(-22 12 12)"
                  stroke="#a5b4fc"
                  stroke-width="1.5"
                />
                <defs>
                  <linearGradient id="hfPlanetGrad" x1="7" y1="7" x2="17" y2="17">
                    <stop offset="0%" stop-color="#818cf8" />
                    <stop offset="100%" stop-color="#22d3ee" />
                  </linearGradient>
                </defs>
              </svg>
            </span>
            <span class="hf-chat-title">AI 对话</span>
          </div>
          <span class="hf-chat-new-badge">新对话</span>
        </div>

        <!-- Body -->
        <div class="hf-chat-body">
          <!-- Empty state -->
          <div ref="chatEmptyRef" class="hf-chat-empty">
            <span class="hf-planet-badge hf-planet-badge-lg">
              <svg viewBox="0 0 24 24" class="h-5 w-5" fill="none">
                <circle cx="12" cy="12" r="5" fill="url(#hfPlanetGrad2)" />
                <ellipse
                  cx="12"
                  cy="12"
                  rx="10"
                  ry="3.6"
                  transform="rotate(-22 12 12)"
                  stroke="#a5b4fc"
                  stroke-width="1.4"
                />
                <defs>
                  <linearGradient id="hfPlanetGrad2" x1="7" y1="7" x2="17" y2="17">
                    <stop offset="0%" stop-color="#818cf8" />
                    <stop offset="100%" stop-color="#22d3ee" />
                  </linearGradient>
                </defs>
              </svg>
            </span>
            <div class="hf-chat-empty-text">今天想做点什么？</div>
          </div>

          <!-- Messages viewport -->
          <div ref="chatScrollRef" class="hf-chat-messages">
            <!-- User 1 -->
            <div ref="msgUser1Ref" class="hf-msg-user">
              帮我把这周的周报整理成三条要点
            </div>

            <!-- Assistant 1 (Claude) -->
            <div ref="msgBot1Ref" class="hf-msg-bot">
              <div class="hf-msg-bot-head">
                <span class="hf-tile hf-tile-xs">
                  <ModelIcon model="claude-3" size="12px" />
                </span>
                <span class="hf-msg-bot-model">claude-fable-5-2</span>
              </div>
              <div ref="msgBot1TextRef" class="hf-msg-bot-text"></div>
            </div>

            <!-- User 2 -->
            <div ref="msgUser2Ref" class="hf-msg-user">
              第二条展开说说
            </div>

            <!-- Assistant 2 (DeepSeek) -->
            <div ref="msgBot2Ref" class="hf-msg-bot">
              <div class="hf-msg-bot-head">
                <span class="hf-tile hf-tile-xs">
                  <ModelIcon model="deepseek-chat" size="12px" />
                </span>
                <span class="hf-msg-bot-model">deepseek-v4-pro</span>
              </div>
              <div ref="msgBot2TextRef" class="hf-msg-bot-text"></div>
            </div>
          </div>
        </div>

        <!-- Model Dropdown Menu -->
        <div ref="chatMenuRef" class="hf-menu">
          <div class="hf-menu-search">
            <svg viewBox="0 0 24 24" class="h-3 w-3 text-slate-400" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" stroke-linecap="round" />
            </svg>
            <span>搜索模型</span>
          </div>
          <div class="hf-menu-list">
            <div
              v-for="(item, idx) in CHAT_MENU_MODELS"
              :key="item.id"
              :ref="(el) => setRef(chatMenuItemRefs, idx, el)"
              class="hf-menu-item"
            >
              <span class="hf-tile hf-tile-xs">
                <ModelIcon :model="item.iconModel" size="12px" />
              </span>
              <span class="hf-menu-item-name">{{ item.id }}</span>
              <svg
                v-if="idx === 1"
                :ref="setMenuCheckOldRef"
                viewBox="0 0 24 24"
                class="hf-menu-check"
                fill="none"
                stroke="currentColor"
                stroke-width="2.5"
              >
                <path d="M5 13l4 4L19 7" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
              <svg
                v-if="idx === 3"
                :ref="setMenuCheckNewRef"
                viewBox="0 0 24 24"
                class="hf-menu-check hf-menu-check-new"
                fill="none"
                stroke="currentColor"
                stroke-width="2.5"
              >
                <path d="M5 13l4 4L19 7" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </div>
          </div>
        </div>

        <!-- Input Bar -->
        <div class="hf-chat-composer">
          <div class="hf-chat-input-line">
            <span ref="chatInputPlaceholderRef" class="hf-chat-placeholder">问点什么…</span>
            <span ref="chatInputTypedRef" class="hf-chat-typed"></span>
            <span ref="chatCaretRef" class="hf-caret"></span>
          </div>
          <div class="hf-chat-toolbar">
            <div class="hf-chat-toolbar-left">
              <span class="hf-chat-plus">
                <svg viewBox="0 0 24 24" class="h-3.5 w-3.5" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M12 5v14M5 12h14" stroke-linecap="round" />
                </svg>
              </span>
              <div ref="chatModelPillRef" class="hf-model-pill">
                <div class="hf-model-pill-slot">
                  <div ref="chatPillOldRef" class="hf-model-pill-inner">
                    <span class="hf-tile hf-tile-xs">
                      <ModelIcon model="claude-3" size="12px" />
                    </span>
                    <span>claude-fable-5-2</span>
                  </div>
                  <div ref="chatPillNewRef" class="hf-model-pill-inner">
                    <span class="hf-tile hf-tile-xs">
                      <ModelIcon model="deepseek-chat" size="12px" />
                    </span>
                    <span>deepseek-v4-pro</span>
                  </div>
                </div>
                <svg viewBox="0 0 24 24" class="h-3 w-3 text-slate-400" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="m6 9 6 6 6-6" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </div>
            </div>
            <div ref="chatSendBtnRef" class="hf-send-btn">
              <svg viewBox="0 0 24 24" class="h-3.5 w-3.5" fill="none" stroke="currentColor" stroke-width="2.4">
                <path d="M12 19V5m0 0-6 6m6-6 6 6" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      <!-- Animated Mouse Cursor (Act 4) -->
      <div ref="cursorRef" class="hf-layer hf-cursor">
        <svg viewBox="0 0 24 24" class="h-6 w-6 drop-shadow-[0_3px_8px_rgba(0,0,0,0.6)]" fill="none">
          <path
            d="M5.5 3.2L18.8 12.6L12.4 13.7L9.3 19.6L5.5 3.2Z"
            fill="#ffffff"
            stroke="#0f172a"
            stroke-width="1.4"
            stroke-linejoin="round"
          />
        </svg>
      </div>

      <!-- ==================== ACT 5: CODE + TERMINAL (19.9s - 25.3s) ==================== -->
      <div ref="codeWinRef" class="hf-layer hf-window hf-code">
        <div class="hf-code-head">
          <div class="hf-dots">
            <span class="hf-dot hf-dot-r"></span>
            <span class="hf-dot hf-dot-y"></span>
            <span class="hf-dot hf-dot-g"></span>
          </div>
          <span class="hf-code-filename">main.py</span>
          <span class="hf-code-spacer"></span>
        </div>
        <pre class="hf-code-body"><code><span class="tk-kw">from</span> openai <span class="tk-kw">import</span> <span class="tk-fn">OpenAI</span>

client = <span class="tk-fn">OpenAI</span>(
    <span class="tk-arg">base_url</span>=<span class="tk-str">"{{ displayBaseUrl }}"</span>,
    <span class="tk-arg">api_key</span>=<span class="tk-str">"sk-••••••••••••"</span>,
)

resp = client.chat.completions.<span class="tk-fn">create</span>(
    <span class="tk-arg">model</span>=<span class="tk-str">"</span><span ref="codeModelRef" class="tk-str hf-code-model">claude-fable-5-2</span><span class="tk-str">"</span>,
    <span class="tk-arg">messages</span>=[{<span class="tk-str">"role"</span>: <span class="tk-str">"user"</span>, <span class="tk-str">"content"</span>: <span class="tk-str">"你好"</span>}],
)</code></pre>
      </div>

      <div ref="termWinRef" class="hf-layer hf-window hf-term">
        <div class="hf-term-cmd">
          <span class="hf-term-prompt">$</span>
          <span>python main.py</span>
        </div>
        <div class="hf-term-lines">
          <div
            v-for="(row, idx) in CODE_RUN_MODELS"
            :key="row.id"
            :ref="(el) => setRef(termLineRefs, idx, el)"
            class="hf-term-row"
          >
            <span class="hf-term-check">✓</span>
            <span class="hf-term-model">{{ row.id }}</span>
            <span class="hf-term-status">200 OK</span>
            <span class="hf-term-latency">{{ row.latency }}</span>
          </div>
        </div>
      </div>

      <!-- ==================== ACT 6: 3D MODEL ORBIT FINALE (25.1s - 30.0s) ==================== -->
      <div ref="orbitHeadRef" class="hf-layer hf-orbit-head">
        <div class="hf-orbit-count-row">
          <span ref="orbitCountRef" class="hf-orbit-num">{{ modelCount }}</span>
          <span class="hf-orbit-unit">个模型</span>
        </div>
        <div class="hf-orbit-sub">
          <span
            v-for="(ch, idx) in orbitSubChars"
            :key="idx"
            :ref="(el) => setRef(orbitSubCharRefs, idx, el)"
            class="hf-ch"
          >{{ ch }}</span>
        </div>
      </div>

      <!-- Center floating input bar -->
      <div ref="orbitInputRef" class="hf-layer hf-orbit-input">
        <span class="hf-orbit-placeholder">问点什么…</span>
        <div class="hf-orbit-right">
          <div class="hf-orbit-model-pill">
            <span class="hf-tile hf-tile-xs">
              <ModelIcon model="claude-3" size="12px" />
            </span>
            <span>claude-fable-5-2</span>
          </div>
          <span class="hf-orbit-send">
            <svg viewBox="0 0 24 24" class="h-3.5 w-3.5" fill="none" stroke="currentColor" stroke-width="2.4">
              <path d="M12 19V5m0 0-6 6m6-6 6 6" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </span>
        </div>
      </div>

      <!-- 12 Orbiting Provider Chips -->
      <div
        v-for="(chip, idx) in ORBIT_CHIPS"
        :key="chip.name"
        :ref="(el) => setRef(orbitChipRefs, idx, el)"
        class="hf-layer hf-chip"
      >
        <span class="hf-tile hf-tile-sm">
          <ModelIcon v-if="chip.iconModel" :model="chip.iconModel" size="15px" />
          <svg v-else-if="chip.customIcon === 'stepfun'" viewBox="0 0 24 24" class="h-4 w-4" fill="none">
            <rect x="2" y="2" width="20" height="20" rx="5" fill="#2563EB" />
            <path d="M7 15.5h4v-3h3v-3h3" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
            <circle cx="17" cy="9.5" r="1.4" fill="#38BDF8" />
          </svg>
          <svg v-else-if="chip.customIcon === 'mimo'" viewBox="0 0 24 24" class="h-4 w-4" fill="none">
            <rect x="2" y="2" width="20" height="20" rx="5" fill="#FF6900" />
            <path d="M6.5 16V9.2c0-.7.5-1.2 1.2-1.2h4.2c1.3 0 2.1.8 2.1 2.1V16h-2v-5.6c0-.4-.2-.6-.6-.6H8.5V16h-2zm3.4 0v-4.2h1.8V16H9.9zm5.6 0V8h2v8h-2z" fill="#fff" />
          </svg>
        </span>
        <span class="hf-chip-name">{{ chip.name }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import ModelIcon from '@/components/common/ModelIcon.vue'

interface Props {
  apiBaseUrl?: string
  brandName?: string
  brandSub?: string
  modelCount?: number
  brandCount?: number
}

const props = withDefaults(defineProps<Props>(), {
  apiBaseUrl: 'https://api.starriver.ai/v1',
  brandName: '星河基座',
  brandSub: 'STARRIVER',
  modelCount: 211,
  brandCount: 22
})

const displayBaseUrl = computed(() => props.apiBaseUrl || 'https://api.starriver.ai/v1')

// ==================== STATIC TIMELINE DATA ====================
const DURATION = 30.0
const STAGE_W = 640
const STAGE_H = 480

const HOOK_BRANDS = [
  { name: 'ChatGPT', iconModel: 'gpt-4o', start: 0.3 },
  { name: 'Claude', iconModel: 'claude-3', start: 1.1 },
  { name: 'Gemini', iconModel: 'gemini-2.5', start: 1.9 },
  { name: 'DeepSeek', iconModel: 'deepseek-chat', start: 2.7 }
]

const HOOK_SUB_CHARS = Array.from('明天又换一个？')
const BRAND_SUB_CHARS = Array.from('一个 API Key，调用全平台模型')
const ASK_TITLE_CHARS = Array.from('Ask')
const ASK_SUB_CHARS = Array.from('说出需求')

const orbitSubChars = computed(() =>
  Array.from(`来自 ${props.brandCount} 家厂商，一个 API Key 全部可用`)
)

const CHAT_MENU_MODELS = [
  { id: 'gpt-6.2-astra', iconModel: 'gpt-4o' },
  { id: 'claude-fable-5-2', iconModel: 'claude-3' },
  { id: 'gemini-4-carbon', iconModel: 'gemini-2.5' },
  { id: 'deepseek-v4-pro', iconModel: 'deepseek-chat' },
  { id: 'qwen4-max', iconModel: 'qwen-max' },
  { id: 'kimi-k3.1-pro', iconModel: 'moonshot-v1' }
]

const CHAT_INPUT_PROMPT = '帮我把这周的周报整理成三条要点'
const CHAT_BOT1_REPLY =
  '好的，三条要点如下：\n1. 新版本已上线，用户反馈积极\n2. 支付流程完成重构\n3. 下周开始灰度测试'
const CHAT_BOT2_REPLY =
  '支付流程这周完成了重构：\n步骤从 6 步减到 4 步，失败率明显下降\n下周随新版本一起灰度上线'

const CODE_RUN_MODELS = [
  { id: 'claude-fable-5-2', latency: '0.8s', editAt: 20.4, logAt: 20.95 },
  { id: 'gpt-6.2-astra', latency: '0.9s', editAt: 21.35, logAt: 21.91 },
  { id: 'gemini-4-carbon', latency: '1.1s', editAt: 22.15, logAt: 22.71 },
  { id: 'deepseek-v4-pro', latency: '0.7s', editAt: 22.95, logAt: 23.51 },
  { id: 'qwen4-max', latency: '0.8s', editAt: 23.75, logAt: 24.31 }
]

const ORBIT_CHIPS: { name: string; iconModel?: string; customIcon?: 'stepfun' | 'mimo' }[] = [
  { name: 'ChatGPT', iconModel: 'gpt-4o' },
  { name: 'Claude', iconModel: 'claude-3' },
  { name: '通义千问', iconModel: 'qwen-max' },
  { name: '腾讯混元', iconModel: 'hunyuan' },
  { name: 'Kimi', iconModel: 'moonshot-v1' },
  { name: '小米 MiMo', customIcon: 'mimo' },
  { name: 'MiniMax', iconModel: 'minimax' },
  { name: '阶跃星辰', customIcon: 'stepfun' },
  { name: '智谱 GLM', iconModel: 'glm-4' },
  { name: '豆包', iconModel: 'doubao' },
  { name: 'Gemini', iconModel: 'gemini-2.5' },
  { name: 'DeepSeek', iconModel: 'deepseek-chat' }
]

// ==================== TEMPLATE REFS ====================
const stageRef = ref<HTMLElement | null>(null)
const canvasRef = ref<HTMLCanvasElement | null>(null)
const frameRef = ref<HTMLElement | null>(null)
const isLive = ref(false)

const hookGroupRef = ref<HTMLElement | null>(null)
const hookRowRef = ref<HTMLElement | null>(null)
const hookPrefixRef = ref<HTMLElement | null>(null)
const hookBrandRefs: (HTMLElement | null)[] = []
const hookSubRef = ref<HTMLElement | null>(null)
const hookSubCharRefs: (HTMLElement | null)[] = []

const brandWordmarkRef = ref<HTMLElement | null>(null)
const brandSubRef = ref<HTMLElement | null>(null)
const brandSubCharRefs: (HTMLElement | null)[] = []

const askGroupRef = ref<HTMLElement | null>(null)
const askTitleCharRefs: (HTMLElement | null)[] = []
const askSubCharRefs: (HTMLElement | null)[] = []

const chatPillRef = ref<HTMLElement | null>(null)
const codePillRef = ref<HTMLElement | null>(null)

const chatWinRef = ref<HTMLElement | null>(null)
const chatEmptyRef = ref<HTMLElement | null>(null)
const chatScrollRef = ref<HTMLElement | null>(null)
const msgUser1Ref = ref<HTMLElement | null>(null)
const msgBot1Ref = ref<HTMLElement | null>(null)
const msgBot1TextRef = ref<HTMLElement | null>(null)
const msgUser2Ref = ref<HTMLElement | null>(null)
const msgBot2Ref = ref<HTMLElement | null>(null)
const msgBot2TextRef = ref<HTMLElement | null>(null)
const chatMenuRef = ref<HTMLElement | null>(null)
const chatMenuItemRefs: (HTMLElement | null)[] = []
const menuCheckOldRef = ref<SVGElement | null>(null)
const menuCheckNewRef = ref<SVGElement | null>(null)
const chatInputPlaceholderRef = ref<HTMLElement | null>(null)
const chatInputTypedRef = ref<HTMLElement | null>(null)
const chatCaretRef = ref<HTMLElement | null>(null)
const chatModelPillRef = ref<HTMLElement | null>(null)
const chatPillOldRef = ref<HTMLElement | null>(null)
const chatPillNewRef = ref<HTMLElement | null>(null)
const chatSendBtnRef = ref<HTMLElement | null>(null)
const cursorRef = ref<HTMLElement | null>(null)

const codeWinRef = ref<HTMLElement | null>(null)
const codeModelRef = ref<HTMLElement | null>(null)
const termWinRef = ref<HTMLElement | null>(null)
const termLineRefs: (HTMLElement | null)[] = []

const orbitHeadRef = ref<HTMLElement | null>(null)
const orbitCountRef = ref<HTMLElement | null>(null)
const orbitSubCharRefs: (HTMLElement | null)[] = []
const orbitInputRef = ref<HTMLElement | null>(null)
const orbitChipRefs: (HTMLElement | null)[] = []

function setRef(arr: (HTMLElement | null)[], idx: number, el: unknown) {
  arr[idx] = el instanceof HTMLElement ? el : null
}

function setMenuCheckOldRef(el: unknown) {
  menuCheckOldRef.value = el instanceof SVGElement ? el : null
}

function setMenuCheckNewRef(el: unknown) {
  menuCheckNewRef.value = el instanceof SVGElement ? el : null
}

// ==================== MATH & EASING ====================
const clamp = (v: number, lo: number, hi: number) => (v < lo ? lo : v > hi ? hi : v)
const norm = (t: number, a: number, b: number) => clamp((t - a) / (b - a), 0, 1)
const easeOutCubic = (x: number) => 1 - Math.pow(1 - x, 3)
const easeInCubic = (x: number) => x * x * x
const easeInOutCubic = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2)
const easeOutExpo = (x: number) => (x >= 1 ? 1 : 1 - Math.pow(2, -10 * x))
const lerp = (a: number, b: number, t: number) => a + (b - a) * t
const envelope = (t: number, a1: number, a2: number, b1: number, b2: number) =>
  Math.min(easeOutCubic(norm(t, a1, a2)), 1 - easeInCubic(norm(t, b1, b2)))

function mulberry32(seed: number) {
  let a = seed >>> 0
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function setEl(el: HTMLElement | null, opacity: number, transform = '', blurPx = 0) {
  if (!el) return
  if (opacity <= 0.003) {
    if (el.style.visibility !== 'hidden') {
      el.style.visibility = 'hidden'
      el.style.opacity = '0'
    }
    return
  }
  if (el.style.visibility !== 'visible') {
    el.style.visibility = 'visible'
  }
  el.style.opacity = opacity.toFixed(3)
  el.style.transform = transform
  el.style.filter = blurPx > 0.08 ? `blur(${blurPx.toFixed(1)}px)` : ''
}

function animateChars(
  chars: (HTMLElement | null)[],
  t: number,
  start: number,
  dur: number,
  step: number,
  yOffset = 8,
  blur = 8
) {
  for (let i = 0; i < chars.length; i++) {
    const el = chars[i]
    if (!el) continue
    const p = easeOutCubic(norm(t, start + i * step, start + i * step + dur))
    el.style.opacity = p.toFixed(3)
    el.style.transform = `translateY(${((1 - p) * yOffset).toFixed(2)}px)`
    el.style.filter = p < 0.99 ? `blur(${((1 - p) * blur).toFixed(1)}px)` : ''
  }
}

// ==================== CANVAS PARTICLE & STARFIELD DATA ====================
interface WarpStar {
  x: number
  y: number
  z: number
  bright: boolean
  w: number
}

interface AmbientStar {
  x: number
  y: number
  s: number
  w: number
  p: number
  a: number
}

interface PlanetParticle {
  sx: number
  sy: number
  tx: number
  ty: number
  tz: number
  delay: number
  size: number
  color: string
  phase: number
}

const PLANET_COLORS = ['#60a5fa', '#818cf8', '#22d3ee', '#a78bfa', '#93c5fd', '#e0e7ff']

const warpStars: WarpStar[] = []
const ambientStars: AmbientStar[] = []
const planetParticles: PlanetParticle[] = []

function initSceneData() {
  warpStars.length = 0
  ambientStars.length = 0
  planetParticles.length = 0

  // 420 warp stars
  const randWarp = mulberry32(0x1352840)
  for (let i = 0; i < 420; i++) {
    const angle = randWarp() * Math.PI * 2
    const r = 0.06 + 1.2 * Math.pow(randWarp(), 0.7)
    warpStars.push({
      x: Math.cos(angle) * r,
      y: Math.sin(angle) * r * 0.8,
      z: 0.15 + randWarp() * 2.85,
      bright: i % 4 === 0,
      w: 0.45 + randWarp() * 0.75
    })
  }

  // 150 ambient stars
  const randAmb = mulberry32(0x9182736)
  for (let i = 0; i < 150; i++) {
    ambientStars.push({
      x: randAmb() * STAGE_W,
      y: randAmb() * STAGE_H,
      s: 0.7 + randAmb() * 1.4,
      w: 0.8 + randAmb() * 2.1,
      p: randAmb() * Math.PI * 2,
      a: 0.25 + randAmb() * 0.65
    })
  }

  // 1150 3D planet particles (44% sphere, 46% ring, 10% outer dust)
  const randP = mulberry32(4062026)
  const totalP = 1150
  for (let i = 0; i < totalP; i++) {
    const ratio = i / totalP
    let tx = 0
    let ty = 0
    let tz = 0
    if (ratio < 0.44) {
      // Sphere surface
      const u = randP() * 2 - 1
      const theta = randP() * Math.PI * 2
      const rad = 0.94 + randP() * 0.12
      const s = Math.sqrt(Math.max(0, 1 - u * u))
      tx = rad * s * Math.cos(theta)
      ty = rad * u
      tz = rad * s * Math.sin(theta)
    } else if (ratio < 0.9) {
      // Tilted ring
      const theta = randP() * Math.PI * 2
      const rad = 1.45 + randP() * 0.56
      const thickness = (randP() - 0.5) * 0.08
      tx = rad * Math.cos(theta)
      ty = thickness
      tz = rad * Math.sin(theta)
    } else {
      // Outer dust
      const theta = randP() * Math.PI * 2
      const rad = 2.05 + randP() * 1.15
      tx = rad * Math.cos(theta)
      ty = (randP() - 0.5) * 1.2
      tz = rad * Math.sin(theta)
    }
    planetParticles.push({
      sx: randP() * STAGE_W,
      sy: randP() * STAGE_H,
      tx,
      ty,
      tz,
      delay: randP() * 0.45,
      size: 0.9 + randP() * 1.35,
      color: PLANET_COLORS[i % PLANET_COLORS.length],
      phase: randP() * Math.PI * 2
    })
  }
}

let horizonCanvas: HTMLCanvasElement | null = null

function createHorizonCanvas(): HTMLCanvasElement | null {
  if (typeof document === 'undefined') return null
  const c = document.createElement('canvas')
  c.width = STAGE_W
  c.height = 210
  const ctx = c.getContext('2d')
  if (!ctx) return null

  // Outer atmospheric glow
  const glow = ctx.createRadialGradient(320, 692, 608, 320, 692, 680)
  glow.addColorStop(0, 'rgba(99, 102, 241, 0.34)')
  glow.addColorStop(0.45, 'rgba(56, 189, 248, 0.14)')
  glow.addColorStop(1, 'rgba(56, 189, 248, 0)')
  ctx.fillStyle = glow
  ctx.fillRect(0, 0, STAGE_W, 210)

  // Planet dome fill
  ctx.save()
  ctx.beginPath()
  ctx.arc(320, 692, 620, Math.PI, Math.PI * 2)
  ctx.closePath()
  const dome = ctx.createLinearGradient(0, 72, 0, 210)
  dome.addColorStop(0, '#1b2350')
  dome.addColorStop(0.22, '#0d1433')
  dome.addColorStop(0.55, '#060917')
  dome.addColorStop(1, '#03050b')
  ctx.fillStyle = dome
  ctx.fill()
  ctx.restore()

  // Crisp neon rim
  ctx.save()
  ctx.beginPath()
  ctx.arc(320, 692, 620, Math.PI * 1.15, Math.PI * 1.85)
  const rim = ctx.createLinearGradient(60, 0, 580, 0)
  rim.addColorStop(0, 'rgba(167, 139, 250, 0)')
  rim.addColorStop(0.25, '#a78bfa')
  rim.addColorStop(0.5, '#eef2ff')
  rim.addColorStop(0.75, '#67e8f9')
  rim.addColorStop(1, 'rgba(103, 232, 249, 0)')
  ctx.strokeStyle = rim
  ctx.lineWidth = 1.6
  ctx.shadowColor = '#818cf8'
  ctx.shadowBlur = 14
  ctx.stroke()
  ctx.restore()

  return c
}

function warpSpeed(t: number): number {
  if (t < 3.5) return 0.35 + 0.24 * t
  if (t < 4.4) {
    const p = (t - 3.5) / 0.9
    return 1.19 + 5.81 * p * p * p
  }
  if (t < 4.62) return lerp(7.0, 0.05, norm(t, 4.4, 4.62))
  if (t < 29.15) return 0.05
  return lerp(0.05, 0.35, easeInCubic(norm(t, 29.15, 30.0)))
}

function drawCanvas(ctx: CanvasRenderingContext2D, t: number, dt: number) {
  ctx.clearRect(0, 0, STAGE_W, STAGE_H)

  // 1. Warp Stars
  const spd = warpSpeed(t)
  const warpVis =
    t < 4.85
      ? 1 - easeInCubic(norm(t, 4.35, 4.85))
      : t > 28.95
        ? easeOutCubic(norm(t, 28.95, 29.85))
        : 0

  if (warpVis > 0.005) {
    const step = dt * spd * 1.15
    const trail = Math.min(0.45, spd * 0.058)
    ctx.lineCap = 'round'
    for (let i = 0; i < warpStars.length; i++) {
      const s = warpStars[i]
      s.z -= step
      if (s.z <= 0.08) s.z += 2.92
      const z2 = s.z + trail
      const x1 = 320 + (s.x / s.z) * 96
      const y1 = 226 + (s.y / s.z) * 96
      const x2 = 320 + (s.x / z2) * 96
      const y2 = 226 + (s.y / z2) * 96
      if ((x1 < -20 && x2 < -20) || (x1 > 660 && x2 > 660) || (y1 < -20 && y2 < -20) || (y1 > 500 && y2 > 500)) {
        continue
      }
      const alpha = clamp((1 - s.z / 3.0) * warpVis * (s.bright ? 0.92 : 0.62), 0, 1)
      ctx.strokeStyle = s.bright ? `rgba(241,245,255,${alpha.toFixed(3)})` : `rgba(185,198,255,${alpha.toFixed(3)})`
      ctx.lineWidth = s.w * (0.75 + (1 - s.z / 3.0) * 0.6)
      ctx.beginPath()
      ctx.moveTo(x2, y2)
      ctx.lineTo(x1, y1)
      ctx.stroke()
    }
  }

  // 2. Ambient Twinkling Stars (7.6s ~ 29.8s)
  const ambVis = envelope(t, 7.6, 8.8, 29.1, 29.85)
  if (ambVis > 0.005) {
    for (let i = 0; i < ambientStars.length; i++) {
      const s = ambientStars[i]
      let x = (s.x - t * 2.2) % STAGE_W
      if (x < 0) x += STAGE_W
      const twinkle = 0.55 + 0.45 * Math.sin(t * s.w + s.p)
      const alpha = s.a * twinkle * ambVis
      ctx.fillStyle = `rgba(219, 228, 255, ${alpha.toFixed(3)})`
      ctx.fillRect(x, s.y, s.s, s.s)
    }
  }

  // 3. Warp Flash (4.24s ~ 4.9s)
  if (t >= 4.2 && t <= 4.95) {
    const flashP = t < 4.46 ? easeOutCubic(norm(t, 4.24, 4.46)) : 1 - easeOutCubic(norm(t, 4.46, 4.9))
    if (flashP > 0.005) {
      ctx.save()
      ctx.globalCompositeOperation = 'lighter'
      const g = ctx.createRadialGradient(320, 226, 0, 320, 226, 300)
      g.addColorStop(0, `rgba(224,231,255,${(0.7 * flashP).toFixed(3)})`)
      g.addColorStop(0.35, `rgba(129,140,248,${(0.28 * flashP).toFixed(3)})`)
      g.addColorStop(1, 'rgba(129,140,248,0)')
      ctx.fillStyle = g
      ctx.fillRect(0, 0, STAGE_W, STAGE_H)
      ctx.restore()
    }
  }

  // 4. 3D Particle Planet (4.3s ~ 8.9s)
  if (t >= 4.3 && t <= 8.9) {
    const planetOut = 1 - easeInCubic(norm(t, 8.05, 8.82))
    const shiftP = easeInOutCubic(norm(t, 6.2, 6.9))
    const cx = lerp(320, 198, shiftP)
    const cy = 228
    const radiusScale = 54
    const rotY = (t - 4.3) * 0.42
    const tiltX = 0.38
    const tiltZ = -0.26
    const cosY = Math.cos(rotY)
    const sinY = Math.sin(rotY)
    const cosX = Math.cos(tiltX)
    const sinX = Math.sin(tiltX)
    const cosZ = Math.cos(tiltZ)
    const sinZ = Math.sin(tiltZ)

    for (let i = 0; i < planetParticles.length; i++) {
      const p = planetParticles[i]
      const appear = easeOutCubic(norm(t, 4.35 + p.delay * 0.5, 4.8 + p.delay * 0.5))
      const gather = easeInOutCubic(norm(t, 4.72 + p.delay, 5.9 + p.delay))
      const alpha = appear * planetOut
      if (alpha <= 0.01) continue

      // 3D rotation
      const x1 = p.tx * cosY - p.tz * sinY
      const z1 = p.tx * sinY + p.tz * cosY
      const y1 = p.ty * cosX - z1 * sinX
      const z2 = p.ty * sinX + z1 * cosX
      const x2 = x1 * cosZ - y1 * sinZ
      const y2 = x1 * sinZ + y1 * cosZ

      const persp = 4.2 / (4.2 - z2 * 0.55)
      const gx = cx + x2 * radiusScale * persp
      const gy = cy + y2 * radiusScale * persp

      const floatX = p.sx + Math.sin(t * 1.4 + p.phase) * 6
      const floatY = p.sy + Math.cos(t * 1.2 + p.phase) * 6
      const px = lerp(floatX, gx, gather)
      const py = lerp(floatY, gy, gather)
      const depthAlpha = clamp(0.42 + (z2 + 1.5) * 0.24, 0.25, 1) * alpha

      ctx.globalAlpha = depthAlpha
      ctx.fillStyle = p.color
      ctx.beginPath()
      ctx.arc(px, py, p.size * (0.7 + persp * 0.3), 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.globalAlpha = 1
  }

  // 5. Planet Horizon Arc (8.3s ~ 25.8s)
  if (horizonCanvas && t >= 8.25 && t <= 25.8) {
    let hy = 570
    if (t < 9.6) {
      hy = lerp(570, 392, easeOutCubic(norm(t, 8.3, 9.6)))
    } else if (t < 19.6) {
      hy = 392
    } else if (t < 20.6) {
      hy = lerp(392, 424, easeInOutCubic(norm(t, 19.6, 20.6)))
    } else if (t < 24.6) {
      hy = 424
    } else {
      hy = lerp(424, 570, easeInCubic(norm(t, 24.6, 25.7)))
    }
    ctx.drawImage(horizonCanvas, 0, hy - 72)
  }
}

// ==================== DOM TIMELINE ENGINE ====================
function renderDomTimeline(t: number) {
  // ---------- ACT 1: HOOK (0.0s - 4.7s) ----------
  const hookOut = easeInCubic(norm(t, 4.08, 4.52))
  const hookVis = t < 4.58 ? 1 - hookOut : 0
  if (hookVis > 0.003) {
    const scale = 1 + hookOut * 0.14
    setEl(hookGroupRef.value, hookVis, `scale(${scale.toFixed(3)})`, hookOut * 7)

    const prefixIn = easeOutCubic(norm(t, 0.12, 0.55))
    setEl(hookPrefixRef.value, prefixIn, `translateY(${((1 - prefixIn) * 10).toFixed(1)}px)`, (1 - prefixIn) * 6)

    for (let i = 0; i < HOOK_BRANDS.length; i++) {
      const b = HOOK_BRANDS[i]
      const nextStart = i < HOOK_BRANDS.length - 1 ? HOOK_BRANDS[i + 1].start : 4.55
      const enterP = easeOutCubic(norm(t, b.start, b.start + 0.32))
      const exitP = i < HOOK_BRANDS.length - 1 ? easeInCubic(norm(t, nextStart - 0.08, nextStart + 0.22)) : 0
      const op = enterP * (1 - exitP)
      const y = (1 - enterP) * 18 - exitP * 18
      const bl = (1 - enterP) * 6 + exitP * 6
      setEl(hookBrandRefs[i], op, `translateY(${y.toFixed(1)}px)`, bl)
    }

    const subIn = norm(t, 3.25, 3.45)
    setEl(hookSubRef.value, subIn > 0 ? 1 : 0)
    if (subIn > 0) {
      animateChars(hookSubCharRefs, t, 3.3, 0.45, 0.05, 8, 6)
    }
  } else {
    setEl(hookGroupRef.value, 0)
  }

  // ---------- ACT 2: BRAND (4.5s - 8.8s) ----------
  const brandIn = easeOutCubic(norm(t, 6.25, 7.0))
  const brandOut = easeInCubic(norm(t, 8.05, 8.6))
  const brandOp = brandIn * (1 - brandOut)
  if (brandOp > 0.003) {
    const x = (1 - brandIn) * 46
    const y = -brandOut * 26
    const bl = (1 - brandIn) * 10 + brandOut * 6
    setEl(brandWordmarkRef.value, brandOp, `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`, bl)
  } else {
    setEl(brandWordmarkRef.value, 0)
  }

  const brandSubOut = 1 - brandOut
  if (t >= 6.9 && t <= 8.65 && brandSubOut > 0.003) {
    setEl(brandSubRef.value, brandSubOut, `translateY(${(-brandOut * 22).toFixed(1)}px)`, brandOut * 5)
    animateChars(brandSubCharRefs, t, 6.95, 0.42, 0.035, 8, 6)
  } else {
    setEl(brandSubRef.value, 0)
  }

  // ---------- ACT 3: ASK (8.4s - 10.4s) ----------
  const askOut = easeInCubic(norm(t, 9.8, 10.22))
  const askVis = t >= 8.55 && t <= 10.28 ? 1 - askOut : 0
  if (askVis > 0.003) {
    const sc = lerp(1.05, 1.0, easeOutCubic(norm(t, 8.6, 9.5)))
    setEl(askGroupRef.value, askVis, `translateY(${(-askOut * 40).toFixed(1)}px) scale(${sc.toFixed(3)})`, askOut * 8)
    animateChars(askTitleCharRefs, t, 8.6, 0.52, 0.09, 14, 10)
    animateChars(askSubCharRefs, t, 9.05, 0.44, 0.06, 8, 6)
  } else {
    setEl(askGroupRef.value, 0)
  }

  // ---------- TOP STATUS PILLS ----------
  const chatPillOp = envelope(t, 17.2, 17.6, 19.35, 19.8)
  setEl(chatPillRef.value, chatPillOp, `translate(-50%, ${((1 - chatPillOp) * -8).toFixed(1)}px)`)

  const codePillOp = envelope(t, 20.0, 20.4, 24.55, 24.95)
  setEl(codePillRef.value, codePillOp, `translate(-50%, ${((1 - codePillOp) * -8).toFixed(1)}px)`)

  // ---------- ACT 4: AI CHAT WINDOW (9.9s - 20.1s) ----------
  const chatIn = easeOutCubic(norm(t, 10.1, 10.95))
  const chatOut = easeInCubic(norm(t, 19.4, 20.0))
  const chatOp = t >= 10.05 && t <= 20.05 ? chatIn * (1 - chatOut) : 0
  if (chatOp > 0.003) {
    const y = (1 - chatIn) * 70 + chatOut * 42
    const rx = (1 - chatIn) * 16 - chatOut * 8
    const sc = lerp(0.94, 1.0, chatIn) * lerp(1.0, 0.96, chatOut)
    setEl(
      chatWinRef.value,
      chatOp,
      `translate3d(0, ${y.toFixed(1)}px, 0) rotateX(${rx.toFixed(2)}deg) scale(${sc.toFixed(3)})`,
      chatOut * 5
    )

    // Empty state fades out on first send (12.42s)
    const emptyOp = 1 - easeInCubic(norm(t, 12.38, 12.66))
    setEl(chatEmptyRef.value, emptyOp, `translateY(${((1 - emptyOp) * -14).toFixed(1)}px)`)

    // Input typing (11.0s ~ 12.25s) then cleared at 12.45s
    const typingActive = t >= 11.0 && t < 12.45
    if (chatInputPlaceholderRef.value && chatInputTypedRef.value && chatCaretRef.value) {
      if (typingActive) {
        const count = Math.floor(norm(t, 11.0, 12.25) * CHAT_INPUT_PROMPT.length)
        chatInputTypedRef.value.textContent = CHAT_INPUT_PROMPT.slice(0, count)
        chatInputPlaceholderRef.value.style.display = 'none'
        chatCaretRef.value.style.opacity = Math.sin(t * 14) > -0.2 ? '1' : '0'
      } else {
        chatInputTypedRef.value.textContent = ''
        chatInputPlaceholderRef.value.style.display = 'inline'
        chatCaretRef.value.style.opacity = '0'
      }
    }

    // Send button highlight & press bounce
    if (chatSendBtnRef.value) {
      const activeSend = t >= 11.15 && t < 12.62
      chatSendBtnRef.value.classList.toggle('is-active', activeSend)
      let btnScale = 1
      if (t >= 12.38 && t <= 12.62) {
        const bp = norm(t, 12.38, 12.62)
        btnScale = bp < 0.5 ? lerp(1, 0.86, bp * 2) : lerp(0.86, 1, (bp - 0.5) * 2)
      }
      chatSendBtnRef.value.style.transform = `scale(${btnScale.toFixed(3)})`
    }

    // Chat scroll shift when 2nd turn arrives
    if (chatScrollRef.value) {
      const scrollY = easeInOutCubic(norm(t, 17.35, 18.2)) * -108
      chatScrollRef.value.style.transform = `translateY(${scrollY.toFixed(1)}px)`
    }

    // Messages
    const u1 = easeOutCubic(norm(t, 12.48, 12.82))
    setEl(msgUser1Ref.value, u1, `translateY(${((1 - u1) * 14).toFixed(1)}px)`)

    const b1 = easeOutCubic(norm(t, 12.86, 13.1))
    setEl(msgBot1Ref.value, b1, `translateY(${((1 - b1) * 10).toFixed(1)}px)`)
    if (msgBot1TextRef.value) {
      const len = Math.floor(norm(t, 12.9, 14.85) * CHAT_BOT1_REPLY.length)
      msgBot1TextRef.value.textContent = CHAT_BOT1_REPLY.slice(0, len)
    }

    const u2 = easeOutCubic(norm(t, 17.45, 17.78))
    setEl(msgUser2Ref.value, u2, `translateY(${((1 - u2) * 14).toFixed(1)}px)`)

    const b2 = easeOutCubic(norm(t, 17.82, 18.06))
    setEl(msgBot2Ref.value, b2, `translateY(${((1 - b2) * 10).toFixed(1)}px)`)
    if (msgBot2TextRef.value) {
      const len = Math.floor(norm(t, 17.85, 19.3) * CHAT_BOT2_REPLY.length)
      msgBot2TextRef.value.textContent = CHAT_BOT2_REPLY.slice(0, len)
    }

    // Model selector pill swap (16.88s ~ 17.28s)
    const swapP = easeInOutCubic(norm(t, 16.88, 17.28))
    setEl(chatPillOldRef.value, 1 - swapP, `translateY(${(-swapP * 14).toFixed(1)}px)`, swapP * 4)
    setEl(chatPillNewRef.value, swapP, `translateY(${((1 - swapP) * 14).toFixed(1)}px)`, (1 - swapP) * 4)

    if (chatModelPillRef.value) {
      let pillScale = 1
      if (t >= 15.82 && t <= 16.02) {
        const cp = norm(t, 15.82, 16.02)
        pillScale = cp < 0.5 ? lerp(1, 0.94, cp * 2) : lerp(0.94, 1, (cp - 0.5) * 2)
      }
      chatModelPillRef.value.style.transform = `scale(${pillScale.toFixed(3)})`
      chatModelPillRef.value.classList.toggle('is-glow', t >= 16.95 && t <= 18.6)
    }

    // Dropdown menu (15.95s ~ 17.05s)
    const menuIn = easeOutCubic(norm(t, 15.94, 16.22))
    const menuOut = easeInCubic(norm(t, 16.86, 17.06))
    const menuOp = t >= 15.92 && t <= 17.08 ? menuIn * (1 - menuOut) : 0
    setEl(
      chatMenuRef.value,
      menuOp,
      `translateY(${((1 - menuIn) * 10 + menuOut * 6).toFixed(1)}px) scale(${lerp(0.95, 1, menuIn).toFixed(3)})`
    )

    // Highlight active menu row as cursor moves down to deepseek-v4-pro (idx 3)
    const hoverIdx = t < 16.35 ? 1 : t < 16.52 ? 2 : 3
    for (let i = 0; i < chatMenuItemRefs.length; i++) {
      const item = chatMenuItemRefs[i]
      if (!item) continue
      item.classList.toggle('is-hover', i === hoverIdx && menuOp > 0.2)
      item.classList.toggle('is-pressed', i === 3 && t >= 16.76 && t <= 16.92)
    }
    if (menuCheckOldRef.value) {
      menuCheckOldRef.value.style.opacity = t < 16.82 ? '1' : '0'
    }
    if (menuCheckNewRef.value) {
      menuCheckNewRef.value.style.opacity = t >= 16.82 ? '1' : '0'
    }
  } else {
    setEl(chatWinRef.value, 0)
  }

  // Animated Mouse Cursor (14.95s ~ 17.6s)
  const curOp = envelope(t, 14.95, 15.22, 17.18, 17.55)
  if (curOp > 0.003) {
    let cx = 590
    let cy = 460
    let cScale = 1
    if (t < 15.82) {
      const p = easeInOutCubic(norm(t, 14.95, 15.82))
      cx = lerp(590, 178, p)
      cy = lerp(460, 376, p)
    } else if (t < 16.05) {
      cx = 178
      cy = 376
      const p = norm(t, 15.82, 16.02)
      cScale = p < 0.5 ? lerp(1, 0.84, p * 2) : lerp(0.84, 1, (p - 0.5) * 2)
    } else if (t < 16.76) {
      const p = easeInOutCubic(norm(t, 16.12, 16.72))
      cx = lerp(178, 196, p)
      cy = lerp(376, 286, p)
    } else if (t < 16.95) {
      cx = 196
      cy = 286
      const p = norm(t, 16.76, 16.94)
      cScale = p < 0.5 ? lerp(1, 0.84, p * 2) : lerp(0.84, 1, (p - 0.5) * 2)
    } else {
      const p = easeInOutCubic(norm(t, 16.95, 17.55))
      cx = lerp(196, 260, p)
      cy = lerp(286, 330, p)
    }
    setEl(cursorRef.value, curOp, `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0) scale(${cScale.toFixed(3)})`)
  } else {
    setEl(cursorRef.value, 0)
  }

  // ---------- ACT 5: CODE + TERMINAL (19.9s - 25.3s) ----------
  const codeIn = easeOutCubic(norm(t, 20.0, 20.65))
  const codeOut = easeInCubic(norm(t, 24.6, 25.12))
  const codeOp = t >= 19.95 && t <= 25.18 ? codeIn * (1 - codeOut) : 0
  if (codeOp > 0.003) {
    const cy = (1 - codeIn) * 32 - codeOut * 40
    setEl(codeWinRef.value, codeOp, `translate3d(0, ${cy.toFixed(1)}px, 0)`, codeOut * 5)

    // Live model string rewrite in main.py
    if (codeModelRef.value) {
      let text = CODE_RUN_MODELS[0].id
      let selected = false
      for (let i = 1; i < CODE_RUN_MODELS.length; i++) {
        const m = CODE_RUN_MODELS[i]
        if (t >= m.editAt && t < m.editAt + 0.16) {
          text = CODE_RUN_MODELS[i - 1].id
          selected = true
          break
        } else if (t >= m.editAt + 0.16 && t < m.editAt + 0.52) {
          const p = norm(t, m.editAt + 0.16, m.editAt + 0.52)
          text = m.id.slice(0, Math.max(1, Math.ceil(p * m.id.length)))
          selected = false
          break
        } else if (t >= m.editAt + 0.52) {
          text = m.id
        }
      }
      codeModelRef.value.textContent = text
      codeModelRef.value.classList.toggle('is-selected', selected)
    }
  } else {
    setEl(codeWinRef.value, 0)
  }

  const termIn = easeOutCubic(norm(t, 20.18, 20.8))
  const termOut = easeInCubic(norm(t, 24.68, 25.18))
  const termOp = t >= 20.1 && t <= 25.22 ? termIn * (1 - termOut) : 0
  if (termOp > 0.003) {
    const ty = (1 - termIn) * 36 - termOut * 40
    setEl(termWinRef.value, termOp, `translate3d(0, ${ty.toFixed(1)}px, 0)`, termOut * 5)

    for (let i = 0; i < CODE_RUN_MODELS.length; i++) {
      const lp = easeOutCubic(norm(t, CODE_RUN_MODELS[i].logAt, CODE_RUN_MODELS[i].logAt + 0.28))
      setEl(termLineRefs[i], lp, `translateX(${((1 - lp) * -14).toFixed(1)}px)`)
    }
  } else {
    setEl(termWinRef.value, 0)
  }

  // ---------- ACT 6: 3D MODEL ORBIT FINALE (25.1s - 30.0s) ----------
  const orbitOut = easeInCubic(norm(t, 29.05, 29.92))
  const orbitActive = t >= 25.15 && t <= 29.98

  if (orbitActive) {
    const headIn = easeOutCubic(norm(t, 25.25, 25.85))
    const headOp = headIn * (1 - orbitOut)
    const headScale = lerp(0.95, 1, headIn) * lerp(1, 1.15, orbitOut)
    setEl(
      orbitHeadRef.value,
      headOp,
      `translateX(-50%) translateY(${((1 - headIn) * 14).toFixed(1)}px) scale(${headScale.toFixed(3)})`,
      orbitOut * 6
    )

    if (orbitCountRef.value) {
      const numP = easeOutExpo(norm(t, 25.35, 26.8))
      orbitCountRef.value.textContent = String(Math.round(numP * props.modelCount))
    }
    animateChars(orbitSubCharRefs, t, 25.75, 0.36, 0.028, 6, 5)

    const inIn = easeOutCubic(norm(t, 25.3, 25.92))
    const inOp = inIn * (1 - orbitOut)
    const inSc = lerp(0.92, 1, inIn) * lerp(1, 1.18, orbitOut)
    setEl(orbitInputRef.value, inOp, `scale(${inSc.toFixed(3)})`, (1 - inIn) * 6 + orbitOut * 7)

    // 12 Provider Chips on 3D Elliptical Orbit
    const cx = 320
    const cy = 280
    const rx = 248
    const ry = 112
    const rot = (t - 25.2) * 0.14
    const count = ORBIT_CHIPS.length

    for (let i = 0; i < count; i++) {
      const chipEl = orbitChipRefs[i]
      if (!chipEl) continue
      const flyIn = easeOutCubic(norm(t, 25.45 + i * 0.055, 26.05 + i * 0.055))
      const angle = (i / count) * Math.PI * 2 + Math.PI * 0.56 + rot
      const radialMult = lerp(1.85, 1.0, flyIn) * lerp(1.0, 2.35, orbitOut)

      const x = cx + Math.cos(angle) * rx * radialMult
      const y = cy + Math.sin(angle) * ry * radialMult
      const depth = (Math.sin(angle) + 1) / 2 // 0 (back/top) -> 1 (front/bottom)
      const depthScale = lerp(0.84, 1.04, depth)
      const depthOpacity = lerp(0.5, 1.0, depth)
      const finalOp = flyIn * (1 - orbitOut) * depthOpacity

      chipEl.style.zIndex = depth > 0.5 ? '3' : '1'
      setEl(
        chipEl,
        finalOp,
        `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%) scale(${depthScale.toFixed(3)})`,
        orbitOut * 6
      )
    }
  } else {
    setEl(orbitHeadRef.value, 0)
    setEl(orbitInputRef.value, 0)
    for (let i = 0; i < orbitChipRefs.length; i++) {
      setEl(orbitChipRefs[i], 0)
    }
  }
}

// ==================== LIFECYCLE & LOOP ====================
let rafId: number | null = null
let resizeObserver: ResizeObserver | null = null
let intersectionObserver: IntersectionObserver | null = null
let isVisible = true
let isDocVisible = true
let timelineSec = 0
let lastTs = 0
let scaleK = 1
let canvasCtx: CanvasRenderingContext2D | null = null

function updateStageScale() {
  const stage = stageRef.value
  const frame = frameRef.value
  const canvas = canvasRef.value
  if (!stage || !frame) return

  const width = stage.clientWidth || STAGE_W
  scaleK = width / STAGE_W
  frame.style.transform = `scale(${scaleK})`

  if (canvas) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const targetW = Math.max(1, Math.round(width * dpr))
    const targetH = Math.max(1, Math.round(width * (STAGE_H / STAGE_W) * dpr))
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW
      canvas.height = targetH
    }
    canvasCtx = canvas.getContext('2d')
    if (canvasCtx) {
      canvasCtx.setTransform(scaleK * dpr, 0, 0, scaleK * dpr, 0, 0)
    }
  }
}

function tick(ts: number) {
  if (!isVisible || !isDocVisible) {
    rafId = null
    return
  }
  if (!lastTs) lastTs = ts
  const dt = Math.min((ts - lastTs) / 1000, 0.05)
  lastTs = ts
  timelineSec = (timelineSec + dt) % DURATION

  if (canvasCtx) {
    drawCanvas(canvasCtx, timelineSec, dt)
  }
  renderDomTimeline(timelineSec)
  rafId = window.requestAnimationFrame(tick)
}

function startLoop() {
  if (rafId !== null || !isVisible || !isDocVisible) return
  lastTs = 0
  rafId = window.requestAnimationFrame(tick)
}

function stopLoop() {
  if (rafId !== null) {
    window.cancelAnimationFrame(rafId)
    rafId = null
  }
}

function handleVisibilityChange() {
  isDocVisible = document.visibilityState !== 'hidden'
  if (isDocVisible) startLoop()
  else stopLoop()
}

onMounted(() => {
  initSceneData()
  horizonCanvas = createHorizonCanvas()
  updateStageScale()
  renderDomTimeline(0)
  isLive.value = true

  if (typeof ResizeObserver !== 'undefined' && stageRef.value) {
    resizeObserver = new ResizeObserver(() => updateStageScale())
    resizeObserver.observe(stageRef.value)
  }

  if (typeof IntersectionObserver !== 'undefined' && stageRef.value) {
    intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true
        if (isVisible) startLoop()
        else stopLoop()
      },
      { threshold: 0.02 }
    )
    intersectionObserver.observe(stageRef.value)
  }

  document.addEventListener('visibilitychange', handleVisibilityChange)
  startLoop()
})

onBeforeUnmount(() => {
  stopLoop()
  resizeObserver?.disconnect()
  intersectionObserver?.disconnect()
  document.removeEventListener('visibilitychange', handleVisibilityChange)
})
</script>

<style scoped>
.hf-stage {
  position: relative;
  width: 100%;
  aspect-ratio: 4 / 3;
  border-radius: 24px;
  overflow: hidden;
  isolation: isolate;
  contain: layout paint;
  pointer-events: none;
  user-select: none;
  background:
    radial-gradient(90% 55% at 50% 0%, rgba(49, 46, 129, 0.42) 0%, rgba(49, 46, 129, 0) 70%),
    radial-gradient(80% 45% at 50% 108%, rgba(79, 70, 229, 0.3) 0%, rgba(79, 70, 229, 0) 70%),
    #04060d;
  box-shadow:
    0 50px 90px -48px rgba(30, 41, 110, 0.7),
    0 18px 40px -28px rgba(37, 99, 235, 0.35),
    inset 0 0 0 1px rgba(255, 255, 255, 0.06);
  font-family: 'Inter', 'HarmonyOS Sans SC', 'PingFang SC', 'Microsoft YaHei', system-ui, sans-serif;
}

.hf-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  display: block;
}

.hf-frame {
  position: absolute;
  top: 0;
  left: 0;
  width: 640px;
  height: 480px;
  transform-origin: 0 0;
  perspective: 1000px;
  opacity: 0;
  transition: opacity 0.6s ease;
}

.hf-frame.is-live {
  opacity: 1;
}

.hf-layer {
  position: absolute;
  visibility: hidden;
  will-change: transform, opacity;
}

.hf-ch {
  display: inline-block;
  white-space: pre;
  opacity: 0;
}

/* White rounded logo tiles */
.hf-tile {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: #ffffff;
  flex-shrink: 0;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.25);
}

.hf-tile-lg {
  width: 34px;
  height: 34px;
  border-radius: 9px;
}

.hf-tile-sm {
  width: 24px;
  height: 24px;
  border-radius: 6px;
}

.hf-tile-xs {
  width: 18px;
  height: 18px;
  border-radius: 5px;
}

/* ==================== ACT 1: HOOK ==================== */
.hf-hook-group {
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.hf-hook-row {
  position: absolute;
  top: 204px;
  left: 0;
  right: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 14px;
}

.hf-hook-prefix {
  font-size: 30px;
  font-weight: 600;
  color: #c3cadc;
  letter-spacing: -0.01em;
}

.hf-hook-slot {
  position: relative;
  width: 196px;
  height: 42px;
}

.hf-hook-brand {
  position: absolute;
  inset: 0;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  visibility: hidden;
}

.hf-hook-brand-name {
  font-size: 30px;
  font-weight: 700;
  color: #ffffff;
  letter-spacing: -0.02em;
  white-space: nowrap;
}

.hf-hook-sub {
  position: absolute;
  top: 264px;
  left: 0;
  right: 0;
  text-align: center;
  font-size: 16px;
  font-weight: 500;
  color: #8e97ad;
  letter-spacing: 0.04em;
}

/* ==================== ACT 2: BRAND ==================== */
.hf-wordmark {
  top: 184px;
  left: 312px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.hf-wordmark-cn {
  font-size: 48px;
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: 0.02em;
  background: linear-gradient(180deg, #ffffff 20%, #c7d2fe 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.hf-wordmark-en {
  margin-top: 6px;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.46em;
  color: #8b93a8;
  padding-left: 2px;
}

.hf-brand-sub {
  top: 306px;
  left: 0;
  right: 0;
  text-align: center;
  font-size: 16px;
  font-weight: 500;
  color: #aab3c7;
  letter-spacing: 0.03em;
}

/* ==================== ACT 3: ASK ==================== */
.hf-ask-group {
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.hf-ask-title {
  position: absolute;
  top: 120px;
  font-size: 112px;
  font-weight: 200;
  line-height: 1;
  color: #ffffff;
  letter-spacing: -0.03em;
}

.hf-ask-sub {
  position: absolute;
  top: 258px;
  font-size: 17px;
  font-weight: 600;
  letter-spacing: 0.14em;
  color: #b2bacc;
}

/* ==================== TOP STATUS PILLS ==================== */
.hf-top-pill {
  top: 16px;
  left: 50%;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 5px 14px;
  border-radius: 999px;
  background: rgba(15, 20, 38, 0.88);
  border: 1px solid rgba(129, 140, 248, 0.3);
  color: #e2e8f0;
  font-size: 12px;
  font-weight: 600;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.45);
  z-index: 8;
}

.hf-pill-dot {
  width: 7px;
  height: 7px;
  border-radius: 999px;
  background: linear-gradient(135deg, #818cf8, #22d3ee);
  box-shadow: 0 0 8px #6366f1;
}

/* ==================== SHARED WINDOW FRAME ==================== */
.hf-window {
  border-radius: 16px;
  background: linear-gradient(180deg, rgba(21, 25, 44, 0.97), rgba(12, 15, 28, 0.97));
  border: 1px solid rgba(255, 255, 255, 0.09);
  box-shadow:
    0 40px 80px -30px rgba(0, 0, 0, 0.8),
    0 30px 90px -40px rgba(79, 70, 229, 0.55);
  overflow: hidden;
}

/* ==================== ACT 4: AI CHAT ==================== */
.hf-chat {
  top: 64px;
  left: 56px;
  width: 528px;
  height: 336px;
  display: flex;
  flex-direction: column;
}

.hf-chat-head {
  height: 40px;
  padding: 0 14px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid rgba(255, 255, 255, 0.07);
  flex-shrink: 0;
}

.hf-chat-head-left {
  display: flex;
  align-items: center;
  gap: 8px;
}

.hf-planet-badge {
  width: 22px;
  height: 22px;
  border-radius: 7px;
  background: rgba(99, 102, 241, 0.16);
  border: 1px solid rgba(129, 140, 248, 0.3);
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.hf-planet-badge-lg {
  width: 36px;
  height: 36px;
  border-radius: 11px;
}

.hf-chat-title {
  font-size: 12.5px;
  font-weight: 600;
  color: #f1f5f9;
}

.hf-chat-new-badge {
  font-size: 10.5px;
  color: #94a3b8;
  padding: 3px 9px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: rgba(255, 255, 255, 0.04);
}

.hf-chat-body {
  position: relative;
  flex: 1;
  overflow: hidden;
  padding: 12px 16px;
}

.hf-chat-empty {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
}

.hf-chat-empty-text {
  font-size: 15px;
  font-weight: 600;
  color: #e2e8f0;
}

.hf-chat-messages {
  display: flex;
  flex-direction: column;
  gap: 10px;
  will-change: transform;
}

.hf-msg-user {
  align-self: flex-end;
  max-width: 78%;
  padding: 7px 12px;
  border-radius: 12px 12px 3px 12px;
  background: rgba(99, 102, 241, 0.2);
  border: 1px solid rgba(129, 140, 248, 0.28);
  color: #eef2ff;
  font-size: 11.5px;
  line-height: 1.5;
  visibility: hidden;
}

.hf-msg-bot {
  align-self: flex-start;
  max-width: 88%;
  visibility: hidden;
}

.hf-msg-bot-head {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 4px;
}

.hf-msg-bot-model {
  font-size: 10.5px;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  color: #94a3b8;
}

.hf-msg-bot-text {
  white-space: pre-line;
  font-size: 11.5px;
  line-height: 1.58;
  color: #dbe4ff;
  padding-left: 24px;
}

.hf-chat-composer {
  margin: 0 12px 12px;
  padding: 9px 11px 8px;
  border-radius: 13px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.1);
  flex-shrink: 0;
}

.hf-chat-input-line {
  min-height: 20px;
  display: flex;
  align-items: center;
  font-size: 12px;
  margin-bottom: 8px;
}

.hf-chat-placeholder {
  color: #64748b;
}

.hf-chat-typed {
  color: #f8fafc;
}

.hf-caret {
  display: inline-block;
  width: 1.5px;
  height: 13px;
  margin-left: 1px;
  background: #818cf8;
  opacity: 0;
}

.hf-chat-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.hf-chat-toolbar-left {
  display: flex;
  align-items: center;
  gap: 7px;
}

.hf-chat-plus {
  width: 24px;
  height: 24px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  color: #94a3b8;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.hf-model-pill {
  height: 26px;
  padding: 0 9px 0 5px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.12);
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 11px;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  color: #e2e8f0;
  transition: box-shadow 0.25s ease, border-color 0.25s ease;
}

.hf-model-pill.is-glow {
  border-color: rgba(129, 140, 248, 0.7);
  box-shadow: 0 0 18px rgba(99, 102, 241, 0.55);
}

.hf-model-pill-slot {
  position: relative;
  width: 132px;
  height: 18px;
  overflow: hidden;
}

.hf-model-pill-inner {
  position: absolute;
  inset: 0;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  white-space: nowrap;
}

.hf-send-btn {
  width: 26px;
  height: 26px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.14);
  color: #94a3b8;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.hf-send-btn.is-active {
  background: #ffffff;
  color: #0b1020;
}

/* Model Dropdown Menu */
.hf-menu {
  position: absolute;
  left: 44px;
  bottom: 52px;
  width: 210px;
  padding: 7px;
  border-radius: 12px;
  background: rgba(15, 20, 38, 0.98);
  border: 1px solid rgba(255, 255, 255, 0.14);
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.75);
  z-index: 6;
  visibility: hidden;
}

.hf-menu-search {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 5px 8px;
  margin-bottom: 5px;
  border-radius: 7px;
  background: rgba(255, 255, 255, 0.05);
  font-size: 10.5px;
  color: #64748b;
}

.hf-menu-list {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.hf-menu-item {
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 5px 7px;
  border-radius: 7px;
  font-size: 11px;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  color: #cbd5e1;
  transition: background-color 0.15s ease, transform 0.12s ease;
}

.hf-menu-item.is-hover {
  background: rgba(129, 140, 248, 0.2);
  color: #ffffff;
}

.hf-menu-item.is-pressed {
  background: rgba(99, 102, 241, 0.35);
  transform: scale(0.97);
}

.hf-menu-item-name {
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.hf-menu-check {
  width: 13px;
  height: 13px;
  color: #818cf8;
}

.hf-menu-check-new {
  opacity: 0;
}

.hf-cursor {
  top: 0;
  left: 0;
  z-index: 20;
}

/* ==================== ACT 5: CODE + TERMINAL ==================== */
.hf-code {
  top: 56px;
  left: 56px;
  width: 528px;
  height: 266px;
}

.hf-code-head {
  height: 34px;
  padding: 0 14px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid rgba(255, 255, 255, 0.07);
}

.hf-dots {
  display: flex;
  align-items: center;
  gap: 6px;
}

.hf-dot {
  width: 9px;
  height: 9px;
  border-radius: 999px;
}

.hf-dot-r {
  background: #ff5f56;
}

.hf-dot-y {
  background: #ffbd2e;
}

.hf-dot-g {
  background: #27c93f;
}

.hf-code-filename {
  font-size: 11.5px;
  font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  color: #94a3b8;
}

.hf-code-spacer {
  width: 39px;
}

.hf-code-body {
  margin: 0;
  padding: 14px 18px;
  font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 12.2px;
  line-height: 1.62;
  color: #d6deeb;
  overflow: hidden;
}

.tk-kw {
  color: #c792ea;
}

.tk-fn {
  color: #82aaff;
}

.tk-str {
  color: #addb67;
}

.tk-arg {
  color: #f78c6c;
}

.hf-code-model.is-selected {
  background: rgba(130, 170, 255, 0.34);
  border-radius: 3px;
  padding: 1px 2px;
}

.hf-term {
  top: 332px;
  left: 56px;
  width: 528px;
  height: 126px;
  padding: 10px 16px;
  background: rgba(6, 8, 16, 0.95);
  font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 11.2px;
}

.hf-term-cmd {
  display: flex;
  align-items: center;
  gap: 7px;
  color: #94a3b8;
  margin-bottom: 6px;
}

.hf-term-prompt {
  color: #34d399;
}

.hf-term-lines {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.hf-term-row {
  display: grid;
  grid-template-columns: 14px 1fr 60px 40px;
  align-items: center;
  gap: 6px;
  visibility: hidden;
}

.hf-term-check {
  color: #34d399;
  font-weight: 700;
}

.hf-term-model {
  color: #e2e8f0;
}

.hf-term-status {
  color: #34d399;
  font-weight: 600;
}

.hf-term-latency {
  color: #64748b;
  text-align: right;
}

/* ==================== ACT 6: 3D MODEL ORBIT ==================== */
.hf-orbit-head {
  top: 28px;
  left: 50%;
  text-align: center;
  white-space: nowrap;
  z-index: 4;
}

.hf-orbit-count-row {
  display: inline-flex;
  align-items: baseline;
  gap: 8px;
}

.hf-orbit-num {
  font-size: 56px;
  font-weight: 800;
  line-height: 1;
  color: #ffffff;
  font-variant-numeric: tabular-nums;
  letter-spacing: -0.03em;
}

.hf-orbit-unit {
  font-size: 18px;
  font-weight: 600;
  color: #c7cee0;
}

.hf-orbit-sub {
  margin-top: 8px;
  font-size: 13.5px;
  font-weight: 500;
  color: #98a2b8;
}

.hf-orbit-input {
  top: 254px;
  left: 176px;
  width: 288px;
  height: 52px;
  padding: 0 8px 0 16px;
  border-radius: 16px;
  background: rgba(16, 22, 42, 0.92);
  border: 1px solid rgba(255, 255, 255, 0.14);
  box-shadow:
    0 20px 50px -20px rgba(79, 70, 229, 0.7),
    inset 0 1px 0 rgba(255, 255, 255, 0.08);
  display: flex;
  align-items: center;
  justify-content: space-between;
  z-index: 2;
}

.hf-orbit-placeholder {
  font-size: 12.5px;
  color: #64748b;
}

.hf-orbit-right {
  display: flex;
  align-items: center;
  gap: 8px;
}

.hf-orbit-model-pill {
  height: 30px;
  padding: 0 10px 0 6px;
  border-radius: 999px;
  background: rgba(26, 34, 59, 0.95);
  border: 1px solid rgba(255, 255, 255, 0.1);
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 11px;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  color: #e2e8f0;
}

.hf-orbit-send {
  width: 32px;
  height: 32px;
  border-radius: 999px;
  background: #ffffff;
  color: #0b1020;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.hf-chip {
  top: 0;
  left: 0;
  padding: 6px 12px 6px 7px;
  border-radius: 12px;
  background: rgba(17, 23, 43, 0.88);
  border: 1px solid rgba(255, 255, 255, 0.12);
  box-shadow: 0 10px 26px rgba(0, 0, 0, 0.45);
  display: inline-flex;
  align-items: center;
  gap: 8px;
  white-space: nowrap;
}

.hf-chip-name {
  font-size: 12.5px;
  font-weight: 600;
  color: #f1f5f9;
}
</style>
