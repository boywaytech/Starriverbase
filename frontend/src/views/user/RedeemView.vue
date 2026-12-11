<template>
  <AppLayout>
    <div class="w-full space-y-5">
      <!-- 1. Full-Width Light Commercial Voucher & Account Asset Hero -->
      <section
        class="relative overflow-hidden rounded-[24px] border border-[#dce6fb] bg-gradient-to-br from-white via-[#f7faff] to-[#edf3ff] p-6 text-slate-900 shadow-[0_20px_48px_-28px_rgba(37,99,235,0.2)] dark:border-dark-700 dark:from-dark-900 dark:via-dark-900 dark:to-dark-800 dark:text-white sm:p-7"
      >
        <div class="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-blue-500/10 blur-3xl"></div>
        <div class="pointer-events-none absolute -bottom-20 left-1/4 h-56 w-56 rounded-full bg-indigo-500/10 blur-3xl"></div>
        <div class="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(37,99,235,0.08)_1px,transparent_1px)] bg-[size:22px_22px] opacity-60 dark:opacity-20"></div>

        <div class="relative z-10 grid gap-6 lg:grid-cols-12 lg:items-center">
          <!-- Left: Commercial Value Copy & Supported Voucher Types -->
          <div class="space-y-4 lg:col-span-7">
            <div class="flex flex-wrap items-center gap-2">
              <span
                class="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50/90 px-3 py-1 text-[11px] font-bold text-blue-700 dark:border-blue-500/30 dark:bg-blue-500/15 dark:text-blue-200"
              >
                <span class="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500"></span>
                卡密兑换与权益中心
              </span>
              <span
                class="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-300"
              >
                <Icon name="bolt" size="xs" />
                核销实时到账
              </span>
            </div>

            <div>
              <h2 class="text-[24px] font-black tracking-tight text-slate-900 dark:text-white sm:text-[26px]">
                卡密兑换与账户权益核销
              </h2>
              <p class="mt-1.5 max-w-2xl text-[13.5px] leading-relaxed text-slate-600 dark:text-slate-300">
                一站式核销账户余额卡密、并发扩容码与企业专属订阅码。验证通过后毫秒级实时入账并自动刷新当前额度，支持全平台所有前沿大模型即时调用。
              </p>
            </div>

            <!-- Supported Voucher Type Pills -->
            <div class="flex flex-wrap items-center gap-2.5 pt-0.5">
              <div
                class="inline-flex items-center gap-2 rounded-xl border border-[#dce6fb] bg-white/90 px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-xs dark:border-dark-700 dark:bg-dark-800/80 dark:text-slate-200"
              >
                <span class="flex h-5 w-5 items-center justify-center rounded-md bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400">
                  <Icon name="dollar" size="xs" />
                </span>
                <span>余额卡密</span>
              </div>
              <div
                class="inline-flex items-center gap-2 rounded-xl border border-[#dce6fb] bg-white/90 px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-xs dark:border-dark-700 dark:bg-dark-800/80 dark:text-slate-200"
              >
                <span class="flex h-5 w-5 items-center justify-center rounded-md bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400">
                  <Icon name="bolt" size="xs" />
                </span>
                <span>并发扩容码</span>
              </div>
              <div
                class="inline-flex items-center gap-2 rounded-xl border border-[#dce6fb] bg-white/90 px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-xs dark:border-dark-700 dark:bg-dark-800/80 dark:text-slate-200"
              >
                <span class="flex h-5 w-5 items-center justify-center rounded-md bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400">
                  <Icon name="sparkles" size="xs" />
                </span>
                <span>专属订阅码</span>
              </div>
            </div>
          </div>

          <!-- Right: Live Account Asset Overview Card -->
          <div class="lg:col-span-5">
            <div
              class="rounded-2xl border border-[#dce6fb] bg-white/95 p-5 shadow-[0_14px_34px_-22px_rgba(37,99,235,0.28)] backdrop-blur-md dark:border-dark-700 dark:bg-dark-800/90"
            >
              <div class="flex items-center justify-between gap-2">
                <div class="flex items-center gap-2.5">
                  <span
                    class="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-sm"
                  >
                    <Icon name="creditCard" size="sm" />
                  </span>
                  <div>
                    <p class="text-xs font-semibold text-slate-700 dark:text-slate-200">
                      {{ t('redeem.currentBalance') }}
                    </p>
                    <p class="text-[11px] text-slate-400 dark:text-dark-400">实时可用算力额度</p>
                  </div>
                </div>
                <span
                  class="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-300"
                >
                  永不过期
                </span>
              </div>

              <div class="mt-4 flex items-baseline justify-between gap-3">
                <p class="font-mono text-3xl font-black tracking-tight text-slate-900 tabular-nums dark:text-white sm:text-[34px]">
                  {{ user?.balance?.toFixed(2) || '0.00' }} <span class="text-base font-bold text-emerald-600 dark:text-emerald-400">Credits</span>
                </p>
                <span class="rounded-lg bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700 dark:bg-blue-500/15 dark:text-blue-300">
                  {{ t('redeem.concurrency') }}: {{ user?.concurrency || 0 }} {{ t('redeem.requests') }}
                </span>
              </div>

              <div class="mt-4 grid grid-cols-2 gap-2.5 border-t border-slate-100 pt-3.5 dark:border-dark-700">
                <router-link
                  to="/purchase"
                  class="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl bg-[#f4f7ff] text-xs font-bold text-[#2563eb] transition-colors hover:bg-[#e5eeff] dark:bg-dark-700 dark:text-indigo-300 dark:hover:bg-dark-600"
                >
                  <Icon name="creditCard" size="xs" />
                  <span>在线充值额度</span>
                </router-link>
                <router-link
                  to="/affiliate"
                  class="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-700 transition-colors hover:border-blue-300 hover:text-blue-700 dark:border-dark-600 dark:bg-dark-800 dark:text-slate-200 dark:hover:bg-dark-700"
                >
                  <Icon name="gift" size="xs" />
                  <span>邀请好友赚额度</span>
                </router-link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 2. Full-Width Redeem Workbench & Rules Grid -->
      <section class="grid gap-5 lg:grid-cols-12">
        <!-- Left: Redeem Form + Instant Receipt / Alert -->
        <div class="card flex flex-col justify-between p-6 lg:col-span-7">
          <div>
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="flex items-center gap-3">
                <span
                  class="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#2563eb] to-[#4f46e5] text-white shadow-sm"
                >
                  <Icon name="gift" size="md" />
                </span>
                <div>
                  <h3 class="text-base font-bold text-slate-900 dark:text-white">
                    {{ t('redeem.redeemCodeLabel') }}
                  </h3>
                  <p class="text-xs text-slate-500 dark:text-dark-400">
                    {{ t('redeem.redeemCodeHint') }}
                  </p>
                </div>
              </div>

              <button
                type="button"
                class="inline-flex items-center gap-1.5 rounded-xl border border-[#dce6fb] bg-[#f7faff] px-3 py-1.5 text-xs font-semibold text-blue-700 transition-colors hover:bg-blue-50 dark:border-dark-600 dark:bg-dark-800 dark:text-blue-300 dark:hover:bg-dark-700"
                :disabled="submitting"
                @click="pasteFromClipboard"
              >
                <Icon name="clipboard" size="xs" />
                <span>粘贴卡密</span>
              </button>
            </div>

            <form @submit.prevent="handleRedeem" class="mt-5 space-y-4">
              <div>
                <label for="code" class="sr-only">
                  {{ t('redeem.redeemCodeLabel') }}
                </label>
                <div class="relative">
                  <div class="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
                    <Icon name="key" size="md" class="text-blue-500/80 dark:text-blue-400" />
                  </div>
                  <input
                    id="code"
                    v-model="redeemCode"
                    type="text"
                    required
                    autocomplete="off"
                    :placeholder="t('redeem.redeemCodePlaceholder')"
                    :disabled="submitting"
                    class="input h-13 rounded-2xl border-[#d6e3ff] bg-[#f9fbff] pl-12 pr-20 font-mono text-base font-semibold tracking-wider text-slate-900 focus:bg-white dark:border-dark-700 dark:bg-dark-900 dark:text-white"
                  />
                  <button
                    v-if="redeemCode && !submitting"
                    type="button"
                    class="absolute inset-y-0 right-3 my-auto h-7 rounded-lg px-2 text-xs font-medium text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-dark-700 dark:hover:text-white"
                    @click="redeemCode = ''"
                  >
                    清空
                  </button>
                </div>
              </div>

              <div class="flex flex-col gap-3 sm:flex-row sm:items-center">
                <button
                  type="submit"
                  :disabled="!redeemCode || submitting"
                  class="btn btn-primary h-12 w-full rounded-2xl text-sm font-bold shadow-[0_12px_26px_-10px_rgba(37,99,235,0.65)] sm:flex-1"
                >
                  <svg
                    v-if="submitting"
                    class="-ml-1 mr-2 h-5 w-5 animate-spin"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      class="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      stroke-width="4"
                    ></circle>
                    <path
                      class="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  <Icon v-else name="checkCircle" size="md" class="mr-1.5" />
                  {{ submitting ? t('redeem.redeeming') : t('redeem.redeemButton') }}
                </button>
              </div>
            </form>
          </div>

          <!-- Success Receipt -->
          <transition name="fade">
            <div
              v-if="redeemResult"
              class="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50/90 p-5 dark:border-emerald-800/50 dark:bg-emerald-900/20"
            >
              <div class="flex items-start gap-3.5">
                <div
                  class="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-400"
                >
                  <Icon name="checkCircle" size="md" />
                </div>
                <div class="min-w-0 flex-1">
                  <h4 class="text-sm font-bold text-emerald-800 dark:text-emerald-300">
                    {{ t('redeem.redeemSuccess') }}
                  </h4>
                  <p class="mt-1 text-sm text-emerald-700 dark:text-emerald-400">
                    {{ redeemResult.message }}
                  </p>
                  <div class="mt-3 flex flex-wrap gap-2">
                    <span
                      v-if="redeemResult.type === 'balance'"
                      class="inline-flex items-center rounded-lg bg-white/90 px-2.5 py-1 font-mono text-xs font-bold text-emerald-700 shadow-xs dark:bg-dark-800 dark:text-emerald-300"
                    >
                      {{ t('redeem.added') }}: {{ redeemResult.value.toFixed(2) }} Credits
                    </span>
                    <span
                      v-else-if="redeemResult.type === 'concurrency'"
                      class="inline-flex items-center rounded-lg bg-white/90 px-2.5 py-1 font-mono text-xs font-bold text-blue-700 shadow-xs dark:bg-dark-800 dark:text-blue-300"
                    >
                      {{ t('redeem.added') }}: {{ redeemResult.value }} {{ t('redeem.concurrentRequests') }}
                    </span>
                    <span
                      v-else-if="redeemResult.type === 'subscription'"
                      class="inline-flex items-center rounded-lg bg-white/90 px-2.5 py-1 text-xs font-bold text-indigo-700 shadow-xs dark:bg-dark-800 dark:text-indigo-300"
                    >
                      {{ t('redeem.subscriptionAssigned') }}
                      <span v-if="redeemResult.group_name"> - {{ redeemResult.group_name }}</span>
                      <span v-if="redeemResult.validity_days">
                        ({{ t('redeem.subscriptionDays', { days: redeemResult.validity_days }) }})
                      </span>
                    </span>
                    <span
                      v-if="redeemResult.new_balance !== undefined"
                      class="inline-flex items-center rounded-lg bg-emerald-100/80 px-2.5 py-1 font-mono text-xs font-semibold text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-200"
                    >
                      {{ t('redeem.newBalance') }}: {{ redeemResult.new_balance.toFixed(2) }} Credits
                    </span>
                    <span
                      v-if="redeemResult.new_concurrency !== undefined"
                      class="inline-flex items-center rounded-lg bg-blue-100/80 px-2.5 py-1 font-mono text-xs font-semibold text-blue-800 dark:bg-blue-900/40 dark:text-blue-200"
                    >
                      {{ t('redeem.newConcurrency') }}: {{ redeemResult.new_concurrency }} {{ t('redeem.requests') }}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </transition>

          <!-- Error Alert -->
          <transition name="fade">
            <div
              v-if="errorMessage"
              class="mt-5 rounded-2xl border border-red-200 bg-red-50/90 p-5 dark:border-red-800/50 dark:bg-red-900/20"
            >
              <div class="flex items-start gap-3.5">
                <div
                  class="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-red-100 text-red-600 dark:bg-red-900/40 dark:text-red-400"
                >
                  <Icon name="exclamationCircle" size="md" />
                </div>
                <div class="min-w-0 flex-1">
                  <h4 class="text-sm font-bold text-red-800 dark:text-red-300">
                    {{ t('redeem.redeemFailed') }}
                  </h4>
                  <p class="mt-1 text-sm text-red-700 dark:text-red-400">
                    {{ errorMessage }}
                  </p>
                </div>
              </div>
            </div>
          </transition>

          <!-- Subtle Trust Footer inside Workbench -->
          <div class="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4 text-xs text-slate-500 dark:border-dark-800 dark:text-dark-400">
            <span class="inline-flex items-center gap-1.5">
              <Icon name="shield" size="xs" class="text-blue-600 dark:text-blue-400" />
              全链路加密核销 · 单码仅限使用一次
            </span>
            <span>到账后即可用于所有 API 密钥</span>
          </div>
        </div>

        <!-- Right: Rules & Commercial Support Card -->
        <div class="card flex flex-col justify-between p-6 lg:col-span-5">
          <div>
            <div class="flex items-center gap-2.5">
              <span
                class="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400"
              >
                <Icon name="infoCircle" size="md" />
              </span>
              <div>
                <h3 class="text-base font-bold text-slate-900 dark:text-white">
                  {{ t('redeem.aboutCodes') }}
                </h3>
                <p class="text-xs text-slate-500 dark:text-dark-400">核销规则与渠道支持说明</p>
              </div>
            </div>

            <div class="mt-4 space-y-2.5">
              <div class="flex items-start gap-2.5 rounded-xl border border-slate-100 bg-slate-50/80 p-3 dark:border-dark-700/70 dark:bg-dark-900/60">
                <span class="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-blue-600 text-[10px] font-bold text-white">1</span>
                <p class="text-xs leading-relaxed text-slate-700 dark:text-slate-300">{{ t('redeem.codeRule1') }}</p>
              </div>
              <div class="flex items-start gap-2.5 rounded-xl border border-slate-100 bg-slate-50/80 p-3 dark:border-dark-700/70 dark:bg-dark-900/60">
                <span class="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-indigo-600 text-[10px] font-bold text-white">2</span>
                <p class="text-xs leading-relaxed text-slate-700 dark:text-slate-300">{{ t('redeem.codeRule2') }}</p>
              </div>
              <div class="flex items-start gap-2.5 rounded-xl border border-slate-100 bg-slate-50/80 p-3 dark:border-dark-700/70 dark:bg-dark-900/60">
                <span class="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-emerald-600 text-[10px] font-bold text-white">3</span>
                <p class="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  {{ t('redeem.codeRule3') }}
                  <span
                    v-if="contactInfo"
                    class="ml-1.5 inline-flex items-center rounded-md border border-blue-200 bg-blue-50 px-2 py-0.5 text-[11px] font-semibold text-blue-700 dark:border-blue-500/30 dark:bg-blue-500/15 dark:text-blue-300"
                  >
                    {{ contactInfo }}
                  </span>
                </p>
              </div>
              <div class="flex items-start gap-2.5 rounded-xl border border-slate-100 bg-slate-50/80 p-3 dark:border-dark-700/70 dark:bg-dark-900/60">
                <span class="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-slate-700 text-[10px] font-bold text-white dark:bg-dark-600">4</span>
                <p class="text-xs leading-relaxed text-slate-700 dark:text-slate-300">{{ t('redeem.codeRule4') }}</p>
              </div>
            </div>
          </div>

          <div class="mt-4 rounded-xl border border-[#dce6fb] bg-[#f6f9ff] px-4 py-3 text-xs text-slate-600 dark:border-dark-700 dark:bg-dark-800/70 dark:text-slate-300">
            需要批量采购企业卡密、对公转账或开具增值税发票？请联系商务客服获取专属企业折扣方案。
          </div>
        </div>
      </section>

      <!-- 3. Full-Width Recent Activity & Ledger -->
      <section class="card overflow-hidden">
        <div
          class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-6 py-4 dark:border-dark-800"
        >
          <div class="flex items-center gap-2.5">
            <h2 class="text-base font-bold text-slate-900 dark:text-white">
              {{ t('redeem.recentActivity') }}
            </h2>
            <span
              class="rounded-full bg-slate-100 px-2.5 py-0.5 font-mono text-xs font-semibold text-slate-600 dark:bg-dark-800 dark:text-slate-300"
            >
              {{ historyTotal }}
            </span>
          </div>
          <button
            type="button"
            class="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-50 hover:text-slate-900 disabled:opacity-50 dark:border-dark-700 dark:bg-dark-800 dark:text-slate-300 dark:hover:text-white"
            :disabled="loadingHistory || submitting"
            @click="fetchHistory(historyPage)"
          >
            <Icon name="refresh" size="xs" :class="{ 'animate-spin': loadingHistory }" />
            <span>刷新记录</span>
          </button>
        </div>

        <div class="p-6">
          <!-- Loading State -->
          <div v-if="loadingHistory" class="flex items-center justify-center py-10">
            <svg class="h-6 w-6 animate-spin text-primary-500" fill="none" viewBox="0 0 24 24">
              <circle
                class="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                stroke-width="4"
              ></circle>
              <path
                class="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              ></path>
            </svg>
          </div>

          <!-- History Ledger Table -->
          <div v-else-if="history.length > 0" class="overflow-x-auto">
            <table class="table w-full min-w-[640px]">
              <thead>
                <tr>
                  <th>变动类型</th>
                  <th>凭证 / 来源</th>
                  <th>备注说明</th>
                  <th class="text-right">入账变动</th>
                  <th class="text-right">核销时间</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="item in history" :key="item.id">
                  <td>
                    <div class="flex items-center gap-3">
                      <div
                        :class="[
                          'flex h-9 w-9 shrink-0 items-center justify-center rounded-xl',
                          isBalanceType(item.type)
                            ? item.value >= 0
                              ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400'
                              : 'bg-red-50 text-red-600 dark:bg-red-900/30 dark:text-red-400'
                            : isSubscriptionType(item.type)
                              ? 'bg-indigo-50 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400'
                              : item.value >= 0
                                ? 'bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400'
                                : 'bg-orange-50 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400'
                        ]"
                      >
                        <Icon v-if="isBalanceType(item.type)" name="dollar" size="sm" />
                        <Icon v-else-if="isSubscriptionType(item.type)" name="badge" size="sm" />
                        <Icon v-else name="bolt" size="sm" />
                      </div>
                      <span class="font-semibold text-slate-900 dark:text-white">
                        {{ getHistoryItemTitle(item) }}
                      </span>
                    </div>
                  </td>
                  <td>
                    <span
                      v-if="!isAdminAdjustment(item.type)"
                      class="inline-flex items-center rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-0.5 font-mono text-xs text-slate-600 dark:border-dark-700 dark:bg-dark-800 dark:text-slate-300"
                    >
                      {{ item.code.slice(0, 8) }}...
                    </span>
                    <span
                      v-else
                      class="inline-flex items-center rounded-lg bg-blue-50 px-2.5 py-0.5 text-xs font-medium text-blue-700 dark:bg-blue-500/15 dark:text-blue-300"
                    >
                      {{ t('redeem.adminAdjustment') }}
                    </span>
                  </td>
                  <td>
                    <span
                      v-if="item.notes"
                      class="block max-w-[260px] truncate text-xs text-slate-500 dark:text-dark-400"
                      :title="item.notes"
                    >
                      {{ item.notes }}
                    </span>
                    <span v-else class="text-xs text-slate-400 dark:text-dark-500">-</span>
                  </td>
                  <td class="text-right font-mono font-bold tabular-nums">
                    <span
                      :class="[
                        isBalanceType(item.type)
                          ? item.value >= 0
                            ? 'text-emerald-600 dark:text-emerald-400'
                            : 'text-red-600 dark:text-red-400'
                          : isSubscriptionType(item.type)
                            ? 'text-indigo-600 dark:text-indigo-400'
                            : item.value >= 0
                              ? 'text-blue-600 dark:text-blue-400'
                              : 'text-orange-600 dark:text-orange-400'
                      ]"
                    >
                      {{ formatHistoryValue(item) }}
                    </span>
                  </td>
                  <td class="text-right font-mono text-xs text-slate-500 dark:text-dark-400">
                    {{ formatDateTime(item.used_at) }}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <!-- Empty State -->
          <div v-else class="py-12 text-center">
            <div
              class="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400"
            >
              <Icon name="clock" size="lg" />
            </div>
            <p class="text-sm font-semibold text-slate-800 dark:text-white">
              {{ t('redeem.historyWillAppear') }}
            </p>
            <p class="mt-1 text-xs text-slate-500 dark:text-dark-400">
              在上方输入卡密完成核销后，所有余额、并发与订阅入账明细都将实时归档于此
            </p>
          </div>

          <!-- Server-Side Pagination Footer -->
          <div
            class="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 text-xs text-slate-600 dark:border-dark-800 dark:text-dark-400"
          >
            <span class="font-medium">
              {{ t('common.total') }}:
              <strong class="font-mono text-slate-900 dark:text-white">{{ historyTotal }}</strong>
              {{ t('pagination.results') }}
            </span>

            <div class="flex flex-wrap items-center gap-2.5">
              <label class="inline-flex items-center gap-2">
                <span>{{ t('pagination.perPage') }}</span>
                <select
                  v-model="historyPageSize"
                  class="input h-8 w-20 py-1 text-xs"
                  :disabled="loadingHistory || submitting"
                  @change="fetchHistory(1)"
                >
                  <option v-for="size in [20, 50, 100]" :key="size" :value="size">{{ size }}</option>
                </select>
              </label>

              <div class="flex items-center gap-1.5">
                <button
                  type="button"
                  class="btn btn-secondary btn-sm"
                  :disabled="loadingHistory || submitting || historyPage <= 1"
                  @click="fetchHistory(historyPage - 1)"
                >{{ t('pagination.previous') }}</button>
                <button
                  type="button"
                  class="btn btn-secondary btn-sm"
                  :disabled="loadingHistory || submitting || historyPage * historyPageSize >= historyTotal"
                  @click="fetchHistory(historyPage + 1)"
                >{{ t('pagination.next') }}</button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  </AppLayout>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { useAuthStore } from '@/stores/auth'
