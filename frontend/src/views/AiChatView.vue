<template>
  <PublicSiteChrome>
    <div class="flex h-[calc(100vh-72px)] min-h-[640px] flex-col bg-[#f6f8ff] pt-[72px] dark:bg-[#070c1a]">
      <div class="mx-auto flex h-full w-full max-w-[1600px] overflow-hidden">
        <!-- ==================== LEFT CONVERSATION SIDEBAR (272px) ==================== -->
        <aside class="hidden w-[272px] shrink-0 flex-col border-r border-[#e4ecfb] bg-white/95 p-4 lg:flex dark:border-slate-800 dark:bg-slate-900/95">
          <button
            type="button"
            class="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#2563eb] via-[#4f46e5] to-[#7c3aed] px-4 py-2.5 text-[13.5px] font-extrabold text-white shadow-md shadow-indigo-500/20 transition-all hover:opacity-95"
            @click="createNewSession"
          >
            <Icon name="plus" size="sm" />
            <span>新建对话</span>
          </button>

          <div class="mt-4 flex items-center justify-between px-1">
            <span class="text-[11.5px] font-bold uppercase tracking-wider text-slate-400">历史会话</span>
            <span class="text-[11px] font-semibold text-slate-400">{{ sessions.length }} 个</span>
          </div>

          <div class="mt-2 flex-1 space-y-1.5 overflow-y-auto pr-1">
            <div
              v-for="s in sessions"
              :key="s.id"
              class="group flex cursor-pointer items-center justify-between gap-2 rounded-xl border px-3 py-2.5 transition-all"
              :class="
                s.id === activeSessionId
                  ? 'border-[#c7d7fe] bg-[#eef3ff] text-[#1d4ed8] dark:border-indigo-500/40 dark:bg-indigo-950/60 dark:text-indigo-200'
                  : 'border-transparent text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800/60'
              "
              @click="activeSessionId = s.id"
            >
              <div class="min-w-0 flex-1">
                <div class="truncate text-[13px] font-bold">{{ s.title }}</div>
                <div class="mt-0.5 truncate font-mono text-[10.5px] text-slate-400">{{ s.model }}</div>
              </div>
              <button
                v-if="sessions.length > 1"
                type="button"
                class="shrink-0 rounded p-1 text-slate-400 opacity-0 transition-opacity hover:bg-white hover:text-rose-500 group-hover:opacity-100 dark:hover:bg-slate-700"
                title="删除会话"
                @click.stop="deleteSession(s.id)"
              >
                <Icon name="trash" size="xs" />
              </button>
            </div>
          </div>

          <!-- Quick Switch to AI Create -->
          <div class="mt-3 border-t border-slate-100 pt-3 dark:border-slate-800">
            <router-link
              to="/create"
              class="flex items-center justify-between rounded-2xl border border-[#dce6fb] bg-[#f6f9ff] px-3.5 py-2.5 text-[12.5px] font-extrabold text-[#3b5bfd] transition-colors hover:bg-[#eaf1ff] dark:border-slate-700 dark:bg-slate-800 dark:text-indigo-300"
            >
              <span class="flex items-center gap-2">
                <Icon name="sparkles" size="sm" />
                <span>去 AI 创作生图</span>
              </span>
              <span>→</span>
            </router-link>
          </div>
        </aside>

        <!-- ==================== RIGHT MAIN CHAT AREA ==================== -->
        <section class="flex min-w-0 flex-1 flex-col bg-gradient-to-b from-[#f8faff] via-white to-[#f6f8ff] dark:from-[#080d1c] dark:via-[#0a1022] dark:to-[#070c1a]">
          <!-- Top Toolbar: Model Picker + Key Picker + Params -->
          <div class="flex flex-wrap items-center justify-between gap-3 border-b border-[#e4ecfb] bg-white/90 px-4 py-3 backdrop-blur-md sm:px-6 dark:border-slate-800 dark:bg-slate-900/90">
            <div class="flex flex-wrap items-center gap-2.5">
              <!-- Live Model Selector -->
              <div class="flex items-center gap-2 rounded-xl border border-[#d6e2fb] bg-[#f7faff] px-3 py-1.5 dark:border-slate-700 dark:bg-slate-800">
                <ModelIcon :model="selectedModelId" size="18px" />
                <select
                  v-model="selectedModelId"
                  class="max-w-[220px] border-0 bg-transparent p-0 pr-6 text-[13px] font-extrabold text-[#07111f] focus:outline-none focus:ring-0 dark:text-white"
                  @change="syncKeyForSelectedModel"
                >
                  <optgroup
                    v-for="group in groupedChatModels"
                    :key="group.groupName"
                    :label="`${group.groupName} (${group.models.length})`"
                  >
                    <option v-for="m in group.models" :key="m.id" :value="m.id">
                      {{ m.id }} {{ m.priceShort ? `· ${m.priceShort}` : '' }}
                    </option>
                  </optgroup>
                </select>
              </div>

              <!-- Protocol Badge -->
              <span class="hidden rounded-full bg-[#eef3ff] px-2.5 py-1 text-[11px] font-bold text-[#2563eb] sm:inline-flex dark:bg-indigo-950 dark:text-indigo-300">
                {{ selectedModelProtocol === 'anthropic' ? 'Anthropic 原生协议' : 'OpenAI 兼容协议' }}
              </span>
            </div>

            <div class="flex flex-wrap items-center gap-2">
              <!-- API Key Picker -->
              <template v-if="isAuthenticated">
                <select
                  v-if="userKeys.length > 0"
                  v-model="selectedApiKey"
                  class="max-w-[190px] rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-[12px] font-bold text-slate-700 focus:border-[#4f46e5] focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  <option v-for="k in userKeys" :key="k.id" :value="k.key">
                    {{ k.name }} ({{ k.group?.name || '全部' }})
                  </option>
                </select>
                <button
                  v-else
                  type="button"
                  :disabled="creatingKey"
                  class="rounded-xl bg-[#eef3ff] px-3 py-1.5 text-[12px] font-bold text-[#2563eb] hover:bg-[#dce7ff] dark:bg-indigo-950/80 dark:text-indigo-300 dark:hover:bg-indigo-900/70"
                  @click="autoCreateChatKey"
                >
                  {{ creatingKey ? '创建中...' : '+ 一键创建密钥' }}
                </button>
              </template>
              <router-link
                v-else
                to="/login"
                class="rounded-xl bg-[#4f46e5] px-3.5 py-1.5 text-[12px] font-bold text-white hover:bg-[#4338ca]"
              >
                登录后对话
              </router-link>

              <!-- System Prompt & Temperature Toggle -->
              <button
                type="button"
                class="inline-flex items-center gap-1 rounded-xl border px-3 py-1.5 text-[12px] font-bold transition-colors"
                :class="
                  showSettings
                    ? 'border-[#4f46e5] bg-[#eef3ff] text-[#4f46e5] dark:bg-indigo-950 dark:text-indigo-300'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-[#4f46e5] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                "
                @click="showSettings = !showSettings"
              >
                <Icon name="cog" size="xs" />
                <span class="hidden sm:inline">参数</span>
              </button>
            </div>
          </div>

          <!-- Collapsible System Prompt & Temperature Drawer -->
          <div
            v-if="showSettings"
            class="border-b border-[#e4ecfb] bg-[#f8faff] px-5 py-3.5 dark:border-slate-800 dark:bg-slate-900/70"
          >
            <div class="mx-auto grid max-w-[920px] grid-cols-1 gap-4 sm:grid-cols-12">
              <div class="sm:col-span-9">
                <label class="text-[11.5px] font-bold text-slate-500">系统提示词（System Prompt）</label>
                <input
                  v-model="systemPrompt"
                  type="text"
                  placeholder="可选，例如：你是一位资深全栈架构师，请用简洁中文回答..."
                  class="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-[13px] text-slate-800 focus:border-[#4f46e5] focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>
              <div class="sm:col-span-3">
                <div class="flex items-center justify-between text-[11.5px] font-bold text-slate-500">
                  <span>温度 (Temperature)</span>
                  <span class="text-[#2563eb] dark:text-indigo-300">{{ temperature.toFixed(1) }}</span>
                </div>
                <input
                  v-model.number="temperature"
                  type="range"
                  min="0"
                  max="1.5"
                  step="0.1"
                  class="mt-2.5 w-full accent-[#4f46e5]"
                />
              </div>
            </div>
          </div>

          <!-- Messages Viewport -->
          <div ref="messagesScrollRef" class="flex-1 overflow-y-auto px-4 py-6 sm:px-8">
            <div class="mx-auto max-w-[900px]">
              <!-- Empty Welcome State -->
              <div v-if="activeMessages.length === 0" class="py-10 text-center">
                <div class="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#2563eb] via-[#4f46e5] to-[#7c3aed] text-white shadow-lg shadow-indigo-500/30">
                  <Icon name="chat" size="lg" />
                </div>
                <h1 class="mt-4 text-[26px] font-black tracking-tight text-[#07111f] dark:text-white">
                  星河基座 AI 对话操练场
                </h1>
                <p class="mt-2 text-[14px] font-medium text-[#506176] dark:text-slate-400">
                  一个工作台自由切换 Claude、OpenAI、DeepSeek、Gemini、Grok 全系模型，实时流式输出
                </p>

                <div class="mt-8 grid grid-cols-1 gap-3 text-left sm:grid-cols-2">
                  <button
                    v-for="starter in STARTER_PROMPTS"
                    :key="starter.title"
                    type="button"
                    class="rounded-2xl border border-[#e3ebfa] bg-white p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#b7cdfc] hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
                    @click="useStarter(starter.prompt)"
                  >
                    <div class="text-[13.5px] font-extrabold text-[#07111f] dark:text-white">{{ starter.title }}</div>
                    <p class="mt-1 line-clamp-2 text-[12px] text-[#506176] dark:text-slate-400">{{ starter.prompt }}</p>
                  </button>
                </div>
              </div>

              <!-- Message Thread -->
              <div v-else class="space-y-5">
                <div
                  v-for="msg in activeMessages"
                  :key="msg.id"
                  class="flex gap-3.5"
                  :class="msg.role === 'user' ? 'justify-end' : 'justify-start'"
                >
                  <!-- Assistant Avatar -->
                  <div
                    v-if="msg.role === 'assistant'"
                    class="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[#dce6fb] bg-white shadow-sm dark:border-slate-700 dark:bg-slate-800"
                  >
                    <ModelIcon :model="msg.model || selectedModelId" size="18px" />
                  </div>

                  <!-- Bubble -->
                  <div
                    class="max-w-[85%] rounded-2xl px-4 py-3 text-[14px] leading-[1.75]"
                    :class="
                      msg.role === 'user'
                        ? 'bg-gradient-to-r from-[#2563eb] to-[#4f46e5] text-white shadow-md shadow-indigo-500/20'
                        : 'border border-[#e3ebfa] bg-white text-[#1e293b] shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200'
                    "
                  >
                    <div
                      v-if="msg.role === 'assistant'"
                      class="mb-1.5 flex items-center justify-between gap-4 border-b border-slate-100 pb-1 text-[11px] font-bold text-slate-400 dark:border-slate-800"
                    >
                      <span class="font-mono">{{ msg.model || selectedModelId }}</span>
                      <button
                        type="button"
                        class="hover:text-[#2563eb]"
                        @click="copyMessage(msg.id, msg.content)"
                      >
                        {{ copiedMsgId === msg.id ? '已复制' : '复制' }}
                      </button>
                    </div>
                    <div class="whitespace-pre-wrap break-words font-sans">{{ msg.content }}<span v-if="msg.streaming" class="ml-0.5 inline-block h-4 w-1.5 animate-pulse bg-[#4f46e5] align-middle" /></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Bottom Input Bar -->
          <div class="border-t border-[#e4ecfb] bg-white/95 px-4 py-3.5 backdrop-blur-md sm:px-8 dark:border-slate-800 dark:bg-slate-900/95">
            <div class="mx-auto max-w-[900px]">
              <div
                v-if="chatError"
                class="mb-2.5 flex items-center justify-between rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-[12.5px] font-semibold text-rose-700 dark:border-rose-900/50 dark:bg-rose-950/40 dark:text-rose-300"
              >
                <span>{{ chatError }}</span>
                <button type="button" class="text-xs underline" @click="chatError = ''">关闭</button>
              </div>

              <div class="flex items-end gap-2.5 rounded-2xl border border-[#d6e2fb] bg-[#f8faff] p-2.5 transition-all focus-within:border-[#4f46e5] focus-within:bg-white focus-within:shadow-md dark:border-slate-700 dark:bg-slate-800/80 dark:focus-within:bg-slate-800">
                <textarea
                  v-model="inputText"
                  rows="2"
                  placeholder="输入你的问题，按 Enter 发送，Shift + Enter 换行..."
                  class="max-h-[160px] flex-1 resize-none border-0 bg-transparent px-2 py-1 text-[14px] leading-relaxed text-[#07111f] placeholder:text-slate-400 focus:outline-none focus:ring-0 dark:text-white"
                  @keydown.enter.exact.prevent="sendMessage"
                />
                <button
                  v-if="isStreaming"
                  type="button"
                  class="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-xl bg-rose-500 px-4 text-[13px] font-extrabold text-white shadow hover:bg-rose-600"
                  @click="stopStreaming"
                >
                  <span>停止</span>
                </button>
                <button
                  v-else
                  type="button"
                  :disabled="!inputText.trim()"
                  class="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#2563eb] to-[#4f46e5] px-4 text-[13px] font-extrabold text-white shadow-md shadow-indigo-500/20 transition-all hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-45"
                  @click="sendMessage"
                >
                  <span>发送 ↑</span>
                </button>
              </div>
              <div class="mt-1.5 flex items-center justify-between px-1 text-[11px] text-slate-400">
                <span>实时直连星河基座网关，按所选模型单价实时扣减 Credits</span>
                <span>Enter 发送 · Shift+Enter 换行</span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  </PublicSiteChrome>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, nextTick } from 'vue'
