<template>
  <PublicSiteChrome>
    <div class="create-studio-root min-h-[calc(100vh-72px)] bg-gradient-to-br from-[#f6f8ff] via-[#fbfcff] to-[#f4f2ff] pt-[72px] dark:from-[#070c1a] dark:via-[#0a1022] dark:to-[#0d1128]">
      <div class="mx-auto flex max-w-[1600px] min-h-[calc(100vh-72px)]">
        <!-- ==================== LEFT FIXED WORKSPACE SIDEBAR (280px) ==================== -->
        <aside class="hidden w-[280px] shrink-0 flex-col justify-between border-r border-[#e6ecf8] bg-white/95 px-4 py-5 lg:flex dark:border-slate-800 dark:bg-slate-900/95">
          <div>
            <!-- Primary CTA -->
            <button
              type="button"
              class="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#3b5bfd] via-[#4f46e5] to-[#7c3aed] px-4 py-3 text-[14px] font-extrabold text-white shadow-[0_14px_28px_-14px_rgba(79,70,229,0.75)] transition-all hover:-translate-y-0.5 hover:shadow-[0_18px_32px_-12px_rgba(79,70,229,0.85)]"
              @click="resetCreation"
            >
              <Icon name="plus" size="sm" />
              <span>新建创作</span>
            </button>

            <!-- 3 Quick Workspace Tabs -->
            <div class="mt-4 grid grid-cols-3 gap-2">
              <button
                type="button"
                class="flex flex-col items-center justify-center gap-1 rounded-xl border px-2 py-2.5 text-[12px] font-bold transition-all"
                :class="
                  discoveryTab === 'scenes'
                    ? 'border-[#c7d7fe] bg-[#eef3ff] text-[#2563eb] dark:border-indigo-500/40 dark:bg-indigo-950/60 dark:text-indigo-300'
                    : 'border-slate-100 bg-slate-50/70 text-slate-600 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-300'
                "
                @click="focusDiscovery('scenes')"
              >
                <Icon name="grid" size="sm" />
                <span>场景</span>
              </button>
              <button
                type="button"
                class="flex flex-col items-center justify-center gap-1 rounded-xl border px-2 py-2.5 text-[12px] font-bold transition-all"
                :class="
                  discoveryTab === 'examples'
                    ? 'border-[#c7d7fe] bg-[#eef3ff] text-[#2563eb] dark:border-indigo-500/40 dark:bg-indigo-950/60 dark:text-indigo-300'
                    : 'border-slate-100 bg-slate-50/70 text-slate-600 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-300'
                "
                @click="focusDiscovery('examples')"
              >
                <Icon name="sparkles" size="sm" />
                <span>示例</span>
              </button>
              <button
                type="button"
                class="flex flex-col items-center justify-center gap-1 rounded-xl border px-2 py-2.5 text-[12px] font-bold transition-all"
                :class="
                  discoveryTab === 'works'
                    ? 'border-[#c7d7fe] bg-[#eef3ff] text-[#2563eb] dark:border-indigo-500/40 dark:bg-indigo-950/60 dark:text-indigo-300'
                    : 'border-slate-100 bg-slate-50/70 text-slate-600 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-300'
                "
                @click="focusDiscovery('works')"
              >
                <Icon name="inbox" size="sm" />
                <span>作品 ({{ worksHistory.length }})</span>
              </button>
            </div>

            <!-- History List / Login Prompt -->
            <div class="mt-6">
              <div class="mb-2.5 flex items-center justify-between px-1">
                <span class="text-[11.5px] font-bold uppercase tracking-wider text-slate-400">创作记录</span>
                <button
                  v-if="worksHistory.length > 0"
                  type="button"
                  class="text-[11px] font-semibold text-slate-400 hover:text-rose-500"
                  @click="clearHistory"
                >
                  清空
                </button>
              </div>

              <div v-if="!isAuthenticated" class="rounded-2xl border border-dashed border-[#dce5f8] bg-[#f8faff] p-4 text-center dark:border-slate-800 dark:bg-slate-800/40">
                <p class="text-[12.5px] font-medium leading-relaxed text-[#506176] dark:text-slate-400">
                  登录后，这里会记下你的每一次创作，并直接联动账户 Credits。
                </p>
                <router-link
                  to="/login"
                  class="mt-3 inline-flex items-center justify-center rounded-xl bg-[#4f46e5] px-4 py-1.5 text-[12px] font-bold text-white hover:bg-[#4338ca]"
                >
                  去登录
                </router-link>
              </div>

              <div v-else-if="worksHistory.length === 0" class="rounded-2xl border border-dashed border-slate-200 bg-slate-50/60 p-4 text-center text-[12px] text-slate-400 dark:border-slate-800 dark:bg-slate-800/30">
                还没有创作记录，输入一句描述开始你的第一张作品吧。
              </div>

              <div v-else class="max-h-[340px] space-y-2 overflow-y-auto pr-1">
                <button
                  v-for="work in worksHistory"
                  :key="work.id"
                  type="button"
                  class="flex w-full items-center gap-2.5 rounded-xl border border-slate-100 bg-[#fbfdff] p-2 text-left transition-all hover:border-[#c7d7fe] hover:bg-[#f3f7ff] dark:border-slate-800 dark:bg-slate-800/50"
                  @click="inspectWork(work)"
                >
                  <img
                    :src="work.images[0]"
                    alt="Work thumbnail"
                    class="h-11 w-11 shrink-0 rounded-lg object-cover ring-1 ring-slate-200/70"
                  />
                  <div class="min-w-0 flex-1">
                    <div class="truncate text-[12px] font-bold text-[#0f172a] dark:text-white">{{ work.prompt }}</div>
                    <div class="mt-0.5 flex items-center gap-1.5 text-[10.5px] text-slate-400">
                      <span class="truncate">{{ work.model }}</span>
                      <span>·</span>
                      <span>{{ work.ratio }}</span>
                    </div>
                  </div>
                </button>
              </div>
            </div>
          </div>

          <!-- Bottom Promo Card -->
          <router-link
            to="/affiliate"
            class="mt-6 block rounded-2xl border border-amber-200/80 bg-gradient-to-br from-amber-50 via-orange-50/80 to-yellow-50 p-3.5 transition-transform hover:-translate-y-0.5 dark:border-amber-900/40 dark:from-amber-950/40 dark:to-orange-950/30"
          >
            <div class="flex items-center gap-2 text-[12.5px] font-extrabold text-amber-900 dark:text-amber-300">
              <Icon name="gift" size="sm" class="text-amber-500" />
              <span>邀请好友、返利领 Credits</span>
            </div>
            <p class="mt-1 text-[11.5px] font-medium text-amber-700/85 dark:text-amber-400/80">
              分享专属推广链接，每笔消费实时返佣，免费畅享生图与对话。
            </p>
          </router-link>
        </aside>

        <!-- ==================== RIGHT MAIN STUDIO WORKSPACE ==================== -->
        <main class="flex-1 px-4 pb-16 pt-5 sm:px-8 lg:px-12">
          <!-- Top Breadcrumb & AI Chat Shortcut -->
          <div class="flex items-center justify-between gap-3">
            <div class="flex items-center gap-2 text-[13px] font-semibold text-slate-500 dark:text-slate-400">
              <span class="font-bold text-[#07111f] dark:text-white">AI 创作</span>
              <span>/</span>
              <span>新建创作</span>
            </div>
            <router-link
              to="/chat"
              class="inline-flex items-center gap-1.5 rounded-full border border-[#dce6fb] bg-white px-3.5 py-1.5 text-[12.5px] font-bold text-[#3b5bfd] shadow-sm transition-all hover:border-[#4f46e5] hover:bg-[#f4f7ff] dark:border-slate-700 dark:bg-slate-900 dark:text-indigo-300"
            >
              <Icon name="chat" size="xs" />
              <span>切换到 AI 对话</span>
            </router-link>
          </div>

          <!-- Center Hero Greeting -->
          <div class="mx-auto mt-6 max-w-[860px] text-center">
            <!-- 3 Fanned Decorative Preview Cards -->
            <div class="mx-auto mb-4 flex items-center justify-center">
              <div class="relative flex h-[62px] w-[140px] items-center justify-center">
                <div class="absolute left-2 h-[52px] w-[52px] -rotate-12 rounded-xl bg-gradient-to-br from-sky-400 via-blue-500 to-indigo-600 shadow-md ring-2 ring-white dark:ring-slate-900" />
                <div class="relative z-10 h-[58px] w-[58px] rounded-xl bg-gradient-to-br from-violet-500 via-fuchsia-500 to-pink-500 shadow-lg ring-2 ring-white flex items-center justify-center text-white dark:ring-slate-900">
                  <Icon name="sparkles" size="md" />
                </div>
                <div class="absolute right-2 h-[52px] w-[52px] rotate-12 rounded-xl bg-gradient-to-br from-amber-400 via-orange-500 to-rose-500 shadow-md ring-2 ring-white dark:ring-slate-900" />
              </div>
            </div>

            <h1 class="text-[clamp(26px,3vw,36px)] font-black tracking-tight text-[#07111f] dark:text-white">
              今天想创作<span class="bg-gradient-to-r from-[#2563eb] via-[#4f46e5] to-[#7c3aed] bg-clip-text text-transparent dark:from-sky-400 dark:via-indigo-300 dark:to-purple-300">什么</span>？
            </h1>
            <p class="mt-2 text-[14.5px] font-medium text-[#506176] dark:text-slate-400">
              说一句话就能出高清商业大片；不会写提示词，直接点下方场景「做同款」
            </p>
          </div>

          <!-- ==================== CENTERED FLOATING COMPOSER CARD ==================== -->
          <div class="relative mx-auto mt-7 max-w-[880px]">
            <div class="rounded-[26px] border border-[#dce6fb] bg-white p-4 shadow-[0_24px_64px_-28px_rgba(37,99,235,0.28)] transition-all focus-within:border-[#7b97f8] focus-within:shadow-[0_24px_64px_-22px_rgba(79,70,229,0.34)] sm:p-5 dark:border-slate-700/80 dark:bg-slate-900">
              <!-- Input Row: Reference Image + Prompt Textarea -->
              <div class="flex flex-col gap-3.5 sm:flex-row sm:items-start">
                <!-- Reference Image Upload Box -->
                <div class="shrink-0">
                  <input
                    ref="refFileInput"
                    type="file"
                    accept="image/*"
                    class="hidden"
                    @change="onRefImageSelected"
                  />
                  <div
                    v-if="refImagePreview"
                    class="group relative h-[76px] w-[76px] overflow-hidden rounded-2xl border border-[#c7d7fe] bg-slate-50 shadow-sm"
                  >
                    <img :src="refImagePreview" alt="Reference" class="h-full w-full object-cover" />
                    <button
                      type="button"
                      class="absolute right-1 top-1 flex h-5 w-5 items-center justify-center rounded-full bg-slate-900/75 text-[11px] font-bold text-white opacity-90 hover:bg-rose-600"
                      title="移除参考图"
                      @click="clearRefImage"
                    >
                      ×
                    </button>
                  </div>
                  <button
                    v-else
                    type="button"
                    class="flex h-[76px] w-[76px] flex-col items-center justify-center gap-1 rounded-2xl border border-dashed border-[#c7d7fe] bg-[#f8faff] text-[#4f46e5] transition-colors hover:border-[#4f46e5] hover:bg-[#eef3ff] dark:border-slate-700 dark:bg-slate-800/70 dark:text-indigo-300"
                    @click="refFileInput?.click()"
                  >
                    <Icon name="upload" size="sm" />
                    <span class="text-[11px] font-bold">参考图</span>
                  </button>
                </div>

                <!-- Textarea + Prompt Helper -->
                <div class="min-w-0 flex-1">
                  <div class="flex items-start justify-between gap-2">
                    <textarea
                      v-model="prompt"
                      :rows="expandedComposer ? 6 : 3"
                      placeholder="描述你想生成的画面，例如：一杯冰美式咖啡放在大理石桌面，晨光斜射，商业产品摄影，8K 高清细节..."
                      class="w-full resize-none border-0 bg-transparent p-0 text-[15px] leading-relaxed text-[#07111f] placeholder:text-slate-400 focus:outline-none focus:ring-0 dark:text-white"
                      @keydown.ctrl.enter.prevent="handleGenerate"
                      @keydown.meta.enter.prevent="handleGenerate"
                    />
                    <button
                      type="button"
                      class="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#dce6fb] bg-[#f5f8ff] px-3 py-1 text-[12px] font-bold text-[#3b5bfd] transition-colors hover:bg-[#e8f0ff] dark:border-slate-700 dark:bg-slate-800 dark:text-indigo-300"
                      @click="enhancePrompt"
                    >
                      <Icon name="sparkles" size="xs" />
                      <span>帮我写</span>
                    </button>
                  </div>
                  <p class="mt-1.5 text-[11.5px] font-medium text-slate-400">
                    画面里要出现的文字用引号写出，字会更准；上传参考图后自动切换为图生图 / 改图模式。
                  </p>
                </div>
              </div>

              <!-- Composer Bottom Control Bar -->
              <div class="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3.5 dark:border-slate-800">
                <div class="flex flex-wrap items-center gap-2">
                  <!-- Model Picker Trigger -->
                  <button
                    type="button"
                    class="inline-flex items-center gap-2 rounded-full border border-[#d6e2fb] bg-[#f6f9ff] px-3.5 py-1.5 text-[12.5px] font-extrabold text-[#0f172a] transition-all hover:border-[#4f46e5] hover:bg-[#eef3ff] dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                    @click="modelPickerOpen = true"
                  >
                    <ModelIcon :model="selectedModel.id" size="16px" />
                    <span>{{ selectedModel.label }}</span>
                    <Icon name="chevronDown" size="xs" class="text-slate-400" />
                  </button>

                  <!-- Ratio / Quality Popover Trigger -->
                  <div class="relative">
                    <button
                      type="button"
                      class="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-[12px] font-bold text-slate-700 transition-colors hover:border-[#4f46e5] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                      @click="paramPopoverOpen = !paramPopoverOpen"
                    >
                      <span>{{ selectedRatio }} · {{ selectedQualityLabel }}</span>
                      <Icon name="chevronDown" size="xs" class="text-slate-400" />
                    </button>

                    <div
                      v-if="paramPopoverOpen"
                      class="absolute bottom-full left-0 z-40 mb-2 w-[310px] rounded-2xl border border-[#dce6fb] bg-white p-4 shadow-2xl dark:border-slate-700 dark:bg-slate-900"
                    >
                      <div class="text-[12px] font-extrabold text-[#07111f] dark:text-white">画面比例</div>
                      <div class="mt-2 grid grid-cols-4 gap-1.5">
                        <button
                          v-for="r in RATIO_OPTIONS"
                          :key="r.value"
                          type="button"
                          class="rounded-lg border px-2 py-1.5 text-[11.5px] font-bold transition-colors"
                          :class="
                            selectedRatio === r.value
                              ? 'border-[#4f46e5] bg-[#eef3ff] text-[#4f46e5] dark:bg-indigo-950 dark:text-indigo-300'
                              : 'border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300'
                          "
                          @click="selectedRatio = r.value"
                        >
                          {{ r.value }}
                        </button>
                      </div>

                      <div class="mt-3.5 text-[12px] font-extrabold text-[#07111f] dark:text-white">画质档位</div>
                      <div class="mt-2 grid grid-cols-3 gap-1.5">
                        <button
                          v-for="q in QUALITY_OPTIONS"
                          :key="q.value"
                          type="button"
                          class="rounded-lg border px-2 py-1.5 text-[11.5px] font-bold transition-colors"
                          :class="
                            selectedQuality === q.value
                              ? 'border-[#4f46e5] bg-[#eef3ff] text-[#4f46e5] dark:bg-indigo-950 dark:text-indigo-300'
                              : 'border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300'
                          "
                          @click="selectedQuality = q.value"
                        >
                          {{ q.label }}
                        </button>
                      </div>

                      <div class="mt-3 flex justify-end">
                        <button
                          type="button"
                          class="rounded-lg bg-[#4f46e5] px-3 py-1 text-[11.5px] font-bold text-white"
                          @click="paramPopoverOpen = false"
                        >
                          确定
                        </button>
                      </div>
                    </div>
                  </div>

                  <!-- Image Count Capsule -->
                  <div class="inline-flex items-center rounded-full border border-slate-200 bg-slate-50/80 p-0.5 dark:border-slate-700 dark:bg-slate-800">
                    <button
                      v-for="cnt in [1, 2, 4]"
                      :key="cnt"
                      type="button"
                      class="rounded-full px-2.5 py-1 text-[11.5px] font-bold transition-all"
                      :class="
                        imageCount === cnt
                          ? 'bg-white text-[#4f46e5] shadow-sm dark:bg-slate-700 dark:text-indigo-300'
                          : 'text-slate-500 hover:text-slate-800 dark:text-slate-400'
                      "
                      @click="imageCount = cnt"
                    >
                      {{ cnt }} 张
                    </button>
                  </div>
                </div>

                <!-- Right: Estimated Price + Generate CTA -->
                <div class="flex items-center gap-3">
                  <span class="text-[12px] font-semibold text-slate-500 dark:text-slate-400">
                    预估 <strong class="text-[#0f172a] dark:text-white">{{ estimatedCreditsText }}</strong>
                  </span>
                  <button
                    type="button"
                    :disabled="generating || !prompt.trim()"
                    class="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#2563eb] via-[#4f46e5] to-[#7c3aed] px-5 py-2 text-[13.5px] font-extrabold text-white shadow-md shadow-indigo-500/25 transition-all hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-50"
                    @click="handleGenerate"
                  >
                    <Icon v-if="generating" name="refresh" size="xs" class="animate-spin" />
                    <span>{{ generating ? '生成中...' : (refImageFile ? '图生图生成 ↑' : '生成图片 ↑') }}</span>
                  </button>
                </div>
              </div>
            </div>

            <!-- Right Vertical Micro-Tools (Desktop) -->
            <div class="absolute -right-12 top-4 hidden flex-col gap-2 xl:flex">
              <button
                type="button"
                class="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200/80 bg-white text-slate-500 shadow-sm hover:border-[#4f46e5] hover:text-[#4f46e5] dark:border-slate-700 dark:bg-slate-900"
                :title="expandedComposer ? '收起输入框' : '展开输入框'"
                @click="expandedComposer = !expandedComposer"
              >
                <svg viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
                </svg>
              </button>
              <button
                type="button"
                class="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200/80 bg-white text-slate-500 shadow-sm hover:border-rose-400 hover:text-rose-500 dark:border-slate-700 dark:bg-slate-900"
                title="清空提示词"
                @click="prompt = ''"
              >
                <Icon name="trash" size="xs" />
              </button>
            </div>

            <!-- Under Composer: API Key Binding + Trust Bar -->
            <div class="mt-3.5 flex flex-wrap items-center justify-between gap-3 px-1 text-[12px]">
              <div class="flex flex-wrap items-center gap-2">
                <template v-if="isAuthenticated">
                  <span class="font-semibold text-slate-500">生图密钥：</span>
                  <select
                    v-if="userKeys.length > 0"
                    v-model="selectedApiKey"
                    class="max-w-[220px] rounded-full border border-slate-200 bg-white px-3 py-1 text-[12px] font-bold text-slate-700 focus:border-[#4f46e5] focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                  >
                    <option v-for="k in userKeys" :key="k.id" :value="k.key">
                      {{ k.name }} ({{ k.group?.name || '默认分组' }})
                    </option>
                  </select>
                  <button
                    v-else
                    type="button"
                    :disabled="creatingKey"
                    class="inline-flex items-center gap-1 rounded-full bg-[#eef3ff] px-3 py-1 text-[12px] font-bold text-[#2563eb] hover:bg-[#dce7ff] dark:bg-indigo-950/80 dark:text-indigo-300 dark:hover:bg-indigo-900/70"
                    @click="autoCreateImageKey"
                  >
                    <Icon name="key" size="xs" />
                    <span>{{ creatingKey ? '创建中...' : '一键创建生图专用密钥' }}</span>
                  </button>
                </template>
                <span v-else class="font-medium text-slate-500 dark:text-slate-400">
                  未登录仅可预览场景与参数，
                  <router-link to="/login" class="font-bold text-[#2563eb] hover:underline dark:text-indigo-400">登录后即可直接生图</router-link>
                </span>
              </div>

              <div class="flex flex-wrap items-center gap-3 font-medium text-slate-400">
                <span>生成前先看价格</span>
                <span>·</span>
                <span>生成失败不扣费</span>
                <span>·</span>
                <span>高清原图一键下载</span>
              </div>
            </div>

            <!-- Error Banner -->
            <div
              v-if="errorMsg"
              class="mt-4 flex items-center justify-between gap-3 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-[13px] font-semibold text-rose-700 dark:border-rose-900/50 dark:bg-rose-950/40 dark:text-rose-300"
            >
              <span>{{ errorMsg }}</span>
              <button type="button" class="text-xs underline" @click="errorMsg = ''">关闭</button>
            </div>
          </div>

          <!-- ==================== GENERATING PROGRESS SKELETON ==================== -->
          <section
            v-if="generating"
            class="mx-auto mt-8 max-w-[960px] rounded-[24px] border border-[#dce6fb] bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
          >
            <div class="flex flex-wrap items-center justify-between gap-3">
              <div class="flex items-center gap-3">
                <div class="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#eef3ff] text-[#4f46e5] dark:bg-indigo-950 dark:text-indigo-300">
                  <Icon name="refresh" size="md" class="animate-spin" />
                </div>
                <div>
                  <div class="text-[14.5px] font-extrabold text-[#07111f] dark:text-white">
                    正在绘制图像（{{ selectedModel.label }}）· 已耗时 {{ generatingElapsedSec }} 秒
                  </div>
                  <p class="mt-0.5 text-[12px] text-slate-500 dark:text-slate-400">
                    高质量生图通常需要 20–90 秒，请耐心等待，生成失败不会扣除 Credits。
                  </p>
                </div>
              </div>
              <button
                type="button"
                class="rounded-xl border border-slate-200 px-3 py-1.5 text-[12px] font-bold text-slate-600 hover:border-rose-400 hover:text-rose-500 dark:border-slate-700 dark:text-slate-300"
                @click="cancelGeneration"
              >
                取消生成
              </button>
            </div>
            <div class="mt-4 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
              <div class="h-full w-2/3 animate-pulse rounded-full bg-gradient-to-r from-[#2563eb] via-[#4f46e5] to-[#7c3aed]" />
            </div>
          </section>

          <!-- ==================== LIVE GENERATION RESULT CANVAS ==================== -->
          <section
            v-if="currentResult"
            class="mx-auto mt-8 max-w-[960px] rounded-[24px] border border-[#dce6fb] bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
          >
            <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
              <div class="min-w-0">
                <span class="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                  生成完成 · {{ currentResult.model }}
                </span>
                <p class="mt-1.5 truncate text-[13.5px] font-bold text-[#07111f] dark:text-white">{{ currentResult.prompt }}</p>
              </div>
              <button
                type="button"
                class="rounded-xl border border-slate-200 px-3 py-1.5 text-[12px] font-bold text-slate-600 hover:border-[#4f46e5] hover:text-[#4f46e5] dark:border-slate-700 dark:text-slate-300"
                @click="handleGenerate"
              >
                再生成一组
              </button>
            </div>

            <div
              class="mt-4 grid gap-4"
              :class="currentResult.images.length === 1 ? 'grid-cols-1 max-w-[520px] mx-auto' : 'grid-cols-1 sm:grid-cols-2'"
            >
              <div
                v-for="(imgUrl, idx) in currentResult.images"
                :key="idx"
                class="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-50 dark:border-slate-700 dark:bg-slate-800"
              >
                <img :src="imgUrl" :alt="currentResult.prompt" class="w-full object-cover" />
                <div class="absolute inset-x-0 bottom-0 flex items-center justify-end gap-2 bg-gradient-to-t from-slate-950/75 to-transparent p-3 opacity-0 transition-opacity group-hover:opacity-100">
                  <a
                    :href="imgUrl"
                    :download="`starriver-ai-${currentResult.id}-${idx + 1}.png`"
                    class="rounded-lg bg-white/95 px-3 py-1.5 text-[12px] font-bold text-slate-900 shadow hover:bg-white"
                  >
                    下载原图
                  </a>
                </div>
              </div>
            </div>
          </section>

          <!-- ==================== BOTTOM DISCOVERY SECTION (SCENES / EXAMPLES / WORKS) ==================== -->
          <section ref="discoveryRef" class="mx-auto mt-10 max-w-[1120px]">
            <div class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/70 pb-3 dark:border-slate-800">
              <div class="flex items-center gap-2">
                <button
                  type="button"
                  class="rounded-full px-4 py-1.5 text-[13.5px] font-extrabold transition-all"
                  :class="
                    discoveryTab === 'scenes'
                      ? 'bg-[#0f172a] text-white dark:bg-indigo-600'
                      : 'text-slate-500 hover:bg-white hover:text-slate-900 dark:text-slate-400'
                  "
                  @click="discoveryTab = 'scenes'"
                >
                  从场景开始
                </button>
                <button
                  type="button"
                  class="rounded-full px-4 py-1.5 text-[13.5px] font-extrabold transition-all"
                  :class="
                    discoveryTab === 'examples'
                      ? 'bg-[#0f172a] text-white dark:bg-indigo-600'
                      : 'text-slate-500 hover:bg-white hover:text-slate-900 dark:text-slate-400'
                  "
                  @click="discoveryTab = 'examples'"
                >
                  灵感示例
                </button>
                <button
                  type="button"
                  class="rounded-full px-4 py-1.5 text-[13.5px] font-extrabold transition-all"
                  :class="
                    discoveryTab === 'works'
                      ? 'bg-[#0f172a] text-white dark:bg-indigo-600'
                      : 'text-slate-500 hover:bg-white hover:text-slate-900 dark:text-slate-400'
                  "
                  @click="discoveryTab = 'works'"
                >
                  我的作品 ({{ worksHistory.length }})
                </button>
              </div>
              <span class="text-[12px] font-semibold text-slate-400">
                点击任意卡片一键填入提示词与最佳比例
              </span>
            </div>

            <!-- Tab 1: Scenes (4-Column Commercial Grid) -->
            <div v-if="discoveryTab === 'scenes'" class="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <button
                v-for="scene in CREATION_SCENES"
                :key="scene.id"
                type="button"
                class="group relative flex flex-col justify-between overflow-hidden rounded-[20px] border border-[#e3ebfa] bg-white p-4 text-left shadow-sm transition-all hover:-translate-y-1 hover:border-[#b7cdfc] hover:shadow-[0_18px_40px_-24px_rgba(37,99,235,0.45)] dark:border-slate-800 dark:bg-slate-900"
                @click="applyTemplate(scene.prompt, scene.ratio)"
              >
                <div>
                  <div
                    class="flex h-[112px] w-full items-end justify-between rounded-2xl p-3 text-white"
                    :style="{ background: scene.gradient }"
                  >
                    <span class="rounded-full bg-black/25 px-2.5 py-0.5 text-[10.5px] font-bold backdrop-blur-md">
                      {{ scene.tag }}
                    </span>
                    <span class="rounded-full bg-white/20 px-2 py-0.5 text-[10.5px] font-bold backdrop-blur-md">
                      {{ scene.ratio }}
                    </span>
                  </div>
                  <h3 class="mt-3 text-[15px] font-extrabold text-[#07111f] dark:text-white">{{ scene.title }}</h3>
                  <p class="mt-1 line-clamp-2 text-[12px] leading-relaxed text-[#506176] dark:text-slate-400">
                    {{ scene.desc }}
                  </p>
                </div>
                <div class="mt-3.5 flex items-center justify-between pt-2 text-[11.5px] font-bold">
                  <span class="text-[#2563eb] dark:text-indigo-400">约 0.08 Credits 起</span>
                  <span class="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#eef3ff] text-[#2563eb] transition-colors group-hover:bg-[#2563eb] group-hover:text-white dark:bg-slate-800 dark:text-indigo-300">
                    →
                  </span>
                </div>
              </button>
            </div>

            <!-- Tab 2: Inspiration Examples -->
            <div v-else-if="discoveryTab === 'examples'" class="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div
                v-for="ex in INSPIRATION_EXAMPLES"
                :key="ex.id"
                class="group flex flex-col justify-between rounded-[20px] border border-[#e3ebfa] bg-white p-4 shadow-sm transition-all hover:-translate-y-1 hover:border-[#b7cdfc] dark:border-slate-800 dark:bg-slate-900"
              >
                <div>
                  <div
                    class="flex h-[126px] items-start justify-between rounded-2xl p-3 text-white"
                    :style="{ background: ex.gradient }"
                  >
                    <span class="rounded-full bg-black/30 px-2.5 py-0.5 text-[10.5px] font-bold backdrop-blur-md">
                      {{ ex.category }}
                    </span>
                    <span class="rounded-full bg-white/25 px-2 py-0.5 text-[10.5px] font-bold backdrop-blur-md">
                      {{ ex.ratio }}
                    </span>
                  </div>
                  <h3 class="mt-3 text-[14.5px] font-extrabold text-[#07111f] dark:text-white">{{ ex.title }}</h3>
                  <p class="mt-1 line-clamp-2 text-[12px] leading-relaxed text-[#506176] dark:text-slate-400">
                    {{ ex.prompt }}
                  </p>
                </div>
                <button
                  type="button"
                  class="mt-3.5 inline-flex w-full items-center justify-center gap-1 rounded-xl bg-[#f3f6ff] py-2 text-[12px] font-extrabold text-[#3b5bfd] transition-colors hover:bg-[#3b5bfd] hover:text-white dark:bg-slate-800 dark:text-indigo-300"
                  @click="applyTemplate(ex.prompt, ex.ratio)"
                >
                  <Icon name="sparkles" size="xs" />
                  <span>做同款</span>
                </button>
              </div>
            </div>

            <!-- Tab 3: My Works -->
            <div v-else class="mt-5">
              <div
                v-if="worksHistory.length === 0"
                class="rounded-[20px] border border-dashed border-slate-200 bg-white/80 py-14 text-center text-[13.5px] font-medium text-slate-400 dark:border-slate-800 dark:bg-slate-900/50"
              >
                暂无已生成的作品，快在上方输入提示词创作第一张图像吧！
              </div>
              <div v-else class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div
                  v-for="work in worksHistory"
                  :key="work.id"
                  class="overflow-hidden rounded-[20px] border border-[#e3ebfa] bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900"
                >
                  <img :src="work.images[0]" :alt="work.prompt" class="h-44 w-full object-cover" />
                  <div class="p-3.5">
                    <p class="line-clamp-2 text-[12.5px] font-bold text-[#07111f] dark:text-white">{{ work.prompt }}</p>
                    <div class="mt-2 flex items-center justify-between text-[11px] text-slate-400">
                      <span>{{ work.model }}</span>
                      <a
                        :href="work.images[0]"
                        :download="`starriver-${work.id}.png`"
                        class="font-bold text-[#2563eb] hover:underline dark:text-indigo-400"
                      >
                        下载
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>

      <!-- ==================== DUAL-PANE MODEL PICKER MODAL ==================== -->
      <div
        v-if="modelPickerOpen"
        class="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/45 p-4 backdrop-blur-sm"
        @click.self="modelPickerOpen = false"
      >
        <div class="flex max-h-[82vh] w-full max-w-[780px] flex-col overflow-hidden rounded-[24px] border border-[#dce6fb] bg-white shadow-2xl dark:border-slate-700 dark:bg-slate-900">
          <!-- Modal Header -->
          <div class="flex items-center justify-between border-b border-slate-100 px-5 py-4 dark:border-slate-800">
            <div>
              <h2 class="text-[16px] font-black text-[#07111f] dark:text-white">选择创作模型</h2>
              <p class="text-[12px] text-slate-400">全部直连星河基座高速生图专用通道，生成失败不扣费</p>
            </div>
            <button
              type="button"
              class="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 dark:bg-slate-800"
              @click="modelPickerOpen = false"
            >
              ×
            </button>
          </div>

          <!-- Dual-Pane Body -->
          <div class="grid flex-1 grid-cols-1 overflow-hidden md:grid-cols-12">
            <!-- Left List -->
            <div class="space-y-1.5 overflow-y-auto border-r border-slate-100 p-3 md:col-span-7 dark:border-slate-800">
              <button
                v-for="m in CREATE_MODELS"
                :key="m.id"
                type="button"
                class="flex w-full items-center justify-between gap-3 rounded-2xl border p-3 text-left transition-all"
                :class="
                  previewModel.id === m.id
                    ? 'border-[#4f46e5] bg-[#f4f7ff] dark:border-indigo-500 dark:bg-indigo-950/40'
                    : 'border-transparent hover:bg-slate-50 dark:hover:bg-slate-800/60'
                "
                @click="previewModel = m"
              >
                <div class="flex min-w-0 items-center gap-3">
                  <div class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white shadow-sm ring-1 ring-slate-200/70 dark:bg-slate-800">
                    <ModelIcon :model="m.id" size="20px" />
                  </div>
                  <div class="min-w-0">
                    <div class="flex items-center gap-1.5">
                      <span class="truncate text-[13.5px] font-extrabold text-[#07111f] dark:text-white">{{ m.label }}</span>
                      <span class="rounded bg-indigo-50 px-1.5 py-0.5 text-[10px] font-bold text-[#4f46e5] dark:bg-indigo-950 dark:text-indigo-300">
                        {{ m.badge }}
                      </span>
                    </div>
                    <p class="mt-0.5 truncate text-[11.5px] text-slate-500 dark:text-slate-400">{{ m.shortDesc }}</p>
                  </div>
                </div>
                <span class="shrink-0 text-[11.5px] font-bold text-[#2563eb] dark:text-indigo-300">{{ m.priceLabel }}</span>
              </button>
            </div>

            <!-- Right Detail Preview -->
            <div class="flex flex-col justify-between bg-[#fbfdff] p-5 md:col-span-5 dark:bg-slate-900/60">
              <div>
                <div class="flex items-center gap-2.5">
                  <div class="flex h-11 w-11 items-center justify-center rounded-2xl bg-white shadow-sm ring-1 ring-slate-200/80 dark:bg-slate-800">
                    <ModelIcon :model="previewModel.id" size="24px" />
                  </div>
                  <div>
                    <div class="text-[15px] font-black text-[#07111f] dark:text-white">{{ previewModel.label }}</div>
                    <div class="font-mono text-[11px] text-slate-400">{{ previewModel.id }}</div>
                  </div>
                </div>
                <p class="mt-4 text-[13px] leading-relaxed text-[#475569] dark:text-slate-300">
                  {{ previewModel.detailDesc }}
                </p>
                <ul class="mt-4 space-y-2 text-[12.5px] font-medium text-slate-600 dark:text-slate-300">
                  <li v-for="cap in previewModel.capabilities" :key="cap" class="flex items-center gap-2">
                    <span class="flex h-4 w-4 items-center justify-center rounded-full bg-emerald-100 text-[10px] font-bold text-emerald-700">✓</span>
                    <span>{{ cap }}</span>
                  </li>
                </ul>
              </div>
              <div class="mt-6 border-t border-slate-100 pt-4 dark:border-slate-800">
                <div class="flex items-center justify-between text-[12px]">
                  <span class="text-slate-400">参考计费</span>
                  <span class="font-extrabold text-[#07111f] dark:text-white">{{ previewModel.priceLabel }}</span>
                </div>
                <button
                  type="button"
                  class="mt-3 w-full rounded-xl bg-gradient-to-r from-[#2563eb] to-[#4f46e5] py-2.5 text-[13.5px] font-extrabold text-white shadow-md hover:opacity-95"
                  @click="confirmModelSelection"
                >
                  用这个模型
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </PublicSiteChrome>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useAuthStore } from '@/stores'
import PublicSiteChrome from './use-cases/PublicSiteChrome.vue'
import ModelIcon from '@/components/common/ModelIcon.vue'
import Icon from '@/components/icons/Icon.vue'
import { keysAPI } from '@/api'
import { getModelPlaza } from '@/api/modelPlaza'
import type { ApiKey } from '@/types'