import { useAppStore } from '@/stores/app'
import { useSubscriptionStore } from '@/stores/subscriptions'
import { redeemAPI, authAPI, type RedeemHistoryItem } from '@/api'
import AppLayout from '@/components/layout/AppLayout.vue'
import Icon from '@/components/icons/Icon.vue'
import { formatDateTime } from '@/utils/format'

const { t } = useI18n()
const authStore = useAuthStore()
const appStore = useAppStore()
const subscriptionStore = useSubscriptionStore()

const user = computed(() => authStore.user)

const redeemCode = ref('')
const submitting = ref(false)
const redeemResult = ref<{
  message: string
  type: string
  value: number
  new_balance?: number
  new_concurrency?: number
  group_name?: string
  validity_days?: number
} | null>(null)
const errorMessage = ref('')

// History data
const history = ref<RedeemHistoryItem[]>([])
const loadingHistory = ref(false)
const historyPage = ref(1)
const historyPageSize = ref(20)
const historyTotal = ref(0)
let historyRequest = 0
let loadedHistoryPageSize = 20
const contactInfo = ref('')

const pasteFromClipboard = async () => {
  if (typeof navigator === 'undefined' || !navigator.clipboard?.readText) return
  try {
    const text = await navigator.clipboard.readText()
    if (text?.trim()) {
      redeemCode.value = text.trim()
    }
  } catch {
    // Clipboard read permission denied or unavailable; silently ignore
  }
}