import { useAuthStore } from '@/stores'
import PublicSiteChrome from './use-cases/PublicSiteChrome.vue'
import ModelIcon from '@/components/common/ModelIcon.vue'
import Icon from '@/components/icons/Icon.vue'
import { getModelPlaza, type ModelPlazaGroup } from '@/api/modelPlaza'
import { keysAPI } from '@/api'
import type { ApiKey } from '@/types'

interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  model?: string
  streaming?: boolean
}

interface ChatSession {
  id: string
  title: string
  model: string
  messages: ChatMessage[]
}

interface ChatModelItem {
  id: string
  platform: string
  groupId: number
  groupName: string
  priceShort: string
}

const STORAGE_KEY = 'starriver_ai_chat_sessions_v1'

const STARTER_PROMPTS = [
  {
    title: '代码架构与重构建议',
    prompt: '请帮我设计一个高并发的 Go API 网关限流器，支持令牌桶算法和 Redis 分布式计数，给出核心代码结构。'
  },
  {
    title: '商业文案与产品卖点提炼',
    prompt: '帮我为企业级大模型 API 聚合平台写 3 条适合官网首屏展示的商业 Slogan，强调高可用、统一接入和成本优势。'
  },
  {
    title: 'SQL 慢查询优化分析',
    prompt: '一张千万级订单表按 user_id 和 created_at 分页查询很慢，请给出联合索引设计与深分页优化方案。'
  },
  {
    title: '模型能力快速验证',
    prompt: '请用简洁清晰的对比表格，总结微服务架构与单体架构在研发效率、运维复杂度和扩展性上的核心差异。'
  }
]