interface CreateModelOption {
  id: string
  label: string
  badge: string
  shortDesc: string
  detailDesc: string
  priceLabel: string
  estCreditsPerImage: number
  capabilities: string[]
}

interface GeneratedWork {
  id: string
  prompt: string
  model: string
  ratio: string
  images: string[]
  createdAt: string
}

const CREATE_MODELS: CreateModelOption[] = [
  {
    id: 'gpt-image-2',
    label: 'GPT Image 2',
    badge: '默认推荐',
    shortDesc: '通用全能图像生成与编辑模型，响应更稳更快',
    detailDesc: '覆盖写实摄影、扁平插画、UI 图标与品牌物料等多种风格，指令理解精准且出图稳定性最高。',
    priceLabel: '约 0.08 Credits/张',
    estCreditsPerImage: 0.08,
    capabilities: ['出图稳定、响应更快', '支持参考图改图 / 图生图', '精准中英文海报文字渲染', '支持 1:1 / 3:4 / 16:9 多比例']
  },
  {
    id: 'gpt-image-2.6-flare',
    label: 'GPT Image 2.6 Flare',
    badge: '极速出图',
    shortDesc: '高性价比快速出图，适合批量创意草图与社媒配图',
    detailDesc: '兼顾出图速度与成片质感，适合高频批量探索构图、自媒体封面及电商详情页素材。',
    priceLabel: '约 0.08 Credits/张',
    estCreditsPerImage: 0.08,
    capabilities: ['极速响应，适合批量探索', '支持参考图局部编辑', '自然色彩与清晰构图']
  },
  {
    id: 'gpt-image-2.5-sunburst',
    label: 'GPT Image 2.5 Sunburst',
    badge: '稳定均衡',
    shortDesc: '经典高稳版本，人像肤质与产品质感表现稳定',
    detailDesc: '广泛验证的生产级图像模型，人像光影柔和自然，适合品牌视觉与商业写真。',
    priceLabel: '约 0.10 Credits/张',
    estCreditsPerImage: 0.10,
    capabilities: ['稳定可控的构图遵循', '人像皮肤质感自然', '支持图生图与风格迁移']
  },
  {
    id: 'gpt-image-2.6-sunburst',
    label: 'GPT Image 2.6 Sunburst',
    badge: '高精慢绘',
    shortDesc: '极高商业光影质感（高负载时段耗时会较长）',
    detailDesc: '星河基座高精生图模型，擅长电商主图、商业摄影与高保真参考图重绘。',
    priceLabel: '约 0.12 Credits/张',
    estCreditsPerImage: 0.12,
    capabilities: ['支持参考图改图 / 图生图', '精准中英文海报文字渲染', '商业摄影级光影与材质细节']
  },
  {
    id: 'gpt-image-1.5',
    label: 'GPT Image 1.5',
    badge: '轻量经典',
    shortDesc: '标准 OpenAI 图像生成接口兼容版',
    detailDesc: '轻量高效，适合常规配图与自动化工作流集成调用。',
    priceLabel: '约 0.07 Credits/张',
    estCreditsPerImage: 0.07,
    capabilities: ['稳定低延迟', '适合自动化批量生成']
  }
]