// Helper functions for history display
const isBalanceType = (type: string) => {
  return type === 'balance' || type === 'admin_balance'
}

const isSubscriptionType = (type: string) => {
  return type === 'subscription'
}

const isAdminAdjustment = (type: string) => {
  return type === 'admin_balance' || type === 'admin_concurrency'
}

const getHistoryItemTitle = (item: RedeemHistoryItem) => {
  if (item.type === 'balance') {
    return t('redeem.balanceAddedRedeem')
  } else if (item.type === 'admin_balance') {
    return item.value >= 0 ? t('redeem.balanceAddedAdmin') : t('redeem.balanceDeductedAdmin')
  } else if (item.type === 'concurrency') {
    return t('redeem.concurrencyAddedRedeem')
  } else if (item.type === 'admin_concurrency') {
    return item.value >= 0 ? t('redeem.concurrencyAddedAdmin') : t('redeem.concurrencyReducedAdmin')
  } else if (item.type === 'subscription') {
    return t('redeem.subscriptionAssigned')
  }
  return t('common.unknown')
}

const formatHistoryValue = (item: RedeemHistoryItem) => {
  if (isBalanceType(item.type)) {
    const sign = item.value >= 0 ? '+' : ''
    return `${sign}$${item.value.toFixed(2)}`
  } else if (isSubscriptionType(item.type)) {
    const days = item.validity_days || Math.round(item.value)
    const groupName = item.group?.name || ''
    return groupName ? `${days}${t('redeem.days')} - ${groupName}` : `${days}${t('redeem.days')}`
  } else {
    const sign = item.value >= 0 ? '+' : ''
    return `${sign}${item.value} ${t('redeem.requests')}`
  }
}