const authStore = useAuthStore()
const isAuthenticated = computed(() => authStore.isAuthenticated)

const plazaGroups = ref<ModelPlazaGroup[]>([])
const userKeys = ref<ApiKey[]>([])
const selectedApiKey = ref('')
const creatingKey = ref(false)

const selectedModelId = ref('claude-sonnet-4-6')
const systemPrompt = ref('')
const temperature = ref(0.7)
const showSettings = ref(false)
const inputText = ref('')
const isStreaming = ref(false)
const chatError = ref('')
const copiedMsgId = ref<string | null>(null)
const messagesScrollRef = ref<HTMLElement | null>(null)
let abortCtrl: AbortController | null = null

const sessions = ref<ChatSession[]>([
  { id: 'default-1', title: '新对话', model: 'claude-sonnet-4-6', messages: [] }
])
const activeSessionId = ref('default-1')

const activeSession = computed(
  () => sessions.value.find((s) => s.id === activeSessionId.value) || sessions.value[0]
)
const activeMessages = computed(() => activeSession.value?.messages || [])

const groupedChatModels = computed(() => {
  const groups: { groupName: string; models: ChatModelItem[] }[] = []
  for (const g of plazaGroups.value) {
    if (g.name.includes('生图')) continue
    const mult = g.user_rate_multiplier ?? g.rate_multiplier ?? 1
    const models: ChatModelItem[] = (g.models || [])
      .filter((m) => !m.name.toLowerCase().startsWith('gpt-image-'))
      .map((m) => {
        const inP = m.pricing?.input_price ? Number((m.pricing.input_price * 1_000_000 * mult).toFixed(2)) : null
        const outP = m.pricing?.output_price ? Number((m.pricing.output_price * 1_000_000 * mult).toFixed(2)) : null
        return {
          id: m.name,
          platform: m.platform || g.platform,
          groupId: g.id,
          groupName: g.name,
          priceShort: inP && outP ? `${inP}/${outP} Cr/M` : ''
        }
      })
    if (models.length > 0) {
      groups.push({ groupName: g.name, models })
    }
  }
  if (groups.length === 0) {
    return [
      {
        groupName: '默认模型',
        models: [
          { id: 'claude-sonnet-4-6', platform: 'anthropic', groupId: 0, groupName: '克劳德', priceShort: '' },
          { id: 'gpt-6.2-sol', platform: 'openai', groupId: 0, groupName: 'OpenAI', priceShort: '' },
          { id: 'deepseek-v4-pro', platform: 'anthropic', groupId: 0, groupName: 'DeepSeek', priceShort: '' },
          { id: 'grok-4.7', platform: 'grok', groupId: 0, groupName: 'Grok', priceShort: '' }
        ]
      }
    ]
  }
  return groups
})