const RATIO_OPTIONS = [
  { value: '1:1', size: '1024x1024' },
  { value: '3:4', size: '1024x1536' },
  { value: '4:3', size: '1536x1024' },
  { value: '16:9', size: '1536x1024' },
  { value: '9:16', size: '1024x1536' },
  { value: '2:3', size: '1024x1536' },
  { value: '3:2', size: '1536x1024' }
]

const QUALITY_OPTIONS = [
  { value: 'low', label: '快速' },
  { value: 'medium', label: '标准' },
  { value: 'high', label: '精细' }
]

const CREATION_SCENES = [
  {
    id: 'ecommerce',
    title: '电商主图与棚拍',
    tag: '商业摄影',
    ratio: '1:1',
    desc: '自动布置高级影棚光影与自然阴影，一键生成高点击率产品精修主图。',
    gradient: 'linear-gradient(135deg, #2563eb 0%, #4f46e5 55%, #7c3aed 100%)',
    prompt: '一瓶极简磨砂玻璃精华液立在温润米白色天然石灰岩底座上，清晨斜射柔和自然光与树叶斑驳投影，水滴微距质感，高端商业产品棚拍，8K 细节，干净留白构图'
  },
  {
    id: 'poster',
    title: '活动海报与排版',
    tag: '文字精准',
    ratio: '3:4',
    desc: '支持在画面中精准渲染中文标题与视觉主图，直接出可投放活动海报。',
    gradient: 'linear-gradient(135deg, #0ea5e9 0%, #2563eb 60%, #4338ca 100%)',
    prompt: '科技峰会竖版宣传海报，蓝白极简未来感几何流体玻璃质感背景，居中醒目立体汉字标题“星河基座 2026”，底部小字“企业级 AI 算力底座”，高级苹果发布会美学'
  },
  {
    id: 'portrait',
    title: '质感写真与形象照',
    tag: '人像精修',
    ratio: '3:4',
    desc: '自然光影与真实肤质纹理，生成创始人高管形象照或杂志感时尚写真。',
    gradient: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 55%, #ec4899 100%)',
    prompt: '一位年轻科技公司创始人在落地窗现代办公室的半身职业形象照，身穿剪裁利落的深藏青西装外套与白T恤，自然自信微笑，柔和窗光，浅景深虚化，莱卡 50mm 人像质感'
  },
  {
    id: 'food',
    title: '美食与门店大片',
    tag: '餐饮视觉',
    ratio: '4:3',
    desc: '突出食材色泽与热气氛围感，适配外卖头图、菜单海报与品牌宣传。',
    gradient: 'linear-gradient(135deg, #f59e0b 0%, #ea580c 60%, #e11d48 100%)',
    prompt: '一杯分层完美的冰拿铁咖啡配刚出炉酥脆牛角包，摆在原木咖啡桌面上，温暖午后逆光，咖啡豆散落点缀，极佳食欲感，米其林级美食商业摄影'
  },
  {
    id: 'logo',
    title: 'LOGO 与品牌物料',
    tag: '品牌设计',
    ratio: '1:1',
    desc: '极简矢量感图形与现代科技配色，快速探索品牌图标与 VI 提案。',
    gradient: 'linear-gradient(135deg, #10b981 0%, #0d9488 55%, #0284c7 100%)',
    prompt: '现代极简 AI 科技公司 App 图标 Logo 设计，星轨与几何立方体融合，通透蓝紫玻璃拟态渐变，居中构图，纯白背景，扁平高级感，无多余杂乱元素'
  },
  {
    id: 'blindbox',
    title: '3D 盲盒与手办潮玩',
    tag: 'C4D 渲染',
    ratio: '1:1',
    desc: '细腻 PVC/磨砂树脂材质渲染，生成爆款 IP 形象与可爱 3D 潮玩。',
    gradient: 'linear-gradient(135deg, #ec4899 0%, #a855f7 60%, #6366f1 100%)',
    prompt: '可爱的宇航员小柴犬 3D 盲盒潮玩手办，佩戴透明球形头盔与蓝紫渐变背包，细腻磨砂 PVC 材质，柔和工作室三点布光，纯浅灰蓝干净背景，Octane 8K 渲染'
  },
  {
    id: 'storybook',
    title: '绘本插画与治愈风',
    tag: '艺术创作',
    ratio: '16:9',
    desc: '宫崎骏水彩或扁平插画质感，适合故事分镜、课程封面与公众号头图。',
    gradient: 'linear-gradient(135deg, #14b8a6 0%, #3b82f6 60%, #6366f1 100%)',
    prompt: '新海诚与水彩绘本结合风格，夏日傍晚海边电车站，晚霞染红积雨云，一名背着书包的少年站在站台望向远方大海，温柔光影与细腻笔触，宽画幅电影感'
  },
  {
    id: 'interior',
    title: '建筑与室内效果图',
    tag: '空间设计',
    ratio: '16:9',
    desc: '精准呈现材质肌理与自然采光，辅助空间方案展示与概念提案。',
    gradient: 'linear-gradient(135deg, #475569 0%, #334155 55%, #1e293b 100%)',
    prompt: '极简侘寂风现代大平层客厅室内设计效果图，微水泥墙面与温润胡桃木家具，全景落地窗洒入柔和午后阳光，隐形线性灯带，建筑摄影级真实光影'
  }
]

