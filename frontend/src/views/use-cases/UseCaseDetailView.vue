<template>
  <PublicSiteChrome>
    <main id="public-use-case-page" class="uc-page pt-[72px]">
      <!-- ==================== LAYER 1: HERO + 10-TAB SWITCHER DOCK ==================== -->
      <section class="uc-grid-bg pb-[52px] pt-[26px]">
        <div class="uc-wrap">
          <!-- 5x2 Industry Switcher Dock -->
          <div class="mb-[34px] grid grid-cols-2 gap-1.5 rounded-[20px] border border-[#7c8fb5]/20 bg-white/90 p-1.5 shadow-[0_14px_34px_-24px_rgba(37,99,235,0.3)] backdrop-blur-md sm:grid-cols-5 dark:border-slate-800 dark:bg-slate-900/80">
            <router-link
              v-for="item in USE_CASES_LIST"
              :key="item.slug"
              :to="`/use-cases/${item.slug}`"
              class="flex items-center gap-2.5 rounded-[14px] px-3 py-2 text-left transition-[background-color,box-shadow] duration-200"
              :class="
                current.slug === item.slug
                  ? 'uc-sw-active text-white'
                  : 'text-[#08111f] hover:bg-[#f4f7ff] dark:text-slate-200 dark:hover:bg-slate-800'
              "
            >
              <span
                class="flex h-7 w-7 shrink-0 items-center justify-center rounded-[9px]"
                :class="current.slug === item.slug ? 'bg-white/15 text-white' : 'bg-[#eef2ff] text-[#3b5bdb] dark:bg-slate-800 dark:text-indigo-300'"
              >
                <Icon :name="(item.iconName as any)" size="sm" />
              </span>
              <span class="min-w-0">
                <span class="block truncate text-[13px] font-extrabold leading-[1.25]">{{ item.label }}</span>
                <span
                  class="mt-0.5 block truncate text-[11px] font-semibold leading-[1.25]"
                  :class="current.slug === item.slug ? 'text-[#e0e7ff]/90' : 'text-[#64748b] dark:text-slate-400'"
                >
                  {{ item.subtitle }}
                </span>
              </span>
            </router-link>
          </div>

          <!-- ========== CUSTOM HERO 1: CODING ========== -->
          <div v-if="current.slug === 'coding'" class="text-center">
            <h1 class="text-[clamp(34px,4vw,52px)] font-black leading-[1.12] text-[#07111f] dark:text-white">
              {{ current.titlePrefix }}<span class="uc-grad-text">{{ current.titleAccent }}</span>
            </h1>
            <p class="mx-auto mt-4 max-w-[960px] text-[16.5px] font-medium leading-[1.68] text-[#506176] dark:text-slate-400">
              {{ current.lead }}
            </p>
            <div class="mt-6 flex flex-wrap items-center justify-center gap-3">
              <router-link :to="keyActionTarget" class="uc-cta-pri">{{ current.primaryCta }}</router-link>
              <router-link :to="modelPlazaTarget" class="uc-cta-sec">{{ current.secondaryCta }}</router-link>
            </div>

            <!-- Interactive IDE Card + Embedded 3-Model Ribbon -->
            <div class="uc-cosmic mt-[34px] overflow-hidden text-left text-white">
              <div class="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-6 py-3.5">
                <div class="flex items-center gap-2">
                  <button
                    v-for="tool in codingTools"
                    :key="tool.id"
                    type="button"
                    class="rounded-full px-3.5 py-1 text-[12px] font-bold transition-colors"
                    :class="codingToolId === tool.id ? 'bg-white text-[#07111f]' : 'bg-white/10 text-slate-300 hover:bg-white/20'"
                    @click="codingToolId = tool.id"
                  >
                    {{ tool.label }}
                  </button>
                </div>
                <div class="flex items-center gap-3 text-[12px]">
                  <span class="hidden font-semibold text-emerald-400 sm:inline">● 均衡稳定 · 每日真模型复测</span>
                  <button
                    type="button"
                    class="rounded-lg border border-white/15 bg-white/10 px-3 py-1 font-semibold text-white transition-colors hover:bg-white/20"
                    @click="copyCodingConfig"
                  >
                    {{ copiedConfig ? '已复制 ✓' : '复制配置' }}
                  </button>
                </div>
              </div>

              <div class="grid grid-cols-1 gap-6 p-6 lg:grid-cols-[1.15fr_0.85fr]">
                <pre class="overflow-x-auto rounded-2xl border border-white/10 bg-[#020617]/60 p-4 font-mono text-[13px] leading-[1.75] text-[#e2e8f0]"><code>{{ activeCodingTool.snippet }}</code></pre>

                <div class="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                  <div>
                    <div class="text-[11.5px] font-bold uppercase tracking-wider text-cyan-300">原生多协议直连</div>
                    <div class="mt-1 text-[20px] font-black text-white">{{ activeCodingTool.label }}</div>
                  </div>
                  <div class="mt-4 rounded-[12px] bg-[#10b981]/15 p-3.5">
                    <div class="flex items-center justify-between text-[12.5px] font-bold">
                      <span class="text-emerald-300">长仓库 Cache 命中</span>
                      <span class="text-white">92%</span>
                    </div>
                    <div class="mt-2 h-2 overflow-hidden rounded-full bg-white/15">
                      <div class="h-full w-[92%] rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400"></div>
                    </div>
                    <p class="mt-2 text-[11.5px] leading-relaxed text-emerald-100/85">
                      原生透传 Anthropic / OpenAI Prompt Cache，长仓库多轮迭代保持低延迟
                    </p>
                  </div>
                </div>
              </div>

              <!-- Embedded 3-Model Ribbon -->
              <div class="grid grid-cols-1 divide-y divide-white/10 border-t border-white/10 bg-[#020617]/45 md:grid-cols-3 md:divide-x md:divide-y-0">
                <div v-for="m in current.models" :key="m.id" class="flex items-center gap-3 px-6 py-4">
                  <span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white p-1">
                    <ModelIcon :model="m.iconModel" size="20px" />
                  </span>
                  <div class="min-w-0 flex-1">
                    <div class="flex items-center gap-2">
                      <span class="truncate font-mono text-[13px] font-bold text-white">{{ m.id }}</span>
                      <span class="rounded-full bg-indigo-500/30 px-2 py-0.5 text-[10.5px] font-bold text-indigo-200">{{ m.tag }}</span>
                    </div>
                    <div class="mt-0.5 text-[12px] text-slate-400">{{ m.role }}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- ========== CUSTOM HERO 2: MEDIA CREATION ========== -->
          <div v-else-if="current.slug === 'media-creation'">
            <div class="uc-cosmic px-6 pb-9 pt-11 text-center text-white sm:px-10">
              <h1 class="text-[clamp(32px,3.8vw,48px)] font-black leading-[1.15]">
                {{ current.titlePrefix }}<span class="bg-gradient-to-r from-[#60a5fa] via-[#c084fc] to-[#22d3ee] bg-clip-text text-transparent">{{ current.titleAccent }}</span>
              </h1>
              <p class="mx-auto mt-4 max-w-3xl text-[16px] leading-[1.68] text-[#e2e8f0]/90">{{ current.lead }}</p>
              <div class="mt-6 flex flex-wrap items-center justify-center gap-3">
                <router-link :to="keyActionTarget" class="uc-cta-pri">{{ current.primaryCta }}</router-link>
                <router-link :to="modelPlazaTarget" class="inline-flex min-h-[48px] items-center justify-center rounded-[14px] border border-white/20 bg-white/15 px-6 text-[14.5px] font-bold text-white hover:bg-white/25">
                  {{ current.secondaryCta }}
                </router-link>
              </div>

              <!-- 5-Image Asymmetric Gallery -->
              <div class="mt-8 grid grid-cols-2 items-center gap-3 lg:grid-cols-[0.78fr_0.92fr_1.5fr_0.92fr_0.78fr]">
                <div class="relative h-[170px] overflow-hidden rounded-2xl ring-1 ring-white/15">
                  <img src="/use-case-art/wechat-ink.webp" alt="国风封面" class="h-full w-full object-cover" />
                  <span class="absolute bottom-2 left-2 rounded-full bg-black/60 px-2.5 py-0.5 text-[11px] font-bold backdrop-blur-sm">国风封面</span>
                </div>
                <div class="relative h-[206px] overflow-hidden rounded-2xl ring-1 ring-white/15">
                  <img src="/use-case-art/wechat-3d.webp" alt="3D 海报" class="h-full w-full object-cover" />
                  <span class="absolute bottom-2 left-2 rounded-full bg-black/60 px-2.5 py-0.5 text-[11px] font-bold backdrop-blur-sm">3D 海报</span>
                </div>
                <div class="relative col-span-2 h-[248px] overflow-hidden rounded-2xl ring-2 ring-indigo-400/40 lg:col-span-1">
                  <img src="/use-case-art/story-video.webp" alt="故事短片" class="h-full w-full object-cover" />
                  <div class="absolute inset-x-3 bottom-3 flex items-center justify-between rounded-xl bg-black/65 px-3 py-1.5 text-[11.5px] font-bold backdrop-blur-md">
                    <span>故事短片 · 可灵 / MiniMax</span>
                    <span class="text-emerald-400">失败全退</span>
                  </div>
                </div>
                <div class="relative h-[206px] overflow-hidden rounded-2xl ring-1 ring-white/15">
                  <img src="/use-case-art/v-crane.webp" alt="图生视频" class="h-full w-full object-cover" />
                  <span class="absolute bottom-2 left-2 rounded-full bg-black/60 px-2.5 py-0.5 text-[11px] font-bold backdrop-blur-sm">图生视频</span>
                </div>
                <div class="relative h-[170px] overflow-hidden rounded-2xl ring-1 ring-white/15">
                  <img src="/use-case-art/ex-3dchar.webp" alt="私密保存" class="h-full w-full object-cover" />
                  <span class="absolute bottom-2 left-2 rounded-full bg-black/60 px-2.5 py-0.5 text-[11px] font-bold backdrop-blur-sm">私密保存</span>
                </div>
              </div>
            </div>

            <!-- 2 Split Soft Entry Cards -->
            <div class="mt-5 grid grid-cols-1 gap-[18px] md:grid-cols-2">
              <router-link :to="keyActionTarget" class="uc-soft flex items-center justify-between p-6 transition-transform hover:-translate-y-0.5">
                <div>
                  <div class="text-[12px] font-bold text-[#2563eb]">不写代码 · 网页直接出片</div>
                  <div class="mt-1 text-[20px] font-black text-[#07111f] dark:text-white">AI 创作工作台</div>
                </div>
                <span class="rounded-xl bg-[#2563eb] px-4 py-2 text-[13px] font-bold text-white">去创作 →</span>
              </router-link>
              <router-link :to="modelPlazaTarget" class="uc-soft flex items-center justify-between p-6 transition-transform hover:-translate-y-0.5">
                <div>
                  <div class="text-[12px] font-bold text-[#7c3aed]">批量流水线 · MCN 与研发</div>
                  <div class="mt-1 text-[20px] font-black text-[#07111f] dark:text-white">统一图片 / 视频 API</div>
                </div>
                <span class="rounded-xl bg-[#eef2ff] px-4 py-2 text-[13px] font-bold text-[#2563eb]">看图片/视频 API →</span>
              </router-link>
            </div>
          </div>

          <!-- ========== CUSTOM HERO 3: RESEARCH ========== -->
          <div v-else-if="current.slug === 'research'" class="space-y-7">
            <div class="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div class="lg:col-span-7">
                <h1 class="text-[clamp(32px,3.6vw,46px)] font-black leading-[1.15] text-[#07111f] dark:text-white">
                  {{ current.titlePrefix }}<span class="uc-grad-text">{{ current.titleAccent }}</span>
                </h1>
                <p class="mt-4 text-[16px] leading-[1.68] text-[#506176] dark:text-slate-400">{{ current.lead }}</p>
                <div class="mt-6 flex flex-wrap gap-3">
                  <router-link :to="keyActionTarget" class="uc-cta-pri">{{ current.primaryCta }}</router-link>
                  <router-link :to="modelPlazaTarget" class="uc-cta-sec">{{ current.secondaryCta }}</router-link>
                </div>
              </div>
              <div class="grid grid-cols-3 gap-3 lg:col-span-5">
                <div class="uc-soft p-4 text-center">
                  <div class="text-[17px] font-black text-[#2563eb]">多旗舰并排</div>
                  <div class="mt-1 text-[12px] text-[#506176]">交叉核验防幻觉</div>
                </div>
                <div class="uc-soft p-4 text-center">
                  <div class="text-[17px] font-black text-[#7c3aed]">超长上下文</div>
                  <div class="mt-1 text-[12px] text-[#506176]">整篇 PDF 一次读</div>
                </div>
                <div class="uc-soft p-4 text-center">
                  <div class="text-[17px] font-black text-[#0891b2]">课题组就绪</div>
                  <div class="mt-1 text-[12px] text-[#506176]">支持对公与专票</div>
                </div>
              </div>
            </div>

            <!-- Research Dual-Model Lab Card -->
            <div class="rounded-[24px] border border-[#dce6fb] bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <div class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
                <div>
                  <span class="rounded-full bg-[#eef2ff] px-2.5 py-0.5 text-[11px] font-bold text-[#2563eb]">38 页 PDF 精读实验</span>
                  <span class="ml-2.5 text-[15px] font-extrabold text-[#07111f] dark:text-white">Long-Context Attention Scaling Laws</span>
                </div>
                <code class="rounded-lg bg-[#f4f7ff] px-3 py-1 font-mono text-[12px] text-[#1e3a8a] dark:bg-slate-800 dark:text-indigo-300">
                  L(θ) = −Σ log Pθ(xt | x&lt;t) + λ‖θ‖²
                </code>
              </div>
              <div class="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                <div class="rounded-2xl border border-[#e2e8f6] bg-[#f8faff] p-4 dark:border-slate-800 dark:bg-slate-800/60">
                  <div class="flex items-center gap-2 font-mono text-[12.5px] font-bold text-[#07111f] dark:text-white">
                    <ModelIcon model="gpt-4o" size="16px" />
                    <span>gpt-6.2-astra · 推导复核</span>
                    <span class="ml-auto text-emerald-600">✓ 收敛界验证通过</span>
                  </div>
                  <p class="mt-2 text-[13px] leading-relaxed text-[#506176] dark:text-slate-300">
                    Theorem 3.2 中正则项系数 λ 随序列长度 N 呈 O(1/√N) 衰减，附录 Eq.(19) 存在符号笔误需改为负号。
                  </p>
                </div>
                <div class="rounded-2xl border border-[#e2e8f6] bg-[#f8faff] p-4 dark:border-slate-800 dark:bg-slate-800/60">
                  <div class="flex items-center gap-2 font-mono text-[12.5px] font-bold text-[#07111f] dark:text-white">
                    <ModelIcon model="gemini-2.5" size="16px" />
                    <span>gemini-4-hydrogen · 全文对照</span>
                    <span class="ml-auto text-emerald-600">✓ 交叉结论一致</span>
                  </div>
                  <p class="mt-2 text-[13px] leading-relaxed text-[#506176] dark:text-slate-300">
                    对照 Table 4 消融实验数据与第 29 页附录代码，确认 Eq.(19) 符号笔误结论一致，并已定位 3 处相关引文。
                  </p>
                </div>
              </div>
            </div>
          </div>

          <!-- ========== CUSTOM HERO 4: AUTOMATION AGENT (Interactive Failover Simulator) ========== -->
          <div v-else-if="current.slug === 'automation'" class="space-y-7">
            <div class="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
              <div class="max-w-3xl">
                <h1 class="text-[clamp(32px,3.6vw,46px)] font-black leading-[1.15] text-[#07111f] dark:text-white">
                  {{ current.titlePrefix }}<span class="uc-grad-text">{{ current.titleAccent }}</span>
                </h1>
                <p class="mt-3 text-[16px] leading-[1.68] text-[#506176] dark:text-slate-400">{{ current.lead }}</p>
              </div>
              <div class="flex shrink-0 gap-3">
                <router-link :to="keyActionTarget" class="uc-cta-pri">{{ current.primaryCta }}</router-link>
              </div>
            </div>

            <!-- Interactive Failover Topology Canvas -->
            <div class="uc-cosmic p-6 text-white sm:p-7">
              <div class="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div class="text-[13px] font-bold text-cyan-300">7×24 自动化网关容灾拓扑演示</div>
                <button
                  type="button"
                  class="rounded-full border px-4 py-1.5 text-[12px] font-bold transition-colors"
                  :class="
                    simulateFault
                      ? 'border-amber-400/50 bg-amber-500/20 text-amber-200'
                      : 'border-white/20 bg-white/10 text-white hover:bg-white/20'
                  "
                  @click="simulateFault = !simulateFault"
                >
                  {{ simulateFault ? '恢复主线正常' : '点击模拟主线异常 ⚡' }}
                </button>
              </div>

              <div class="grid grid-cols-1 gap-4 lg:grid-cols-3">
                <div class="rounded-2xl border border-white/10 bg-white/[0.05] p-5">
                  <div class="font-mono text-[11px] font-bold text-indigo-300">01 TRIGGER</div>
                  <div class="mt-1 text-[17px] font-extrabold">n8n · Dify · OpenClaw</div>
                  <p class="mt-2 text-[12.5px] text-slate-300">定时批处理、Webhook 触发与多步 Agent 编排持续发起请求。</p>
                </div>

                <div class="rounded-2xl border border-indigo-400/30 bg-indigo-500/15 p-5">
                  <div class="font-mono text-[11px] font-bold text-cyan-300">02 GATEWAY FAILOVER</div>
                  <div class="mt-2 space-y-2 font-mono text-[12px]">
                    <div
                      class="flex items-center justify-between rounded-lg px-3 py-1.5"
                      :class="simulateFault ? 'bg-rose-500/20 text-rose-300' : 'bg-emerald-500/20 text-emerald-300'"
                    >
                      <span>主线 · gpt-6.2-sol</span>
                      <span>{{ simulateFault ? '429 异常已摘除' : '200 OK' }}</span>
                    </div>
                    <div
                      class="flex items-center justify-between rounded-lg px-3 py-1.5"
                      :class="simulateFault ? 'bg-emerald-500/25 text-emerald-200 ring-1 ring-emerald-400/50' : 'bg-white/10 text-slate-300'"
                    >
                      <span>备线 · 自动接管池</span>
                      <span>{{ simulateFault ? '已无感接管 ✓' : '热备就绪' }}</span>
                    </div>
                  </div>
                </div>

                <div class="rounded-2xl border border-white/10 bg-white/[0.05] p-5">
                  <div class="font-mono text-[11px] font-bold text-emerald-300">03 GUARDRAIL</div>
                  <div class="mt-1 text-[17px] font-extrabold">独立 Key 硬限额护栏</div>
                  <p class="mt-2 text-[12.5px] text-slate-300">每条工作流独立日限额与模型白名单，防止死循环意外透支。</p>
                </div>
              </div>
            </div>
          </div>

          <!-- ========== CUSTOM HERO 5: RAG EMBEDDINGS (Interactive 2-Query Demo) ========== -->
          <div v-else-if="current.slug === 'rag-embeddings'" class="space-y-7">
            <div class="text-center">
              <h1 class="text-[clamp(32px,3.6vw,46px)] font-black leading-[1.15] text-[#07111f] dark:text-white">
                {{ current.titlePrefix }}<span class="uc-grad-text">{{ current.titleAccent }}</span>
              </h1>
              <p class="mx-auto mt-3 max-w-3xl text-[16px] leading-[1.68] text-[#506176] dark:text-slate-400">{{ current.lead }}</p>
              <div class="mt-5 flex flex-wrap items-center justify-center gap-2 font-mono text-[12px] font-bold">
                <span class="rounded-full bg-white px-3.5 py-1.5 text-[#2563eb] shadow-xs">/v1/embeddings</span>
                <span class="text-slate-400">→</span>
                <span class="rounded-full bg-white px-3.5 py-1.5 text-[#7c3aed] shadow-xs">/v1/rerank</span>
                <span class="text-slate-400">→</span>
                <span class="rounded-full bg-white px-3.5 py-1.5 text-[#0891b2] shadow-xs">/v1/responses</span>
              </div>
            </div>

            <div class="rounded-[24px] border border-[#dce6fb] bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <div class="flex flex-wrap gap-2">
                <button
                  v-for="(q, idx) in ragDemos"
                  :key="q.question"
                  type="button"
                  class="rounded-full px-4 py-1.5 text-[13px] font-bold transition-colors"
                  :class="ragIndex === idx ? 'bg-[#2563eb] text-white' : 'bg-[#f4f7ff] text-[#334155] hover:bg-[#e8f0ff] dark:bg-slate-800 dark:text-slate-300'"
                  @click="ragIndex = idx"
                >
                  {{ q.question }}
                </button>
              </div>
              <div class="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-2">
                <div class="space-y-2.5">
                  <div class="text-[12px] font-bold text-[#64748b]">Rerank 精排命中片段</div>
                  <div v-for="hit in ragDemos[ragIndex].hits" :key="hit.tag" class="rounded-xl border border-[#e2e8f6] bg-[#f8faff] p-3 dark:border-slate-800 dark:bg-slate-800/60">
                    <div class="flex items-center justify-between text-[12px] font-bold">
                      <span class="text-[#2563eb]">{{ hit.tag }}</span>
                      <span class="text-emerald-600">相关度 {{ hit.score }}</span>
                    </div>
                    <p class="mt-1 text-[12.5px] text-[#334155] dark:text-slate-300">{{ hit.text }}</p>
                  </div>
                </div>
                <div class="rounded-2xl border border-[#dce6fb] bg-[#f4f7ff]/80 p-5 dark:border-slate-800 dark:bg-slate-800/40">
                  <div class="text-[12px] font-bold text-[#2563eb]">带出处引用回答（qwen4-max）</div>
                  <p class="mt-2.5 text-[14px] leading-[1.75] text-[#07111f] dark:text-slate-200">{{ ragDemos[ragIndex].answer }}</p>
                </div>
              </div>
            </div>
          </div>

          <!-- ========== CUSTOM HERO 6: CROSS-BORDER (Interactive EN/JA/DE Studio) ========== -->
          <div v-else-if="current.slug === 'cross-border'" class="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div class="lg:col-span-5">
              <h1 class="text-[clamp(30px,3.4vw,44px)] font-black leading-[1.15] text-[#07111f] dark:text-white">
                {{ current.titlePrefix }}<span class="uc-grad-text">{{ current.titleAccent }}</span>
              </h1>
              <p class="mt-4 text-[15.5px] leading-[1.68] text-[#506176] dark:text-slate-400">{{ current.lead }}</p>
              <div class="mt-6 flex flex-wrap gap-3">
                <router-link :to="keyActionTarget" class="uc-cta-pri">{{ current.primaryCta }}</router-link>
                <router-link :to="modelPlazaTarget" class="uc-cta-sec">{{ current.secondaryCta }}</router-link>
              </div>
            </div>
            <div class="rounded-[24px] border border-[#dce6fb] bg-white p-6 shadow-sm lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
              <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3.5 dark:border-slate-800">
                <div class="flex gap-2">
                  <button
                    v-for="loc in crossBorderLocales"
                    :key="loc.id"
                    type="button"
                    class="rounded-full px-3.5 py-1 text-[12px] font-bold transition-colors"
                    :class="cbLocaleId === loc.id ? 'bg-[#2563eb] text-white' : 'bg-[#f4f7ff] text-[#334155] dark:bg-slate-800 dark:text-slate-300'"
                    @click="cbLocaleId = loc.id"
                  >
                    {{ loc.label }}
                  </button>
                </div>
                <span class="text-[11.5px] font-bold text-emerald-600">✓ 品牌词与合规词已锁定</span>
              </div>
              <div class="mt-4 space-y-3">
                <div class="rounded-xl bg-[#f8faff] p-3.5 text-[12.5px] text-[#506176] dark:bg-slate-800/60 dark:text-slate-300">
                  <span class="font-bold text-[#07111f] dark:text-white">中文母版：</span>便携静音降噪蓝牙耳机，40 小时超长续航，支持快充与双设备切换。
                </div>
                <div class="rounded-xl border border-[#dce6fb] bg-white p-4 dark:border-slate-700 dark:bg-slate-900">
                  <div class="text-[14px] font-extrabold text-[#07111f] dark:text-white">{{ activeCbLocale.title }}</div>
                  <p class="mt-1.5 text-[13px] leading-relaxed text-[#334155] dark:text-slate-300">{{ activeCbLocale.copy }}</p>
                </div>
              </div>
            </div>
          </div>

          <!-- ========== CUSTOM HERO 7: CUSTOMER SUPPORT (Interactive 3-Tab Simulator) ========== -->
          <div v-else-if="current.slug === 'customer-support'" class="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div class="lg:col-span-5">
              <h1 class="text-[clamp(30px,3.4vw,44px)] font-black leading-[1.15] text-[#07111f] dark:text-white">
                {{ current.titlePrefix }}<span class="uc-grad-text">{{ current.titleAccent }}</span>
              </h1>
              <p class="mt-4 text-[15.5px] leading-[1.68] text-[#506176] dark:text-slate-400">{{ current.lead }}</p>
              <div class="mt-6 flex flex-wrap gap-3">
                <router-link :to="keyActionTarget" class="uc-cta-pri">{{ current.primaryCta }}</router-link>
                <router-link :to="modelPlazaTarget" class="uc-cta-sec">{{ current.secondaryCta }}</router-link>
              </div>
            </div>
            <div class="rounded-[24px] border border-[#dce6fb] bg-white p-6 shadow-sm lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
              <div class="flex flex-wrap gap-2 border-b border-slate-100 pb-3.5 dark:border-slate-800">
                <button
                  v-for="sc in supportScenarios"
                  :key="sc.id"
                  type="button"
                  class="rounded-full px-3.5 py-1 text-[12px] font-bold transition-colors"
                  :class="csScenarioId === sc.id ? 'bg-[#2563eb] text-white' : 'bg-[#f4f7ff] text-[#334155] dark:bg-slate-800 dark:text-slate-300'"
                  @click="csScenarioId = sc.id"
                >
                  {{ sc.label }}
                </button>
              </div>
              <div class="mt-4 space-y-3 text-[13px]">
                <div class="rounded-xl bg-[#f8faff] p-3.5 dark:bg-slate-800/60">
                  <span class="font-bold text-[#07111f] dark:text-white">买家提问：</span>{{ activeSupportScenario.user }}
                </div>
                <div class="rounded-xl border border-emerald-200/80 bg-emerald-50/70 px-3.5 py-2 text-[12px] font-semibold text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300">
                  {{ activeSupportScenario.policy }}
                </div>
                <div class="rounded-xl border border-[#dce6fb] bg-white p-3.5 leading-relaxed text-[#334155] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
                  {{ activeSupportScenario.reply }}
                </div>
                <div class="flex items-center justify-between text-[11.5px] font-mono text-[#64748b]">
                  <span>{{ activeSupportScenario.meta }}</span>
                  <span class="font-bold text-emerald-600">200 OK</span>
                </div>
              </div>
            </div>
          </div>

          <!-- ========== CUSTOM HERO 8: SHORT DRAMA & GAMING ========== -->
          <div v-else-if="current.slug === 'short-drama'" class="uc-cosmic p-7 text-white sm:p-9">
            <div class="grid grid-cols-1 items-center gap-7 lg:grid-cols-12">
              <div class="lg:col-span-6">
                <h1 class="text-[clamp(30px,3.5vw,44px)] font-black leading-[1.15]">
                  {{ current.titlePrefix }}<span class="bg-gradient-to-r from-[#60a5fa] via-[#c084fc] to-[#22d3ee] bg-clip-text text-transparent">{{ current.titleAccent }}</span>
                </h1>
                <p class="mt-4 text-[15px] leading-[1.68] text-slate-300">{{ current.lead }}</p>
                <div class="mt-6 flex flex-wrap gap-3">
                  <router-link :to="keyActionTarget" class="uc-cta-pri">{{ current.primaryCta }}</router-link>
                  <router-link :to="modelPlazaTarget" class="inline-flex min-h-[48px] items-center justify-center rounded-[14px] border border-white/20 bg-white/10 px-6 text-[14.5px] font-bold text-white hover:bg-white/20">
                    {{ current.secondaryCta }}
                  </router-link>
                </div>
              </div>
              <div class="grid grid-cols-2 gap-3 lg:col-span-6">
                <div class="rounded-2xl border border-white/10 bg-white/[0.06] p-4">
                  <div class="font-mono text-[11px] font-bold text-cyan-300">01</div>
                  <div class="mt-1 text-[15px] font-extrabold">剧本分镜</div>
                </div>
                <div class="rounded-2xl border border-white/10 bg-white/[0.06] p-4">
                  <div class="font-mono text-[11px] font-bold text-indigo-300">02</div>
                  <div class="mt-1 text-[15px] font-extrabold">角色三视图</div>
                </div>
                <div class="rounded-2xl border border-white/10 bg-white/[0.06] p-4">
                  <div class="font-mono text-[11px] font-bold text-violet-300">03</div>
                  <div class="mt-1 text-[15px] font-extrabold">场景原画</div>
                </div>
                <div class="rounded-2xl border border-white/10 bg-white/[0.06] p-4">
                  <div class="font-mono text-[11px] font-bold text-emerald-300">04</div>
                  <div class="mt-1 text-[15px] font-extrabold">批量图生视频</div>
                </div>
              </div>
            </div>

            <div class="mt-7 grid h-[210px] grid-cols-2 gap-3 lg:grid-cols-[1.35fr_1fr_1fr_1fr]">
              <div class="overflow-hidden rounded-2xl ring-1 ring-white/15">
                <img src="/use-case-art/fig-turnaround.webp" alt="角色三视图" class="h-full w-full object-cover" />
              </div>
              <div class="overflow-hidden rounded-2xl ring-1 ring-white/15">
                <img src="/use-case-art/story-video.webp" alt="漫剧分镜" class="h-full w-full object-cover" />
              </div>
              <div class="hidden overflow-hidden rounded-2xl ring-1 ring-white/15 lg:block">
                <img src="/use-case-art/ex-3dchar.webp" alt="角色设定" class="h-full w-full object-cover" />
              </div>
              <div class="hidden overflow-hidden rounded-2xl ring-1 ring-white/15 lg:block">
                <img src="/use-case-art/v-crane.webp" alt="动态运镜" class="h-full w-full object-cover" />
              </div>
            </div>
          </div>

          <!-- ========== CUSTOM HERO 9 & 10: EDUCATION & ECOMMERCE ========== -->
          <div v-else class="grid grid-cols-1 items-center gap-9 lg:grid-cols-12">
            <div class="lg:col-span-6">
              <h1 class="text-[clamp(32px,3.6vw,46px)] font-black leading-[1.15] text-[#07111f] dark:text-white">
                {{ current.titlePrefix }}<span class="uc-grad-text">{{ current.titleAccent }}</span>
              </h1>
              <p class="mt-4 text-[16px] leading-[1.68] text-[#506176] dark:text-slate-400">{{ current.lead }}</p>
              <div class="mt-6 flex flex-wrap gap-3">
                <router-link :to="keyActionTarget" class="uc-cta-pri">{{ current.primaryCta }}</router-link>
                <router-link :to="modelPlazaTarget" class="uc-cta-sec">{{ current.secondaryCta }}</router-link>
              </div>
            </div>
            <div class="grid h-[280px] grid-cols-[1.3fr_0.9fr] gap-3 lg:col-span-6">
              <div class="overflow-hidden rounded-[22px] shadow-lg ring-1 ring-slate-200/80">
                <img
                  :src="current.slug === 'education' ? '/use-case-art/book-watercolor.webp' : '/use-case-art/scene-ecommerce.webp'"
                  :alt="current.label"
                  class="h-full w-full object-cover"
                />
              </div>
              <div class="grid grid-rows-2 gap-3">
                <div class="overflow-hidden rounded-[18px] shadow-md ring-1 ring-slate-200/80">
                  <img src="/use-case-art/wechat-3d.webp" alt="场景示例" class="h-full w-full object-cover" />
                </div>
                <div class="overflow-hidden rounded-[18px] shadow-md ring-1 ring-slate-200/80">
                  <img src="/use-case-art/ex-3dchar.webp" alt="视觉模板" class="h-full w-full object-cover" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- ==================== OPTIONAL 3-STEP WORKFLOW BAND ==================== -->
      <section v-if="current.extraSteps?.length" class="bg-[#f6f8ff] py-12 dark:bg-[#070d1d]">
        <div class="uc-wrap">
          <h2 class="text-[26px] font-black text-[#07111f] dark:text-white">{{ current.extraStepsTitle }}</h2>
          <div class="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            <div
              v-for="st in current.extraSteps"
              :key="st.step"
              class="rounded-[22px] border border-[#e2e8f6] bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900"
            >
              <span class="font-mono text-[13px] font-black text-[#2563eb]">{{ st.step }}</span>
              <h3 class="mt-2 text-[17.5px] font-extrabold text-[#07111f] dark:text-white">{{ st.title }}</h3>
              <p class="mt-2 text-[13.5px] leading-[1.68] text-[#506176] dark:text-slate-400">{{ st.desc }}</p>
            </div>
          </div>
        </div>
      </section>

      <!-- ==================== LAYER 2: RECOMMENDED MODELS (NON-CODING) ==================== -->
      <section v-if="current.slug !== 'coding'" class="bg-white py-12 dark:bg-[#060b18]">
        <div class="uc-wrap">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <h2 class="text-[26px] font-black text-[#07111f] dark:text-white">场景推荐模型组合</h2>
            <router-link
              :to="modelPlazaTarget"
              class="rounded-full bg-[#eef2ff] px-4 py-1.5 text-[12.5px] font-bold text-[#2563eb] hover:bg-[#e0e7ff] dark:bg-indigo-950 dark:text-indigo-300"
            >
              前往模型广场查看完整型号 →
            </router-link>
          </div>
          <div class="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
            <div
              v-for="m in current.models"
              :key="m.id"
              class="rounded-[20px] border border-[#e2e8f6] bg-[#f6f8ff] p-5 dark:border-slate-800 dark:bg-slate-900"
            >
              <div class="flex items-center justify-between gap-2">
                <div class="flex items-center gap-2.5">
                  <span class="flex h-8 w-8 items-center justify-center rounded-lg bg-white p-1 shadow-xs">
                    <ModelIcon :model="m.iconModel" size="20px" />
                  </span>
                  <span class="font-mono text-[13.5px] font-bold text-[#07111f] dark:text-white">{{ m.id }}</span>
                </div>
                <span class="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-bold text-[#2563eb] shadow-xs dark:bg-slate-800 dark:text-indigo-300">
                  {{ m.tag }}
                </span>
              </div>
              <p class="mt-3 text-[13.5px] font-medium text-[#506176] dark:text-slate-400">{{ m.role }}</p>
            </div>
          </div>
        </div>
      </section>

      <!-- ==================== LAYER 3: COMPARISON + 3 PILLARS + CLOSING CTA ==================== -->
      <section class="bg-[#f6f8ff] py-12 dark:bg-[#090f20]">
        <div class="uc-wrap space-y-8">
          <h2 class="text-[28px] font-black text-[#07111f] dark:text-white">
            {{ current.comparisonTitlePrefix }}<span class="text-[#2563eb] dark:text-indigo-400">{{ current.comparisonTitleAccent }}</span>
          </h2>

          <!-- Before / After Board -->
          <div class="grid grid-cols-1 overflow-hidden rounded-[22px] border border-[#dce6fb] bg-white shadow-sm lg:grid-cols-[0.94fr_1.06fr] dark:border-slate-800 dark:bg-slate-900">
            <div class="bg-[#f8fafd] p-6 dark:bg-slate-950/60">
              <div class="text-[13px] font-extrabold uppercase tracking-wider text-[#64748b]">传统做法</div>
              <ul class="mt-4 space-y-4">
                <li v-for="row in current.comparisonRows" :key="row.before" class="flex items-start gap-2.5 text-[14px] leading-[1.65] text-[#506176] dark:text-slate-400">
                  <span class="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-slate-200 text-[10px] font-bold text-slate-600 dark:bg-slate-800">×</span>
                  <span>{{ row.before }}</span>
                </li>
              </ul>
            </div>
            <div class="relative border-t-[2.5px] border-[#2563eb] bg-white p-6 lg:border-l lg:border-l-[#e5ecf8] dark:border-slate-800 dark:bg-slate-900">
              <div class="text-[13px] font-extrabold uppercase tracking-wider text-[#2563eb]">接入 {{ siteName }}</div>
              <ul class="mt-4 space-y-4">
                <li v-for="row in current.comparisonRows" :key="row.after" class="flex items-start gap-2.5 text-[14px] font-semibold leading-[1.65] text-[#07111f] dark:text-slate-200">
                  <span class="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#2563eb] text-[10px] font-bold text-white">✓</span>
                  <span>{{ row.after }}</span>
                </li>
              </ul>
            </div>
          </div>

          <!-- 3 Pillars -->
          <div class="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div
              v-for="p in current.pillars"
              :key="p.title"
              class="rounded-[20px] border border-[#e2e8f6] bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900"
            >
              <div class="flex h-[38px] w-[38px] items-center justify-center rounded-xl bg-[#eef2ff] text-[#2563eb] dark:bg-indigo-950 dark:text-indigo-300">
                <Icon :name="(p.icon as any)" size="sm" />
              </div>
              <h3 class="mt-4 text-[16.5px] font-extrabold text-[#07111f] dark:text-white">{{ p.title }}</h3>
              <p class="mt-2 text-[13.5px] leading-[1.68] text-[#506176] dark:text-slate-400">{{ p.desc }}</p>
            </div>
          </div>

          <!-- Cosmic Closing CTA -->
          <div class="uc-cosmic flex flex-col items-start justify-between gap-6 p-8 text-white lg:flex-row lg:items-center">
            <div class="max-w-2xl">
              <h3 class="text-[24px] font-black leading-[1.25]">{{ current.closingCtaTitle }}</h3>
              <p class="mt-2 text-[14.5px] text-slate-300">{{ current.closingCtaDesc }}</p>
            </div>
            <div class="flex flex-wrap gap-3">
              <router-link :to="keyActionTarget" class="uc-cta-pri">{{ current.closingPrimaryBtn }}</router-link>
              <router-link to="/use-cases" class="inline-flex min-h-[48px] items-center justify-center rounded-[14px] border border-white/20 bg-white/10 px-5 text-[14px] font-bold text-white hover:bg-white/20">
                {{ current.closingSecondaryBtn }}
              </router-link>
            </div>
          </div>

          <!-- Related Guides Strip -->
          <div class="flex flex-wrap items-center gap-2.5 pt-1">
            <span class="text-[13px] font-bold text-[#07111f] dark:text-white">{{ current.relatedTitle }}：</span>
            <router-link
              v-for="link in current.relatedLinks"
              :key="link.label"
              :to="link.to"
              class="rounded-full bg-white px-3.5 py-1.5 text-[12.5px] font-semibold text-[#334155] shadow-xs transition-colors hover:text-[#2563eb] dark:bg-slate-800 dark:text-slate-300"
            >
              {{ link.label }}
            </router-link>
          </div>
        </div>
      </section>

      <!-- ==================== LAYER 4: OPEN-SOURCE ECOSYSTEM CHIPS ==================== -->
      <section class="bg-white py-12 dark:bg-[#060b18]">
        <div class="uc-wrap">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <h2 class="text-[22px] font-black text-[#07111f] dark:text-white">{{ current.ecoTitle }}</h2>
            <span class="text-[13px] font-medium text-[#64748b]">开源社区生态 · 同一 API Key 原生直连</span>
          </div>
          <div class="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <a
              v-for="proj in current.ecoProjects"
              :key="proj.name"
              :href="proj.url"
              target="_blank"
              rel="noopener noreferrer"
              class="flex items-center justify-between gap-3 rounded-[14px] border border-[#e5ecf8] bg-white px-4 py-3 shadow-xs transition-colors hover:border-[#2563eb]/40 dark:border-slate-800 dark:bg-slate-900"
            >
              <span class="flex min-w-0 items-center gap-2.5">
                <span class="flex h-[26px] w-[26px] shrink-0 items-center justify-center overflow-hidden rounded-[7px] bg-white p-0.5 ring-1 ring-slate-200/70">
                  <img :src="proj.logo" :alt="proj.name" class="h-full w-full object-contain" />
                </span>
                <span class="truncate text-[13px] font-extrabold text-[#07111f] dark:text-white">{{ proj.name }}</span>
              </span>
              <span class="shrink-0 rounded-full bg-[#fff7e8] px-2 py-0.5 text-[11px] font-extrabold text-[#b45309]">
                {{ proj.stars }}
              </span>
            </a>
          </div>
        </div>
      </section>
    </main>
  </PublicSiteChrome>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import { useAuthStore, useAppStore } from '@/stores'
import ModelIcon from '@/components/common/ModelIcon.vue'
import Icon from '@/components/icons/Icon.vue'
import PublicSiteChrome from './PublicSiteChrome.vue'
import { USE_CASES_LIST, getUseCaseBySlug } from './useCasesData'

const route = useRoute()
const authStore = useAuthStore()
const appStore = useAppStore()

const current = computed(() => getUseCaseBySlug(String(route.params.slug || 'coding')))
const siteName = computed(() => appStore.cachedPublicSettings?.site_name || appStore.siteName || 'Sub2API')

const displayApiOrigin = computed(() => {
  const configured = (appStore.cachedPublicSettings?.api_base_url || '').trim().replace(/\/v1\/?$/, '').replace(/\/+$/, '')
  if (configured) return configured
  if (typeof window !== 'undefined' && window.location?.origin) return window.location.origin
  return 'https://api.starriver.ai'
})

const keyActionTarget = computed(() => (authStore.isAuthenticated ? '/keys' : '/register'))
const modelPlazaTarget = computed(() => '/home#models')

// Coding IDE Interactive Tabs
const codingToolId = ref<'claude-code' | 'codex' | 'cursor'>('claude-code')
const copiedConfig = ref(false)
const codingTools = computed(() => [
  {
    id: 'claude-code' as const,
    label: 'Claude Code',
    snippet: `export ANTHROPIC_BASE_URL="${displayApiOrigin.value}"\nexport ANTHROPIC_API_KEY="sk-infistar-••••"\n$ claude "重构结算服务并补齐单测"\n✓ 均衡稳定 · 长仓库 Prompt Cache 自动命中`
  },
  {
    id: 'codex' as const,
    label: 'Codex',
    snippet: `export OPENAI_BASE_URL="${displayApiOrigin.value}/v1"\nexport OPENAI_API_KEY="sk-infistar-••••"\n$ codex --model gpt-6.2-astra "审计并发锁边界"\n✓ OpenAI Responses 协议 · 自动换线就绪`
  },
  {
    id: 'cursor' as const,
    label: 'Cursor',
    snippet: `// Settings → OpenAI Base URL\nBase URL: ${displayApiOrigin.value}/v1\nAPI Key : sk-infistar-••••\n// 一个 Key 同时调用 Claude / GPT / DeepSeek`
  }
])
const activeCodingTool = computed(() => codingTools.value.find((t) => t.id === codingToolId.value) ?? codingTools.value[0])

function copyCodingConfig() {
  if (typeof navigator !== 'undefined' && navigator.clipboard) {
    navigator.clipboard.writeText(activeCodingTool.value.snippet).catch(() => {})
  }
  copiedConfig.value = true
  setTimeout(() => {
    copiedConfig.value = false
  }, 1800)
}

// Automation Failover Simulator
const simulateFault = ref(false)

// RAG Interactive Demo
const ragIndex = ref(0)
const ragDemos = [
  {
    question: '企业对公充值与开票如何办理？',
    hits: [
      { tag: '[1] 财务与开票说明', score: '0.96', text: '支持增值税电子专票与普票开具，支持企业对公转账并配套采购合同流程。' },
      { tag: '[2] 统一余额规则', score: '0.91', text: '一次充值可用于全平台所有可用模型，不做套餐捆绑和有效期限制。' }
    ],
    answer: '企业客户可直接办理对公转账充值，平台支持签署采购合同并开具增值税电子专票或普票 [1]；充值后的统一余额无有效期限制，可跨全平台模型通用 [2]。'
  },
  {
    question: '图片或视频生成失败会扣余额吗？',
    hits: [
      { tag: '[1] 多模态计费规则', score: '0.97', text: '图片与视频生成严格按实际成功结果结算，失败、取消或无有效输出时预扣费用全额退回。' },
      { tag: '[2] 异步任务容错', score: '0.92', text: '上游接口超时或审核拦截均自动触发退费流程，明细在控制台逐笔可查。' }
    ],
    answer: '不会扣费。图片与视频任务均按最终有效结果结算，若任务失败、取消或被上游拦截，系统会自动全额退回预扣费用 [1][2]。'
  }
]

// Cross-Border Studio
const cbLocaleId = ref<'en' | 'ja' | 'de'>('en')
const crossBorderLocales = [
  {
    id: 'en' as const,
    label: '北美站 · EN',
    title: 'Active Noise Cancelling Wireless Earbuds — 40H Playtime & Multipoint Fast Charge',
    copy: 'Engineered for distraction-free commuting and deep focus. Switch seamlessly between laptop and phone with ultra-low latency and 40 hours of total battery life.'
  },
  {
    id: 'ja' as const,
    label: '日本站 · JA',
    title: '静音アクティブノイズキャンセリング対応 ワイヤレスイヤホン｜最大40時間再生',
    copy: '通勤やテレワークに最適な静音設計。マルチポイント接続でPCとスマホを瞬時に切り替え、急速充電にも対応します。'
  },
  {
    id: 'de' as const,
    label: '欧洲站 · DE',
    title: 'Kabellose ANC-Kopfhörer — 40 Std. Akkulaufzeit, Schnellladung & Dual-Device',
    copy: 'Kristallklarer Klang ohne Umgebungsgeräusche. Nahtloser Wechsel zwischen zwei Geräten und bis zu 40 Stunden Wiedergabezeit.'
  }
]
const activeCbLocale = computed(() => crossBorderLocales.find((l) => l.id === cbLocaleId.value) ?? crossBorderLocales[0])

// Customer Support Simulator
const csScenarioId = ref<'presale' | 'aftersale' | 'peak'>('presale')
const supportScenarios = [
  {
    id: 'presale' as const,
    label: '售前导购',
    user: '这款冲锋衣南方梅雨季穿会闷热吗？175cm 70kg 推荐什么尺码？',
    policy: '✓ 命中商品参数库（相关度 0.97）：透湿指数 12,000g/m²/24h · L 码建议 173-178cm / 65-75kg',
    reply: '这款采用 3 层高透湿面料（透湿率 12,000），腋下配有透气拉链，梅雨季通勤不闷热。您的身高体重建议选 L 码，里面叠穿卫衣也很宽松舒适。',
    meta: 'gpt-5.6-luna · 首字响应 360ms'
  },
  {
    id: 'aftersale' as const,
    label: '售后退换',
    user: '刚收到的键盘右上角有轻微划痕，我想直接换一台新的。',
    policy: '✓ 命中售后规则（相关度 0.98）：签收 7 天内外观瑕疵支持优先极速换新，运费险全额赔付',
    reply: '非常抱歉给您带来不好的体验！您刚签收符合 7 天极速换新政策，麻烦点击下方卡片上传一张划痕照片，我立刻为您登记免运费顺丰上门换新。',
    meta: 'claude-sonnet-5-5 · 政策零幻觉校验'
  },
  {
    id: 'peak' as const,
    label: '大促高峰',
    user: '双11满减券和店铺会员券能一起叠加吗？什么时候发货？',
    policy: '✓ 命中大促活动文档（相关度 0.96）：跨店满 300 减 50 可与店铺会员券叠加 · 48 小时内按序发出',
    reply: '可以叠加使用哦！跨店满 300-50 与店铺会员券结算时自动抵扣，下单后 48 小时内按付款顺序发出，现货充足请放心选购。',
    meta: '高并发多路热备 · 自动换线 0 中断'
  }
]
const activeSupportScenario = computed(() => supportScenarios.find((s) => s.id === csScenarioId.value) ?? supportScenarios[0])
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

.uc-sw-active {
  background: linear-gradient(135deg, #1e1b4b 0%, #3730a3 58%, #2563eb 100%);
  box-shadow: inset 0 1px rgba(255, 255, 255, 0.22), 0 10px 24px -14px rgba(37, 99, 235, 0.7);
}

.uc-cosmic {
  border-radius: 26px;
  background:
    radial-gradient(circle at 82% 16%, rgba(124, 58, 237, 0.34), transparent 44%),
    radial-gradient(circle at 18% 88%, rgba(6, 182, 212, 0.22), transparent 46%),
    linear-gradient(145deg, #070d1f 0%, #0d1633 56%, #1b1745 100%);
  box-shadow: 0 32px 72px -36px rgba(15, 23, 42, 0.68);
}

.uc-soft {
  border-radius: 22px;
  background: linear-gradient(155deg, #ffffff 0%, #fbfdff 58%, #eef7ff 100%);
  border: 1px solid rgba(124, 143, 181, 0.18);
  box-shadow: 0 10px 32px -22px rgba(37, 99, 235, 0.28);
}

.dark .uc-soft {
  background: #0f172a;
  border-color: rgba(148, 163, 184, 0.16);
}

.uc-cta-pri {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 48px;
  padding: 0 24px;
  border-radius: 14px;
  background: linear-gradient(135deg, #2563eb 0%, #7c3aed 58%, #06b6d4 100%);
  color: #ffffff;
  font-size: 14.5px;
  font-weight: 700;
  box-shadow: 0 16px 30px -18px rgba(37, 99, 235, 0.75);
  transition: transform 0.2s ease, opacity 0.2s ease;
}

.uc-cta-pri:hover {
  transform: translateY(-1px);
  opacity: 0.96;
}

.uc-cta-sec {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 48px;
  padding: 0 22px;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.9);
  border: 1px solid rgba(124, 143, 181, 0.28);
  color: #0f172a;
  font-size: 14.5px;
  font-weight: 700;
  transition: border-color 0.2s ease, color 0.2s ease;
}

.uc-cta-sec:hover {
  border-color: rgba(37, 99, 235, 0.45);
  color: #2563eb;
}
</style>
