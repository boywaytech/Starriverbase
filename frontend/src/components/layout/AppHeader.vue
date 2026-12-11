<template>
  <!-- Regular User: Single-Row Commercial Console Header with Homepage-Matched Colorful Nav Styles -->
  <header
    v-if="!authStore.isAdmin"
    class="fixed inset-x-0 top-0 z-40 border-b border-[#e4ecfb] bg-white/95 shadow-[0_6px_24px_-18px_rgba(37,99,235,0.2)] backdrop-blur-xl dark:border-dark-800 dark:bg-dark-900/95"
  >
    <div class="mx-auto flex h-[68px] max-w-[1400px] items-center gap-6 px-4 sm:px-6">
      <!-- Left Brand (Clicking stays in console dashboard) -->
      <router-link to="/dashboard" class="flex shrink-0 items-center gap-2.5 focus:outline-none">
        <div class="header-brand-tile relative flex h-[38px] w-[38px] shrink-0 items-center justify-center overflow-hidden rounded-[11px] shadow-[0_8px_18px_-10px_rgba(79,70,229,0.7)]">
          <img
            v-if="siteLogo"
            :src="siteLogo"
            alt="Logo"
            class="relative z-10 h-[28px] w-[28px] rounded-[7px] bg-white/95 object-contain p-0.5"
          />
          <svg v-else viewBox="0 0 32 32" class="relative z-10 h-[30px] w-[30px]" fill="none">
            <circle cx="16" cy="16" r="6.5" fill="#ffffff" />
            <ellipse cx="16" cy="16" rx="13" ry="4.8" transform="rotate(-24 16 16)" stroke="#e0e7ff" stroke-width="2" />
          </svg>
        </div>
        <div class="flex flex-col">
          <div class="flex items-center gap-1.5">
            <span class="header-brand-word text-[19px] font-black leading-[19px] tracking-[0.02em]">
              {{ siteName }}
            </span>
            <span class="inline-flex items-center rounded-md border border-[#d6e3ff] bg-[#eff4ff] px-1.5 py-[3px] text-[10.5px] font-bold leading-none text-[#2563eb] dark:border-indigo-500/30 dark:bg-indigo-500/20 dark:text-indigo-300">
              控制台
            </span>
          </div>
          <span class="mt-1 hidden text-[9.5px] font-medium leading-[9.5px] tracking-[0.16em] text-[#8b93a8] xl:block">
            企业级算力网关
          </span>
        </div>
      </router-link>

      <!-- Center-Left: Homepage-Style Flashy & Colorful Console Navigation -->
      <nav
        v-if="!appStore.backendModeEnabled"
        aria-label="控制台导航"
        class="ml-2 hidden items-center gap-6 whitespace-nowrap text-[14px] font-medium leading-5 text-[#0a0a0a] dark:text-slate-200 lg:flex xl:ml-6"
      >
        <router-link
          v-for="item in userConsoleNavItems"
          :key="item.path"
          :to="item.path"
          :data-tour="item.path === '/keys' ? 'sidebar-my-keys' : undefined"
          class="relative inline-flex items-center gap-1.5 transition-all duration-150"
          :class="getUserNavClass(item)"
        >
          <!-- Style 1: Angled Purple-Blue Gradient Plaque (Wallet / Recharge, matching Homepage "AI 创作") -->
          <template v-if="item.style === 'plaque'">
            <Icon name="creditCard" size="xs" class="shrink-0 text-white/95" />
            <span>{{ item.label }}</span>
          </template>

          <!-- Style 2: Vibrant Orange + Red Badge (Affiliate / Rebate, matching Homepage "模型覆盖 热门") -->
          <template v-else-if="item.style === 'hot'">
            <span>{{ item.label }}</span>
            <span class="inline-flex h-4 min-w-[28px] items-center justify-center rounded-full bg-gradient-to-r from-[#ef4444] to-[#f97316] px-1.5 text-[9.5px] font-bold leading-none text-white shadow-xs">
              返佣
            </span>
            <span
              v-if="isUserNavActive(item)"
              class="absolute inset-x-0 -bottom-2 h-[2.5px] rounded-full bg-gradient-to-r from-[#f97316] to-[#ef4444]"
            ></span>
          </template>

          <!-- Style 3: Bold Indigo with Icon (API Keys, matching Homepage "AI 对话") -->
          <template v-else-if="item.style === 'accent'">
            <Icon name="key" size="xs" class="shrink-0" />
            <span>{{ item.label }}</span>
            <span
              v-if="isUserNavActive(item)"
              class="absolute inset-x-0 -bottom-2 h-[2.5px] rounded-full bg-gradient-to-r from-[#4f46e5] to-[#06b6d4]"
            ></span>
          </template>

          <!-- Style 4: Live Pulsing Emerald Dot (Channels & Monitor) -->
          <template v-else-if="item.style === 'live'">
            <span class="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)] animate-pulse"></span>
            <span>{{ item.label }}</span>
            <span
              v-if="isUserNavActive(item)"
              class="absolute inset-x-0 -bottom-2 h-[2.5px] rounded-full bg-gradient-to-r from-[#10b981] to-[#2563eb]"
            ></span>
          </template>

          <!-- Style 5: Default Crisp Link with Icon -->
          <template v-else>
            <Icon v-if="item.icon" :name="item.icon" size="xs" class="shrink-0 opacity-80" />
            <span>{{ item.label }}</span>
            <span
              v-if="isUserNavActive(item)"
              class="absolute inset-x-0 -bottom-2 h-[2.5px] rounded-full bg-gradient-to-r from-[#2563eb] to-[#6366f1]"
            ></span>
          </template>
        </router-link>
      </nav>

      <!-- Right Controls (1:1 Homepage Rounded Pill Aesthetic) -->
      <div class="ml-auto flex shrink-0 items-center gap-2 sm:gap-2.5">
          <AnnouncementBell v-if="user" />

          <button
            type="button"
            class="hidden h-8 w-8 items-center justify-center rounded-full bg-[#f5f5f5]/80 text-[#0a0a0a] transition-colors hover:bg-slate-200/80 dark:bg-dark-800 dark:text-slate-300 dark:hover:bg-dark-700 sm:inline-flex"
            :title="isDark ? t('nav.lightMode') : t('nav.darkMode')"
            @click="toggleTheme"
          >
            <Icon v-if="isDark" name="sun" size="sm" class="text-amber-500" />
            <Icon v-else name="moon" size="sm" />
          </button>

          <SubscriptionProgressMini v-if="user && subscriptionFeatureEnabled" />

          <!-- Balance Pill -->
          <div
            v-if="user"
            class="group relative hidden items-center gap-1.5 rounded-full border border-[#dce6fb] bg-[#f4f7ff] px-3.5 py-1.5 shadow-xs dark:border-primary-800/40 dark:bg-primary-900/20 sm:flex"
          >
            <svg
              class="h-4 w-4 text-primary-600 dark:text-primary-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              stroke-width="1.5"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 00-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 01-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 003 15h-.75M15 10.5a3 3 0 11-6 0 3 3 0 016 0zm3 0h.008v.008H18V10.5zm-12 0h.008v.008H6V10.5z"
              />
            </svg>
            <span class="font-mono text-sm font-bold text-primary-700 dark:text-primary-300">
              {{ formatHeaderMoney(availableBalance) }}
            </span>
            <span
              v-if="frozenBalance > 0"
              class="rounded-full bg-amber-100 px-1.5 py-0.5 text-xs font-medium text-amber-700 dark:bg-amber-900/40 dark:text-amber-200"
            >
              {{ balanceFrozenLabel }}
            </span>
            <div
              class="pointer-events-none absolute right-0 top-full mt-2 hidden w-56 rounded-xl border border-gray-200 bg-white p-3 text-xs shadow-lg group-hover:block dark:border-dark-700 dark:bg-dark-800"
            >
              <div class="flex items-center justify-between">
                <span class="text-gray-500 dark:text-dark-400">{{ balanceAvailableText }}</span>
                <span class="font-medium text-gray-900 dark:text-white">{{ formatHeaderMoney(availableBalance) }}</span>
              </div>
              <div class="mt-2 flex items-center justify-between">
                <span class="text-gray-500 dark:text-dark-400">{{ balanceFrozenText }}</span>
                <span class="font-medium text-amber-700 dark:text-amber-200">{{ formatHeaderMoney(frozenBalance) }}</span>
              </div>
              <div class="mt-2 border-t border-gray-100 pt-2 dark:border-dark-700">
                <div class="flex items-center justify-between">
                  <span class="text-gray-500 dark:text-dark-400">{{ balanceTotalText }}</span>
                  <span class="font-semibold text-gray-900 dark:text-white">{{ formatHeaderMoney(totalBalance) }}</span>
                </div>
              </div>
            </div>
          </div>

          <!-- User Dropdown -->
          <div v-if="user" class="relative" ref="dropdownRef">
            <button
              @click="toggleDropdown"
              class="flex items-center gap-2 rounded-full bg-[#f5f5f5]/80 py-1 pl-1 pr-2.5 transition-colors hover:bg-slate-200/80 dark:bg-dark-800 dark:hover:bg-dark-700"
              :aria-label="t('common.userMenu')"
            >
              <div class="flex h-7 w-7 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-[#2563eb] to-[#6366f1] text-xs font-bold text-white">
                <img
                  v-if="avatarUrl"
                  :src="avatarUrl"
                  :alt="displayName"
                  class="h-full w-full object-cover"
                >
                <span v-else>{{ userInitials }}</span>
              </div>
              <span class="hidden max-w-[110px] truncate text-xs font-semibold text-[#0a0a0a] dark:text-white md:inline">
                {{ displayName }}
              </span>
              <Icon name="chevronDown" size="xs" class="hidden text-slate-400 md:block" />
            </button>

            <transition name="dropdown">
              <div v-if="dropdownOpen" class="dropdown right-0 mt-2 w-56">
                <div class="border-b border-gray-100 px-4 py-3 dark:border-dark-700">
                  <div class="text-sm font-medium text-gray-900 dark:text-white">
                    {{ displayName }}
                  </div>
                  <div class="text-xs text-gray-500 dark:text-dark-400">{{ user.email }}</div>
                </div>

                <div class="border-b border-gray-100 px-4 py-2 dark:border-dark-700 sm:hidden">
                  <div class="text-xs text-gray-500 dark:text-dark-400">
                    {{ t('common.balance') }}
                  </div>
                  <div class="text-sm font-semibold text-primary-600 dark:text-primary-400">
                    {{ formatHeaderMoney(availableBalance) }}
                  </div>
                </div>

                <div class="py-1">
                  <router-link to="/profile" @click="closeDropdown" class="dropdown-item">
                    <Icon name="user" size="sm" class="text-gray-400" />
                    {{ t('nav.profile') }}
                  </router-link>
                  <router-link to="/keys" @click="closeDropdown" class="dropdown-item">
                    <Icon name="key" size="sm" class="text-gray-400" />
                    {{ t('nav.apiKeys') }}
                  </router-link>
                  <router-link to="/home" @click="closeDropdown" class="dropdown-item">
                    <Icon name="home" size="sm" class="text-gray-400" />
                    返回官网首页
                  </router-link>
                </div>

                <div class="border-t border-gray-100 py-1 dark:border-dark-700">
                  <button
                    @click="handleLogout"
                    class="dropdown-item w-full text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20"
                  >
                    <Icon name="arrowLeft" size="sm" />
                    {{ t('nav.logout') }}
                  </button>
                </div>
              </div>
            </transition>
          </div>
        </div>
      </div>

      <!-- Mobile-Only Horizontal Scrollable Console Strip -->
      <div
        v-if="!appStore.backendModeEnabled"
        class="scrollbar-hide flex h-10 items-center gap-4 overflow-x-auto border-t border-slate-100 px-4 dark:border-dark-800 lg:hidden"
      >
        <router-link
          v-for="item in userConsoleNavItems"
          :key="item.path"
          :to="item.path"
          class="shrink-0 text-xs font-semibold transition-colors"
          :class="
            isUserNavActive(item)
              ? 'font-bold text-[#2563eb] dark:text-indigo-300'
              : 'text-slate-600 dark:text-slate-300'
          "
        >
          {{ item.label }}
        </router-link>
      </div>
  </header>

  <!-- Admin: Full-Width Topbar (Paired with Left Floating Dock Sidebar) -->
  <header
    v-else
    class="fixed inset-x-0 top-0 z-40 h-16 border-b border-[#e4ecfb] bg-white/95 shadow-[0_6px_24px_-18px_rgba(37,99,235,0.22)] backdrop-blur-xl dark:border-dark-800 dark:bg-dark-900/95"
  >
    <div class="flex h-16 items-center justify-between gap-3 px-3 sm:px-5 lg:px-6">
      <!-- Left: Mobile Menu Toggle + Brand Logo + Homepage Navigation Bar -->
      <div class="flex min-w-0 items-center gap-3 lg:gap-6">
        <button
          @click="toggleMobileSidebar"
          class="btn-ghost btn-icon lg:hidden"
          :aria-label="t('common.toggleMenu')"
        >
          <Icon name="menu" size="md" />
        </button>

        <!-- Unified Homepage Brand Logo (Clicking stays in admin dashboard) -->
        <router-link to="/admin/dashboard" class="flex shrink-0 items-center gap-2.5 focus:outline-none">
          <div class="header-brand-tile relative flex h-[36px] w-[36px] shrink-0 items-center justify-center overflow-hidden rounded-[10px] shadow-[0_8px_18px_-10px_rgba(79,70,229,0.7)]">
            <img
              v-if="siteLogo"
              :src="siteLogo"
              alt="Logo"
              class="relative z-10 h-[26px] w-[26px] rounded-[6px] bg-white/95 object-contain p-0.5"
            />
            <svg v-else viewBox="0 0 32 32" class="relative z-10 h-[28px] w-[28px]" fill="none">
              <circle cx="16" cy="16" r="6.5" fill="#ffffff" />
              <ellipse cx="16" cy="16" rx="13" ry="4.8" transform="rotate(-24 16 16)" stroke="#e0e7ff" stroke-width="2" />
            </svg>
          </div>
          <div class="flex flex-col">
            <div class="flex items-center gap-1.5">
              <span class="header-brand-word text-[17px] font-black leading-[17px] tracking-[0.02em]">
                {{ siteName }}
              </span>
              <span class="inline-flex items-center rounded-md border border-[#d6e3ff] bg-[#eff4ff] px-1.5 py-[3px] text-[11px] font-bold leading-none text-[#2563eb] dark:border-indigo-500/30 dark:bg-indigo-500/20 dark:text-indigo-300">
                控制台
              </span>
            </div>
            <span class="mt-0.5 hidden text-[9.5px] font-medium leading-[10px] tracking-[0.14em] text-[#8b93a8] sm:block">
              企业级算力网关
            </span>
          </div>
        </router-link>

        <!-- Vertical Divider -->
        <span class="hidden h-5 w-px bg-[#e4ecfb] dark:bg-dark-700 lg:block"></span>

        <!-- Admin Homepage Navigation -->
        <nav class="hidden items-center gap-5 whitespace-nowrap text-[14px] font-medium leading-5 text-[#0a0a0a] dark:text-slate-200 lg:flex">
          <router-link
            to="/home"
            class="transition-colors hover:text-[#4f46e5] dark:hover:text-indigo-400"
          >
            首页
          </router-link>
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
            class="header-nav-plaque inline-flex min-h-[26px] items-center justify-center px-4 py-[3px] text-[13px] font-extrabold leading-[18px] tracking-[0.02em] text-white"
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
              class="absolute left-0 top-full z-50 mt-3 w-[min(620px,calc(100vw-24px))] rounded-[18px] border border-slate-200/80 bg-white p-2.5 shadow-2xl ring-1 ring-slate-900/5 dark:border-slate-800 dark:bg-slate-900"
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

          <router-link
            to="/home#models"
            class="hidden items-center gap-1.5 font-extrabold text-[#f97316] transition-colors hover:text-[#e11d48] xl:inline-flex"
          >
            <span>模型覆盖</span>
            <span class="inline-flex h-4 min-w-[26px] items-center justify-center rounded-full bg-[#ef4444] px-1.5 text-[9.5px] font-bold leading-none text-white">
              热门
            </span>
          </router-link>

          <a
            v-if="docUrl"
            :href="docUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="hidden transition-colors hover:text-[#4f46e5] dark:hover:text-indigo-400 2xl:inline-flex"
          >
            {{ t('nav.docs') }}
          </a>
        </nav>
      </div>

      <!-- Right: Announcements + Language + Subscriptions + Balance + User Dropdown -->
      <div class="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
        <!-- Announcement Bell -->
        <AnnouncementBell v-if="user" />

        <!-- Subscription Progress (for users with active subscriptions; not mounted at all when the feature is off) -->
        <SubscriptionProgressMini v-if="user && subscriptionFeatureEnabled" />

        <!-- Balance Display -->
        <div
          v-if="user"
          class="group relative hidden items-center gap-2 rounded-full border border-[#dce6fb] bg-[#f4f7ff] px-3.5 py-1.5 shadow-xs dark:border-primary-800/40 dark:bg-primary-900/20 sm:flex"
        >
          <svg
            class="h-4 w-4 text-primary-600 dark:text-primary-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            stroke-width="1.5"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 00-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 01-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 003 15h-.75M15 10.5a3 3 0 11-6 0 3 3 0 016 0zm3 0h.008v.008H18V10.5zm-12 0h.008v.008H6V10.5z"
            />
          </svg>
          <span class="text-sm font-semibold text-primary-700 dark:text-primary-300">
            {{ formatHeaderMoney(availableBalance) }}
          </span>
          <span
            v-if="frozenBalance > 0"
            class="rounded-full bg-amber-100 px-1.5 py-0.5 text-xs font-medium text-amber-700 dark:bg-amber-900/40 dark:text-amber-200"
          >
            {{ balanceFrozenLabel }}
          </span>
          <div
            class="pointer-events-none absolute right-0 top-full mt-2 hidden w-56 rounded-lg border border-gray-200 bg-white p-3 text-xs shadow-lg group-hover:block dark:border-dark-700 dark:bg-dark-800"
          >
            <div class="flex items-center justify-between">
              <span class="text-gray-500 dark:text-dark-400">{{ balanceAvailableText }}</span>
              <span class="font-medium text-gray-900 dark:text-white">{{ formatHeaderMoney(availableBalance) }}</span>
            </div>
            <div class="mt-2 flex items-center justify-between">
              <span class="text-gray-500 dark:text-dark-400">{{ balanceFrozenText }}</span>
              <span class="font-medium text-amber-700 dark:text-amber-200">{{ formatHeaderMoney(frozenBalance) }}</span>
            </div>
            <div class="mt-2 border-t border-gray-100 pt-2 dark:border-dark-700">
              <div class="flex items-center justify-between">
                <span class="text-gray-500 dark:text-dark-400">{{ balanceTotalText }}</span>
                <span class="font-semibold text-gray-900 dark:text-white">{{ formatHeaderMoney(totalBalance) }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- User Dropdown -->
        <div v-if="user" class="relative" ref="dropdownRef">
          <button
            @click="toggleDropdown"
            class="flex items-center gap-2 rounded-xl p-1.5 transition-colors hover:bg-gray-100 dark:hover:bg-dark-800"
            :aria-label="t('common.userMenu')"
          >
            <div class="flex h-8 w-8 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-primary-600 to-indigo-600 text-sm font-semibold text-white shadow-md shadow-primary-600/20">
              <img
                v-if="avatarUrl"
                :src="avatarUrl"
                :alt="displayName"
                class="h-full w-full object-cover"
              >
              <span v-else>{{ userInitials }}</span>
            </div>
            <div class="hidden text-left md:block">
              <div class="text-sm font-medium text-gray-900 dark:text-white">
                {{ displayName }}
              </div>
              <div class="text-xs text-gray-500 dark:text-dark-400">
                {{ t('admin.users.roles.' + user.role) }}
              </div>
            </div>
            <Icon name="chevronDown" size="sm" class="hidden text-gray-400 md:block" />
          </button>

          <!-- Dropdown Menu -->
          <transition name="dropdown">
            <div v-if="dropdownOpen" class="dropdown right-0 mt-2 w-56">
              <!-- User Info -->
              <div class="border-b border-gray-100 px-4 py-3 dark:border-dark-700">
                <div class="text-sm font-medium text-gray-900 dark:text-white">
                  {{ displayName }}
                </div>
                <div class="text-xs text-gray-500 dark:text-dark-400">{{ user.email }}</div>
              </div>

              <!-- Balance (mobile only) -->
              <div class="border-b border-gray-100 px-4 py-2 dark:border-dark-700 sm:hidden">
                <div class="text-xs text-gray-500 dark:text-dark-400">
                  {{ t('common.balance') }}
                </div>
                <div class="text-sm font-semibold text-primary-600 dark:text-primary-400">
                  {{ formatHeaderMoney(availableBalance) }}
                </div>
                <div v-if="frozenBalance > 0" class="mt-1 text-xs text-amber-600 dark:text-amber-300">
                  {{ balanceFrozenText }} {{ formatHeaderMoney(frozenBalance) }}
                </div>
              </div>

              <div class="py-1">
                <router-link to="/profile" @click="closeDropdown" class="dropdown-item">
                  <Icon name="user" size="sm" />
                  {{ t('nav.profile') }}
                </router-link>

                <router-link to="/keys" @click="closeDropdown" class="dropdown-item">
                  <Icon name="key" size="sm" />
                  {{ t('nav.apiKeys') }}
                </router-link>

                <a
                  v-if="authStore.isAdmin"
                  href="https://github.com/Wei-Shaw/sub2api"
                  target="_blank"
                  rel="noopener noreferrer"
                  @click="closeDropdown"
                  class="dropdown-item"
                >
                  <svg class="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                    <path
                      fill-rule="evenodd"
                      clip-rule="evenodd"
                      d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.604-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z"
                    />
                  </svg>
                  {{ t('nav.github') }}
                </a>

              </div>

              <!-- Contact Support (only show if configured) -->
              <div
                v-if="contactInfo"
                class="border-t border-gray-100 px-4 py-2.5 dark:border-dark-700"
              >
                <div class="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                  <svg
                    class="h-3.5 w-3.5 flex-shrink-0"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    stroke-width="1.5"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 01-.825-.242m9.345-8.334a2.126 2.126 0 00-.476-.095 48.64 48.64 0 00-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0011.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155"
                    />
                  </svg>
                  <span>{{ t('common.contactSupport') }}:</span>
                  <span class="font-medium text-gray-700 dark:text-gray-300">{{
                    contactInfo
                  }}</span>
                </div>
              </div>

              <div v-if="showOnboardingButton" class="border-t border-gray-100 py-1 dark:border-dark-700">
                <button @click="handleReplayGuide" class="dropdown-item w-full">
                  <svg class="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                    <path
                      d="M12 2a10 10 0 100 20 10 10 0 000-20zm0 14a1 1 0 110 2 1 1 0 010-2zm1.07-7.75c0-.6-.49-1.25-1.32-1.25-.7 0-1.22.4-1.43 1.02a1 1 0 11-1.9-.62A3.41 3.41 0 0111.8 5c2.02 0 3.25 1.4 3.25 2.9 0 2-1.83 2.55-2.43 3.12-.43.4-.47.75-.47 1.23a1 1 0 01-2 0c0-1 .16-1.82 1.1-2.7.69-.64 1.82-1.05 1.82-2.06z"
                    />
                  </svg>
                  {{ $t('onboarding.restartTour') }}
                </button>
              </div>

              <div class="border-t border-gray-100 py-1 dark:border-dark-700">
                <button
                  @click="handleLogout"
                  class="dropdown-item w-full text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20"
                >
                  <svg
                    class="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    stroke-width="1.5"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15M12 9l-3 3m0 0l3 3m-3-3h12.75"
                    />
                  </svg>
                  {{ t('nav.logout') }}
                </button>
              </div>
            </div>
          </transition>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useAppStore, useAuthStore, useOnboardingStore } from '@/stores'
import SubscriptionProgressMini from '@/components/common/SubscriptionProgressMini.vue'
import AnnouncementBell from '@/components/common/AnnouncementBell.vue'
import Icon from '@/components/icons/Icon.vue'
import { sanitizeUrl } from '@/utils/url'
import { FeatureFlags, isFeatureFlagEnabled } from '@/utils/featureFlags'
import { USE_CASES_LIST } from '@/views/use-cases/useCasesData'
import { useBatchImageAccess } from '@/composables/useBatchImageAccess'

interface UserConsoleNavItem {
  path: string
  label: string
  icon?: 'home' | 'grid' | 'chart' | 'sparkles'
  style?: 'default' | 'accent' | 'live' | 'plaque' | 'hot'
  matchPaths?: string[]
  hideInSimpleMode?: boolean
  visible?: boolean
}

const router = useRouter()
const route = useRoute()
const { t } = useI18n()
const appStore = useAppStore()
const authStore = useAuthStore()
const onboardingStore = useOnboardingStore()
const { canUseBatchImage, refreshBatchImageAccess } = useBatchImageAccess()

const user = computed(() => authStore.user)
const dropdownOpen = ref(false)
const dropdownRef = ref<HTMLElement | null>(null)
const industryMenuOpen = ref(false)
let industryCloseTimer: ReturnType<typeof setTimeout> | null = null

const isDark = ref(
  typeof document !== 'undefined' && document.documentElement.classList.contains('dark'),
)

function toggleTheme() {
  isDark.value = !isDark.value
  document.documentElement.classList.toggle('dark', isDark.value)
  localStorage.setItem('theme', isDark.value ? 'dark' : 'light')
}

function openIndustryMenu() {
  if (industryCloseTimer) {
    clearTimeout(industryCloseTimer)
    industryCloseTimer = null
  }
  industryMenuOpen.value = true
}

function scheduleCloseIndustryMenu() {
  industryCloseTimer = setTimeout(() => {
    industryMenuOpen.value = false
  }, 150)
}

const paymentEnabled = computed(() => isFeatureFlagEnabled(FeatureFlags.payment) !== false)
const availableChannelsEnabled = computed(() => isFeatureFlagEnabled(FeatureFlags.availableChannels) !== false)
const channelMonitorEnabled = computed(() => isFeatureFlagEnabled(FeatureFlags.channelMonitor) !== false)
const affiliateEnabled = computed(() => isFeatureFlagEnabled(FeatureFlags.affiliate) !== false)

const customMenuItemsForUser = computed(() => {
  const items = appStore.cachedPublicSettings?.custom_menu_items ?? []
  return items
    .filter((item) => item.visibility === 'user')
    .sort((a, b) => a.sort_order - b.sort_order)
})

const userConsoleNavItems = computed<UserConsoleNavItem[]>(() => {
  const channelsEntryPath = !availableChannelsEnabled.value ? '/monitor' : '/available-channels'
  const walletEntryPath = !paymentEnabled.value ? '/redeem' : '/purchase'

  const base: UserConsoleNavItem[] = [
    { path: '/home', label: '返回官网', icon: 'home', style: 'default', visible: true },
    { path: '/dashboard', label: t('nav.dashboard'), icon: 'grid', style: 'default', visible: true },
    {
      path: '/keys',
      label: t('nav.apiKeys'),
      style: 'accent',
      matchPaths: ['/keys', '/settings/mcp'],
      visible: true,
    },
    { path: '/usage', label: t('nav.usage'), icon: 'chart', style: 'default', hideInSimpleMode: true, visible: true },
    {
      path: channelsEntryPath,
      label: '渠道与监控',
      style: 'live',
      matchPaths: ['/available-channels', '/monitor'],
      visible: availableChannelsEnabled.value || channelMonitorEnabled.value,
    },
    {
      path: walletEntryPath,
      label: '订阅与账单',
      style: 'plaque',
      matchPaths: ['/purchase', '/redeem', '/subscriptions', '/orders'],
      hideInSimpleMode: true,
      visible: true,
    },
    {
      path: '/affiliate',
      label: t('nav.affiliate'),
      style: 'hot',
      hideInSimpleMode: true,
      visible: affiliateEnabled.value,
    },
    {
      path: '/batch-image',
      label: t('nav.batchImage'),
      icon: 'sparkles',
      style: 'default',
      hideInSimpleMode: true,
      visible: canUseBatchImage.value,
    },
    ...customMenuItemsForUser.value.map(
      (item): UserConsoleNavItem => ({
        path: `/custom/${item.id}`,
        label: item.label,
        style: 'default',
        visible: true,
      }),
    ),
  ]

  return base.filter((item) => {
    if (item.visible === false) return false
    if (authStore.isSimpleMode && item.hideInSimpleMode) return false
    return true
  })
})

function isUserNavActive(item: UserConsoleNavItem): boolean {
  const paths = item.matchPaths?.length ? item.matchPaths : [item.path]
  return paths.some((p) => route.path === p || route.path.startsWith(`${p}/`))
}

function getUserNavClass(item: UserConsoleNavItem): string {
  const active = isUserNavActive(item)
  if (item.style === 'plaque') {
    return active
      ? 'header-nav-plaque min-h-[28px] px-4 py-1 text-[13px] font-extrabold text-white ring-2 ring-blue-400/40 brightness-110'
      : 'header-nav-plaque min-h-[28px] px-4 py-1 text-[13px] font-extrabold text-white hover:brightness-110'
  }
  if (item.style === 'hot') {
    return 'font-extrabold text-[#f97316] hover:text-[#e11d48]'
  }
  if (item.style === 'accent') {
    return active
      ? 'font-extrabold text-[#2563eb] dark:text-indigo-300'
      : 'font-bold text-[#4f46e5] hover:text-[#10b981] dark:text-indigo-400'
  }
  if (item.style === 'live') {
    return active
      ? 'font-bold text-emerald-600 dark:text-emerald-400'
      : 'font-semibold text-slate-800 hover:text-emerald-600 dark:text-slate-200 dark:hover:text-emerald-400'
  }
  return active
    ? 'font-bold text-[#2563eb] dark:text-indigo-400'
    : 'text-[#0a0a0a] hover:text-[#4f46e5] dark:text-slate-200 dark:hover:text-indigo-400'
}
const contactInfo = computed(() => appStore.contactInfo)
const siteName = computed(() => appStore.cachedPublicSettings?.site_name || appStore.siteName || '星河基座')
const siteLogo = computed(() =>
  sanitizeUrl(appStore.cachedPublicSettings?.site_logo || appStore.siteLogo || '', {
    allowRelative: true,
    allowDataUrl: true,
  }),
)
const docUrl = computed(() => sanitizeUrl(appStore.docUrl))
const avatarUrl = computed(() => user.value?.avatar_url?.trim() || '')
const availableBalance = computed(() => Number(user.value?.balance || 0))
const frozenBalance = computed(() => Number(user.value?.frozen_balance || 0))
const totalBalance = computed(() => availableBalance.value + frozenBalance.value)
const balanceAvailableText = computed(() => t('common.availableBalance') === 'common.availableBalance' ? '可用 Credits' : t('common.availableBalance'))
const balanceFrozenText = computed(() => t('common.frozenBalance') === 'common.frozenBalance' ? '冻结 Credits' : t('common.frozenBalance'))
const balanceTotalText = computed(() => t('common.totalBalance') === 'common.totalBalance' ? '总 Credits' : t('common.totalBalance'))
const balanceFrozenLabel = computed(() => `${balanceFrozenText.value} ${formatHeaderMoney(frozenBalance.value)}`)

// 只在标准模式的管理员下显示新手引导按钮
const showOnboardingButton = computed(() => {
  return !authStore.isSimpleMode && user.value?.role === 'admin'
})

const userInitials = computed(() => {
  if (!user.value) return ''
  // Prefer username, fallback to email
  if (user.value.username) {
    return user.value.username.substring(0, 2).toUpperCase()
  }
  if (user.value.email) {
    // Get the part before @ and take first 2 chars
    const localPart = user.value.email.split('@')[0]
    return localPart.substring(0, 2).toUpperCase()
  }
  return ''
})

const displayName = computed(() => {
  if (!user.value) return ''
  return user.value.username || user.value.email?.split('@')[0] || ''
})

// 订阅功能关闭时不挂载顶栏订阅徽章（组件 onMounted 会拉取订阅接口）。
const subscriptionFeatureEnabled = computed(() => isFeatureFlagEnabled(FeatureFlags.subscription))

function toggleMobileSidebar() {
  appStore.toggleMobileSidebar()
}

function toggleDropdown() {
  dropdownOpen.value = !dropdownOpen.value
}

function closeDropdown() {
  dropdownOpen.value = false
}

async function handleLogout() {
  closeDropdown()
  try {
    await authStore.logout()
  } catch (error) {
    // Ignore logout errors - still redirect to login
    console.error('Logout error:', error)
  }
  await router.push('/login')
}

function handleReplayGuide() {
  closeDropdown()
  onboardingStore.replay()
}

function formatHeaderMoney(value: number) {
  if (!Number.isFinite(value)) return '0.00 Credits'
  return `${value.toFixed(2)} Credits`
}

function handleClickOutside(event: MouseEvent) {
  if (dropdownRef.value && !dropdownRef.value.contains(event.target as Node)) {
    closeDropdown()
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
  if (!authStore.isAdmin) {
    void refreshBatchImageAccess()
  }
})

onBeforeUnmount(() => {
  document.removeEventListener('click', handleClickOutside)
  if (industryCloseTimer) clearTimeout(industryCloseTimer)
})
</script>

<style scoped>
.header-brand-tile {
  background: linear-gradient(135deg, #2563eb, #6366f1 60%, #8b5cf6);
}

.header-brand-word {
  background: linear-gradient(92deg, #2563eb, #6366f1);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.header-nav-plaque {
  position: relative;
  overflow: hidden;
  clip-path: polygon(9px 0, 100% 0, calc(100% - 9px) 100%, 0 100%);
  background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 58%, #2563eb 100%);
  border: 1px solid rgba(165, 180, 252, 0.52);
  filter: drop-shadow(0 3px 6px rgba(79, 70, 229, 0.24));
}

.dropdown-enter-active,
.dropdown-leave-active {
  transition: all 0.2s ease;
}

.dropdown-enter-from,
.dropdown-leave-to {
  opacity: 0;
  transform: scale(0.95) translateY(-4px);
}
</style>