const selectedModelMeta = computed<ChatModelItem | undefined>(() => {
  for (const g of groupedChatModels.value) {
    const found = g.models.find((m) => m.id === selectedModelId.value)
    if (found) return found
  }
  return groupedChatModels.value[0]?.models[0]
})

const selectedModelProtocol = computed<'anthropic' | 'openai'>(() => {
  const meta = selectedModelMeta.value
  const id = (meta?.id || selectedModelId.value).toLowerCase()
  if (meta?.platform === 'anthropic' || id.startsWith('claude-') || id.startsWith('deepseek-')) {
    return 'anthropic'
  }
  return 'openai'
})

function saveSessions() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions.value.slice(0, 20)))
  } catch {
    // ignore
  }
}

function loadSessions() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed) && parsed.length > 0) {
        sessions.value = parsed
        activeSessionId.value = parsed[0].id
      }
    }
  } catch {
    // ignore
  }
}

function createNewSession() {
  const id = `chat-${Date.now()}`
  sessions.value.unshift({
    id,
    title: '新对话',
    model: selectedModelId.value,
    messages: []
  })
  activeSessionId.value = id
  chatError.value = ''
  saveSessions()
}

function deleteSession(id: string) {
  sessions.value = sessions.value.filter((s) => s.id !== id)
  if (activeSessionId.value === id && sessions.value.length > 0) {
    activeSessionId.value = sessions.value[0].id
  }
  saveSessions()
}

