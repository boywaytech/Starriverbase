<template>
  <PublicSiteChrome>
    <div ref="partnerMotionRef" class="partner-page relative overflow-x-clip bg-white text-[#08111f] dark:bg-[#060b18] dark:text-slate-100">
      <!-- Atmospheric Top Radial Glow -->
      <div class="pointer-events-none absolute inset-x-0 top-0 h-[680px] overflow-hidden">
        <div class="animate-orb-float absolute -left-24 -top-24 h-[520px] w-[660px] rounded-full bg-[#dbeafe]/90 blur-[110px] dark:bg-indigo-900/35"></div>
        <div class="animate-orb-float-reverse absolute left-1/3 -top-20 h-[420px] w-[520px] rounded-full bg-[#e0e7ff]/85 blur-[110px] dark:bg-indigo-900/25"></div>
        <div class="animate-orb-float absolute right-0 top-10 h-[460px] w-[560px] rounded-full bg-sky-100/85 blur-[120px] dark:bg-blue-900/25"></div>
        <div class="absolute inset-0 bg-[linear-gradient(rgba(79,70,229,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(79,70,229,0.035)_1px,transparent_1px)] bg-[size:64px_64px]"></div>
      </div>

      <!-- 1. Hero + Interactive Live White-Label Brand Previewer -->
      <section class="relative mx-auto max-w-[1300px] px-4 pb-20 pt-28 sm:px-6 lg:pt-32">
        <div class="grid items-center gap-10 lg:grid-cols-12">
          <!-- Left: Grand Narrative & Core Value -->
          <div class="space-y-6 lg:col-span-6">
            <div class="inline-flex items-center gap-2 rounded-full border border-[#c7d7fe] bg-[#eef4ff] px-3.5 py-1.5 text-xs font-bold text-[#2563eb] dark:border-indigo-500/30 dark:bg-indigo-500/15 dark:text-indigo-300">
              <span class="h-2 w-2 animate-pulse rounded-full bg-emerald-500"></span>
              <span>{{ siteName }} · 城市与生态合伙人招募计划</span>
            </div>

            <h1 class="text-3xl font-black leading-[1.18] tracking-tight text-[#07111f] dark:text-white sm:text-[44px]">
              共建未来 AI 红海新时代
              <span class="mt-1.5 block bg-gradient-to-r from-[#2563eb] via-[#4f46e5] to-[#7c3aed] bg-clip-text text-transparent dark:from-sky-400 dark:via-indigo-300 dark:to-purple-300">
                拥有你的专属大模型算力平台
              </span>
            </h1>

            <p class="max-w-xl text-[15.5px] leading-relaxed text-[#475569] dark:text-slate-300">
              无需自建机房、无需对接海外上游、无需雇佣研发团队。直接复用 {{ siteName }} 底层高可用算力网络，
              <strong class="font-bold text-[#0f172a] dark:text-white">绑定你的独立域名、冠以你的品牌名称</strong>，
              最快 10 分钟上线属于自己的商业化 AI 平台，持续赚取下级客户充值佣金。
            </p>

            <!-- 3 Core Value Pills -->
            <div class="flex flex-wrap items-center gap-2.5">
              <span class="inline-flex items-center gap-1.5 rounded-xl border border-[#dce6fb] bg-white/95 px-3 py-1.5 text-xs font-bold text-slate-700 shadow-xs dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200">
                <Icon name="globe" size="xs" class="text-blue-600" />
                独立域名与全站白标
              </span>
              <span class="inline-flex items-center gap-1.5 rounded-xl border border-[#dce6fb] bg-white/95 px-3 py-1.5 text-xs font-bold text-slate-700 shadow-xs dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200">
                <Icon name="trendingUp" size="xs" class="text-indigo-600" />
                高额阶梯下级分润
              </span>
              <span class="inline-flex items-center gap-1.5 rounded-xl border border-[#dce6fb] bg-white/95 px-3 py-1.5 text-xs font-bold text-slate-700 shadow-xs dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200">
                <Icon name="shield" size="xs" class="text-emerald-600" />
                全自动运维与容灾兜底
              </span>
            </div>

            <!-- CTAs -->
            <div class="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                class="inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#2563eb] via-[#4f46e5] to-[#6366f1] px-7 text-sm font-bold text-white shadow-[0_14px_30px_-10px_rgba(37,99,235,0.65)] transition-all hover:brightness-105"
                @click="openApplyModal('白标品牌代理')"
              >
                <Icon name="sparkles" size="sm" />
                <span>立即申请成为代理</span>
              </button>
              <a
                href="#calculator"
                class="inline-flex h-12 items-center justify-center gap-2 rounded-2xl border border-[#d6e3ff] bg-white px-6 text-sm font-bold text-[#1e293b] shadow-xs transition-colors hover:border-blue-400 hover:bg-[#f4f7ff] hover:text-[#2563eb] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <Icon name="chartBar" size="sm" />
                <span>测算我的代理收益</span>
              </a>
            </div>
          </div>

          <!-- Right: Interactive Live White-Label Brand Previewer -->
          <div class="lg:col-span-6">
            <div class="rounded-[26px] border border-[#d6e3ff] bg-white/95 p-5 shadow-[0_26px_64px_-32px_rgba(37,99,235,0.34)] backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/95 sm:p-6">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span class="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#2563eb] dark:text-indigo-400">
                    <Icon name="sparkles" size="xs" />
                    实时白标品牌预览器
                  </span>
                  <p class="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    输入你的品牌名与域名，立刻预览专属代理站点效果
                  </p>
                </div>
                <div class="flex items-center gap-1.5">
                  <button
                    v-for="theme in previewThemes"
                    :key="theme.id"
                    type="button"
                    class="h-6 w-6 rounded-full border-2 transition-transform hover:scale-110"
                    :style="{ background: theme.gradient }"
                    :class="selectedThemeId === theme.id ? 'scale-110 border-slate-900 dark:border-white' : 'border-transparent'"
                    :title="theme.name"
                    @click="selectedThemeId = theme.id"
                  ></button>
                </div>
              </div>

              <!-- Quick Inputs -->
              <div class="mt-4 grid gap-3 sm:grid-cols-2">
                <div>
                  <label class="text-[11px] font-bold text-slate-500 dark:text-slate-400">你的平台名称</label>
                  <input
                    v-model.trim="previewBrandName"
                    type="text"
                    maxlength="16"
                    placeholder="例如：极光智算"
                    class="mt-1 h-10 w-full rounded-xl border border-[#dce6fb] bg-[#f8fbff] px-3 text-sm font-bold text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />
                </div>
                <div>
                  <label class="text-[11px] font-bold text-slate-500 dark:text-slate-400">你的独立域名</label>
                  <input
                    v-model.trim="previewDomain"
                    type="text"
                    maxlength="40"
                    placeholder="例如：ai.yourbrand.com"
                    class="mt-1 h-10 w-full rounded-xl border border-[#dce6fb] bg-[#f8fbff] px-3 font-mono text-xs font-semibold text-slate-700 outline-none transition focus:border-blue-500 focus:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  />
                </div>
              </div>

              <!-- Quick Brand Presets -->
              <div class="mt-2.5 flex flex-wrap items-center gap-1.5 text-[11px]">
                <span class="text-slate-400">快速体验：</span>
                <button
                  v-for="preset in brandPresets"
                  :key="preset.name"
                  type="button"
                  class="rounded-lg bg-slate-100 px-2 py-0.5 font-medium text-slate-600 transition hover:bg-blue-50 hover:text-blue-700 dark:bg-slate-800 dark:text-slate-300"
                  @click="applyBrandPreset(preset)"
                >
                  {{ preset.name }}
                </button>
              </div>

              <!-- Live Browser Mockup Showing Prospect's Own Platform -->
              <div class="mt-4 overflow-hidden rounded-2xl border border-slate-200/90 bg-[#f6f9ff] shadow-inner dark:border-slate-700 dark:bg-slate-950">
                <!-- Mock Browser Chrome -->
                <div class="flex items-center gap-2 border-b border-slate-200/80 bg-white px-3.5 py-2 dark:border-slate-800 dark:bg-slate-900">
                  <div class="flex items-center gap-1.5">
                    <span class="h-2.5 w-2.5 rounded-full bg-rose-400"></span>
                    <span class="h-2.5 w-2.5 rounded-full bg-amber-400"></span>
                    <span class="h-2.5 w-2.5 rounded-full bg-emerald-400"></span>
                  </div>
                  <div class="mx-2 flex flex-1 items-center gap-1.5 truncate rounded-lg bg-slate-100 px-2.5 py-1 font-mono text-[11px] text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                    <Icon name="lock" size="xs" class="shrink-0 text-emerald-600" />
                    <span class="truncate">https://{{ displayPreviewDomain }}</span>
                  </div>
                  <span class="rounded-md bg-emerald-50 px-1.5 py-0.5 text-[10px] font-bold text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300">
                    独立白标
                  </span>
                </div>

                <!-- Mock Branded Site Interior -->
                <div class="p-4 sm:p-5">
                  <!-- Mock Navbar -->
                  <div class="flex items-center justify-between border-b border-slate-200/70 pb-3 dark:border-slate-800">
                    <div class="flex items-center gap-2">
                      <span
                        class="flex h-7 w-7 items-center justify-center rounded-lg text-xs font-black text-white shadow-sm"
                        :style="{ background: activeTheme.gradient }"
                      >
                        {{ displayPreviewBrand.slice(0, 1) }}
                      </span>
                      <span class="text-sm font-black text-slate-900 dark:text-white">
                        {{ displayPreviewBrand }}
                      </span>
                    </div>
                    <div class="hidden items-center gap-3 text-[11px] font-semibold text-slate-500 sm:flex">
                      <span>模型广场</span>
                      <span>行业方案</span>
                      <span>价格体系</span>
                    </div>
                    <span
                      class="rounded-full px-3 py-1 text-[11px] font-bold text-white"
                      :style="{ background: activeTheme.gradient }"
                    >
                      进入控制台
                    </span>
                  </div>

                  <!-- Mock Hero Inside Browser -->
                  <div class="mt-4 rounded-2xl border border-white bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                    <div class="flex flex-wrap items-center justify-between gap-2">
                      <span
                        class="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10.5px] font-bold"
                        :style="{ backgroundColor: activeTheme.softBg, color: activeTheme.accent }"
                      >
                        <span class="h-1.5 w-1.5 rounded-full" :style="{ backgroundColor: activeTheme.accent }"></span>
                        {{ displayPreviewBrand }} · 企业级多模型算力网关
                      </span>
                      <span class="font-mono text-[10.5px] font-semibold text-emerald-600">99.95% 在线</span>
                    </div>
                    <p class="mt-2.5 text-base font-black text-slate-900 dark:text-white">
                      一个密钥，直连全球 200+ 前沿大模型
                    </p>
                    <p class="mt-1 text-xs text-slate-500 dark:text-slate-400">
                      你的客户全程仅看到「{{ displayPreviewBrand }}」品牌、域名与专属客服，彻底零总站痕迹。
                    </p>
                    <div class="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-50 px-3 py-2 font-mono text-[11px] text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                      <span class="truncate">接口地址：https://{{ displayPreviewDomain }}/v1</span>
                      <span class="font-sans text-[10.5px] font-bold" :style="{ color: activeTheme.accent }">
                        归属代理收益
                      </span>
                    </div>
                  </div>

                  <!-- Mini Metrics Row -->
                  <div class="mt-3 grid grid-cols-3 gap-2 text-center">
                    <div class="rounded-xl bg-white/90 px-2 py-2 dark:bg-slate-900">
                      <div class="font-mono text-sm font-black text-slate-900 dark:text-white">200+</div>
                      <div class="text-[10px] text-slate-500">满血同步模型</div>
                    </div>
                    <div class="rounded-xl bg-white/90 px-2 py-2 dark:bg-slate-900">
                      <div class="font-mono text-sm font-black text-emerald-600">0 元</div>
                      <div class="text-[10px] text-slate-500">服务器研发投入</div>
                    </div>
                    <div class="rounded-xl bg-white/90 px-2 py-2 dark:bg-slate-900">
                      <div class="font-mono text-sm font-black" :style="{ color: activeTheme.accent }">10 分钟</div>
                      <div class="text-[10px] text-slate-500">极速贴牌上线</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 2. Pain Points vs White-Label Advantage -->
      <section class="border-y border-slate-100 bg-[#f7faff] py-20 dark:border-slate-800/80 dark:bg-slate-900/40">
        <div class="mx-auto max-w-[1300px] px-4 sm:px-6">
          <div class="mx-auto max-w-2xl text-center">
            <span class="inline-flex rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-[#2563eb] dark:bg-blue-500/15 dark:text-blue-300">
              红海破局之道
            </span>
            <h2 class="mt-3 text-2xl font-black tracking-tight text-slate-900 dark:text-white sm:text-3xl">
              把重资产与技术难题交给我们，你只需专注获客变现
            </h2>
            <p class="mt-2.5 text-sm text-slate-600 dark:text-slate-400">
              AI 算力已进入规模化竞争时代，单打独斗自建中转站试错成本极高，轻资产贴牌加盟才是稳健盈利之道
            </p>
          </div>

          <div class="mt-10 grid gap-6 lg:grid-cols-2">
            <!-- Traditional DIY -->
            <div class="rounded-[22px] border border-slate-200/90 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 sm:p-7">
              <div class="flex items-center gap-3">
                <span class="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-50 text-rose-600 dark:bg-rose-500/15 dark:text-rose-400">
                  <Icon name="exclamationTriangle" size="md" />
                </span>
                <div>
                  <h3 class="text-base font-bold text-slate-900 dark:text-white">自己从零搭建 AI 中转站</h3>
                  <p class="text-xs text-slate-500">重投入、高风险、精力被运维严重消耗</p>
                </div>
              </div>
              <ul class="mt-5 space-y-3 text-sm text-slate-600 dark:text-slate-300">
                <li class="flex items-start gap-2.5">
                  <Icon name="xCircle" size="sm" class="mt-0.5 shrink-0 text-rose-500" />
                  <span>海外上游账号申请门槛高，频繁遭遇风控封号与余额冻结</span>
                </li>
                <li class="flex items-start gap-2.5">
                  <Icon name="xCircle" size="sm" class="mt-0.5 shrink-0 text-rose-500" />
                  <span>各大模型协议更新频繁，长上下文缓存与流式输出适配复杂</span>
                </li>
                <li class="flex items-start gap-2.5">
                  <Icon name="xCircle" size="sm" class="mt-0.5 shrink-0 text-rose-500" />
                  <span>高峰期易并发阻塞、延迟飙升，一次宕机就流失大批付费客户</span>
                </li>
                <li class="flex items-start gap-2.5">
                  <Icon name="xCircle" size="sm" class="mt-0.5 shrink-0 text-rose-500" />
                  <span>前端、计费、支付、发卡、工单全套开发与服务器成本高昂</span>
                </li>
              </ul>
            </div>

            <!-- White-Label Agency -->
            <div class="rounded-[22px] border-2 border-[#2563eb]/35 bg-gradient-to-br from-white via-[#f5f8ff] to-[#eef4ff] p-6 shadow-[0_20px_48px_-28px_rgba(37,99,235,0.28)] dark:border-indigo-500/40 dark:from-slate-900 dark:via-slate-900 dark:to-indigo-950/30 sm:p-7">
              <div class="flex items-center justify-between gap-3">
                <div class="flex items-center gap-3">
                  <span class="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#2563eb] to-[#4f46e5] text-white shadow-sm">
                    <Icon name="checkCircle" size="md" />
                  </span>
                  <div>
                    <h3 class="text-base font-bold text-slate-900 dark:text-white">加盟 {{ siteName }} 白标品牌代理</h3>
                    <p class="text-xs text-[#2563eb] dark:text-indigo-300">轻资产、零运维、当天挂牌即刻创收</p>
                  </div>
                </div>
                <span class="rounded-full bg-[#2563eb] px-2.5 py-1 text-[11px] font-bold text-white">推荐模式</span>
              </div>
              <ul class="mt-5 space-y-3 text-sm text-slate-700 dark:text-slate-200">
                <li class="flex items-start gap-2.5">
                  <Icon name="checkCircle" size="sm" class="mt-0.5 shrink-0 text-emerald-600" />
                  <span><strong>0 研发 0 服务器投入</strong>：绑定你的独立域名与品牌名，10 分钟极速开站</span>
                </li>
                <li class="flex items-start gap-2.5">
                  <Icon name="checkCircle" size="sm" class="mt-0.5 shrink-0 text-emerald-600" />
                  <span><strong>200+ 满血模型实时同步</strong>：主流新模型发布即自动上线，原厂协议不降智</span>
                </li>
                <li class="flex items-start gap-2.5">
                  <Icon name="checkCircle" size="sm" class="mt-0.5 shrink-0 text-emerald-600" />
                  <span><strong>全链路自动容灾兜底</strong>：多节点智能调度，异常毫秒级无感切线，保住客户复购</span>
                </li>
                <li class="flex items-start gap-2.5">
                  <Icon name="checkCircle" size="sm" class="mt-0.5 shrink-0 text-emerald-600" />
                  <span><strong>现成商业化闭环</strong>：开箱即用充值、卡密兑换、返利裂变与对公开票协助</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <!-- 3. 4 Core OEM Agency Privileges -->
      <section class="mx-auto max-w-[1300px] px-4 py-20 sm:px-6">
        <div class="mx-auto max-w-2xl text-center">
          <span class="inline-flex rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300">
            四大核心赋能
          </span>
          <h2 class="mt-3 text-2xl font-black tracking-tight text-slate-900 dark:text-white sm:text-3xl">
            不止是分销链接，更是完全属于你的 AI 商业品牌
          </h2>
        </div>

        <div class="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <div
            v-for="item in agencyAdvantages"
            :key="item.title"
            class="rounded-[20px] border border-[#dce6fb] bg-white p-6 shadow-[0_14px_34px_-24px_rgba(37,99,235,0.2)] transition-transform duration-200 hover:-translate-y-1 dark:border-slate-800 dark:bg-slate-900"
          >
            <span
              class="flex h-11 w-11 items-center justify-center rounded-2xl text-white shadow-sm"
              :style="{ background: item.gradient }"
            >
              <Icon :name="item.icon" size="md" />
            </span>
            <h3 class="mt-4 text-base font-bold text-slate-900 dark:text-white">{{ item.title }}</h3>
            <p class="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {{ item.desc }}
            </p>
          </div>
        </div>
      </section>

      <!-- 4. Interactive Agency Earnings Calculator -->
      <section id="calculator" class="border-y border-slate-100 bg-[#f7faff] py-20 dark:border-slate-800/80 dark:bg-slate-900/40">
        <div class="mx-auto max-w-[1160px] px-4 sm:px-6">
          <div class="mx-auto max-w-2xl text-center">
            <span class="inline-flex rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
              代理收益测算器
            </span>
            <h2 class="mt-3 text-2xl font-black tracking-tight text-slate-900 dark:text-white sm:text-3xl">
              算一算你的下级客户能带来多少复利收益
            </h2>
            <p class="mt-2 text-sm text-slate-600 dark:text-slate-400">
              编程助手、企业智能体与内容创作属于高频刚需复购，老客户按月续费形成持续现金流
            </p>
          </div>

          <div class="mt-10 grid gap-6 rounded-[26px] border border-[#d6e3ff] bg-white p-6 shadow-[0_22px_54px_-30px_rgba(37,99,235,0.25)] dark:border-slate-800 dark:bg-slate-900 lg:grid-cols-12 sm:p-8">
            <!-- Left Controls -->
            <div class="space-y-6 lg:col-span-7">
              <!-- Tier Selector -->
              <div>
                <p class="text-xs font-bold text-slate-500 dark:text-slate-400">选择合作代理级别</p>
                <div class="mt-2.5 grid gap-2.5 sm:grid-cols-3">
                  <button
                    v-for="tier in calcTiers"
                    :key="tier.name"
                    type="button"
                    class="rounded-2xl border p-3 text-left transition-all"
                    :class="
                      selectedCalcTier === tier.name
                        ? 'border-[#2563eb] bg-[#eff4ff] shadow-xs dark:border-indigo-400 dark:bg-indigo-500/20'
                        : 'border-slate-200 bg-slate-50/70 hover:border-blue-200 dark:border-slate-700 dark:bg-slate-800/70'
                    "
                    @click="selectedCalcTier = tier.name"
                  >
                    <div class="text-xs font-bold text-slate-900 dark:text-white">{{ tier.name }}</div>
                    <div class="mt-1 font-mono text-lg font-black text-[#2563eb] dark:text-indigo-300">
                      {{ tier.rate }}%
                      <span class="font-sans text-[11px] font-medium text-slate-500">分润</span>
                    </div>
                  </button>
                </div>
              </div>

              <!-- Slider 1: Paying Customers -->
              <div>
                <div class="flex items-center justify-between text-sm">
                  <span class="font-semibold text-slate-700 dark:text-slate-200">发展付费客户数</span>
                  <span class="font-mono text-base font-black text-[#2563eb] dark:text-indigo-300">{{ calcUsers }} 人</span>
                </div>
                <input
                  v-model.number="calcUsers"
                  type="range"
                  min="10"
                  max="500"
                  step="10"
                  class="mt-2.5 h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-[#2563eb] dark:bg-slate-700"
                />
                <div class="mt-2 flex flex-wrap gap-1.5">
                  <button
                    v-for="p in [20, 50, 150, 300]"
                    :key="p"
                    type="button"
                    class="rounded-lg px-2.5 py-1 text-xs font-semibold transition"
                    :class="calcUsers === p ? 'bg-[#2563eb] text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'"
                    @click="calcUsers = p"
                  >
                    {{ p }} 位客户
                  </button>
                </div>
              </div>

              <!-- Slider 2: Avg Monthly Recharge -->
              <div>
                <div class="flex items-center justify-between text-sm">
                  <span class="font-semibold text-slate-700 dark:text-slate-200">客户月均充值金额</span>
                  <span class="font-mono text-base font-black text-indigo-600 dark:text-indigo-300">¥{{ calcMonthlySpend.toLocaleString() }}</span>
                </div>
                <input
                  v-model.number="calcMonthlySpend"
                  type="range"
                  min="200"
                  max="10000"
                  step="100"
                  class="mt-2.5 h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-indigo-600 dark:bg-slate-700"
                />
                <div class="mt-2 flex flex-wrap gap-1.5">
                  <button
                    v-for="p in [500, 1500, 3000, 5000]"
                    :key="p"
                    type="button"
                    class="rounded-lg px-2.5 py-1 text-xs font-semibold transition"
                    :class="calcMonthlySpend === p ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'"
                    @click="calcMonthlySpend = p"
                  >
                    ¥{{ p.toLocaleString() }}/月
                  </button>
                </div>
              </div>
            </div>

            <!-- Right Output Card -->
            <div class="flex flex-col justify-between rounded-2xl border border-[#dce6fb] bg-gradient-to-br from-[#f5f8ff] via-white to-[#edf3ff] p-6 dark:border-slate-700 dark:from-slate-800 dark:to-slate-900 lg:col-span-5">
              <div>
                <p class="text-xs font-bold text-slate-500 dark:text-slate-400">预计月度佣金收入</p>
                <p class="mt-2 font-mono text-4xl font-black tracking-tight text-[#2563eb] tabular-nums dark:text-indigo-300">
                  ¥{{ estimatedMonthlyIncome.toLocaleString() }}
                </p>

                <div class="mt-5 grid grid-cols-2 gap-3 border-t border-slate-200/80 pt-4 dark:border-slate-700">
                  <div>
                    <p class="text-[11px] font-medium text-slate-500 dark:text-slate-400">预计年度累计佣金</p>
                    <p class="mt-1 font-mono text-xl font-black text-emerald-600 tabular-nums dark:text-emerald-400">
                      ¥{{ estimatedYearlyIncome.toLocaleString() }}
                    </p>
                  </div>
                  <div>
                    <p class="text-[11px] font-medium text-slate-500 dark:text-slate-400">预计月度总流水</p>
                    <p class="mt-1 font-mono text-xl font-bold text-slate-800 tabular-nums dark:text-white">
                      ¥{{ estimatedMonthlyGmv.toLocaleString() }}
                    </p>
                  </div>
                </div>
              </div>

              <div class="mt-6 space-y-2.5">
                <button
                  type="button"
                  class="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#2563eb] via-[#4f46e5] to-[#6366f1] px-5 text-sm font-bold text-white shadow-md shadow-blue-500/20 transition hover:brightness-105"
                  @click="openApplyModal(selectedCalcTier)"
                >
                  <span>按此规模申请「{{ selectedCalcTier }}」</span>
                  <Icon name="arrowRight" size="xs" />
                </button>
                <p class="text-center text-[11px] text-slate-400">
                  测算公式：{{ calcUsers }} 人 × ¥{{ calcMonthlySpend.toLocaleString() }} × {{ activeCalcRate }}% 分润比例
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 5. Three-Tier Agency Policy Matrix -->
      <section class="mx-auto max-w-[1300px] px-4 py-20 sm:px-6">
        <div class="mx-auto max-w-2xl text-center">
          <span class="inline-flex rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-[#2563eb] dark:bg-blue-500/15 dark:text-blue-300">
            合作等级与政策
          </span>
          <h2 class="mt-3 text-2xl font-black tracking-tight text-slate-900 dark:text-white sm:text-3xl">
            从零门槛推广到独立品牌总代，全程阶梯成长
          </h2>
        </div>

        <div class="mt-10 grid gap-6 lg:grid-cols-3">
          <div
            v-for="plan in partnerPlans"
            :key="plan.name"
            class="relative flex flex-col justify-between rounded-[24px] p-6 transition-all sm:p-7"
            :class="
              plan.featured
                ? 'border-2 border-[#2563eb] bg-gradient-to-b from-[#f5f8ff] via-white to-white shadow-[0_24px_56px_-26px_rgba(37,99,235,0.34)] dark:border-indigo-400 dark:from-indigo-950/30 dark:via-slate-900 dark:to-slate-900'
                : 'border border-[#dce6fb] bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900'
            "
          >
            <div>
              <div class="flex items-center justify-between gap-2">
                <span
                  class="rounded-full px-3 py-1 text-xs font-bold"
                  :class="plan.featured ? 'bg-[#2563eb] text-white' : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'"
                >
                  {{ plan.badge }}
                </span>
                <span class="font-mono text-sm font-black text-[#2563eb] dark:text-indigo-300">{{ plan.rateText }}</span>
              </div>

              <h3 class="mt-4 text-xl font-black text-slate-900 dark:text-white">{{ plan.name }}</h3>
              <p class="mt-1.5 text-xs leading-relaxed text-slate-500 dark:text-slate-400">{{ plan.target }}</p>

              <ul class="mt-6 space-y-3 border-t border-slate-100 pt-5 text-sm text-slate-700 dark:border-slate-800 dark:text-slate-300">
                <li v-for="perk in plan.perks" :key="perk" class="flex items-start gap-2.5">
                  <Icon name="checkCircle" size="sm" class="mt-0.5 shrink-0 text-emerald-500" />
                  <span>{{ perk }}</span>
                </li>
              </ul>
            </div>

            <button
              type="button"
              class="mt-7 inline-flex h-11 w-full items-center justify-center rounded-xl text-sm font-bold transition"
              :class="
                plan.featured
                  ? 'bg-gradient-to-r from-[#2563eb] via-[#4f46e5] to-[#6366f1] text-white shadow-md shadow-blue-500/25 hover:brightness-105'
                  : 'border border-[#d6e3ff] bg-[#f7faff] text-[#2563eb] hover:bg-[#eef4ff] dark:border-slate-700 dark:bg-slate-800 dark:text-indigo-300 dark:hover:bg-slate-700'
              "
              @click="openApplyModal(plan.name)"
            >
              {{ plan.cta }}
            </button>
          </div>
        </div>
      </section>

      <!-- 6. 4-Step Fast Launch + FAQ -->
      <section class="border-t border-slate-100 bg-[#f7faff] py-20 dark:border-slate-800/80 dark:bg-slate-900/40">
        <div class="mx-auto max-w-[1300px] px-4 sm:px-6">
          <!-- 4 Steps -->
          <div class="mx-auto max-w-2xl text-center">
            <h2 class="text-2xl font-black tracking-tight text-slate-900 dark:text-white sm:text-3xl">
              4 步极速开站，最快 10 分钟拥有你的 AI 平台
            </h2>
          </div>

          <div class="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div
              v-for="step in launchSteps"
              :key="step.num"
              class="rounded-2xl border border-[#dce6fb] bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
            >
              <span class="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#2563eb] to-[#4f46e5] font-mono text-xs font-black text-white">
                {{ step.num }}
              </span>
              <h3 class="mt-3.5 text-sm font-bold text-slate-900 dark:text-white">{{ step.title }}</h3>
              <p class="mt-1.5 text-xs leading-relaxed text-slate-500 dark:text-slate-400">{{ step.desc }}</p>
            </div>
          </div>

          <!-- FAQ Accordion -->
          <div class="mx-auto mt-20 max-w-3xl">
            <h2 class="text-center text-2xl font-black tracking-tight text-slate-900 dark:text-white">
              代理合作常见解答
            </h2>
            <div class="mt-8 space-y-3">
              <div
                v-for="(faq, idx) in partnerFaqs"
                :key="faq.q"
                class="overflow-hidden rounded-2xl border border-[#dce6fb] bg-white dark:border-slate-800 dark:bg-slate-900"
              >
                <button
                  type="button"
                  class="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold text-slate-900 transition hover:text-[#2563eb] dark:text-white dark:hover:text-indigo-300"
                  @click="openFaqIndex = openFaqIndex === idx ? -1 : idx"
                >
                  <span>{{ faq.q }}</span>
                  <Icon
                    name="chevronDown"
                    size="sm"
                    class="shrink-0 text-slate-400 transition-transform duration-200"
                    :class="{ 'rotate-180 text-[#2563eb]': openFaqIndex === idx }"
                  />
                </button>
                <div
                  v-if="openFaqIndex === idx"
                  class="border-t border-slate-100 px-5 py-3.5 text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:text-slate-300"
                >
                  {{ faq.a }}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 7. Bottom Conversion Banner -->
      <section class="mx-auto max-w-[1300px] px-4 py-20 sm:px-6">
        <div class="relative overflow-hidden rounded-[28px] border border-[#c7d7fe] bg-gradient-to-br from-[#eef4ff] via-white to-[#e8eeff] px-6 py-12 text-center shadow-[0_24px_60px_-30px_rgba(37,99,235,0.28)] dark:border-indigo-500/30 dark:from-slate-900 dark:via-slate-900 dark:to-indigo-950/50 sm:px-12">
          <div class="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(37,99,235,0.09)_1px,transparent_1px)] bg-[size:24px_24px]"></div>
          <div class="relative z-10 mx-auto max-w-2xl">
            <span class="inline-flex rounded-full bg-white px-3.5 py-1 text-xs font-bold text-[#2563eb] shadow-xs dark:bg-slate-800 dark:text-indigo-300">
              AI 算力是新时代的水电煤
            </span>
            <h2 class="mt-4 text-2xl font-black tracking-tight text-slate-900 dark:text-white sm:text-3xl">
              现在入局，抢占你的第一批高复购 AI 种子客户
            </h2>
            <p class="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              无论你是技术博主、开源作者、AI 社群主理人还是企业服务商，只需提交意向信息，商务顾问将在工作时间 30 分钟内一对一协助完成白标开通。
            </p>
            <div class="mt-7 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                class="inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#2563eb] via-[#4f46e5] to-[#6366f1] px-8 text-sm font-bold text-white shadow-lg shadow-blue-500/25 transition hover:brightness-105"
                @click="openApplyModal('白标品牌代理')"
              >
                <span>立即提交加盟申请</span>
                <Icon name="arrowRight" size="sm" />
              </button>
              <router-link
                to="/affiliate"
                class="inline-flex h-12 items-center justify-center rounded-2xl border border-[#d6e3ff] bg-white px-6 text-sm font-bold text-slate-700 transition hover:border-blue-400 hover:text-[#2563eb] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                先体验基础邀请返利
              </router-link>
            </div>
          </div>
        </div>
      </section>

      <!-- Application Modal -->
      <transition name="fade">
        <div
          v-if="applyModalOpen"
          class="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm"
          @click.self="closeApplyModal"
        >
          <div class="relative w-full max-w-lg overflow-hidden rounded-[24px] border border-[#dce6fb] bg-white p-6 shadow-2xl dark:border-slate-700 dark:bg-slate-900 sm:p-7">
            <button
              type="button"
              class="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition hover:bg-slate-200 hover:text-slate-900 dark:bg-slate-800 dark:text-slate-300"
              @click="closeApplyModal"
            >
              <Icon name="x" size="sm" />
            </button>

            <template v-if="!applySubmitted">
              <div class="flex items-center gap-2.5">
                <span class="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#2563eb] to-[#4f46e5] text-white">
                  <Icon name="sparkles" size="sm" />
                </span>
                <div>
                  <h3 class="text-lg font-black text-slate-900 dark:text-white">申请成为品牌代理</h3>
                  <p class="text-xs text-slate-500 dark:text-slate-400">填写意向信息，快速对接白标开通与专属政策</p>
                </div>
              </div>

              <form class="mt-5 space-y-4" @submit.prevent="submitApplication">
                <div class="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label class="text-xs font-bold text-slate-700 dark:text-slate-300">意向平台名称 *</label>
                    <input
                      v-model.trim="applyForm.brandName"
                      type="text"
                      required
                      placeholder="例如：极光智算"
                      class="input mt-1 h-10 text-sm"
                    />
                  </div>
                  <div>
                    <label class="text-xs font-bold text-slate-700 dark:text-slate-300">拟绑定独立域名</label>
                    <input
                      v-model.trim="applyForm.domain"
                      type="text"
                      placeholder="例如：ai.yourbrand.com"
                      class="input mt-1 h-10 font-mono text-xs"
                    />
                  </div>
                </div>

                <div class="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label class="text-xs font-bold text-slate-700 dark:text-slate-300">意向合作等级</label>
                    <select v-model="applyForm.tier" class="input mt-1 h-10 text-sm">
                      <option value="推广合伙人">推广合伙人（0 门槛）</option>
                      <option value="白标品牌代理">白标品牌代理（独立域名 + 贴牌）</option>
                      <option value="城市/企业战略总代">城市/企业战略总代（定制合作）</option>
                    </select>
                  </div>
                  <div>
                    <label class="text-xs font-bold text-slate-700 dark:text-slate-300">您的称呼 *</label>
                    <input
                      v-model.trim="applyForm.contactName"
                      type="text"
                      required
                      placeholder="怎么称呼您"
                      class="input mt-1 h-10 text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label class="text-xs font-bold text-slate-700 dark:text-slate-300">微信 / 手机号 / 邮箱 *</label>
                  <input
                    v-model.trim="applyForm.contactWay"
                    type="text"
                    required
                    placeholder="用于商务顾问一对一联系开通代理权限"
                    class="input mt-1 h-10 text-sm"
                  />
                </div>

                <div>
                  <label class="text-xs font-bold text-slate-700 dark:text-slate-300">推广渠道或资源简述（选填）</label>
                  <textarea
                    v-model.trim="applyForm.remark"
                    rows="2"
                    placeholder="例如：技术博主 / 社群运营 / 企业软件集成 / 预计月客户规模等"
                    class="input mt-1 py-2 text-sm"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  class="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#2563eb] via-[#4f46e5] to-[#6366f1] text-sm font-bold text-white shadow-md shadow-blue-500/25 transition hover:brightness-105"
                >
                  <Icon name="checkCircle" size="sm" />
                  <span>生成加盟申请单并对接商务</span>
                </button>
              </form>
            </template>

            <!-- Submitted Receipt State -->
            <template v-else>
              <div class="py-2 text-center">
                <div class="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400">
                  <Icon name="checkCircle" size="lg" />
                </div>
                <h3 class="mt-3 text-lg font-black text-slate-900 dark:text-white">加盟申请单已生成</h3>
                <p class="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  请复制下方申请摘要发送给招商商务，优先为您开通独立白标与专属代理分润
                </p>

                <div class="mt-4 rounded-2xl border border-[#dce6fb] bg-[#f7faff] p-4 text-left text-xs leading-relaxed text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
                  <p><strong>意向品牌：</strong>{{ applyForm.brandName }}</p>
                  <p v-if="applyForm.domain"><strong>拟绑域名：</strong>{{ applyForm.domain }}</p>
                  <p><strong>合作等级：</strong>{{ applyForm.tier }}</p>
                  <p><strong>联系人：</strong>{{ applyForm.contactName }}（{{ applyForm.contactWay }}）</p>
                  <p v-if="applyForm.remark"><strong>渠道说明：</strong>{{ applyForm.remark }}</p>
                </div>

                <div
                  v-if="contactInfo"
                  class="mt-3 rounded-xl border border-blue-200 bg-blue-50/80 px-4 py-2.5 text-xs font-semibold text-blue-700 dark:border-blue-500/30 dark:bg-blue-500/15 dark:text-blue-200"
                >
                  官方招商联系方式：{{ contactInfo }}
                </div>

                <div class="mt-5 flex flex-col gap-2 sm:flex-row">
                  <button
                    type="button"
                    class="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#2563eb] to-[#4f46e5] text-xs font-bold text-white transition hover:brightness-105"
                    @click="copyApplySummary"
                  >
                    <Icon name="copy" size="xs" />
                    <span>{{ copiedSummary ? '申请摘要已复制 ✓' : '一键复制申请摘要' }}</span>
                  </button>
                  <button
                    type="button"
                    class="inline-flex h-10 items-center justify-center rounded-xl border border-slate-200 bg-white px-5 text-xs font-bold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                    @click="closeApplyModal"
                  >
                    完成
                  </button>
                </div>
              </div>
            </template>
          </div>
        </div>
      </transition>
    </div>
  </PublicSiteChrome>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { useAppStore } from '@/stores/app'