const fetchHistory = async (page = 1) => {
  const request = ++historyRequest
  const pageSize = historyPageSize.value
  loadingHistory.value = true
  try {
    const result = await redeemAPI.getHistory(page, pageSize)
    if (request !== historyRequest) return
    history.value = result.items
    historyTotal.value = result.total
    historyPage.value = page
    historyPageSize.value = pageSize
    loadedHistoryPageSize = pageSize
  } catch (error) {
    if (request !== historyRequest) return
    historyPageSize.value = loadedHistoryPageSize
    appStore.showError(t('redeem.historyLoadFailed'))
    console.error('Failed to fetch history:', error)
  } finally {
    if (request === historyRequest) loadingHistory.value = false
  }
}

const handleRedeem = async () => {
  if (!redeemCode.value.trim()) {
    appStore.showError(t('redeem.pleaseEnterCode'))
    return
  }

  submitting.value = true
  errorMessage.value = ''
  redeemResult.value = null

  try {
    const result = await redeemAPI.redeem(redeemCode.value.trim())

    redeemResult.value = result

    // Refresh user data to get updated balance/concurrency
    try {
      await authStore.refreshUser()
    } catch (error) {
      console.error('Failed to refresh user after redeem:', error)
      appStore.showWarning(t('redeem.userRefreshFailed'))
    }

    // If subscription type, immediately refresh subscription status
    if (result.type === 'subscription') {
      try {
        await subscriptionStore.fetchActiveSubscriptions(true)
      } catch (error) {
        console.error('Failed to refresh subscriptions after redeem:', error)
        appStore.showWarning(t('redeem.subscriptionRefreshFailed'))
      }
    }

    // Clear the input
    redeemCode.value = ''

    // Refresh history
    await fetchHistory()

    // Show success toast
    appStore.showSuccess(t('redeem.codeRedeemSuccess'))
  } catch (error: any) {
    errorMessage.value = error.response?.data?.detail || t('redeem.failedToRedeem')

    appStore.showError(t('redeem.redeemFailed'))
  } finally {
    submitting.value = false
  }
}

onMounted(async () => {
  fetchHistory()
  try {
    const settings = await authAPI.getPublicSettings()
    contactInfo.value = settings.contact_info || ''
  } catch (error) {
    console.error('Failed to load contact info:', error)
  }
})
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: all 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>