const INSPIRATION_EXAMPLES = [
  {
    id: 'ex-1',
    category: '饮料广告',
    title: '冰爽柑橘气泡水高速定格',
    ratio: '3:4',
    gradient: 'linear-gradient(135deg, #fb923c 0%, #f43f5e 100%)',
    prompt: '透明玻璃瓶装柑橘气泡水悬浮在空中，晶莹冰块与新鲜橙片环绕飞溅，清澈水花高速摄影定格，明亮清新蓝橙对比光效，国际饮料广告大片质感'
  },
  {
    id: 'ex-2',
    category: '国潮视觉',
    title: '赛博青花瓷机甲少女',
    ratio: '3:4',
    gradient: 'linear-gradient(135deg, #1d4ed8 0%, #06b6d4 100%)',
    prompt: '新中式赛博朋克风格，身着青花瓷纹样白色流线型机甲的东方少女，手持微光能量扇，背景为细雨江南古镇霓虹倒影，电影级体积光，极致细节'
  },
  {
    id: 'ex-3',
    category: '科技视觉',
    title: '算力星云晶体微距',
    ratio: '16:9',
    gradient: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)',
    prompt: '深邃纯净白色实验室空间中悬浮的一颗半透明蓝紫光学棱镜晶体，内部流淌着金色神经网络光纤脉冲，折射出柔和彩虹色散，极简高端科技官网主视觉'
  },
  {
    id: 'ex-4',
    category: '文创周边',
    title: '微缩书店立体手账世界',
    ratio: '1:1',
    gradient: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
    prompt: '一本翻开的精装古书页上生长出微缩立体温馨木质书店，温暖橱窗灯光、迷你旋转楼梯与窗台橘猫，移轴微距摄影风格，梦幻治愈氛围'
  }
]