function scrollToBottom() {
  nextTick(() => {
    if (messagesScrollRef.value) {
      messagesScrollRef.value.scrollTop = messagesScrollRef.value.scrollHeight
    }
  })
}

function useStarter(text: string) {
  inputText.value = text
  sendMessage()
}

async function copyMessage(id: string, text: string) {
  try {
    await navigator.clipboard.writeText(text)
    copiedMsgId.value = id
    setTimeout(() => {
      if (copiedMsgId.value === id) copiedMsgId.value = null
    }, 1500)
  } catch {
    // ignore
  }
}

function syncKeyForSelectedModel() {
  const meta = selectedModelMeta.value
  if (!meta || userKeys.value.length === 0) return
  const matched =
    userKeys.value.find((k) => k.group_id === meta.groupId) ||
    userKeys.value.find((k) => k.group?.platform === meta.platform)
  if (matched) {
    selectedApiKey.value = matched.key
  }
}

async function loadInitialData() {
  try {
    const res = await getModelPlaza()
    plazaGroups.value = res.groups || []
    const firstModel = groupedChatModels.value[0]?.models[0]
    if (firstModel && !selectedModelMeta.value) {
      selectedModelId.value = firstModel.id
    }
  } catch {
    // ignore
  }

  if (isAuthenticated.value) {
    try {
      const res = await keysAPI.list(1, 50)
      userKeys.value = (res.items || []).filter((k) => k.status === 'active')
      if (userKeys.value.length > 0) {
        selectedApiKey.value = userKeys.value[0].key
        syncKeyForSelectedModel()
      }
    } catch {
      // ignore
    }
  }
}