import PublicSiteChrome from '@/views/use-cases/PublicSiteChrome.vue'
import Icon from '@/components/icons/Icon.vue'
import { useScrollReveal } from '@/composables/useScrollReveal'
import { submitPartnerApplication } from '@/api/partners'

const appStore = useAppStore()
const partnerMotionRef = ref<HTMLElement | null>(null)
useScrollReveal(partnerMotionRef)
const siteName = computed(() => appStore.cachedPublicSettings?.site_name || appStore.siteName || '星河基座')
const contactInfo = computed(() => appStore.cachedPublicSettings?.contact_info || appStore.contactInfo || '')

// 1. Live White-Label Brand Previewer State
const previewBrandName = ref('极光智算')
const previewDomain = ref('ai.yourbrand.com')
const selectedThemeId = ref<'blue' | 'purple' | 'emerald' | 'amber'>('blue')

const previewThemes = [
  { id: 'blue' as const, name: '星河蓝', accent: '#2563eb', softBg: '#eff4ff', gradient: 'linear-gradient(135deg, #2563eb, #4f46e5)' },
  { id: 'purple' as const, name: '极光紫', accent: '#7c3aed', softBg: '#f5f3ff', gradient: 'linear-gradient(135deg, #6366f1, #8b5cf6)' },
  { id: 'emerald' as const, name: '翡翠青', accent: '#059669', softBg: '#ecfdf5', gradient: 'linear-gradient(135deg, #059669, #0d9488)' },
  { id: 'amber' as const, name: '琥珀金', accent: '#d97706', softBg: '#fffbeb', gradient: 'linear-gradient(135deg, #d97706, #ea580c)' },
]