const STORAGE_KEY = 'starriver_ai_create_works_v1'

const authStore = useAuthStore()
const isAuthenticated = computed(() => authStore.isAuthenticated)

const prompt = ref('')
const selectedModel = ref<CreateModelOption>(CREATE_MODELS[0])
const previewModel = ref<CreateModelOption>(CREATE_MODELS[0])
const selectedRatio = ref('1:1')
const selectedQuality = ref('medium')
const imageCount = ref(1)
const expandedComposer = ref(false)
const modelPickerOpen = ref(false)
const paramPopoverOpen = ref(false)
const discoveryTab = ref<'scenes' | 'examples' | 'works'>('scenes')
const discoveryRef = ref<HTMLElement | null>(null)

const refFileInput = ref<HTMLInputElement | null>(null)
const refImageFile = ref<File | null>(null)
const refImagePreview = ref<string>('')

const userKeys = ref<ApiKey[]>([])
const selectedApiKey = ref('')
const creatingKey = ref(false)
const generating = ref(false)
const generatingElapsedSec = ref(0)
let elapsedTimer: ReturnType<typeof setInterval> | null = null
let genAbortCtrl: AbortController | null = null
const errorMsg = ref('')
const currentResult = ref<GeneratedWork | null>(null)
const worksHistory = ref<GeneratedWork[]>([])

