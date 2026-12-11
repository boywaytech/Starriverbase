<template>
  <!-- Custom Home Content: Full Page Mode -->
  <div v-if="hasHomeContent" class="min-h-screen">
    <!-- iframe mode -->
    <iframe
      v-if="isHomeContentUrl"
      :src="homeContent.trim()"
      class="h-screen w-full border-0"
      allowfullscreen
    ></iframe>
    <!-- HTML mode - SECURITY: homeContent is admin-only setting, XSS risk is acceptable -->
    <div v-else v-html="homeContent"></div>
  </div>

  <!-- Compact Home Page -->
  <div
    v-else-if="compactHomeEnabled"
    data-testid="compact-home"
    class="flex min-h-screen flex-col bg-gray-50 text-gray-900 dark:bg-dark-950 dark:text-white"
  >
    <header class="border-b border-gray-200 px-4 py-4 sm:px-6 dark:border-dark-800">
      <nav class="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 sm:gap-4">
        <div class="flex min-w-0 flex-1 items-center gap-3">
          <img
            :src="siteLogo || '/logo.svg'"
            alt="Logo"
            class="h-9 w-9 shrink-0 rounded-lg object-contain"
          />
          <span class="min-w-0 truncate text-base font-semibold">{{ siteName }}</span>
        </div>
        <div class="flex max-w-full shrink-0 flex-wrap items-center justify-end gap-2">
          <a
            v-if="docUrl"
            :href="docUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100 dark:text-dark-400 dark:hover:bg-dark-800"
            :title="t('home.viewDocs')"
          >
            <Icon name="book" size="md" />
          </a>
          <button
            class="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100 dark:text-dark-400 dark:hover:bg-dark-800"
            :title="isDark ? t('home.switchToLight') : t('home.switchToDark')"
            @click="toggleTheme"
          >
            <Icon v-if="isDark" name="sun" size="md" />
            <Icon v-else name="moon" size="md" />
          </button>
          <router-link
            :to="isAuthenticated ? dashboardPath : '/login'"
            class="inline-flex min-h-10 shrink-0 items-center justify-center rounded-lg bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-800 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-200"
          >
            {{ isAuthenticated ? t('home.dashboard') : t('home.login') }}
          </router-link>
        </div>
      </nav>
    </header>

    <main class="flex min-w-0 flex-1 items-center justify-center px-4 py-16 sm:px-6">
      <div class="min-w-0 max-w-2xl text-center">
        <img
          :src="siteLogo || '/logo.svg'"
          alt="Logo"
          class="mx-auto mb-6 h-20 w-20 rounded-2xl object-contain"
        />
        <h1 class="[overflow-wrap:anywhere] text-3xl font-bold md:text-4xl">{{ siteName }}</h1>
        <p class="mt-4 whitespace-pre-wrap [overflow-wrap:anywhere] text-base text-gray-600 dark:text-dark-300">{{ siteSubtitle }}</p>
        <router-link
          :to="isAuthenticated ? dashboardPath : '/login'"
          class="mt-8 inline-flex min-h-10 items-center justify-center rounded-lg bg-primary-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-primary-700"
        >
          {{ isAuthenticated ? t('home.goToDashboard') : t('home.login') }}
        </router-link>
      </div>
    </main>

    <footer class="min-w-0 border-t border-gray-200 px-4 py-5 text-center text-sm text-gray-500 [overflow-wrap:anywhere] sm:px-6 dark:border-dark-800 dark:text-dark-400">
      &copy; {{ currentYear }} {{ siteName }}
    </footer>
  </div>

  <!-- Default Desktop Commercial Homepage (1:1 Infistar Design & Icons) -->
  <div v-else ref="homeMotionRef" class="home-page relative min-h-screen overflow-x-clip bg-white text-[#08111f] dark:bg-[#060b18] dark:text-slate-100">
    <!-- Atmospheric Top Radial Glow -->
    <div class="pointer-events-none absolute inset-x-0 top-0 h-[720px] overflow-hidden">
      <div class="animate-orb-float absolute -left-24 -top-24 h-[520px] w-[660px] rounded-full bg-[#dbeafe]/90 blur-[110px] dark:bg-indigo-900/35"></div>
      <div class="animate-orb-float-reverse absolute left-1/3 -top-20 h-[420px] w-[520px] rounded-full bg-[#e0e7ff]/85 blur-[110px] dark:bg-indigo-900/25"></div>
      <div class="animate-orb-float absolute right-0 top-6 h-[460px] w-[560px] rounded-full bg-sky-100/85 blur-[120px] dark:bg-blue-900/25"></div>
      <div
        class="absolute inset-0 bg-[linear-gradient(rgba(79,70,229,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(79,70,229,0.035)_1px,transparent_1px)] bg-[size:64px_64px]"
      ></div>
    </div>

    <!-- Dual-State Fixed Header (Full-Width 72px at top -> Floating Pill 1240x56px on scroll) -->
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
          <!-- Left Brand (38x38 gradient tile + 19px bold gradient wordmark) -->
          <router-link to="/" class="flex shrink-0 items-center gap-2.5 focus:outline-none">
            <div class="infistar-brand-tile relative flex h-[38px] w-[38px] shrink-0 items-center justify-center overflow-hidden rounded-[11px] shadow-[0_8px_18px_-10px_rgba(79,70,229,0.7)]">
              <img
                v-if="siteLogo"
                :src="siteLogo"
                alt="Logo"
                class="relative z-10 h-[28px] w-[28px] rounded-[7px] bg-white/95 object-contain p-0.5"
              />
              <svg v-else viewBox="0 0 32 32" class="relative z-10 h-[30px] w-[30px]" fill="none">
                <circle cx="16" cy="16" r="6.5" fill="#ffffff" />
                <ellipse
                  cx="16"
                  cy="16"
                  rx="13"
                  ry="4.8"
                  transform="rotate(-24 16 16)"
                  stroke="#e0e7ff"
                  stroke-width="2"
                />
              </svg>
            </div>
            <div class="flex flex-col">
              <span class="infistar-brand-word text-[19px] font-black leading-[19px] tracking-[0.02em]">
                {{ siteName }}
              </span>
              <span class="mt-1 hidden text-[9.5px] font-semibold uppercase leading-[9.5px] tracking-[0.24em] text-[#8b93a8] xl:block">
                STARRIVER
              </span>
            </div>
          </router-link>

          <!-- Center Navigation Links (Left-aligned next to brand matching infistar.cc) -->
          <div class="ml-4 hidden items-center gap-6 whitespace-nowrap text-[14px] font-medium leading-5 text-[#0a0a0a] lg:flex xl:ml-8 dark:text-slate-200">
            <a
              href="#hero"
              class="transition-colors hover:text-[#4f46e5] dark:hover:text-indigo-400"
            >
              首页
            </a>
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
              class="canvas-nav-plaque inline-flex min-h-[26px] items-center justify-center px-4 py-[3px] text-[13px] font-extrabold leading-[18px] tracking-[0.02em] text-white"
            >
              <span>AI 创作</span>
            </router-link>
            <!-- Industry Solutions 2x5 Dropdown -->
            <div
              class="relative"
              @mouseenter="openIndustryMenu"
              @mouseleave="scheduleCloseIndustryMenu"
            >
              <button
                type="button"
                class="inline-flex items-center gap-1 transition-colors hover:text-[#4f46e5] dark:hover:text-indigo-400"
                @click="industryMenuOpen = !industryMenuOpen"
              >
                <span>行业方案</span>
                <svg
                  viewBox="0 0 24 24"
                  class="h-3.5 w-3.5 opacity-70 transition-transform duration-200"
                  :class="{ 'rotate-180': industryMenuOpen }"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>

              <div
                v-if="industryMenuOpen"
                class="absolute left-1/2 top-full z-50 mt-3 w-[min(620px,calc(100vw-24px))] -translate-x-1/2 rounded-[18px] border border-slate-200/80 bg-white p-2.5 shadow-2xl ring-1 ring-slate-900/5 dark:border-slate-800 dark:bg-slate-900"
                @mouseenter="openIndustryMenu"
                @mouseleave="scheduleCloseIndustryMenu"
              >
                <div class="grid grid-cols-1 gap-1 sm:grid-cols-2">
                  <router-link
                    v-for="item in USE_CASES_LIST"
                    :key="item.slug"
                    :to="`/use-cases/${item.slug}`"
                    class="flex items-start gap-3 rounded-[12px] px-2.5 py-2 transition-colors hover:bg-[#f4f7ff] dark:hover:bg-slate-800"
                    @click="industryMenuOpen = false"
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
                  @click="industryMenuOpen = false"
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
            <a
              href="#models"
              class="inline-flex items-center gap-1.5 font-extrabold text-[#f97316] transition-colors hover:text-[#e11d48]"
            >
              <svg viewBox="0 0 24 24" class="h-4 w-4 shrink-0" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
                <path d="M3 6h18" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
              <span>模型覆盖</span>
              <span class="inline-flex h-4 min-w-[26px] items-center justify-center rounded-full bg-[#ef4444] px-1.5 text-[9.5px] font-black leading-none text-white">
                热门
              </span>
            </a>
            <a
              href="#pricing"
              class="font-bold text-[#2563eb] transition-colors hover:text-[#4f46e5] dark:text-indigo-400"
            >
              订阅套餐
            </a>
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
              <Icon name="download" size="xs" class="text-[#2563eb]" />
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
            <a
              href="#faq"
              class="inline-flex items-center gap-1.5 font-bold text-[#4f46e5] transition-colors hover:text-[#10b981] dark:text-indigo-400"
            >
              <svg viewBox="0 0 24 24" class="h-[15px] w-[15px] shrink-0" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5Zm0 0a9 9 0 1 1 18 0m0 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3Z" />
                <path d="M21 16v2a4 4 0 0 1-4 4h-5" />
              </svg>
              <span>服务中心</span>
            </a>
          </div>

          <!-- Right Controls (32x32 muted pills + Login/Register pills) -->
          <div class="home-nav-right ml-auto flex shrink-0 items-center gap-2.5">
            <button
              type="button"
              class="flex h-8 w-8 items-center justify-center rounded-full bg-[#f5f5f5]/80 text-[#0a0a0a] transition-colors hover:bg-slate-200/80 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
              :title="isDark ? t('home.switchToLight') : t('home.switchToDark')"
              @click="toggleTheme"
            >
              <Icon v-if="isDark" name="sun" size="sm" />
              <Icon v-else name="moon" size="sm" />
            </button>

            <template v-if="isAuthenticated">
              <router-link
                :to="dashboardPath"
                class="inline-flex h-8 items-center gap-1.5 rounded-full bg-[#4f39f6] px-3.5 text-xs font-semibold text-white transition-all hover:opacity-95"
              >
                <span class="flex h-4 w-4 items-center justify-center rounded-full bg-white/20 text-[10px] font-bold">
                  {{ userInitial || 'U' }}
                </span>
                <span>{{ t('home.dashboard') }}</span>
              </router-link>
            </template>
            <template v-else>
              <div class="flex items-center gap-2">
                <button
                  type="button"
                  class="inline-flex h-8 items-center justify-center rounded-full bg-[#f5f5f5]/80 px-3.5 text-xs font-semibold text-[#0a0a0a] transition-colors hover:bg-slate-200/80 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                  @click="openAuthModal('login')"
                >
                  {{ t('home.login') }}
                </button>
                <button
                  type="button"
                  class="inline-flex h-8 items-center justify-center rounded-full bg-[#4f39f6] px-3.5 text-xs font-semibold text-white transition-all hover:bg-[#4330d8]"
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

    <main class="relative z-10 pt-[72px]">
      <!-- Top Chinese Commercial Promo Ribbon (Dismissible) -->
      <div
        v-if="showPromoBar"
        class="border-b border-amber-200/70 bg-gradient-to-r from-[#fff7ed] via-[#eef3ff] to-[#fff1f2] dark:border-indigo-900/50 dark:from-[#131830] dark:via-[#111936] dark:to-[#1f1325]"
      >
        <div class="mx-auto flex max-w-[1300px] items-center justify-between gap-3 px-4 py-2 text-[12.5px] sm:px-6">
          <div class="flex flex-1 flex-wrap items-center justify-center gap-x-2.5 gap-y-1 font-bold text-[#1e293b] dark:text-slate-200">
            <span class="rounded-full bg-gradient-to-r from-rose-500 to-orange-500 px-2 py-0.5 text-[10.5px] font-black text-white">
              限时特惠
            </span>
            <span>六大专线月费 ¥129 起 · 季付享 8 折 · 年付享 6 折（低至 ¥77.4/月）· 支持企业专票与对公转账</span>
            <a
              href="#pricing"
              class="inline-flex items-center gap-0.5 font-extrabold text-[#2563eb] underline-offset-2 hover:underline dark:text-indigo-300"
            >
              立即抢购 →
            </a>
          </div>
          <button
            type="button"
            class="shrink-0 rounded-full px-1.5 py-0.5 text-xs font-bold text-slate-400 hover:bg-black/5 hover:text-slate-600"
            title="关闭活动提示"
            @click="showPromoBar = false"
          >
            ×
          </button>
        </div>
      </div>

      <!-- ==================== SECTION 1: HERO (1300px Right-Bleed Grid: 660px + 600px) ==================== -->
      <section id="hero" class="home-hero-section flex min-h-[548px] items-center pb-14 pt-12">
        <div class="home-hero-grid">
          <!-- Left Column (660px) -->
          <div class="min-w-0">
            <div class="home-hero-badge inline-flex min-h-[38px] items-center gap-2 rounded-full border border-[#4f46e5]/15 bg-white/75 px-[15px] text-[14px] font-bold text-[#3b63d9] backdrop-blur-md dark:border-indigo-500/30 dark:bg-indigo-950/60 dark:text-indigo-300">
              <svg viewBox="0 0 24 24" class="h-4 w-4 shrink-0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
              </svg>
              <span>{{ siteName }} · 多模型调用入口</span>
            </div>

            <h1 class="mt-[22px] text-[clamp(38px,4vw,54px)] font-black leading-[1.1] tracking-normal text-[#07111f] dark:text-white">
              激发无限灵感<br />
              每个人都能拥抱的
              <span class="home-hero-title-accent">AI 动力</span>
            </h1>

            <p class="mt-[18px] max-w-[680px] text-[17px] font-medium leading-[1.68] text-[#506176] dark:text-slate-400">
              {{ heroDescription }}
            </p>

            <!-- 5 Green Hollow Circle-Check Trust Pills -->
            <div class="mt-6 flex flex-wrap gap-2.5">
              <div
                v-for="point in HERO_TRUST_POINTS"
                :key="point"
                class="inline-flex min-h-[34px] items-center gap-[7px] rounded-full bg-white/80 px-3 text-[13px] font-semibold text-[#365171] shadow-[inset_0_0_0_1px_rgba(124,143,181,0.15)] dark:bg-slate-900/80 dark:text-slate-300 dark:shadow-[inset_0_0_0_1px_rgba(148,163,184,0.18)]"
              >
                <svg viewBox="0 0 24 24" class="h-[15px] w-[15px] shrink-0 text-[#16a34a]" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
                <span>{{ point }}</span>
              </div>
            </div>

            <!-- Dual CTAs (Exact 56px height, 16px radius, 16px bold pure centered text) -->
            <div class="mt-7 flex flex-wrap items-center gap-3.5">
              <router-link
                v-if="isAuthenticated"
                :to="dashboardPath"
                class="inline-flex min-h-[56px] min-w-[168px] items-center justify-center rounded-[16px] bg-gradient-to-br from-[#2563eb] via-[#7c3aed] to-[#06b6d4] px-6 text-[16px] font-bold text-white shadow-[0_18px_32px_-20px_rgba(37,99,235,0.78)] transition-all hover:-translate-y-0.5 hover:shadow-[0_22px_36px_-18px_rgba(37,99,235,0.85)]"
              >
                <span>进入控制台</span>
              </router-link>
              <button
                v-else
                type="button"
                class="inline-flex min-h-[56px] min-w-[168px] items-center justify-center rounded-[16px] bg-gradient-to-br from-[#2563eb] via-[#7c3aed] to-[#06b6d4] px-6 text-[16px] font-bold text-white shadow-[0_18px_32px_-20px_rgba(37,99,235,0.78)] transition-all hover:-translate-y-0.5 hover:shadow-[0_22px_36px_-18px_rgba(37,99,235,0.85)]"
                @click="openAuthModal('register')"
              >
                <span>免费试用</span>
              </button>

              <a
                href="#pricing"
                class="inline-flex min-h-[56px] min-w-[168px] items-center justify-center gap-2 rounded-[16px] border border-[#7c8fb5]/25 bg-white/90 px-6 text-[16px] font-bold text-[#0f172a] shadow-[0_16px_28px_-24px_rgba(15,23,42,0.5)] transition-all hover:border-[#4f46e5]/40 hover:bg-[#f6f8ff] hover:text-[#4f46e5] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-indigo-500/40"
              >
                <span>¥129 起包月方案</span>
                <span class="rounded-full bg-rose-500 px-2 py-0.5 text-[10.5px] font-black text-white">年付6折</span>
              </a>
            </div>
          </div>

          <!-- Right Column: 600x450 30s 6-Act Cinematic Hero Film Stage -->
          <div class="home-hero-film w-full min-w-0">
            <HeroFilmStage
              :api-base-url="displayApiBaseUrl"
              :brand-name="siteName === 'Sub2API' ? '星河基座' : siteName"
              brand-sub="STARRIVER"
              :model-count="211"
              :brand-count="22"
            />
          </div>
        </div>
      </section>

      <!-- ==================== SECTION 2: ECOSYSTEM & SOCIAL PROOF ==================== -->
      <section id="ecosystem" class="bg-white pb-[58px] pt-9 dark:bg-[#090f20]">
        <div class="home-container">
          <div class="mx-auto max-w-4xl text-center">
            <h2 class="text-[clamp(30px,3.2vw,42px)] font-black leading-[1.16] text-[#07111f] dark:text-white">
              超过100家 <span class="text-[#2563eb] dark:text-indigo-400">全球顶级项目</span>，都在推荐 {{ siteName }}
            </h2>
            <p class="mt-4 text-[16px] font-medium leading-[1.68] text-[#506176] dark:text-slate-400">
              从接口代理到 AI 创作——越是高频调用的专业团队，越懂如何选择靠谱的中转服务
            </p>

            <!-- 3 Centered KPI Metrics (Minimalist borderless columns matching infistar.cc) -->
            <div class="mx-auto mt-8 grid max-w-[820px] grid-cols-3 divide-x divide-[#e2e8f6] py-2 dark:divide-slate-800">
              <div
                v-for="kpi in ECOSYSTEM_KPIS"
                :key="kpi.label"
                class="px-4 py-1"
              >
                <div class="text-[26px] font-black leading-[1.15] tabular-nums text-[#07111f] dark:text-white">{{ kpi.value }}</div>
                <div class="mt-1 text-[12.5px] font-semibold text-[#506176] dark:text-slate-400">{{ kpi.label }}</div>
              </div>
            </div>
          </div>

          <!-- TOP 10 Interactive Showcase (1:1 Real Logos & Detail Card) -->
          <div class="mt-12">
            <div class="mb-3.5 flex items-center gap-2.5">
              <span class="inline-flex items-center rounded-full bg-[#2563eb] px-2.5 py-0.5 text-[10.5px] font-extrabold tracking-wide text-white">
                TOP 10
              </span>
              <span class="text-sm font-extrabold text-[#07111f] dark:text-white">精选标杆项目</span>
            </div>

            <!-- 2x5 Grid of Project Tabs with REAL Logos -->
            <div class="grid grid-cols-2 gap-[9px] sm:grid-cols-3 lg:grid-cols-5">
              <button
                v-for="proj in TOP_ECOSYSTEM_PROJECTS"
                :key="proj.id"
                type="button"
                class="flex min-h-[52px] items-center gap-2.5 rounded-[14px] border px-3 py-2 text-left transition-all"
                :class="
                  activeEcosystemId === proj.id
                    ? 'border-transparent bg-gradient-to-r from-[#1e1b5c] via-[#2b3ba8] to-[#3b5bdb] text-white shadow-[0_12px_26px_-14px_rgba(37,99,235,0.75)]'
                    : 'border-[#e5eaf5] bg-white text-[#08111f] hover:border-[#4f46e5]/35 hover:bg-[#f6f8ff] dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-indigo-500/40'
                "
                @click="activeEcosystemId = proj.id"
              >
                <span class="flex h-[30px] w-[30px] shrink-0 items-center justify-center overflow-hidden rounded-[9px] bg-white p-0.5 shadow-sm ring-1 ring-slate-200/70">
                  <img :src="proj.logo" :alt="proj.name" class="h-full w-full rounded-[6px] object-contain" loading="lazy" />
                </span>
                <span class="min-w-0 flex-1">
                  <span class="block truncate text-[12.5px] font-extrabold leading-[1.25]">{{ proj.name }}</span>
                  <span
                    class="mt-0.5 block text-[11px] font-extrabold leading-none"
                    :class="activeEcosystemId === proj.id ? 'text-[#fde68a]' : 'text-[#b45309] dark:text-amber-400'"
                  >
                    ★ {{ proj.stars }}
                  </span>
                </span>
              </button>
            </div>

            <!-- Spotlight Detail Card (Pastel Blue Gradient Left + Voice Quote Box Right) -->
            <div class="mt-4 grid grid-cols-1 gap-8 overflow-hidden rounded-[26px] border border-[#dce6fb] bg-gradient-to-r from-[#e8f0ff] via-[#f6f9ff] to-white p-7 shadow-[22px_28px_70px_-42px_rgba(37,99,235,0.45)] lg:grid-cols-12 dark:border-slate-800 dark:from-slate-900 dark:via-slate-900 dark:to-slate-900">
              <!-- Left Info -->
              <div class="flex flex-col justify-between space-y-4 lg:col-span-5">
                <div>
                  <div class="flex items-center gap-3.5">
                    <div class="flex h-[54px] w-[54px] shrink-0 items-center justify-center overflow-hidden rounded-[15px] bg-white p-1.5 shadow-md ring-1 ring-slate-200/70">
                      <img :src="activeEcosystem.logo" :alt="activeEcosystem.name" class="h-full w-full rounded-[10px] object-contain" />
                    </div>
                    <div class="min-w-0">
                      <h3 class="truncate text-[21px] font-black leading-[1.25] text-[#07111f] dark:text-white">
                        {{ activeEcosystem.name }}
                      </h3>
                      <p class="mt-0.5 truncate font-mono text-[12.5px] text-[#506176] dark:text-slate-400">
                        {{ activeEcosystem.repo }}
                      </p>
                    </div>
                  </div>

                  <div class="mt-3.5 flex flex-wrap items-center gap-2">
                    <span class="rounded-full bg-[#e0e8ff] px-2.5 py-1 text-[11.5px] font-extrabold text-[#2563eb] dark:bg-indigo-950 dark:text-indigo-300">
                      {{ activeEcosystem.category }}
                    </span>
                    <span class="rounded-full border border-slate-200/80 bg-white/90 px-2.5 py-1 text-[11.5px] font-semibold text-[#506176] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
                      {{ activeEcosystem.license }}
                    </span>
                    <span
                      v-if="activeEcosystem.extraBadge"
                      class="rounded-full bg-emerald-100 px-2.5 py-1 text-[11.5px] font-extrabold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
                    >
                      {{ activeEcosystem.extraBadge }}
                    </span>
                  </div>

                  <p class="mt-3.5 text-[14px] font-medium leading-[1.7] text-[#334155] dark:text-slate-300">
                    {{ activeEcosystem.summary }}
                  </p>
                </div>

                <div class="flex flex-wrap items-center gap-2.5 pt-1">
                  <span class="inline-flex items-center gap-1 rounded-full bg-[#fff7e6] px-3 py-1 text-[12.5px] font-extrabold text-[#b45309] dark:bg-amber-950/60 dark:text-amber-300">
                    ★ {{ activeEcosystem.stars }} star
                  </span>
                  <span class="inline-flex items-center gap-1 rounded-full bg-[#eef2ff] px-3 py-1 text-[12.5px] font-bold text-[#3b5bdb] dark:bg-indigo-950/60 dark:text-indigo-300">
                    ⑂ {{ activeEcosystem.forks }} fork
                  </span>
                  <a
                    :href="activeEcosystem.url"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex items-center gap-1.5 text-[12.5px] font-bold text-[#2563eb] hover:underline dark:text-indigo-400"
                  >
                    <svg class="h-[15px] w-[15px]" fill="currentColor" viewBox="0 0 16 16">
                      <path
                        d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"
                      />
                    </svg>
                    <span>在 GitHub 查看</span>
                  </a>
                </div>
              </div>

              <!-- Right Voice Quote & 3 Bullet Points -->
              <div class="flex flex-col justify-between space-y-4 lg:col-span-7">
                <div class="rounded-[18px] border border-[#e0e7ff] bg-[#f1f5ff]/90 p-5 dark:border-slate-800 dark:bg-slate-950/70">
                  <div class="flex flex-wrap items-center gap-4">
                    <div
                      v-for="voice in activeEcosystem.voices"
                      :key="voice.name"
                      class="flex items-center gap-3"
                    >
                      <span
                        class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white shadow-sm"
                        :class="{
                          'bg-rose-500': voice.tone === 'rose',
                          'bg-teal-500': voice.tone === 'teal',
                          'bg-[#4f46e5]': voice.tone === 'brand',
                          'bg-violet-500': voice.tone === 'violet',
                          'bg-amber-500': voice.tone === 'amber'
                        }"
                      >
                        <Icon :name="voice.icon === 'company' ? 'server' : 'users'" size="sm" />
                      </span>
                      <div>
                        <div class="text-[13.5px] font-extrabold text-[#07111f] dark:text-white">{{ voice.name }}</div>
                        <div class="text-[11.5px] font-medium text-[#64748b] dark:text-slate-400">{{ voice.role }}</div>
                      </div>
                    </div>
                  </div>
                  <p class="mt-3.5 text-[14px] font-medium leading-[1.72] text-[#152238] dark:text-slate-200">
                    {{ activeEcosystem.quote }}
                  </p>
                </div>

                <ul class="space-y-2 pl-1">
                  <li
                    v-for="item in activeEcosystem.highlights"
                    :key="item"
                    class="flex items-start gap-2.5 text-[13.5px] font-medium leading-[1.6] text-[#334155] dark:text-slate-300"
                  >
                    <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563eb]"></span>
                    <span>{{ item }}</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <!-- 4-Row Dual-Direction Ecosystem Marquee Wall with REAL Project Logos -->
          <div class="mt-9 space-y-2.5 overflow-hidden">
            <div class="mb-2 text-left text-[13px] font-extrabold text-[#07111f] dark:text-white">合作生态墙</div>
            <div
              v-for="(row, rIdx) in MARQUEE_ROWS"
              :key="rIdx"
              class="home-marquee-track"
              :class="rIdx % 2 === 0 ? 'home-marquee-ltr' : 'home-marquee-rtl'"
            >
              <div class="home-marquee-group">
                <a
                  v-for="(chip, cIdx) in [...row, ...row]"
                  :key="`${rIdx}-${cIdx}-${chip.name}`"
                  :href="chip.url"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex shrink-0 items-center gap-2 rounded-[13px] border border-[#e6ecf8] bg-white px-3 py-2 text-[12.5px] shadow-sm transition-colors hover:border-[#2563eb]/40 dark:border-slate-800 dark:bg-slate-900"
                >
                  <span class="flex h-[26px] w-[26px] shrink-0 items-center justify-center overflow-hidden rounded-[8px] bg-white p-[2px] ring-1 ring-slate-200/70">
                    <img :src="chip.logo" :alt="chip.name" class="h-full w-full rounded-[5px] object-contain" loading="lazy" />
                  </span>
                  <span class="max-w-[168px] truncate font-extrabold text-[#08111f] dark:text-white">{{ chip.name }}</span>
                  <span
                    class="rounded-full px-2 py-0.5 text-[11px] font-extrabold"
                    :class="
                      chip.stars === '官网'
                        ? 'bg-[#eef2ff] text-[#2563eb] dark:bg-indigo-950 dark:text-indigo-300'
                        : 'bg-[#fff7e8] text-[#b45309] dark:bg-amber-950/60 dark:text-amber-300'
                    "
                  >
                    {{ chip.stars }}
                  </span>
                </a>
              </div>
            </div>
          </div>

          <!-- Featured Minimind Preview Banner + Partner Recruitment Bar -->
          <div class="mt-5 space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#e2e8f6] bg-[#f8faff] px-5 py-3.5 dark:border-slate-800 dark:bg-slate-900/70">
              <div class="flex items-center gap-3">
                <span class="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-[9px] bg-white p-0.5 ring-1 ring-slate-200/80">
                  <img src="/endorse/awesome-llm-resources.png" alt="minimind" class="h-full w-full rounded-[6px] object-contain" />
                </span>
                <div class="flex flex-wrap items-center gap-2">
                  <span class="text-[13.5px] font-extrabold text-[#07111f] dark:text-white">minimind</span>
                  <span class="rounded-full bg-[#eef2ff] px-2 py-0.5 text-[11px] font-bold text-[#2563eb] dark:bg-indigo-950/80 dark:text-indigo-300">开源资料文档</span>
                  <span class="rounded-full bg-[#fff7e8] px-2 py-0.5 text-[11px] font-extrabold text-[#b45309]">★ 76.4k</span>
                  <span class="text-[13px] text-[#506176] dark:text-slate-400">
                    MiniMind 是一个完全从零开始构建极小大语言模型的开源教学与全流程实践项目。
                  </span>
                </div>
              </div>
            </div>

            <div class="flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#e2e8f0] bg-white px-6 py-4 shadow-sm sm:flex-row sm:items-center dark:border-slate-800 dark:bg-slate-900">
              <div class="flex items-center gap-3.5">
                <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#eef2ff] text-[#2563eb] dark:bg-indigo-950 dark:text-indigo-300">
                  <svg viewBox="0 0 24 24" class="h-[18px] w-[18px]" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="m11 17 2 2a1 1 0 1 0 3-3" />
                    <path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4" />
                    <path d="m21 3 1 11h-2" />
                    <path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3" />
                    <path d="M3 4h8" />
                  </svg>
                </div>
                <div>
                  <div class="text-[14.5px] font-extrabold text-[#07111f] dark:text-white">你的项目或内容也想加入合作生态？</div>
                  <div class="mt-0.5 text-[12.5px] text-[#506176] dark:text-slate-400">
                    面向 AI 开源项目、开发者工具与内容创作者，提供赞助费与长期收益分成
                  </div>
                </div>
              </div>
              <router-link
                :to="isAuthenticated ? dashboardPath : '/register'"
                class="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#eef2ff] px-4 py-2 text-[13px] font-bold text-[#2563eb] transition-colors hover:bg-[#2563eb] hover:text-white dark:bg-indigo-950 dark:text-indigo-300 dark:hover:bg-indigo-600 dark:hover:text-white"
              >
                <span>申请推广合作</span>
                <Icon name="arrowRight" size="xs" />
              </router-link>
            </div>
          </div>
        </div>
      </section>

      <!-- ==================== SECTION 3: INDUSTRY SOLUTIONS (1:1 Screenshot Match) ==================== -->
      <section id="solutions" class="bg-[#f6f8ff] py-[62px] dark:bg-[#070d1d]">
        <div class="home-container">
          <div class="mx-auto max-w-4xl text-center">
            <h2 class="text-[clamp(30px,3.2vw,42px)] font-black leading-[1.16] text-[#07111f] dark:text-white">
              <span class="text-[#2563eb] dark:text-indigo-400">行业方案：</span>把前沿模型，<span class="text-[#2563eb] dark:text-indigo-400">落进真实生产工作流</span>
            </h2>
            <p class="mt-4 text-[16px] font-medium leading-[1.68] text-[#506176] dark:text-slate-400">
              从代码工程、学术研究到视觉创作与自动化智能体，一套底座承接不同团队的核心业务。
            </p>
          </div>

          <!-- 2x5 Industry Tab Bar (Two-line Label + Subtitle + 28x28 Icon Box) -->
          <div class="mt-9 rounded-[22px] border border-[#e3eaf8] bg-white p-1.5 shadow-[0_14px_34px_-24px_rgba(37,99,235,0.35)] dark:border-slate-800 dark:bg-slate-900/70">
            <div class="grid grid-cols-2 gap-1.5 sm:grid-cols-5">
              <button
                v-for="sol in INDUSTRY_SOLUTIONS"
                :key="sol.id"
                type="button"
                class="flex items-center gap-2.5 rounded-[16px] px-3 py-2.5 text-left transition-all"
                :class="
                  activeIndustryId === sol.id
                    ? 'bg-gradient-to-r from-[#1e1b5c] via-[#2b3ba8] to-[#3b5bdb] text-white shadow-md shadow-indigo-600/25'
                    : 'text-[#08111f] hover:bg-[#f6f8ff] dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
                "
                @click="selectIndustry(sol.id)"
              >
                <span
                  class="flex h-7 w-7 shrink-0 items-center justify-center rounded-[9px]"
                  :class="activeIndustryId === sol.id ? 'bg-white/15 text-white' : 'bg-[#eef2ff] text-[#3b5bdb] dark:bg-slate-800 dark:text-indigo-300'"
                >
                  <Icon :name="(sol.iconName as any)" size="sm" />
                </span>
                <span class="min-w-0">
                  <span class="block truncate text-[13px] font-extrabold leading-[1.25]">{{ sol.label }}</span>
                  <span
                    class="mt-0.5 block truncate text-[11px] font-semibold leading-[1.25]"
                    :class="activeIndustryId === sol.id ? 'text-[#e0e7ff]/90' : 'text-[#64748b] dark:text-slate-400'"
                  >
                    {{ sol.subtitle }}
                  </span>
                </span>
              </button>
            </div>
          </div>

          <!-- Deep Dark Cosmic Feature Card (Compact ~335px Height) -->
          <div class="mt-5 overflow-hidden rounded-[28px] border border-indigo-900/40 bg-gradient-to-br from-[#061129] via-[#101842] to-[#23194e] p-7 text-white shadow-[0_32px_70px_-32px_rgba(15,23,42,0.75)]">
            <div class="grid grid-cols-1 items-center gap-7 lg:grid-cols-12">
              <!-- Left Copy -->
              <div class="space-y-4 lg:col-span-5">
                <h3 class="text-[clamp(24px,2.3vw,30px)] font-black leading-[1.2] tracking-[-0.02em] text-white">
                  {{ activeIndustry.title }}
                </h3>

                <p class="text-[14.5px] leading-[1.68] text-[#cbd5e1]">
                  {{ activeIndustry.description }}
                </p>

                <!-- 2 Stacked Model Pills -->
                <div class="flex flex-col items-start gap-2.5">
                  <div
                    v-for="m in activeIndustry.models"
                    :key="m.name"
                    class="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.06] py-1.5 pl-2 pr-3 text-xs backdrop-blur-sm"
                  >
                    <span class="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-white p-0.5">
                      <ModelIcon :model="m.iconModel" size="15px" />
                    </span>
                    <span class="font-mono text-[12px] font-bold text-white">{{ m.name }}</span>
                    <span class="rounded-full bg-[#4f46e5]/30 px-2.5 py-0.5 text-[11px] font-bold text-[#c7d2fe]">
                      {{ m.tag }}
                    </span>
                  </div>
                </div>

                <!-- Dual Rounded-Rect Action Buttons -->
                <div class="flex flex-wrap items-center gap-3 pt-1">
                  <router-link
                    :to="isAuthenticated ? '/keys' : '/register'"
                    class="inline-flex min-h-[46px] items-center justify-center rounded-[14px] bg-gradient-to-r from-[#4f46e5] via-[#3b82f6] to-[#06b6d4] px-6 text-[14px] font-bold text-white shadow-lg shadow-blue-500/25 transition-all hover:opacity-95"
                  >
                    <span>{{ activeIndustry.ctaLabel }}</span>
                  </router-link>

                  <router-link
                    :to="`/use-cases/${activeIndustrySlug}`"
                    class="inline-flex min-h-[46px] items-center justify-center rounded-[14px] border border-white/15 bg-white/[0.06] px-5 text-[14px] font-bold text-white backdrop-blur-md transition-colors hover:bg-white/15"
                  >
                    查看完整方案
                  </router-link>
                </div>
              </div>

              <!-- Right Minimalist Dark Terminal Panel -->
              <div class="lg:col-span-7">
                <div class="rounded-[20px] border border-white/10 bg-[#080f24]/85 p-4 shadow-2xl">
                  <!-- White Active Pill Sub-Tabs -->
                  <div class="mb-3 flex flex-wrap items-center gap-2">
                    <button
                      v-for="sub in activeIndustry.subConfigs"
                      :key="sub.id"
                      type="button"
                      class="rounded-full px-3.5 py-1 text-[12px] font-bold transition-all"
                      :class="
                        activeSubConfig.id === sub.id
                          ? 'bg-white text-[#0b1020] shadow-sm'
                          : 'bg-white/[0.08] text-slate-300 hover:bg-white/15 hover:text-white'
                      "
                      @click="activeSubConfigId = sub.id"
                    >
                      {{ sub.label }}
                    </button>
                  </div>

                  <!-- Code + Output -->
                  <div class="space-y-3 font-mono text-[12px] leading-[1.6]">
                    <div class="space-y-0.5 text-slate-200">
                      <div v-for="(line, lIdx) in resolvedEnvLines" :key="lIdx" class="break-all">
                        {{ line }}
                      </div>
                    </div>

                    <div class="space-y-0.5 text-[12px]">
                      <div
                        v-for="(out, oIdx) in activeSubConfig.outputLines"
                        :key="oIdx"
                        :class="oIdx === 0 ? 'text-slate-300' : 'text-emerald-400'"
                      >
                        {{ out }}
                      </div>
                    </div>

                    <!-- Emerald Cache/Reliability Progress Bar -->
                    <div class="rounded-xl border border-white/10 bg-white/[0.04] p-3.5">
                      <div class="mb-2 flex items-center justify-between text-[12px]">
                        <span class="font-sans font-semibold text-emerald-300">{{ activeSubConfig.metricLabel }}</span>
                        <span class="font-bold text-white">{{ activeSubConfig.metricValue }}</span>
                      </div>
                      <div class="h-1.5 overflow-hidden rounded-full bg-white/10">
                        <div
                          class="h-full rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 transition-all duration-500"
                          :style="{ width: `${activeSubConfig.metricPercent}%` }"
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="mt-5 text-center">
            <router-link
              to="/use-cases"
              class="inline-flex items-center gap-1 text-[13.5px] font-bold text-[#2563eb] hover:underline dark:text-indigo-400"
            >
              <span>查看全部行业方案</span>
            </router-link>
          </div>
        </div>
      </section>

      <!-- ==================== SECTION 4: CORE MECHANISMS (All 4 Tabs 1:1) ==================== -->
      <section id="mechanisms" class="bg-white py-[62px] dark:bg-[#090f20]">
        <div class="home-container">
          <div class="mx-auto text-center">
            <h2 class="text-[clamp(26px,2.5vw,36px)] font-black leading-[1.2] text-[#07111f] lg:whitespace-nowrap dark:text-white">
              核心机制：接入、路由、价格与验真，<span class="text-[#2563eb] dark:text-indigo-400">一个入口讲清全部规则</span>
            </h2>
          </div>

          <!-- 4-Column Segmented Tab Switcher (34x34 Icon Box + 14.5px Bold Title) -->
          <div class="mt-9 grid grid-cols-2 gap-2 rounded-[22px] border border-[#e3eaf8] bg-[#f6f8ff] p-1.5 lg:grid-cols-4 dark:border-slate-800 dark:bg-slate-900/60">
            <button
              v-for="tab in mechanismTabs"
              :key="tab.id"
              type="button"
              class="flex items-center gap-3 rounded-[16px] px-4 py-3 text-left transition-[background-color,box-shadow] duration-200"
              :class="
                activeMechanism === tab.id
                  ? 'bg-gradient-to-r from-[#2563eb] to-[#4f46e5] text-white shadow-md shadow-indigo-500/25'
                  : 'text-[#08111f] hover:bg-white dark:text-slate-200 dark:hover:bg-slate-800'
              "
              @click="activeMechanism = tab.id"
            >
              <span
                class="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[11px] transition-colors"
                :class="
                  activeMechanism === tab.id
                    ? 'bg-white/20 text-white'
                    : 'bg-white text-[#2563eb] shadow-[0_6px_16px_-10px_rgba(37,99,235,0.35)] dark:bg-slate-800 dark:text-indigo-300'
                "
              >
                <Icon :name="(tab.icon as any)" size="sm" />
              </span>
              <div class="min-w-0">
                <div class="text-[14.5px] font-extrabold leading-[1.25]">
                  {{ tab.title }}
                </div>
                <div
                  class="mt-0.5 text-[12px] font-semibold leading-[1.25]"
                  :class="activeMechanism === tab.id ? 'text-indigo-100' : 'text-[#506176] dark:text-slate-400'"
                >
                  {{ tab.subtitle }}
                </div>
              </div>
            </button>
          </div>

          <!-- Tab Content Panels -->
          <div class="mt-6 rounded-[28px] border border-[#e4ebf8] bg-[#f8faff]/70 p-7 dark:border-slate-800 dark:bg-slate-900/50">
            <!-- Tab 1: Usage (Asymmetric 1fr : 1.25fr Grid) -->
            <div v-if="activeMechanism === 'usage'" class="grid grid-cols-1 gap-[18px] lg:grid-cols-12">
              <div class="flex flex-col justify-between rounded-[24px] border border-[#7c8fb5]/20 bg-white p-7 shadow-[22px_28px_70px_-42px_rgba(37,99,235,0.35)] lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
                <div>
                  <div class="home-card-icon mb-5 flex h-[52px] w-[52px] items-center justify-center rounded-[16px] text-white">
                    <Icon name="key" size="md" />
                  </div>
                  <h3 class="text-[24px] font-bold text-[#07111f] dark:text-white">API 接入</h3>
                  <p class="mt-2.5 text-[15px] font-medium leading-[1.65] text-[#506176] dark:text-slate-400">
                    一个 API Key 调用全部模型，编程与对话工具改个接口地址就能用。
                  </p>
                  <div class="mt-5 flex flex-wrap gap-1.5">
                    <span class="inline-flex items-center gap-1 rounded-full bg-[#eef2ff] px-2.5 py-1 text-[12px] font-bold text-[#1e3a8a] dark:bg-indigo-950 dark:text-indigo-300">
                      <ModelIcon model="gpt-4" size="13px" />
                      <span>OpenAI 接口格式</span>
                    </span>
                    <span class="inline-flex items-center gap-1 rounded-full bg-[#eef2ff] px-2.5 py-1 text-[12px] font-bold text-[#1e3a8a] dark:bg-indigo-950 dark:text-indigo-300">
                      <ModelIcon model="claude-3" size="13px" />
                      <span>Claude 接口格式</span>
                    </span>
                    <span class="inline-flex items-center gap-1 rounded-full bg-[#eef2ff] px-2.5 py-1 text-[12px] font-bold text-[#1e3a8a] dark:bg-indigo-950 dark:text-indigo-300">
                      <ModelIcon model="gemini-2.5" size="13px" />
                      <span>Gemini 接口格式</span>
                    </span>
                  </div>
                </div>
                <div class="mt-auto pt-6">
                  <router-link
                    :to="isAuthenticated ? '/keys' : '/register'"
                    class="inline-flex items-center gap-1.5 text-[15px] font-bold text-[#2563eb] hover:underline dark:text-indigo-400"
                  >
                    <span>创建 API Key</span>
                    <Icon name="arrowRight" size="sm" />
                  </router-link>
                </div>
              </div>

              <div class="flex flex-col gap-3.5 lg:col-span-7">
                <div class="flex flex-1 items-center justify-between gap-4 rounded-[20px] border border-[#7c8fb5]/20 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                  <div class="flex items-center gap-4">
                    <div class="home-card-icon flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-[14px] text-white">
                      <Icon name="sparkles" size="md" />
                    </div>
                    <div>
                      <h4 class="text-[18px] font-bold leading-[1.3] text-[#07111f] dark:text-white">AI 对话</h4>
                      <p class="mt-1 text-[13.5px] font-medium leading-[1.65] text-[#506176] dark:text-slate-400">
                        不写代码也能用：在网页里直接和各家模型对话，同一段对话里随时换模型。
                      </p>
                    </div>
                  </div>
                  <router-link :to="isAuthenticated ? dashboardPath : '/login'" class="inline-flex shrink-0 items-center gap-1 text-[14px] font-bold text-[#2563eb] hover:underline dark:text-indigo-400">
                    <span>开始对话</span>
                    <Icon name="arrowRight" size="xs" />
                  </router-link>
                </div>

                <div class="flex flex-1 items-center justify-between gap-4 rounded-[20px] border border-[#7c8fb5]/20 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                  <div class="flex items-center gap-4">
                    <div class="home-card-icon flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-[14px] text-white">
                      <Icon name="cube" size="md" />
                    </div>
                    <div>
                      <h4 class="text-[18px] font-bold leading-[1.3] text-[#07111f] dark:text-white">AI 创作</h4>
                      <p class="mt-1 text-[13.5px] font-medium leading-[1.65] text-[#506176] dark:text-slate-400">
                        说一句话就能出图、出视频；生成前先看价格，生成失败不扣费。
                      </p>
                    </div>
                  </div>
                  <router-link to="/create" class="inline-flex shrink-0 items-center gap-1 text-[14px] font-bold text-[#2563eb] hover:underline dark:text-indigo-400">
                    <span>去创作</span>
                    <Icon name="arrowRight" size="xs" />
                  </router-link>
                </div>

                <div class="flex flex-1 items-center justify-between gap-4 rounded-[20px] border border-[#7c8fb5]/20 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                  <div class="flex items-center gap-4">
                    <div class="home-card-icon flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-[14px] text-white">
                      <Icon name="chart" size="md" />
                    </div>
                    <div>
                      <h4 class="text-[18px] font-bold leading-[1.3] text-[#07111f] dark:text-white">手机 App</h4>
                      <p class="mt-1 text-[13.5px] font-medium leading-[1.65] text-[#506176] dark:text-slate-400">
                        安卓下载安装，iPhone 添加到桌面；账户和余额与网页通用。
                      </p>
                    </div>
                  </div>
                  <router-link :to="isAuthenticated ? '/usage' : '/login'" class="inline-flex shrink-0 items-center gap-1 text-[14px] font-bold text-[#2563eb] hover:underline dark:text-indigo-400">
                    <span>下载 APP</span>
                    <Icon name="arrowRight" size="xs" />
                  </router-link>
                </div>
              </div>
            </div>

            <!-- Tab 2: Smart Routing -->
            <div v-else-if="activeMechanism === 'routing'" class="space-y-5">
              <p class="text-[15px] font-medium leading-[1.65] text-[#506176] dark:text-slate-400">
                创建 API Key 时选好预设，每次请求由系统按它挑选线路；当前线路不可用时自动换下一条，您的代码和配置都不用改。
              </p>
              <div class="grid grid-cols-1 gap-4 md:grid-cols-3">
                <div class="rounded-[20px] border-2 border-[#2563eb] bg-white p-5 shadow-sm dark:border-indigo-500 dark:bg-slate-900">
                  <div class="flex items-center justify-between">
                    <span class="text-[17px] font-extrabold text-[#07111f] dark:text-white">均衡稳定</span>
                    <span class="rounded-full bg-[#2563eb] px-2.5 py-0.5 text-[11px] font-bold text-white">推荐</span>
                  </div>
                  <p class="mt-2.5 text-[13.5px] leading-[1.68] text-[#506176] dark:text-slate-300">
                    文字模型优先厂商订阅，兼顾稳定与价格，官方渠道兜底。个别模型里，同一类的渠道会按价格调换先后，以模型广场为准。
                  </p>
                </div>
                <div class="rounded-[20px] border border-[#e2e8f6] bg-white p-5 dark:border-slate-700 dark:bg-slate-900">
                  <span class="text-[17px] font-extrabold text-[#07111f] dark:text-white">质量优先</span>
                  <p class="mt-2.5 text-[13.5px] leading-[1.68] text-[#506176] dark:text-slate-400">
                    文字模型优先官方 API 与云渠道，再选厂商订阅。个别模型里，同一类的渠道会按价格调换先后，以模型广场为准。
                  </p>
                </div>
                <div class="rounded-[20px] border border-[#e2e8f6] bg-white p-5 dark:border-slate-700 dark:bg-slate-900">
                  <span class="text-[17px] font-extrabold text-[#07111f] dark:text-white">成本优先</span>
                  <p class="mt-2.5 text-[13.5px] leading-[1.68] text-[#506176] dark:text-slate-400">
                    每个模型单独排顺序：哪个渠道调用这个模型更便宜，就先用哪个。每个模型的具体顺序可以在模型广场查看。
                  </p>
                </div>
              </div>

              <!-- Exact Failover Flow Bar -->
              <div class="rounded-2xl border border-[#e2e8f6] bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
                <div class="flex flex-col items-center justify-between gap-3 text-[13px] font-bold md:flex-row">
                  <div class="rounded-xl border border-slate-200 bg-[#f8faff] px-4 py-2.5 text-[#07111f] dark:border-slate-700 dark:bg-slate-800 dark:text-white">
                    您的请求
                  </div>
                  <Icon name="arrowRight" size="sm" class="text-slate-400" />
                  <div class="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-rose-600 dark:border-rose-900/50 dark:bg-rose-950/40 dark:text-rose-300">
                    <svg viewBox="0 0 24 24" class="h-[15px] w-[15px]" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="m15 9-6 6M9 9l6 6"/></svg>
                    <span>线路 1 暂不可用</span>
                  </div>
                  <Icon name="arrowRight" size="sm" class="text-slate-400" />
                  <div class="inline-flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-emerald-700 dark:border-emerald-900/50 dark:bg-emerald-950/40 dark:text-emerald-300">
                    <svg viewBox="0 0 24 24" class="h-[15px] w-[15px]" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>
                    <span>自动换到线路 2</span>
                  </div>
                  <Icon name="arrowRight" size="sm" class="text-slate-400" />
                  <div class="rounded-xl border border-indigo-200 bg-[#eef2ff] px-4 py-2.5 text-[#2563eb] dark:border-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300">
                    正常返回结果
                  </div>
                </div>
              </div>
              <p class="text-[13px] font-medium text-[#506176] dark:text-slate-400">
                也可以改成自定义：逐个品牌指定可用的渠道与供应并排序。
              </p>
            </div>

            <!-- Tab 3: Transparent Pricing -->
            <div v-else-if="activeMechanism === 'pricing'" class="space-y-6">
              <p class="text-[15px] font-medium leading-[1.65] text-[#506176] dark:text-slate-400">
                售价依据实际采购成本自动核定，并以官方原价为上限。成本下降时售价同步下调；成本高于官方价的线路不予上架。
              </p>
              <div class="space-y-3 rounded-2xl border border-[#e2e8f6] bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
                <div class="text-[14.5px] font-extrabold text-[#07111f] dark:text-white">
                  同样的用量，官方收 ¥100，在本站付多少：
                </div>
                <div class="space-y-3 text-[13px]">
                  <div>
                    <div class="mb-1 flex justify-between font-semibold text-[#506176] dark:text-slate-400">
                      <span>官方原价</span>
                      <span class="font-extrabold text-[#07111f] dark:text-white">¥100</span>
                    </div>
                    <div class="h-3 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                      <div class="h-full w-full rounded-full bg-slate-400"></div>
                    </div>
                  </div>
                  <div>
                    <div class="mb-1 flex justify-between font-semibold text-[#2563eb] dark:text-indigo-300">
                      <span>本站最多 <span class="text-xs font-normal text-[#64748b]">（不会比官方贵）</span></span>
                      <span class="font-extrabold">¥100</span>
                    </div>
                    <div class="h-3 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                      <div class="h-full w-full rounded-full bg-gradient-to-r from-[#2563eb] to-[#4f46e5]"></div>
                    </div>
                  </div>
                  <div>
                    <div class="mb-1 flex justify-between font-semibold text-emerald-600 dark:text-emerald-400">
                      <span>本站最低 <span class="text-xs font-normal text-[#64748b]">（官方 0.1 折）</span></span>
                      <span class="font-extrabold">¥1</span>
                    </div>
                    <div class="h-3 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                      <div class="h-full w-[3%] min-w-[14px] rounded-full bg-emerald-500"></div>
                    </div>
                  </div>
                </div>
              </div>

              <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div class="rounded-[20px] border border-[#e2e8f6] bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
                  <div class="home-card-icon mb-3 flex h-10 w-10 items-center justify-center rounded-xl text-white">
                    <Icon name="shield" size="sm" />
                  </div>
                  <div class="text-[16px] font-bold text-[#07111f] dark:text-white">官方价封顶</div>
                  <p class="mt-1.5 text-[13px] leading-[1.65] text-[#506176] dark:text-slate-400">
                    每一项都和官方价逐项比对，比官方还贵的线路宁可不卖。
                  </p>
                </div>
                <div class="rounded-[20px] border border-[#e2e8f6] bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
                  <div class="home-card-icon mb-3 flex h-10 w-10 items-center justify-center rounded-xl text-white">
                    <Icon name="chart" size="sm" />
                  </div>
                  <div class="text-[16px] font-bold text-[#07111f] dark:text-white">四项分开计价</div>
                  <p class="mt-1.5 text-[13px] leading-[1.65] text-[#506176] dark:text-slate-400">
                    输入、输出、缓存读取、缓存写入各自独立标价，缓存读取不会贵过普通输入。
                  </p>
                </div>
                <div class="rounded-[20px] border border-[#e2e8f6] bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
                  <div class="home-card-icon mb-3 flex h-10 w-10 items-center justify-center rounded-xl text-white">
                    <Icon name="sparkles" size="sm" />
                  </div>
                  <div class="text-[16px] font-bold text-[#07111f] dark:text-white">省了多少看得见</div>
                  <p class="mt-1.5 text-[13px] leading-[1.65] text-[#506176] dark:text-slate-400">
                    每笔调用都按官方价再算一遍，控制台里直接显示本月比官方省了多少。
                  </p>
                </div>
                <div class="rounded-[20px] border border-[#e2e8f6] bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
                  <div class="home-card-icon mb-3 flex h-10 w-10 items-center justify-center rounded-xl text-white">
                    <Icon name="cube" size="sm" />
                  </div>
                  <div class="text-[16px] font-bold text-[#07111f] dark:text-white">图片视频按结果收费</div>
                  <p class="mt-1.5 text-[13px] leading-[1.65] text-[#506176] dark:text-slate-400">
                    按实际生成结果结算，失败或没有结果，预扣费用全额退回。
                  </p>
                </div>
              </div>

              <div class="flex flex-wrap items-center justify-between gap-4 border-t border-[#e2e8f6] pt-4 dark:border-slate-800">
                <span class="text-[13.5px] font-medium text-[#506176] dark:text-slate-400">
                  统一余额：一次充值可用于所有可用模型，不做套餐捆绑和有效期限制。
                </span>
                <a
                  href="#models"
                  class="inline-flex min-h-[42px] items-center justify-center rounded-[13px] bg-gradient-to-r from-[#2563eb] to-[#4f46e5] px-5 text-[13.5px] font-bold text-white shadow-md shadow-indigo-500/20 hover:opacity-95"
                >
                  查看模型覆盖与实时价格
                </a>
              </div>
            </div>

            <!-- Tab 4: Daily Health Verification -->
            <div v-else class="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div class="space-y-5 rounded-[22px] border border-[#e2e8f6] bg-white p-6 lg:col-span-6 dark:border-slate-800 dark:bg-slate-900">
                <div class="flex items-center justify-between">
                  <span class="text-[17px] font-extrabold text-[#07111f] dark:text-white">线路体检</span>
                  <span class="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-[12px] font-bold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                    <Icon name="refresh" size="xs" />
                    <span>每天自动运行</span>
                  </span>
                </div>
                <ol class="space-y-4 border-l-2 border-[#dce6fb] pl-4 text-[13.5px] dark:border-indigo-900">
                  <li>
                    <div class="font-extrabold text-[#07111f] dark:text-white">1. 上架前验真</div>
                    <p class="mt-0.5 text-[#506176] dark:text-slate-400">核对型号身份、能力结果和协议表现，不把“能回答”当作“真模型”。</p>
                  </li>
                  <li>
                    <div class="font-extrabold text-[#07111f] dark:text-white">2. 每天真实复测</div>
                    <p class="mt-0.5 text-[#506176] dark:text-slate-400">每条在售文字线路每天自动真实调用一次，备用线和冷门型号也不例外。</p>
                  </li>
                  <li>
                    <div class="font-extrabold text-[#07111f] dark:text-white">3. 异常自动处理</div>
                    <p class="mt-0.5 text-[#506176] dark:text-slate-400">不过关的线路自动停售，恢复正常后再自动上架，不等人工排查。</p>
                  </li>
                </ol>
                <div class="grid grid-cols-2 gap-3 pt-1">
                  <div class="rounded-xl border border-[#e2e8f6] bg-[#f8faff] p-3.5 text-center dark:border-slate-800 dark:bg-slate-800/60">
                    <div class="text-[24px] font-black text-[#2563eb] dark:text-indigo-400">211</div>
                    <div class="text-[12px] font-semibold text-[#506176] dark:text-slate-400">在售型号</div>
                  </div>
                  <div class="rounded-xl border border-[#e2e8f6] bg-[#f8faff] p-3.5 text-center dark:border-slate-800 dark:bg-slate-800/60">
                    <div class="text-[24px] font-black text-[#0891b2] dark:text-cyan-400">22</div>
                    <div class="text-[12px] font-semibold text-[#506176] dark:text-slate-400">覆盖品牌</div>
                  </div>
                </div>
              </div>

              <div class="flex flex-col justify-between space-y-4 lg:col-span-6">
                <p class="text-[15px] font-medium leading-[1.68] text-[#07111f] dark:text-slate-200">
                  上架前逐项核对，上架后每天复测；{{ siteName }} 围绕多源线路冗余、模型验真、价格、缓存和运行观察持续治理。
                </p>
                <div class="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <div
                    v-for="check in verificationChecks"
                    :key="check"
                    class="flex items-center gap-2.5 rounded-xl border border-[#e2e8f6] bg-white px-4 py-3 text-[13.5px] font-bold text-[#07111f] dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
                  >
                    <svg viewBox="0 0 24 24" class="h-[18px] w-[18px] shrink-0 text-[#16a34a]" fill="none" stroke="currentColor" stroke-width="2">
                      <circle cx="12" cy="12" r="10" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                    <span>{{ check }}</span>
                  </div>
                </div>
                <p class="rounded-2xl border border-[#dce6fb] bg-[#f6f8ff] p-4 text-[13px] leading-[1.68] text-[#506176] dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
                  在多源线路冗余覆盖的场景里，平台通过多路调度与持续监测治理供给；这不等于承诺任何线路永不异常，但会让异常变成可发现、可解释、可处理、可补位的问题。
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- ==================== SECTION 5: MODEL COVERAGE (126x126 STAGGERED DIAMOND GRID) ==================== -->
      <section id="models" class="bg-[#f6f8ff] py-[62px] dark:bg-[#070d1d]">
        <div class="home-container">
          <div class="mx-auto max-w-4xl text-center">
            <h2 class="text-[clamp(30px,2.6vw,38px)] font-black leading-[1.16] text-[#07111f] dark:text-white">
              模型覆盖：主流模型集中到一个入口
            </h2>
            <p class="mt-4 text-[16px] font-medium leading-[1.68] text-[#506176] dark:text-slate-400">
              覆盖 ChatGPT、Claude、Gemini、Grok、DeepSeek 等主流模型；鼠标悬停任意厂商图标，实时气泡查看当前已上线模型与 Credits 价格。
            </p>
          </div>

          <!-- Desktop Staggered 2-Row Diamond Grid (7 + 6 = 13, 126x126px, 36px logos) with Live Hover Bubbles -->
          <div class="mx-auto mt-14 hidden max-w-[1180px] flex-col items-center py-4 lg:flex">
            <!-- Row 1: 7 Diamonds -->
            <div class="flex items-center justify-center gap-[34px]">
              <div
                v-for="item in DIAMOND_MODELS_ROW_1"
                :key="item.name"
                class="relative"
                :class="activeVendorBubble === item.name ? 'z-40' : 'z-10'"
                @mouseenter="openVendorBubble(item.name)"
                @mouseleave="scheduleCloseVendorBubble"
              >
                <div class="home-diamond-card group cursor-pointer">
                  <div class="home-diamond-inner">
                    <div class="relative flex h-[38px] w-[38px] items-center justify-center rounded-[6px] bg-white p-0.5 dark:bg-slate-800">
                      <ModelIcon v-if="item.iconModel" :model="item.iconModel" size="34px" />
                      <span
                        v-if="getVendorLiveModels(item.name).length > 0"
                        class="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full border-2 border-white bg-emerald-500 shadow-sm dark:border-slate-900"
                      />
                    </div>
                    <div class="mt-2.5 text-[13px] font-extrabold leading-none text-[#050b18] dark:text-white">{{ item.name }}</div>
                    <div
                      v-if="getVendorLiveModels(item.name).length > 0"
                      class="mt-1 rounded-full bg-emerald-50 px-1.5 py-0.5 text-[10px] font-bold leading-none text-emerald-600 dark:bg-emerald-950/70 dark:text-emerald-300"
                    >
                      {{ getVendorLiveModels(item.name).length }} 款在线
                    </div>
                  </div>
                </div>

                <!-- Floating Live Models Bubble Popover -->
                <Transition name="vendor-bubble">
                  <div
                    v-if="activeVendorBubble === item.name"
                    class="home-vendor-bubble absolute bottom-full left-1/2 z-50 mb-5 w-[350px] -translate-x-1/2 rounded-[20px] border border-[#d9e5fb] bg-white/95 p-4 text-left shadow-[0_24px_60px_-18px_rgba(37,99,235,0.3)] backdrop-blur-xl dark:border-slate-700 dark:bg-slate-900/95"
                    @mouseenter="keepVendorBubble"
                    @mouseleave="scheduleCloseVendorBubble"
                  >
                    <div class="flex items-center justify-between gap-2 border-b border-slate-100 pb-2.5 dark:border-slate-800">
                      <div class="flex items-center gap-2">
                        <div class="flex h-7 w-7 items-center justify-center rounded-lg bg-[#f2f6ff] dark:bg-slate-800">
                          <ModelIcon v-if="item.iconModel" :model="item.iconModel" size="18px" />
                        </div>
                        <div>
                          <div class="text-[14px] font-extrabold text-[#07111f] dark:text-white">{{ item.name }}</div>
                          <div class="text-[11px] font-medium text-slate-400">{{ item.sub }}</div>
                        </div>
                      </div>
                      <span
                        v-if="getVendorLiveModels(item.name).length > 0"
                        class="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300"
                      >
                        <span class="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
                        {{ getVendorLiveModels(item.name).length }} 款在售
                      </span>
                      <span
                        v-else
                        class="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-500 dark:bg-slate-800 dark:text-slate-400"
                      >
                        按需接入
                      </span>
                    </div>

                    <div
                      v-if="getVendorLiveModels(item.name).length > 0"
                      class="mt-2.5 max-h-[250px] space-y-1.5 overflow-y-auto pr-1"
                    >
                      <div
                        v-for="m in getVendorLiveModels(item.name)"
                        :key="m.name"
                        class="flex items-center justify-between gap-2 rounded-xl border border-slate-100/90 bg-[#f8faff] px-2.5 py-2 transition-colors hover:border-[#c8dafc] hover:bg-[#f0f5ff] dark:border-slate-800 dark:bg-slate-800/70"
                      >
                        <div class="min-w-0 flex-1">
                          <div class="truncate font-mono text-[12px] font-bold text-[#0f172a] dark:text-white">
                            {{ m.name }}
                          </div>
                          <div class="mt-0.5 flex items-center gap-2 text-[10.5px] font-medium text-slate-500 dark:text-slate-400">
                            <span v-if="m.priceText">{{ m.priceText }}</span>
                            <span v-else>标准按量计费</span>
                          </div>
                        </div>
                        <button
                          type="button"
                          class="shrink-0 rounded-lg border border-slate-200 bg-white px-2 py-1 text-[11px] font-bold text-slate-600 transition-colors hover:border-[#4f46e5] hover:text-[#4f46e5] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                          @click.stop="copyBubbleModelId(m.name)"
                        >
                          {{ copiedBubbleModel === m.name ? '已复制' : '复制' }}
                        </button>
                      </div>
                    </div>
                    <div v-else class="py-4 text-center text-[12px] font-medium text-slate-500 dark:text-slate-400">
                      该厂商线路正在规划中，联系商务可优先开通专属渠道。
                    </div>

                    <span class="home-vendor-bubble-arrow" />
                  </div>
                </Transition>
              </div>
            </div>

            <!-- Row 2: 6 Diamonds (Staggered Overlap) -->
            <div class="-mt-3 flex items-center justify-center gap-[34px]">
              <div
                v-for="item in DIAMOND_MODELS_ROW_2"
                :key="item.name"
                class="relative"
                :class="activeVendorBubble === item.name ? 'z-40' : 'z-10'"
                @mouseenter="openVendorBubble(item.name)"
                @mouseleave="scheduleCloseVendorBubble"
              >
                <div v-if="item.isCta" class="home-diamond-card group cursor-pointer">
                  <div class="home-diamond-inner">
                    <div class="home-model-more-count text-[30px] font-black leading-none">{{ totalLiveModelCount }}</div>
                    <div class="mt-2.5 text-[12.5px] font-extrabold leading-tight text-[#050b18] dark:text-white">个在售模型</div>
                  </div>
                </div>
                <div v-else class="home-diamond-card group cursor-pointer">
                  <div class="home-diamond-inner">
                    <div class="relative flex h-[38px] w-[38px] items-center justify-center rounded-[6px] bg-white p-0.5 dark:bg-slate-800">
                      <ModelIcon v-if="item.iconModel" :model="item.iconModel" size="34px" />
                      <!-- StepFun custom SVG -->
                      <svg v-else-if="item.customIcon === 'stepfun'" class="h-8 w-8" viewBox="0 0 24 24" fill="none">
                        <rect x="2" y="2" width="20" height="20" rx="5" fill="#2563EB" />
                        <path d="M7 15.5h4v-3h3v-3h3" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
                        <circle cx="17" cy="9.5" r="1.4" fill="#38BDF8" />
                      </svg>
                      <!-- Xiaomi MiMo custom SVG -->
                      <svg v-else-if="item.customIcon === 'mimo'" class="h-8 w-8" viewBox="0 0 24 24" fill="none">
                        <rect x="2" y="2" width="20" height="20" rx="5" fill="#FF6900" />
                        <path d="M7 16V9h5.2c1.2 0 2 .8 2 2v5h-2v-4.6c0-.3-.2-.4-.5-.4H9v5H7zm3.5-3.2h1.6V16h-1.6v-3.2zM15.8 9h2v7h-2V9z" fill="#fff" />
                      </svg>
                      <span
                        v-if="getVendorLiveModels(item.name).length > 0"
                        class="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full border-2 border-white bg-emerald-500 shadow-sm dark:border-slate-900"
                      />
                    </div>
                    <div class="mt-2.5 text-[13px] font-extrabold leading-none text-[#050b18] dark:text-white">{{ item.name }}</div>
                    <div
                      v-if="getVendorLiveModels(item.name).length > 0"
                      class="mt-1 rounded-full bg-emerald-50 px-1.5 py-0.5 text-[10px] font-bold leading-none text-emerald-600 dark:bg-emerald-950/70 dark:text-emerald-300"
                    >
                      {{ getVendorLiveModels(item.name).length }} 款在线
                    </div>
                  </div>
                </div>

                <!-- Floating Live Models Bubble Popover (Row 2 + All-Models CTA Summary) -->
                <Transition name="vendor-bubble">
                  <div
                    v-if="activeVendorBubble === item.name"
                    class="home-vendor-bubble absolute bottom-full left-1/2 z-50 mb-5 w-[350px] -translate-x-1/2 rounded-[20px] border border-[#d9e5fb] bg-white/95 p-4 text-left shadow-[0_24px_60px_-18px_rgba(37,99,235,0.3)] backdrop-blur-xl dark:border-slate-700 dark:bg-slate-900/95"
                    @mouseenter="keepVendorBubble"
                    @mouseleave="scheduleCloseVendorBubble"
                  >
                    <template v-if="item.isCta">
                      <div class="flex items-center justify-between border-b border-slate-100 pb-2.5 dark:border-slate-800">
                        <div class="text-[14px] font-extrabold text-[#07111f] dark:text-white">全站当前在售模型总览</div>
                        <span class="rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-bold text-[#4f46e5] dark:bg-indigo-950 dark:text-indigo-300">
                          共 {{ totalLiveModelCount }} 款
                        </span>
                      </div>
                      <div class="mt-2.5 max-h-[250px] space-y-1.5 overflow-y-auto pr-1">
                        <div
                          v-for="g in livePlazaGroups"
                          :key="g.id"
                          class="flex items-center justify-between rounded-xl border border-slate-100 bg-[#f8faff] px-3 py-2 dark:border-slate-800 dark:bg-slate-800/70"
                        >
                          <div class="text-[12.5px] font-bold text-[#0f172a] dark:text-white">{{ g.name }}</div>
                          <span class="rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                            {{ g.models.length }} 款模型
                          </span>
                        </div>
                      </div>
                    </template>
                    <template v-else>
                      <div class="flex items-center justify-between gap-2 border-b border-slate-100 pb-2.5 dark:border-slate-800">
                        <div class="flex items-center gap-2">
                          <div class="flex h-7 w-7 items-center justify-center rounded-lg bg-[#f2f6ff] dark:bg-slate-800">
                            <ModelIcon v-if="item.iconModel" :model="item.iconModel" size="18px" />
                            <Icon v-else name="sparkles" size="sm" class="text-[#4f46e5]" />
                          </div>
                          <div>
                            <div class="text-[14px] font-extrabold text-[#07111f] dark:text-white">{{ item.name }}</div>
                            <div class="text-[11px] font-medium text-slate-400">{{ item.sub }}</div>
                          </div>
                        </div>
                        <span
                          v-if="getVendorLiveModels(item.name).length > 0"
                          class="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300"
                        >
                          <span class="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
                          {{ getVendorLiveModels(item.name).length }} 款在售
                        </span>
                        <span
                          v-else
                          class="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-500 dark:bg-slate-800 dark:text-slate-400"
                        >
                          按需接入
                        </span>
                      </div>

                      <div
                        v-if="getVendorLiveModels(item.name).length > 0"
                        class="mt-2.5 max-h-[250px] space-y-1.5 overflow-y-auto pr-1"
                      >
                        <div
                          v-for="m in getVendorLiveModels(item.name)"
                          :key="m.name"
                          class="flex items-center justify-between gap-2 rounded-xl border border-slate-100/90 bg-[#f8faff] px-2.5 py-2 transition-colors hover:border-[#c8dafc] hover:bg-[#f0f5ff] dark:border-slate-800 dark:bg-slate-800/70"
                        >
                          <div class="min-w-0 flex-1">
                            <div class="truncate font-mono text-[12px] font-bold text-[#0f172a] dark:text-white">
                              {{ m.name }}
                            </div>
                            <div class="mt-0.5 flex items-center gap-2 text-[10.5px] font-medium text-slate-500 dark:text-slate-400">
                              <span v-if="m.priceText">{{ m.priceText }}</span>
                              <span v-else>标准按量计费</span>
                            </div>
                          </div>
                          <button
                            type="button"
                            class="shrink-0 rounded-lg border border-slate-200 bg-white px-2 py-1 text-[11px] font-bold text-slate-600 transition-colors hover:border-[#4f46e5] hover:text-[#4f46e5] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                            @click.stop="copyBubbleModelId(m.name)"
                          >
                            {{ copiedBubbleModel === m.name ? '已复制' : '复制' }}
                          </button>
                        </div>
                      </div>
                      <div v-else class="py-4 text-center text-[12px] font-medium text-slate-500 dark:text-slate-400">
                        该厂商线路正在规划中，联系商务可优先开通专属渠道。
                      </div>
                    </template>
                    <span class="home-vendor-bubble-arrow" />
                  </div>
                </Transition>
              </div>
            </div>
          </div>

          <!-- Mobile / Tablet Fallback Grid (Tap to Expand Live Models) -->
          <div class="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:hidden">
            <div
              v-for="item in [...DIAMOND_MODELS_ROW_1, ...DIAMOND_MODELS_ROW_2.filter((m) => !m.isCta)]"
              :key="item.name"
              class="rounded-2xl border border-slate-200/80 bg-white p-3.5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
              @click="toggleMobileVendor(item.name)"
            >
              <div class="flex items-center justify-between gap-3">
                <div class="flex min-w-0 items-center gap-3">
                  <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-50 p-1.5 dark:bg-slate-800">
                    <ModelIcon v-if="item.iconModel" :model="item.iconModel" size="24px" />
                    <Icon v-else name="sparkles" size="md" class="text-[#4f46e5]" />
                  </div>
                  <div class="min-w-0">
                    <div class="truncate text-sm font-bold text-[#08111f] dark:text-white">{{ item.name }}</div>
                    <div class="truncate text-xs text-[#506176] dark:text-slate-400">{{ item.sub }}</div>
                  </div>
                </div>
                <span
                  v-if="getVendorLiveModels(item.name).length > 0"
                  class="shrink-0 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
                >
                  {{ getVendorLiveModels(item.name).length }} 款
                </span>
              </div>
              <div
                v-if="mobileExpandedVendor === item.name && getVendorLiveModels(item.name).length > 0"
                class="mt-3 space-y-1.5 border-t border-slate-100 pt-2.5 dark:border-slate-800"
                @click.stop
              >
                <div
                  v-for="m in getVendorLiveModels(item.name)"
                  :key="m.name"
                  class="flex items-center justify-between gap-2 rounded-lg bg-[#f8faff] px-2.5 py-1.5 text-xs dark:bg-slate-800/70"
                >
                  <div class="min-w-0 flex-1">
                    <div class="truncate font-mono font-bold text-[#0f172a] dark:text-white">{{ m.name }}</div>
                    <div class="text-[10.5px] text-slate-500">{{ m.priceText || '标准按量计费' }}</div>
                  </div>
                  <button
                    type="button"
                    class="shrink-0 rounded border border-slate-200 bg-white px-2 py-0.5 text-[10.5px] font-bold text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                    @click="copyBubbleModelId(m.name)"
                  >
                    {{ copiedBubbleModel === m.name ? '已复制' : '复制' }}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- ==================== SECTION 5.5: MULTI-PLATFORM SUBSCRIPTION PLANS (CHINESE COMMERCIAL SAAS) ==================== -->
      <section id="pricing" class="relative overflow-hidden bg-gradient-to-b from-[#f4f7ff] via-[#fbfcff] to-white py-[76px] dark:from-[#080d1d] dark:via-[#0b1226] dark:to-[#090f20]">
        <!-- Subtle Commercial Ambient Glow -->
        <div class="pointer-events-none absolute left-1/2 top-0 h-[360px] w-[860px] -translate-x-1/2 rounded-full bg-gradient-to-r from-blue-400/10 via-indigo-400/12 to-amber-300/10 blur-3xl" />

        <div class="home-container relative">
          <!-- Commercial Top Promo Pill & Heading -->
          <div class="mx-auto max-w-3xl text-center">
            <div class="inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-amber-200/90 bg-gradient-to-r from-amber-50 via-orange-50/90 to-rose-50 px-4 py-1.5 text-[12.5px] font-extrabold text-amber-800 shadow-sm dark:border-amber-500/30 dark:from-amber-950/60 dark:to-rose-950/50 dark:text-amber-200">
              <span class="rounded-full bg-gradient-to-r from-rose-500 to-orange-500 px-2 py-0.5 text-[10.5px] font-black text-white">限时特惠</span>
              <span>全平台专线月费 ¥129 起 · 季付享 8 折 · 年付享 6 折（低至 ¥77.4/月）</span>
            </div>

            <h2 class="mt-4 text-[clamp(30px,2.8vw,40px)] font-black leading-[1.18] tracking-tight text-[#07111f] dark:text-white">
              六大专线随心订阅，包月畅享无焦虑
            </h2>
            <p class="mt-3 text-[15.5px] font-medium leading-[1.68] text-[#506176] dark:text-slate-400">
              拒绝隐形加价与按次焦虑，按业务需要任选平台专线月卡、季卡或年卡，透明日 / 周 / 月滚动额度，即买即用。
            </p>
          </div>

          <!-- High-Conversion 3-Option Billing Cycle Switcher -->
          <div class="mt-8 flex justify-center">
            <div class="inline-flex flex-wrap items-center justify-center gap-1.5 rounded-2xl border border-[#dce6fb] bg-white p-1.5 shadow-[0_14px_34px_-20px_rgba(37,99,235,0.3)] dark:border-slate-700 dark:bg-slate-900">
              <button
                v-for="cycle in BILLING_CYCLES"
                :key="cycle.id"
                type="button"
                class="relative flex items-center gap-2 rounded-xl px-5 py-2.5 text-[14px] font-extrabold transition-all"
                :class="
                  activeBillingCycle === cycle.id
                    ? 'bg-gradient-to-r from-[#2563eb] via-[#4f46e5] to-[#6366f1] text-white shadow-md shadow-indigo-500/30'
                    : 'text-[#475569] hover:bg-[#f4f7ff] hover:text-[#1d4ed8] dark:text-slate-300 dark:hover:bg-slate-800'
                "
                @click="activeBillingCycle = cycle.id"
              >
                <span>{{ cycle.label }}</span>
                <span
                  v-if="cycle.badge"
                  class="rounded-full px-2 py-0.5 text-[10.5px] font-black leading-none"
                  :class="
                    activeBillingCycle === cycle.id
                      ? 'bg-amber-300 text-slate-950'
                      : cycle.id === 'yearly'
                        ? 'bg-gradient-to-r from-rose-500 to-orange-500 text-white'
                        : 'bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-orange-300'
                  "
                >
                  {{ cycle.badge }}
                </span>
              </button>
            </div>
          </div>

          <!-- 6-Card Commercial Grid (3x2) -->
          <div class="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div
              v-for="plan in HOME_SUBSCRIPTION_PLANS"
              :key="plan.id"
              class="group relative flex flex-col justify-between overflow-hidden rounded-[26px] border p-6 transition-all duration-300 hover:-translate-y-1.5"
              :class="
                plan.featured
                  ? 'border-[#4f46e5]/60 bg-gradient-to-b from-[#f3f6ff] via-white to-white shadow-[0_26px_64px_-24px_rgba(79,70,229,0.36)] ring-2 ring-[#4f46e5]/15 dark:border-indigo-500 dark:from-indigo-950/45 dark:via-slate-900 dark:to-slate-900'
                  : 'border-[#dce6fb] bg-white shadow-[0_18px_46px_-28px_rgba(37,99,235,0.24)] hover:border-[#9eb9fa] dark:border-slate-800 dark:bg-slate-900'
              "
            >
              <!-- Featured Top Accent Ribbon -->
              <div
                v-if="plan.featured"
                class="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#2563eb] via-[#7c3aed] to-[#f59e0b]"
              />

              <!-- Corner Commercial Tag -->
              <span
                class="absolute right-5 top-5 rounded-full px-2.5 py-1 text-[11px] font-extrabold"
                :class="
                  plan.featured
                    ? 'bg-gradient-to-r from-rose-500 via-orange-500 to-amber-500 text-white shadow-sm'
                    : 'bg-[#eef3ff] text-[#2563eb] dark:bg-indigo-950 dark:text-indigo-300'
                "
              >
                {{ plan.badge }}
              </span>

              <div>
                <!-- Platform Icon + Title -->
                <div class="flex items-center gap-3 pr-16">
                  <div class="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#e3ebfa] bg-[#f8faff] shadow-sm dark:border-slate-700 dark:bg-slate-800">
                    <ModelIcon :model="plan.iconModel" size="24px" />
                  </div>
                  <div class="min-w-0">
                    <div class="text-[11.5px] font-bold text-[#2563eb] dark:text-indigo-400">{{ plan.subTag }}</div>
                    <h3 class="truncate text-[19px] font-black text-[#07111f] dark:text-white">{{ plan.name }}</h3>
                  </div>
                </div>

                <p class="mt-3 min-h-[42px] text-[13px] leading-[1.6] text-[#506176] dark:text-slate-400">
                  {{ plan.description }}
                </p>

                <!-- Dynamic Commercial Pricing Box -->
                <div class="mt-4 rounded-2xl border border-[#e7eefc] bg-[#f9fbff] p-4 dark:border-slate-800 dark:bg-slate-800/60">
                  <div class="flex items-baseline justify-between gap-2">
                    <div class="flex items-baseline gap-1">
                      <span class="text-[16px] font-black text-[#07111f] dark:text-white">¥</span>
                      <span
                        class="font-mono text-[40px] font-black leading-none tracking-tight"
                        :class="plan.featured ? 'bg-gradient-to-r from-[#1d4ed8] to-[#6d28d9] bg-clip-text text-transparent dark:from-sky-300 dark:to-indigo-300' : 'text-[#07111f] dark:text-white'"
                      >
                        {{ getPlanPricing(plan).price }}
                      </span>
                      <span class="text-[13px] font-bold text-slate-400">{{ getPlanPricing(plan).unit }}</span>
                    </div>
                    <span class="font-mono text-[13px] text-slate-400 line-through">
                      原价 ¥{{ getPlanPricing(plan).originalPrice }}
                    </span>
                  </div>

                  <!-- Effective Monthly + Savings Callout -->
                  <div class="mt-2 flex flex-wrap items-center justify-between gap-1.5 text-[11.5px]">
                    <span class="font-bold text-[#475569] dark:text-slate-300">
                      {{ getPlanPricing(plan).effectiveHint }}
                    </span>
                    <span
                      v-if="getPlanPricing(plan).saveText"
                      class="rounded-full bg-rose-50 px-2 py-0.5 font-extrabold text-rose-600 dark:bg-rose-950/70 dark:text-rose-300"
                    >
                      {{ getPlanPricing(plan).saveText }}
                    </span>
                  </div>
                </div>

                <!-- Rolling Quota Metrics -->
                <div class="mt-4 grid grid-cols-3 gap-2 rounded-2xl border border-slate-100 bg-white p-2.5 text-center shadow-xs dark:border-slate-800 dark:bg-slate-900/70">
                  <div>
                    <div class="text-[10.5px] font-semibold text-slate-400">每日滚动</div>
                    <div class="mt-0.5 font-mono text-[13px] font-extrabold text-[#0f172a] dark:text-white">{{ plan.daily }}</div>
                  </div>
                  <div class="border-x border-slate-100 dark:border-slate-800">
                    <div class="text-[10.5px] font-semibold text-slate-400">每周滚动</div>
                    <div class="mt-0.5 font-mono text-[13px] font-extrabold text-[#0f172a] dark:text-white">{{ plan.weekly }}</div>
                  </div>
                  <div>
                    <div class="text-[10.5px] font-semibold text-slate-400">每月上限</div>
                    <div class="mt-0.5 font-mono text-[13px] font-extrabold text-[#2563eb] dark:text-indigo-300">{{ plan.monthly }}</div>
                  </div>
                </div>

                <!-- Benefits Checklist -->
                <ul class="mt-4 space-y-2 text-[12.5px] font-medium text-[#475569] dark:text-slate-300">
                  <li v-for="feat in plan.features" :key="feat" class="flex items-start gap-2">
                    <span class="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-[10px] font-black text-emerald-600 dark:bg-emerald-950 dark:text-emerald-300">✓</span>
                    <span>{{ feat }}</span>
                  </li>
                </ul>
              </div>

              <!-- CTA Button -->
              <button
                type="button"
                class="mt-6 w-full rounded-2xl py-3 text-[14px] font-extrabold transition-all"
                :class="
                  plan.featured
                    ? 'bg-gradient-to-r from-[#2563eb] via-[#4f46e5] to-[#7c3aed] text-white shadow-[0_14px_28px_-12px_rgba(79,70,229,0.7)] hover:-translate-y-0.5 hover:opacity-95'
                    : 'border border-[#c7d7fe] bg-[#f4f7ff] text-[#2563eb] hover:bg-gradient-to-r hover:from-[#2563eb] hover:to-[#4f46e5] hover:text-white dark:border-slate-700 dark:bg-slate-800 dark:text-indigo-300 dark:hover:text-white'
                "
                @click="handleSubscribeClick"
              >
                {{ getPlanPricing(plan).ctaLabel }}
              </button>
            </div>
          </div>

          <!-- Commercial Trust & Invoice Footer Bar -->
          <div class="mt-8 flex flex-wrap items-center justify-center gap-x-7 gap-y-2.5 rounded-2xl border border-[#e3ebfa] bg-white/90 px-6 py-4 text-[13px] font-semibold text-[#475569] shadow-xs dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-300">
            <span class="inline-flex items-center gap-1.5"><span class="text-emerald-500">✓</span> 支付后秒级自动开通</span>
            <span class="inline-flex items-center gap-1.5"><span class="text-emerald-500">✓</span> 支持支付宝 / 微信 / 对公转账</span>
            <span class="inline-flex items-center gap-1.5"><span class="text-emerald-500">✓</span> 可开具增值税电子专票与普票</span>
            <span class="inline-flex items-center gap-1.5"><span class="text-emerald-500">✓</span> 请求失败不扣任何额度</span>
          </div>
        </div>
      </section>

      <!-- ==================== SECTION 6: ENTERPRISE ASSURANCE & FAQ ==================== -->
      <section id="faq" class="bg-white py-[62px] dark:bg-[#090f20]">
        <div class="home-container">
          <div class="mx-auto text-center">
            <h2 class="text-[clamp(26px,2.5vw,36px)] font-black leading-[1.2] text-[#07111f] lg:whitespace-nowrap dark:text-white">
              企业保障与常见解答：开票对公、隐私承诺与常见问题
            </h2>
          </div>

          <!-- 3-Column Enterprise Trust Cards (172px target height) -->
          <div class="mt-10 grid grid-cols-1 gap-[18px] md:grid-cols-3">
            <div class="flex min-h-[172px] flex-col justify-between rounded-[24px] border border-[#7c8fb5]/20 bg-white p-7 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <div>
                <div class="flex items-center gap-3.5">
                  <div class="home-card-icon flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-[14px] text-white">
                    <Icon name="document" size="md" />
                  </div>
                  <h3 class="text-[19px] font-bold leading-[1.25] text-[#07111f] dark:text-white">支持开票</h3>
                </div>
                <p class="mt-4 text-[13.5px] font-medium leading-[1.68] text-[#506176] dark:text-slate-400">
                  增值税电子专票/普票均可，支持企业对公转账，并配套合同与发票流程，采购审批和财务入账更清晰。
                </p>
              </div>
            </div>

            <div class="flex min-h-[172px] flex-col justify-between rounded-[24px] border border-[#7c8fb5]/20 bg-white p-7 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <div>
                <div class="flex items-center gap-3.5">
                  <div class="home-card-icon flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-[14px] text-white">
                    <Icon name="server" size="md" />
                  </div>
                  <h3 class="text-[19px] font-bold leading-[1.25] text-[#07111f] dark:text-white">企业运营</h3>
                </div>
                <p class="mt-4 text-[13.5px] font-medium leading-[1.68] text-[#506176] dark:text-slate-400">
                  由依法注册的国内企业运营，支持合同签署、发票开具与企业服务支持。
                </p>
              </div>
            </div>

            <div class="flex min-h-[172px] flex-col justify-between rounded-[24px] border border-[#7c8fb5]/20 bg-white p-7 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <div>
                <div class="flex items-center gap-3.5">
                  <div class="home-card-icon flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-[14px] text-white">
                    <Icon name="shield" size="md" />
                  </div>
                  <h3 class="text-[19px] font-bold leading-[1.25] text-[#07111f] dark:text-white">隐私安全</h3>
                </div>
                <p class="mt-4 text-[13.5px] font-medium leading-[1.68] text-[#506176] dark:text-slate-400">
                  调用内容不用于模型训练；必要日志仅用于计费、排障、风控与合规留存。企业客户可签署保密协议。
                </p>
              </div>
            </div>
          </div>

          <!-- Privacy Banner Bar (Exact Infistar Strip) -->
          <div class="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-[20px] border border-[#dce6fb] bg-[#f8faff] px-[22px] py-[18px] dark:border-slate-800 dark:bg-slate-900">
            <div class="flex items-center gap-2 text-[15px] font-bold text-[#1d4ed8] dark:text-indigo-300">
              <Icon name="shield" size="sm" />
              <span>数据隐私与安全承诺</span>
            </div>
            <div class="flex flex-wrap items-center gap-2">
              <span
                v-for="pill in privacyChips"
                :key="pill"
                class="rounded-full border border-[#dce6fb] bg-white px-3 py-1 text-[12.5px] font-semibold text-[#334155] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
              >
                {{ pill }}
              </span>
            </div>
            <router-link
              to="/legal/privacy"
              class="inline-flex items-center gap-1 text-[14px] font-bold text-[#1d4ed8] hover:underline dark:text-indigo-400"
            >
              <span>查看隐私政策</span>
              <Icon name="arrowRight" size="xs" />
            </router-link>
          </div>

          <!-- FAQ Accordion (2x3 Grid, Default Open Matching Infistar) -->
          <div class="mt-12">
            <div class="mb-5 flex flex-wrap items-baseline justify-between gap-2">
              <h3 class="text-[21px] font-extrabold text-[#07111f] dark:text-white">常见问题</h3>
              <span class="text-[14px] font-semibold text-[#506176] dark:text-slate-400">先把选择和风险讲清楚</span>
            </div>

            <div class="grid grid-cols-1 gap-3 md:grid-cols-2">
              <div
                v-for="item in FAQ_ITEMS"
                :key="item.id"
                class="overflow-hidden rounded-[18px] border border-[#e2e8f6] bg-white transition-all dark:border-slate-800 dark:bg-slate-900"
              >
                <button
                  type="button"
                  class="flex w-full items-center justify-between gap-4 px-[18px] py-[15px] text-left"
                  @click="toggleFaq(item.id)"
                >
                  <span class="text-[15px] font-bold text-[#07111f] dark:text-white">{{ item.question }}</span>
                  <Icon
                    name="chevronDown"
                    size="sm"
                    class="shrink-0 text-slate-400 transition-transform duration-200"
                    :class="{ 'rotate-180 text-[#2563eb]': openFaqIds.has(item.id) }"
                  />
                </button>
                <div
                  v-if="openFaqIds.has(item.id)"
                  class="px-[18px] pb-4 text-[13.5px] leading-[1.68] text-[#506176] dark:text-slate-400"
                >
                  {{ item.answer }}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- ==================== SECTION 7: BOTTOM CONVERSION CTA BANNER (Exact 120deg Blue-Purple-Cyan) ==================== -->
      <section class="bg-white pb-16 pt-5 dark:bg-[#060b18]">
        <div class="home-container">
          <div class="home-cta-card relative overflow-hidden rounded-[34px] p-[34px] text-white shadow-[0_28px_60px_-28px_rgba(37,99,235,0.55)]">
            <div class="relative z-10 space-y-4">
              <h2 class="text-[clamp(28px,2.45vw,38px)] font-black leading-[1.2]">
                每一次简单的调用，背后是全链路、全天候的算力网络保障
              </h2>
              <div class="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
                <p class="max-w-3xl text-[16px] font-medium leading-[1.68] text-white/85">
                  我们在背后默默处理了无数的账号配置、安全规则与节点维护。您只需在这里轻松试用模型，对比透明报价，一键即可开箱即用。
                </p>
                <router-link
                  v-if="isAuthenticated"
                  :to="dashboardPath"
                  class="inline-flex min-h-[52px] shrink-0 items-center justify-center rounded-full bg-white px-7 text-[16px] font-bold text-[#1d4ed8] shadow-lg transition-all hover:-translate-y-0.5 hover:bg-blue-50"
                >
                  <span>进入控制台</span>
                </router-link>
                <button
                  v-else
                  type="button"
                  class="inline-flex min-h-[52px] shrink-0 items-center justify-center rounded-full bg-white px-7 text-[16px] font-bold text-[#1d4ed8] shadow-lg transition-all hover:-translate-y-0.5 hover:bg-blue-50"
                  @click="openAuthModal('register')"
                >
                  <span>立即开始使用</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>

    <!-- ==================== SECTION 8: CLEAN WHITE FOOTER (Exact Infistar Layout) ==================== -->
    <footer class="border-t border-[#e8eef8] bg-white py-[58px] dark:border-slate-800 dark:bg-[#060b18]">
      <div class="home-container space-y-7">
        <!-- Top Row -->
        <div class="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div class="space-y-2.5">
            <div class="flex items-center gap-2.5">
              <div class="infistar-brand-tile relative flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-[8px] shadow-sm">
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
              :to="isAuthenticated ? dashboardPath : '/login'"
              class="inline-flex items-center gap-1.5 rounded-full border border-[#dce6fb] bg-[#f6f8ff] px-4 py-2 text-[13px] font-semibold text-[#1d4ed8] transition-colors hover:bg-[#e8f0ff] dark:border-slate-700 dark:bg-slate-800 dark:text-indigo-300"
            >
              <Icon name="download" size="xs" />
              <span>{{ isAuthenticated ? '进入控制台' : '下载 APP' }}</span>
            </router-link>
            <router-link
              :to="isAuthenticated ? '/keys' : '/register'"
              class="inline-flex items-center gap-1.5 rounded-full border border-[#dce6fb] bg-[#f6f8ff] px-4 py-2 text-[13px] font-semibold text-[#1d4ed8] transition-colors hover:bg-[#e8f0ff] dark:border-slate-700 dark:bg-slate-800 dark:text-indigo-300"
            >
              <Icon name="sparkles" size="xs" />
              <span>推广合作</span>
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
              <Icon name="download" size="xs" class="text-[#2563eb]" />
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
              class="inline-flex items-center gap-1.5 rounded-full border border-[#dce6fb] bg-[#f6f8ff] px-4 py-2 text-[13px] font-semibold text-[#1d4ed8] transition-colors hover:bg-[#e8f0ff] dark:border-slate-700 dark:bg-slate-800 dark:text-indigo-300"
            >
              <Icon name="book" size="xs" />
              <span>{{ t('home.viewDocs') }}</span>
            </a>
            <a
              v-else
              href="#faq"
              class="inline-flex items-center gap-1.5 rounded-full border border-[#dce6fb] bg-[#f6f8ff] px-4 py-2 text-[13px] font-semibold text-[#1d4ed8] transition-colors hover:bg-[#e8f0ff] dark:border-slate-700 dark:bg-slate-800 dark:text-indigo-300"
            >
              <Icon name="users" size="xs" />
              <span>商务合作</span>
            </a>
          </div>
        </div>

        <!-- Middle Row: Industry Solution Quick Links -->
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

        <!-- Bottom Compliance / Legal Row -->
        <div class="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 border-t border-[#eef2f8] pt-5 text-[12px] text-[#64748b] dark:border-slate-800/80 dark:text-slate-500">
          <span>&copy; {{ currentYear }} 运营主体：星河基座（浙江）人工智能应用软件有限公司</span>
          <span v-if="contactInfo">{{ contactInfo }}</span>
          <router-link to="/legal/terms" class="transition-colors hover:text-[#2563eb]">服务条款</router-link>
          <router-link to="/legal/usage-policy" class="transition-colors hover:text-[#2563eb]">使用政策</router-link>
          <router-link to="/legal/supported-regions" class="transition-colors hover:text-[#2563eb]">支持的国家和地区</router-link>
          <router-link to="/legal/service-terms" class="transition-colors hover:text-[#2563eb]">服务特定条款</router-link>
          <router-link to="/legal/privacy" class="transition-colors hover:text-[#2563eb]">隐私政策</router-link>
        </div>
      </div>
    </footer>

    <!-- Homepage Inline Login / Register Modal -->
    <AuthModal v-model:open="authModalOpen" :mode="authModalMode" />

    <!-- Floating Chinese Commercial Support Dock -->
    <CommercialSupportDock />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'
import { useAuthStore, useAppStore } from '@/stores'
import ModelIcon from '@/components/common/ModelIcon.vue'
import Icon from '@/components/icons/Icon.vue'
import HeroFilmStage from './home/HeroFilmStage.vue'
import AuthModal from '@/components/auth/AuthModal.vue'
import CommercialSupportDock from '@/components/common/CommercialSupportDock.vue'
import { sanitizeUrl } from '@/utils/url'
import { useScrollReveal } from '@/composables/useScrollReveal'
import { getModelPlaza, type ModelPlazaGroup } from '@/api/modelPlaza'
import {
  HERO_TRUST_POINTS,
  ECOSYSTEM_KPIS,
  TOP_ECOSYSTEM_PROJECTS,
  MARQUEE_ROWS,
  INDUSTRY_SOLUTIONS,
  DIAMOND_MODELS_ROW_1,
  DIAMOND_MODELS_ROW_2,
  FAQ_ITEMS
} from './home/homeShowcaseData'
import { USE_CASES_LIST } from './use-cases/useCasesData'

const { t } = useI18n()
const router = useRouter()

const authStore = useAuthStore()
const appStore = useAppStore()
const homeMotionRef = ref<HTMLElement | null>(null)
useScrollReveal(homeMotionRef)

// Site settings - preserve exact sanitization contracts checked by unit tests
const siteName = computed(() => appStore.cachedPublicSettings?.site_name || appStore.siteName || 'Sub2API')
const siteLogo = computed(() => sanitizeUrl(appStore.cachedPublicSettings?.site_logo || appStore.siteLogo || '', { allowRelative: true, allowDataUrl: true }))
const siteSubtitle = computed(() => appStore.cachedPublicSettings?.site_subtitle || 'AI API Gateway Platform')
const docUrl = computed(() => sanitizeUrl(appStore.cachedPublicSettings?.doc_url || appStore.docUrl || ''))
const contactInfo = computed(() => appStore.cachedPublicSettings?.contact_info || '')
const homeContent = computed(() => appStore.cachedPublicSettings?.home_content || '')
const hasHomeContent = computed(() => homeContent.value.trim().length > 0)
const compactHomeEnabled = computed(() => appStore.cachedPublicSettings?.compact_home_enabled === true)

const isHomeContentUrl = computed(() => {
  const content = homeContent.value.trim()
  return content.startsWith('http://') || content.startsWith('https://')
})

const heroDescription = computed(() => {
  const custom = appStore.cachedPublicSettings?.site_subtitle?.trim()
  if (
    custom &&
    custom.length >= 24 &&
    custom !== 'Subscription to API Conversion Platform' &&
    custom !== 'AI API Gateway Platform'
  ) {
    return custom
  }
  return '面向个人和企业，提供主流 AI 模型 API 调用入口和聚合对话站。您可以用一个 API Key 接入，也可以直接在网页里无感调用全平台模型。'
})

const displayApiOrigin = computed(() => {
  const configured = (appStore.cachedPublicSettings?.api_base_url || '').trim().replace(/\/v1\/?$/, '').replace(/\/+$/, '')
  if (configured) return configured
  if (typeof window !== 'undefined' && window.location?.origin) {
    return window.location.origin
  }
  return 'https://api.example.com'
})

const displayApiBaseUrl = computed(() => `${displayApiOrigin.value}/v1`)

// Theme & Scroll-reactive Header
const isDark = ref(document.documentElement.classList.contains('dark'))
const isScrolled = ref(false)
const showPromoBar = ref(true)
const industryMenuOpen = ref(false)
const authModalOpen = ref(false)
const authModalMode = ref<'login' | 'register'>('login')
let industryMenuTimer: ReturnType<typeof setTimeout> | null = null

function openAuthModal(mode: 'login' | 'register') {
  authModalMode.value = mode
  authModalOpen.value = true
}

function openIndustryMenu() {
  if (industryMenuTimer) {
    clearTimeout(industryMenuTimer)
    industryMenuTimer = null
  }
  industryMenuOpen.value = true
}

function scheduleCloseIndustryMenu() {
  industryMenuTimer = setTimeout(() => {
    industryMenuOpen.value = false
  }, 150)
}

function handleScroll() {
  isScrolled.value = window.scrollY > 16
}

// Auth state
const isAuthenticated = computed(() => authStore.isAuthenticated)
const isAdmin = computed(() => authStore.isAdmin)
const dashboardPath = computed(() => (isAdmin.value ? '/admin/dashboard' : '/dashboard'))

// Live Model Coverage Bubble Popover State
interface LiveBubbleModel {
  name: string
  groupName: string
  priceText: string
}

const livePlazaGroups = ref<ModelPlazaGroup[]>([])
const activeVendorBubble = ref<string | null>(null)
const mobileExpandedVendor = ref<string | null>(null)
const copiedBubbleModel = ref<string | null>(null)
let vendorBubbleTimer: ReturnType<typeof setTimeout> | null = null

function openVendorBubble(name: string) {
  if (vendorBubbleTimer) {
    clearTimeout(vendorBubbleTimer)
    vendorBubbleTimer = null
  }
  activeVendorBubble.value = name
}

function keepVendorBubble() {
  if (vendorBubbleTimer) {
    clearTimeout(vendorBubbleTimer)
    vendorBubbleTimer = null
  }
}

function scheduleCloseVendorBubble() {
  vendorBubbleTimer = setTimeout(() => {
    activeVendorBubble.value = null
  }, 160)
}

function toggleMobileVendor(name: string) {
  mobileExpandedVendor.value = mobileExpandedVendor.value === name ? null : name
}

async function copyBubbleModelId(modelId: string) {
  try {
    await navigator.clipboard.writeText(modelId)
    copiedBubbleModel.value = modelId
    setTimeout(() => {
      if (copiedBubbleModel.value === modelId) copiedBubbleModel.value = null
    }, 1600)
  } catch {
    // ignore clipboard errors
  }
}

function formatCreditsPrice(perToken: number | null | undefined, multiplier: number): string | null {
  if (perToken == null || !Number.isFinite(perToken) || perToken <= 0) return null
  const perM = perToken * 1_000_000 * (multiplier || 1)
  return Number(perM.toFixed(4)).toString()
}

function matchVendorName(vendor: string, modelName: string, platform: string): boolean {
  const m = modelName.toLowerCase()
  const p = platform.toLowerCase()
  switch (vendor) {
    case 'ChatGPT':
      return p === 'openai' || m.startsWith('gpt-') || m.startsWith('o1') || m.startsWith('o3') || m.startsWith('o4') || m.startsWith('chatgpt') || m.startsWith('dall-e')
    case 'Claude':
      return m.startsWith('claude-')
    case 'DeepSeek':
      return p === 'deepseek' || m.startsWith('deepseek-')
    case 'Gemini':
      return p === 'gemini' || m.startsWith('gemini-')
    case 'Grok':
      return p === 'grok' || m.startsWith('grok-')
    case '通义千问':
      return m.includes('qwen')
    case '豆包':
      return m.includes('doubao')
    case '腾讯混元':
      return m.includes('hunyuan')
    case '智谱 GLM':
      return p === 'zhipu' || m.startsWith('glm-')
    case 'Kimi':
      return p === 'kimi' || m.startsWith('kimi-') || m.includes('moonshot')
    case '阶跃星辰':
      return m.startsWith('step-')
    case 'MiniMax':
      return p === 'minimax' || m.includes('minimax') || m.startsWith('abab')
    default:
      return false
  }
}

const allLiveModelsMap = computed(() => {
  const dedup = new Map<string, { name: string; platform: string; groupName: string; priceText: string }>()
  for (const g of livePlazaGroups.value) {
    const mult = g.user_rate_multiplier ?? g.rate_multiplier ?? 1
    for (const m of g.models || []) {
      const inStr = formatCreditsPrice(m.pricing?.input_price, mult)
      const outStr = formatCreditsPrice(m.pricing?.output_price, mult)
      const priceText = inStr && outStr ? `输入 ${inStr} · 输出 ${outStr} Credits/M` : ''
      if (!dedup.has(m.name)) {
        dedup.set(m.name, { name: m.name, platform: m.platform || g.platform, groupName: g.name, priceText })
      }
    }
  }
  return Array.from(dedup.values())
})

const totalLiveModelCount = computed(() => allLiveModelsMap.value.length || 0)

function getVendorLiveModels(vendorName: string): LiveBubbleModel[] {
  return allLiveModelsMap.value
    .filter((m) => matchVendorName(vendorName, m.name, m.platform))
    .map((m) => ({ name: m.name, groupName: m.groupName, priceText: m.priceText }))
}

async function loadLiveCoverageModels() {
  try {
    const res = await getModelPlaza()
    livePlazaGroups.value = res.groups || []
  } catch {
    // Keep silent if model plaza endpoint is disabled
  }
}

// ==================== Multi-Platform Subscription Pricing Section ====================
const BILLING_CYCLES = [
  { id: 'monthly' as const, label: '按月订阅', badge: '' },
  { id: 'quarterly' as const, label: '季度订阅', badge: '8折特惠' },
  { id: 'yearly' as const, label: '年度订阅', badge: '6折最划算' }
]

const activeBillingCycle = ref<'monthly' | 'quarterly' | 'yearly'>('monthly')

interface HomeSubscriptionPlan {
  id: string
  iconModel: string
  subTag: string
  name: string
  badge: string
  featured: boolean
  monthlyPrice: number
  monthlyOrig: number
  daily: string
  weekly: string
  monthly: string
  description: string
  features: string[]
}

const HOME_SUBSCRIPTION_PLANS: HomeSubscriptionPlan[] = [
  {
    id: 'claude',
    iconModel: 'claude-3',
    subTag: 'Anthropic 原生协议',
    name: 'Claude 编程专线',
    badge: '镇店爆款',
    featured: true,
    monthlyPrice: 299,
    monthlyOrig: 369,
    daily: '35 Cr',
    weekly: '180 Cr',
    monthly: '600 Cr',
    description: '全量覆盖 Claude Sonnet / Opus / Fable 旗舰模型，原生兼容 Claude Code、Cursor 与 Prompt Cache 加速。',
    features: ['覆盖 Claude 全系 15 款主力与旗舰模型', '原生支持 Claude Code、Cursor 开箱即用', '长仓库 Prompt Cache 自动命中省流量', '晚高峰优先调度，支持企业专票/普票']
  },
  {
    id: 'openai',
    iconModel: 'gpt-4o',
    subTag: 'OpenAI 标准双协议',
    name: 'OpenAI 全能专线',
    badge: '企业首选',
    featured: true,
    monthlyPrice: 179,
    monthlyOrig: 229,
    daily: '25 Cr',
    weekly: '120 Cr',
    monthly: '420 Cr',
    description: '全量覆盖 GPT-5.6 / 6 / 6.1 / 6.2 旗舰对话与推理模型，适配 Codex、Cursor 及所有标准 SDK。',
    features: ['覆盖 GPT-5.6 ~ GPT-6.2 全系 15 款模型', '完整支持 Chat Completions 与 Responses', '免配置直连星河基座「AI 对话」操练场', '多源高可用冗余，单路异常自动无感切线']
  },
  {
    id: 'gemini',
    iconModel: 'gemini-2.5',
    subTag: 'Google 超长上下文',
    name: 'Gemini 多模态专线',
    badge: '超长窗口',
    featured: false,
    monthlyPrice: 169,
    monthlyOrig: 219,
    daily: '20 Cr',
    weekly: '100 Cr',
    monthly: '350 Cr',
    description: '覆盖 Gemini 4 全系超长上下文与多模态理解模型，适合论文精读、代码库全景理解与科研开发。',
    features: ['覆盖 gemini-4-hydrogen / carbon / neon 全系', '支持原生 Gemini v1beta 协议与超长上下文', '适合整库代码分析与海量文档一次性喂入', '支持多模态理解与高并发 API 接入']
  },
  {
    id: 'image',
    iconModel: 'gpt-image-2',
    subTag: '高速视觉创作节点',
    name: 'AI 创作生图专线',
    badge: '设计利器',
    featured: false,
    monthlyPrice: 129,
    monthlyOrig: 169,
    daily: '15 Cr',
    weekly: '80 Cr',
    monthly: '280 Cr',
    description: '专为电商主图、商业海报与设计团队打造，直连高速生图专用节点，生成失败不扣额度。',
    features: ['覆盖 GPT Image 1 ~ 2.6 全系 9 款生图模型', '支持文生图与上传参考图重绘（图生图）', '直连星河基座「AI 创作」工作台高清出图', '支持 1:1 / 3:4 / 16:9 商业海报精准出字']
  },
  {
    id: 'grok',
    iconModel: 'grok-4',
    subTag: 'xAI 极速低延迟',
    name: 'Grok 极速专线',
    badge: '秒级响应',
    featured: false,
    monthlyPrice: 129,
    monthlyOrig: 169,
    daily: '20 Cr',
    weekly: '100 Cr',
    monthly: '350 Cr',
    description: '低延迟高并发 xAI Grok 全系订阅，秒级首字响应，适合实时问答、资讯分析与深度推理。',
    features: ['覆盖 grok-4.5 / 4.6 / 4.7 全系高速模型', '端到端平均 1.5s–2.6s 极速响应体验', '兼容标准 OpenAI 协议与 AI 对话操练场', '高并发稳定输出，适合自动化工作流']
  },
  {
    id: 'deepseek',
    iconModel: 'deepseek-r1',
    subTag: '国产旗舰推理',
    name: 'DeepSeek 推理专线',
    badge: '中文利器',
    featured: false,
    monthlyPrice: 129,
    monthlyOrig: 169,
    daily: '15 Cr',
    weekly: '75 Cr',
    monthly: '260 Cr',
    description: '深度推理与中文创作利器，原生兼容 Claude Code 与 Anthropic 协议，高并发稳定不卡顿。',
    features: ['覆盖 deepseek-v4.1-flash 与 deepseek-v4-pro', '原生兼容 Anthropic / Claude Code 协议', '极佳中文逻辑推理与长文档总结能力', '全天候健康探活与自动线路守护']
  }
]

function getPlanPricing(plan: HomeSubscriptionPlan) {
  if (activeBillingCycle.value === 'quarterly') {
    const orig = plan.monthlyPrice * 3
    const price = Math.round(orig * 0.8)
    const perMonth = (price / 3).toFixed(1).replace(/\.0$/, '')
    return {
      price,
      originalPrice: orig,
      unit: '/ 季',
      effectiveHint: `折合仅 ¥${perMonth} / 月（90天）`,
      saveText: `8折 · 立省 ¥${orig - price}`,
      ctaLabel: `8折开通季卡（¥${price}）`
    }
  }
  if (activeBillingCycle.value === 'yearly') {
    const orig = plan.monthlyPrice * 12
    const price = Math.round(orig * 0.6)
    const perMonth = (price / 12).toFixed(1).replace(/\.0$/, '')
    return {
      price,
      originalPrice: orig,
      unit: '/ 年',
      effectiveHint: `折合仅 ¥${perMonth} / 月（365天）`,
      saveText: `6折 · 立省 ¥${orig - price}`,
      ctaLabel: `6折开通年卡（¥${price}）`
    }
  }
  return {
    price: plan.monthlyPrice,
    originalPrice: plan.monthlyOrig,
    unit: '/ 月',
    effectiveHint: '30 天灵活订阅，随时续费',
    saveText: `省 ¥${plan.monthlyOrig - plan.monthlyPrice}`,
    ctaLabel: `立即开通月卡（¥${plan.monthlyPrice}）`
  }
}

function handleSubscribeClick() {
  if (isAuthenticated.value) {
    router.push({ path: '/payment', query: { cycle: activeBillingCycle.value } })
  } else {
    openAuthModal('register')
  }
}
const userInitial = computed(() => {
  const user = authStore.user
  if (!user || !user.email) return ''
  return user.email.charAt(0).toUpperCase()
})

const currentYear = computed(() => new Date().getFullYear())

// ==================== Interactive Showcase State ====================

// Ecosystem TOP 10
const activeEcosystemId = ref(TOP_ECOSYSTEM_PROJECTS[0].id)
const activeEcosystem = computed(
  () => TOP_ECOSYSTEM_PROJECTS.find((p) => p.id === activeEcosystemId.value) ?? TOP_ECOSYSTEM_PROJECTS[0]
)

// Industry Solutions
const activeIndustryId = ref(INDUSTRY_SOLUTIONS[0].id)
const activeIndustry = computed(
  () => INDUSTRY_SOLUTIONS.find((s) => s.id === activeIndustryId.value) ?? INDUSTRY_SOLUTIONS[0]
)
const INDUSTRY_SLUG_MAP: Record<string, string> = {
  coding: 'coding',
  research: 'research',
  media: 'media-creation',
  education: 'education',
  agent: 'automation',
  rag: 'rag-embeddings',
  ecommerce: 'ecommerce',
  global: 'cross-border',
  support: 'customer-support',
  gaming: 'short-drama'
}
const activeIndustrySlug = computed(() => INDUSTRY_SLUG_MAP[activeIndustryId.value] || 'coding')

const activeSubConfigId = ref(INDUSTRY_SOLUTIONS[0].subConfigs[0].id)
const activeSubConfig = computed(
  () => activeIndustry.value.subConfigs.find((c) => c.id === activeSubConfigId.value) ?? activeIndustry.value.subConfigs[0]
)

const resolvedEnvLines = computed(() =>
  activeSubConfig.value.envLines.map((line) =>
    line
      .replace(/\{BASE_URL\}/g, displayApiBaseUrl.value)
      .replace(/\{BASE_ORIGIN\}/g, displayApiOrigin.value)
  )
)

function selectIndustry(id: string) {
  activeIndustryId.value = id
  const found = INDUSTRY_SOLUTIONS.find((s) => s.id === id)
  if (found?.subConfigs.length) {
    activeSubConfigId.value = found.subConfigs[0].id
  }
}

// Core Mechanisms
const mechanismTabs = [
  { id: 'usage', title: '使用方式', subtitle: 'API、对话、创作与 App', icon: 'key' },
  { id: 'routing', title: '智能选线', subtitle: '三档预设与自动换线', icon: 'bolt' },
  { id: 'pricing', title: '计价规则', subtitle: '官方封顶与分项透明', icon: 'chart' },
  { id: 'verify', title: '每日验真', subtitle: '上架核验与自动巡检', icon: 'shield' }
] as const
const activeMechanism = ref<(typeof mechanismTabs)[number]['id']>('usage')

const verificationChecks = [
  '模型/能力可信',
  '调用表现观察',
  '价格与缓存成本',
  '多源线路冗余能力',
  '异常退出与补位'
]

const privacyChips = [
  '加密传输',
  '权限隔离',
  '访问审计',
  '异常监测',
  '合规审核通道',
  '未授权商业化限制'
]

// FAQ Accordion (all 6 open by default matching infistar.cc)
const openFaqIds = ref<Set<string>>(new Set(FAQ_ITEMS.map((item) => item.id)))

function toggleFaq(id: string) {
  const next = new Set(openFaqIds.value)
  if (next.has(id)) {
    next.delete(id)
  } else {
    next.add(id)
  }
  openFaqIds.value = next
}

// Theme
function toggleTheme() {
  isDark.value = !isDark.value
  document.documentElement.classList.toggle('dark', isDark.value)
  localStorage.setItem('theme', isDark.value ? 'dark' : 'light')
}

function initTheme() {
  const savedTheme = localStorage.getItem('theme')
  if (
    savedTheme === 'dark' ||
    (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)
  ) {
    isDark.value = true
    document.documentElement.classList.add('dark')
  }
}

onMounted(() => {
  initTheme()
  handleScroll()
  window.addEventListener('scroll', handleScroll, { passive: true })
  authStore.checkAuth()
  if (!appStore.publicSettingsLoaded) {
    appStore.fetchPublicSettings()
  }
  loadLiveCoverageModels()
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
  if (vendorBubbleTimer) clearTimeout(vendorBubbleTimer)
})
</script>

<style scoped>
.home-page {
  font-family: 'Inter', 'HarmonyOS Sans SC', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
}

.home-nav-right :deep(button) {
  height: 32px;
  border-radius: 9999px;
}

.home-container {
  width: min(1240px, 100% - 32px);
  margin-left: auto;
  margin-right: auto;
}

@media (min-width: 768px) {
  .home-container {
    width: min(1240px, 100% - 64px);
  }
}

/* Exact Infistar Hero Right-Bleed Grid (1300px at 1440px: 660px left + 600px right film) */
.home-hero-grid {
  --hero-film-bleed: 0px;
  width: min(1240px, 100% - 32px);
  margin-left: auto;
  margin-right: auto;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-items: center;
  gap: 36px;
}

@media (min-width: 768px) {
  .home-hero-grid {
    width: min(1240px, 100% - 64px);
  }
}

@media (min-width: 1101px) {
  .home-hero-grid {
    --hero-film-bleed: clamp(0px, calc((100vw - 1240px) / 2 - 40px), 60px);
    width: calc(min(1240px, 100% - 64px) + var(--hero-film-bleed));
    margin-left: max(32px, calc((100vw - 1240px) / 2));
    margin-right: auto;
    grid-template-columns: minmax(0, 1fr) calc(clamp(420px, 40vw, 540px) + var(--hero-film-bleed));
    gap: 40px;
  }
}

/* Infistar Header Brand Tile & Gradient Wordmark */
.infistar-brand-tile {
  background: linear-gradient(135deg, #2563eb, #6366f1 60%, #8b5cf6);
}

.infistar-brand-tile::after {
  content: '';
  position: absolute;
  inset: -40% auto -40% -60%;
  width: 55%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.35), transparent);
  transform: rotate(24deg);
  animation: nav-sheen 5.2s ease-in-out infinite;
}

.infistar-brand-word {
  background: linear-gradient(92deg, #2563eb, #6366f1);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.dark .infistar-brand-word {
  background: linear-gradient(92deg, #60a5fa, #a5b4fc);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

/* Infistar Slanted Parallelogram AI Creation Plaque */
.canvas-nav-plaque {
  position: relative;
  overflow: hidden;
  clip-path: polygon(9px 0, 100% 0, calc(100% - 9px) 100%, 0 100%);
  background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 58%, #2563eb 100%);
  border: 1px solid rgba(165, 180, 252, 0.52);
  box-shadow: inset 0 1px rgba(255, 255, 255, 0.24), 0 3px 12px rgba(79, 70, 229, 0.22);
  filter: drop-shadow(0 3px 6px rgba(79, 70, 229, 0.24));
}

.canvas-nav-plaque::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(110deg, transparent 20%, rgba(255, 255, 255, 0.36) 50%, transparent 80%);
  transform: translateX(-120%);
  animation: nav-sheen 4.8s ease-in-out infinite;
}

@keyframes nav-sheen {
  0%, 62% {
    transform: translateX(-140%);
  }
  100% {
    transform: translateX(220%);
  }
}

.home-hero-title-accent {
  background: linear-gradient(90deg, #2563eb 0%, #7c3aed 52%, #0891b2 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.dark .home-hero-title-accent {
  background: linear-gradient(90deg, #60a5fa 0%, #a78bfa 52%, #38bdf8 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.home-model-more-count {
  background: linear-gradient(90deg, #2563eb 0%, #4f46e5 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.dark .home-model-more-count {
  background: linear-gradient(90deg, #60a5fa 0%, #a5b4fc 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.home-brand-gradient-text {
  background: linear-gradient(90deg, #2563eb 0%, #7c3aed 52%, #0891b2 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.dark .home-brand-gradient-text {
  background: linear-gradient(90deg, #60a5fa 0%, #a78bfa 52%, #38bdf8 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.home-card-icon {
  border-radius: 14px;
  background: linear-gradient(135deg, #2563eb 0%, #7c3aed 100%);
  box-shadow: 0 14px 22px -18px rgba(37, 99, 235, 0.78);
}

.home-cta-card {
  background: linear-gradient(120deg, rgba(37, 99, 235, 0.95), rgba(124, 58, 237, 0.92) 55%, rgba(6, 182, 212, 0.92));
}

/* Hero Badge Breathe */
.home-hero-badge {
  animation: home-hero-badge-breathe 3.5s ease-in-out infinite;
}

@keyframes home-hero-badge-breathe {
  0%, 100% {
    box-shadow: 0 0 0 0 rgba(79, 70, 229, 0.14);
  }
  50% {
    box-shadow: 0 0 0 6px rgba(79, 70, 229, 0.04);
  }
}

/* Dual-Direction Ecosystem Marquee */
.home-marquee-track {
  position: relative;
  display: flex;
  overflow: hidden;
  mask-image: linear-gradient(to right, transparent, black 8%, black 92%, transparent);
}

.home-marquee-group {
  display: flex;
  gap: 0.75rem;
  width: max-content;
}

.home-marquee-ltr .home-marquee-group {
  animation: home-marquee-ltr 34s linear infinite;
}

.home-marquee-rtl .home-marquee-group {
  animation: home-marquee-rtl 36s linear infinite;
}

.home-marquee-track:hover .home-marquee-group {
  animation-play-state: paused;
}

@keyframes home-marquee-ltr {
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(-50%);
  }
}

@keyframes home-marquee-rtl {
  from {
    transform: translateX(-50%);
  }
  to {
    transform: translateX(0);
  }
}

/* Staggered 45° Diamond Model Cards (Exact 126x126px, 28px radius) */
.home-diamond-card {
  width: 126px;
  height: 126px;
  transform: rotate(45deg);
  border-radius: 28px;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.96) 0%, rgba(255, 255, 255, 0.9) 56%, rgba(239, 248, 255, 0.88) 100%);
  border: 1px solid rgba(124, 143, 181, 0.22);
  box-shadow: 28px 32px 46px -36px rgba(37, 99, 235, 0.42);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
}

.dark .home-diamond-card {
  background: #0f172a;
  border-color: rgba(148, 163, 184, 0.16);
}

.home-diamond-card:hover {
  transform: rotate(45deg) translate(-3px, -3px);
  border-color: rgba(79, 70, 229, 0.45);
  box-shadow: 28px 34px 52px -28px rgba(79, 70, 229, 0.48);
}

.home-diamond-inner {
  transform: rotate(-45deg);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  width: 88px;
}

.home-vendor-bubble-arrow {
  position: absolute;
  bottom: -7px;
  left: 50%;
  width: 14px;
  height: 14px;
  transform: translateX(-50%) rotate(45deg);
  background: rgba(255, 255, 255, 0.96);
  border-right: 1px solid #d9e5fb;
  border-bottom: 1px solid #d9e5fb;
}

.dark .home-vendor-bubble-arrow {
  background: rgba(15, 23, 42, 0.96);
  border-right-color: #334155;
  border-bottom-color: #334155;
}

.vendor-bubble-enter-active,
.vendor-bubble-leave-active {
  transition: opacity 0.18s ease, transform 0.18s cubic-bezier(0.22, 1, 0.36, 1);
}

.vendor-bubble-enter-from,
.vendor-bubble-leave-to {
  opacity: 0;
  transform: translate(-50%, 8px) scale(0.97);
}
</style>