const brandPresets = [
  { name: '极光智算', domain: 'ai.aurora-cloud.cn', theme: 'blue' as const },
  { name: '云鲸大模型', domain: 'api.cloudwhale.ai', theme: 'purple' as const },
  { name: '智汇算力', domain: 'hub.zhihui-ai.com', theme: 'emerald' as const },
]

const activeTheme = computed(() => previewThemes.find((t) => t.id === selectedThemeId.value) ?? previewThemes[0])
const displayPreviewBrand = computed(() => previewBrandName.value || '你的专属 AI 平台')
const displayPreviewDomain = computed(() => previewDomain.value.replace(/^https?:\/\//i, '').replace(/\/+$/, '') || 'ai.yourbrand.com')

function applyBrandPreset(preset: { name: string; domain: string; theme: 'blue' | 'purple' | 'emerald' | 'amber' }) {
  previewBrandName.value = preset.name
  previewDomain.value = preset.domain
  selectedThemeId.value = preset.theme
}

// 2. Agency Core Advantages
const agencyAdvantages = [
  {
    icon: 'globe' as const,
    title: '独立域名与全站白标',
    desc: '绑定你的自有域名并自动签发安全证书，全站名称、图标、客服与版权均展示你的品牌，彻底隐藏总站痕迹。',
    gradient: 'linear-gradient(135deg, #2563eb, #4f46e5)',
  },
  {
    icon: 'dollar' as const,
    title: '自主定价与终身下级分润',
    desc: '支持纯流水高比例抽佣或底价自主加价模式；下级客户终身归因绑定，每一次续费充值均实时结算佣金。',
    gradient: 'linear-gradient(135deg, #4f46e5, #7c3aed)',
  },
  {
    icon: 'shield' as const,
    title: '企业级底层算力护航',
    desc: '全系前沿模型实时同步上新，原生支持长上下文缓存与毫秒级异常自动切线，让你的客户稳健留存。',
    gradient: 'linear-gradient(135deg, #059669, #0ea5e9)',
  },
  {
    icon: 'gift' as const,
    title: '自助发卡与全套运营物料',
    desc: '现成配备开发者工作台、在线充值、卡密核销与邀请裂变，并可协助企业大客户对公结算与正规开票。',
    gradient: 'linear-gradient(135deg, #f97316, #ef4444)',
  },
]

// 3. Earnings Calculator
const calcTiers = [
  { name: '推广合伙人', rate: 15 },
  { name: '白标品牌代理', rate: 25 },
  { name: '城市/企业战略总代', rate: 35 },
]
const selectedCalcTier = ref('白标品牌代理')
const calcUsers = ref(50)
const calcMonthlySpend = ref(1500)

const activeCalcRate = computed(() => calcTiers.find((t) => t.name === selectedCalcTier.value)?.rate ?? 25)
const estimatedMonthlyGmv = computed(() => calcUsers.value * calcMonthlySpend.value)
const estimatedMonthlyIncome = computed(() => Math.round((estimatedMonthlyGmv.value * activeCalcRate.value) / 100))
const estimatedYearlyIncome = computed(() => estimatedMonthlyIncome.value * 12)

// 4. Three-Tier Plans
const partnerPlans = [
  {
    name: '推广合伙人',
    badge: '0 门槛入驻',
    rateText: '高额返佣',
    target: '适合个人开发者、技术博客作者与 AI 爱好者，注册即可开启专属推广分润。',
    perks: [
      '0 保证金、0 预存，注册即可生成专属邀请链接',
      '下级客户终身绑定，每次充值实时自动计佣',
      '佣金随时一键划转至账户余额抵扣模型消费',
      '免费领取全套社群推广话术与接入教程',
    ],
    cta: '申请推广合伙人',
    featured: false,
  },
  {
    name: '白标品牌代理',
    badge: '主推方案',
    rateText: '独立品牌 + 更高分润',
    target: '适合 AI 社群主理人、教程博主、工作室与独立开发者，打造自有算力品牌。',
    perks: [
      '支持绑定独立域名，全站名称、图标与客服自定义',
      '更高阶梯下级佣金比例，或开通底价自主加价权限',
      '支持代理自助生成专属充值卡密，多平台灵活售卖',
      '总部 7×24 全自动模型上新与异常容灾技术兜底',
    ],
    cta: '立即申请白标代理',
    featured: true,
  },
  {
    name: '城市/企业战略总代',
    badge: '定制合作',
    rateText: '顶级底价政策',
    target: '适合 AI 应用厂商、软件集成商、政企服务商与大型渠道团队规模化扩张。',
    perks: [
      '享最高阶梯渠道底价与定制化企业独立算力池',
      '支持发展二级代理渠道，构建区域级分销网络',
      '提供企业对公结算、正规增值税发票与服务等级协议',
      '配备专属技术架构师与商务顾问一对一全程护航',
    ],
    cta: '预约商务深度洽谈',
    featured: false,
  },
]

// 5. Launch Steps & FAQ
const launchSteps = [
  { num: '01', title: '提交加盟申请', desc: '填写意向平台名称、合作等级与联系方式，30 分钟内商务对接。' },
  { num: '02', title: '开通代理权益', desc: '确认合作政策与分润比例，后台一键开通白标与代理商工作台。' },
  { num: '03', title: '绑定域名与品牌', desc: '配置域名解析并上传你的品牌名称、图标与客服信息，自动生效。' },
  { num: '04', title: '推广获客实时分润', desc: '分享你的专属品牌站，下级客户每一笔充值均实时结算至佣金账户。' },
]

const openFaqIndex = ref(0)
const partnerFaqs = [
  {
    q: '独立域名如何配置？需要我自己购买服务器或维护代码吗？',
    a: '完全不需要购买服务器，也无需懂任何后端运维。开通白标代理后，只需在你的域名服务商后台添加一条解析记录，系统会自动完成安全证书签发与全站接入，最快 10 分钟上线。',
  },
  {
    q: '我的下级客户访问我的域名时，会看到总站的品牌信息吗？',
    a: '不会。白标品牌代理支持全站品牌定制，包括浏览器标题、左上角站标、页面文案中的平台名称、客服联系方式与底部版权声明，全程展现你自己的品牌形象。',
  },
  {
    q: '下级佣金怎么计算？可以提现或划转吗？',
    a: '通过你的独立域名或专属邀请码注册的客户将与你建立长期归因关系，客户每次充值后系统自动按你的代理比例实时结算佣金。佣金既可一键划转至账户余额自用，也可按结算周期申请提现或对公打款。',
  },
  {
    q: '上游大模型更新很快，我的代理站需要手动维护模型列表吗？',
    a: '无需手动维护。总站底层统一对接并持续同步最新前沿模型，上游每次上新模型或优化线路路由时，你的白标代理站会自动同步生效。',
  },
  {
    q: '客户遇到接入或技术问题怎么办？',
    a: '我们提供覆盖主流编程工具与开发语言的标准化接入文档，白标代理与战略总代还享有总部技术支持群与工单兜底响应，帮助你轻松做好大客户交付。',
  },
]

// 6. Application Modal State
const applyModalOpen = ref(false)
const applySubmitted = ref(false)
const applySubmitting = ref(false)
const copiedSummary = ref(false)
const applyForm = reactive({
  brandName: '',
  domain: '',
  tier: '白标品牌代理',
  contactName: '',
  contactWay: '',
  remark: '',
})

function openApplyModal(defaultTier: string) {
  applyForm.brandName = displayPreviewBrand.value
  applyForm.domain = displayPreviewDomain.value
  applyForm.tier = defaultTier
  applySubmitted.value = false
  copiedSummary.value = false
  applyModalOpen.value = true
}

function closeApplyModal() {
  applyModalOpen.value = false
}

async function submitApplication() {
  if (applySubmitting.value) return
  applySubmitting.value = true
  try {
    await submitPartnerApplication({
      brand_name: applyForm.brandName,
      domain: applyForm.domain,
      tier: applyForm.tier,
      contact_name: applyForm.contactName,
      contact_way: applyForm.contactWay,
      remark: applyForm.remark,
    })
  } catch {
    // Even if backend is restarting, still show the copyable receipt
  } finally {
    applySubmitting.value = false
    applySubmitted.value = true
  }
}

function copyApplySummary() {
  const lines = [
    `【${siteName.value} 招商加盟申请】`,
    `意向平台名称：${applyForm.brandName}`,
    applyForm.domain ? `拟绑定域名：${applyForm.domain}` : '',
    `合作等级：${applyForm.tier}`,
    `联系人：${applyForm.contactName}`,
    `联系方式：${applyForm.contactWay}`,
    applyForm.remark ? `渠道说明：${applyForm.remark}` : '',
  ].filter(Boolean)

  if (typeof navigator !== 'undefined' && navigator.clipboard) {
    navigator.clipboard.writeText(lines.join('\n')).catch(() => {})
  }
  copiedSummary.value = true
  setTimeout(() => {
    copiedSummary.value = false
  }, 2000)
}
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