const selectedQualityLabel = computed(
  () => QUALITY_OPTIONS.find((q) => q.value === selectedQuality.value)?.label || '标准'
)

const estimatedCreditsText = computed(() => {
  const mult = selectedQuality.value === 'high' ? 1.5 : selectedQuality.value === 'low' ? 0.7 : 1
  const total = selectedModel.value.estCreditsPerImage * mult * imageCount.value
  return `${total.toFixed(2)} Credits`
})

function loadWorksFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) worksHistory.value = JSON.parse(raw)
  } catch {
    worksHistory.value = []
  }
}

function saveWorksToStorage() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(worksHistory.value.slice(0, 24)))
  } catch {
    // ignore quota errors
  }
}

function clearHistory() {
  worksHistory.value = []
  currentResult.value = null
  saveWorksToStorage()
}

function resetCreation() {
  prompt.value = ''
  clearRefImage()
  currentResult.value = null
  errorMsg.value = ''
}

function focusDiscovery(tab: 'scenes' | 'examples' | 'works') {
  discoveryTab.value = tab
  discoveryRef.value?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

function inspectWork(work: GeneratedWork) {
  currentResult.value = work
  prompt.value = work.prompt
}

function applyTemplate(tplPrompt: string, ratio: string) {
  prompt.value = tplPrompt
  selectedRatio.value = ratio
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function enhancePrompt() {
  const base = prompt.value.trim()
  if (!base) {
    prompt.value = '极简高级商业产品摄影，柔美自然晨光与干净留白构图，电影级光影层次，8K 超高清材质细节'
    return
  }
  if (!base.includes('高清') && !base.includes('8K')) {
    prompt.value = `${base}，电影级商业光影层次，极致材质与清晰焦段细节，8K 超高清质感`
  }
}

function onRefImageSelected(e: Event) {
  const target = e.target as HTMLInputElement
  const file = target.files?.[0]
  if (!file) return
  refImageFile.value = file
  const reader = new FileReader()
  reader.onload = () => {
    refImagePreview.value = String(reader.result || '')
  }
  reader.readAsDataURL(file)
}

function clearRefImage() {
  refImageFile.value = null
  refImagePreview.value = ''
  if (refFileInput.value) refFileInput.value.value = ''
}

function confirmModelSelection() {
  selectedModel.value = previewModel.value
  modelPickerOpen.value = false
}

async function loadUserKeys() {
  if (!isAuthenticated.value) return
  try {
    const res = await keysAPI.list(1, 50)
    const imageCapable = (res.items || []).filter(
      (k) => k.status === 'active' && (k.group?.platform === 'openai' || k.group?.platform === 'grok')
    )
    userKeys.value = imageCapable
    // Prefer a key bound to ChatGPT 生图 or OpenAI group
    const preferred =
      imageCapable.find((k) => (k.group?.name || '').includes('生图')) ||
      imageCapable.find((k) => (k.group?.platform || '') === 'openai') ||
      imageCapable[0]
    if (preferred) {
      selectedApiKey.value = preferred.key
    } else {
      selectedApiKey.value = ''
    }
  } catch {
    // ignore
  }
}

async function autoCreateImageKey() {
  creatingKey.value = true
  errorMsg.value = ''
  try {
    let targetGroupId: number | null = null
    try {
      const plaza = await getModelPlaza()
      const imgGroup =
        plaza.groups.find((g) => g.name.includes('生图')) ||
        plaza.groups.find((g) => g.platform === 'openai')
      if (imgGroup) targetGroupId = imgGroup.id
    } catch {
      // fallback without group binding
    }
    const created = await keysAPI.create('AI 创作专用密钥', targetGroupId)
    userKeys.value = [created, ...userKeys.value]
    selectedApiKey.value = created.key
  } catch (err: any) {
    errorMsg.value = err?.message || '自动创建密钥失败，请前往控制台 API 密钥页创建。'
  } finally {
    creatingKey.value = false
  }
}

function cancelGeneration() {
  genAbortCtrl?.abort()
  genAbortCtrl = null
  generating.value = false
  if (elapsedTimer) {
    clearInterval(elapsedTimer)
    elapsedTimer = null
  }
}

async function handleGenerate() {
  if (!prompt.value.trim()) return
  if (!isAuthenticated.value) {
    errorMsg.value = '请先登录账号后再发起图像生成。'
    return
  }
  if (!selectedApiKey.value) {
    errorMsg.value = '请先点击下方「一键创建生图专用密钥」或在控制台创建一个 OpenAI / 生图分组的 API Key。'
    return
  }

  generating.value = true
  generatingElapsedSec.value = 0
  errorMsg.value = ''
  paramPopoverOpen.value = false
  genAbortCtrl = new AbortController()
  if (elapsedTimer) clearInterval(elapsedTimer)
  elapsedTimer = setInterval(() => {
    generatingElapsedSec.value += 1
  }, 1000)

  try {
    const size = RATIO_OPTIONS.find((r) => r.value === selectedRatio.value)?.size || '1024x1024'
    let resp: Response

    if (refImageFile.value) {
      const form = new FormData()
      form.append('model', selectedModel.value.id)
      form.append('prompt', prompt.value.trim())
      form.append('n', String(imageCount.value))
      form.append('size', size)
      form.append('quality', selectedQuality.value)
      form.append('image', refImageFile.value)
      resp = await fetch('/v1/images/edits', {
        method: 'POST',
        headers: { Authorization: `Bearer ${selectedApiKey.value}` },
        body: form,
        signal: genAbortCtrl.signal
      })
    } else {
      resp = await fetch('/v1/images/generations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${selectedApiKey.value}`
        },
        body: JSON.stringify({
          model: selectedModel.value.id,
          prompt: prompt.value.trim(),
          n: imageCount.value,
          size,
          quality: selectedQuality.value
        }),
        signal: genAbortCtrl.signal
      })
    }

    const data = await resp.json().catch(() => ({}))
    if (!resp.ok) {
      const msg = data?.error?.message || data?.message || `生图请求失败（HTTP ${resp.status}）`
      throw new Error(msg)
    }

    const items = Array.isArray(data?.data) ? data.data : []
    const images: string[] = items
      .map((item: any) => {
        if (item?.url) return item.url
        if (item?.b64_json) {
          return String(item.b64_json).startsWith('data:')
            ? item.b64_json
            : `data:image/png;base64,${item.b64_json}`
        }
        return ''
      })
      .filter(Boolean)

    if (images.length === 0) {
      throw new Error('上游未返回有效图片数据，请重试或切换模型。')
    }

    const work: GeneratedWork = {
      id: `${Date.now()}`,
      prompt: prompt.value.trim(),
      model: selectedModel.value.id,
      ratio: selectedRatio.value,
      images,
      createdAt: new Date().toLocaleTimeString()
    }
    currentResult.value = work
    worksHistory.value = [work, ...worksHistory.value].slice(0, 24)
    saveWorksToStorage()
  } catch (err: any) {
    if (err?.name !== 'AbortError') {
      errorMsg.value = err?.message || '生成失败，本次调用不会扣除 Credits。'
    }
  } finally {
    generating.value = false
    genAbortCtrl = null
    if (elapsedTimer) {
      clearInterval(elapsedTimer)
      elapsedTimer = null
    }
  }
}

onMounted(() => {
  loadWorksFromStorage()
  loadUserKeys()
})

onUnmounted(() => {
  cancelGeneration()
})
</script>