async function autoCreateChatKey() {
  creatingKey.value = true
  chatError.value = ''
  try {
    const gid = selectedModelMeta.value?.groupId || undefined
    const created = await keysAPI.create('AI 对话操练场密钥', gid || null)
    userKeys.value = [created, ...userKeys.value]
    selectedApiKey.value = created.key
  } catch (err: any) {
    chatError.value = err?.message || '自动创建密钥失败，请前往 API 密钥页手动创建。'
  } finally {
    creatingKey.value = false
  }
}

function stopStreaming() {
  abortCtrl?.abort()
  abortCtrl = null
  isStreaming.value = false
}

async function sendMessage() {
  const content = inputText.value.trim()
  if (!content || isStreaming.value) return
  if (!isAuthenticated.value) {
    chatError.value = '请先登录账号后再发起 AI 对话。'
    return
  }
  if (!selectedApiKey.value) {
    chatError.value = '请先点击右上角「+ 一键创建密钥」或在控制台创建一个对应分组的 API Key。'
    return
  }

  chatError.value = ''
  const session = activeSession.value
  if (!session) return

  if (session.messages.length === 0) {
    session.title = content.slice(0, 18) + (content.length > 18 ? '…' : '')
  }
  session.model = selectedModelId.value

  session.messages.push({
    id: `u-${Date.now()}`,
    role: 'user',
    content
  })
  inputText.value = ''

  const assistantMsg: ChatMessage = {
    id: `a-${Date.now() + 1}`,
    role: 'assistant',
    content: '',
    model: selectedModelId.value,
    streaming: true
  }
  session.messages.push(assistantMsg)
  scrollToBottom()

  isStreaming.value = true
  abortCtrl = new AbortController()

  try {
    const historyPayload = session.messages
      .filter((m) => m.id !== assistantMsg.id && m.content.trim().length > 0)
      .map((m) => ({ role: m.role, content: m.content }))

    if (selectedModelProtocol.value === 'anthropic') {
      const body: Record<string, unknown> = {
        model: selectedModelId.value,
        max_tokens: 4096,
        temperature: temperature.value,
        stream: true,
        messages: historyPayload
      }
      if (systemPrompt.value.trim()) {
        body.system = systemPrompt.value.trim()
      }

      const resp = await fetch('/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': selectedApiKey.value,
          'anthropic-version': '2023-06-01'
        },
        body: JSON.stringify(body),
        signal: abortCtrl.signal
      })

      if (!resp.ok || !resp.body) {
        const errJson = await resp.json().catch(() => ({}))
        throw new Error(errJson?.error?.message || errJson?.message || `请求失败（HTTP ${resp.status}）`)
      }

      const reader = resp.body.getReader()
      const decoder = new TextDecoder()
      let buffer = ''

      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        buffer += decoder.decode(value, { stream: true })
        const lines = buffer.split('\n')
        buffer = lines.pop() || ''
        for (const rawLine of lines) {
          const line = rawLine.trim()
          if (!line.startsWith('data:')) continue
          const dataStr = line.slice(5).trim()
          if (!dataStr || dataStr === '[DONE]') continue
          try {
            const evt = JSON.parse(dataStr)
            if (evt.type === 'content_block_delta' && evt.delta?.text) {
              assistantMsg.content += evt.delta.text
              scrollToBottom()
            }
          } catch {
            // skip partial json
          }
        }
      }
    } else {
      const messagesPayload = systemPrompt.value.trim()
        ? [{ role: 'system', content: systemPrompt.value.trim() }, ...historyPayload]
        : historyPayload

      const resp = await fetch('/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${selectedApiKey.value}`
        },
        body: JSON.stringify({
          model: selectedModelId.value,
          temperature: temperature.value,
          stream: true,
          messages: messagesPayload
        }),
        signal: abortCtrl.signal
      })

      if (!resp.ok || !resp.body) {
        const errJson = await resp.json().catch(() => ({}))
        throw new Error(errJson?.error?.message || errJson?.message || `请求失败（HTTP ${resp.status}）`)
      }

      const reader = resp.body.getReader()
      const decoder = new TextDecoder()
      let buffer = ''

      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        buffer += decoder.decode(value, { stream: true })
        const lines = buffer.split('\n')
        buffer = lines.pop() || ''
        for (const rawLine of lines) {
          const line = rawLine.trim()
          if (!line.startsWith('data:')) continue
          const dataStr = line.slice(5).trim()
          if (!dataStr || dataStr === '[DONE]') continue
          try {
            const evt = JSON.parse(dataStr)
            const delta = evt?.choices?.[0]?.delta?.content
            if (typeof delta === 'string') {
              assistantMsg.content += delta
              scrollToBottom()
            }
          } catch {
            // skip partial json
          }
        }
      }
    }

    if (!assistantMsg.content) {
      assistantMsg.content = '（模型未返回文本内容）'
    }
  } catch (err: any) {
    if (err?.name !== 'AbortError') {
      chatError.value = err?.message || '请求异常，请确认当前密钥所属分组与所选模型一致。'
      if (!assistantMsg.content) {
        session.messages = session.messages.filter((m) => m.id !== assistantMsg.id)
      }
    }
  } finally {
    assistantMsg.streaming = false
    isStreaming.value = false
    abortCtrl = null
    saveSessions()
  }
}

onMounted(() => {
  loadSessions()
  loadInitialData()
})

onUnmounted(() => {
  stopStreaming()
})
</script>
