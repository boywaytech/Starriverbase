<template>
  <AppLayout>
    <div class="space-y-5">
      <!-- Loading Skeleton -->
      <div v-if="loading" class="space-y-5">
        <div class="h-52 animate-pulse rounded-[24px] bg-slate-200/80 dark:bg-dark-800/80"></div>
        <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div
            v-for="i in 4"
            :key="i"
            class="h-28 animate-pulse rounded-[18px] bg-white/80 dark:bg-dark-800/60"
          ></div>
        </div>
        <div class="grid gap-5 lg:grid-cols-12">
          <div class="h-72 animate-pulse rounded-[20px] bg-white/80 dark:bg-dark-800/60 lg:col-span-7"></div>
          <div class="h-72 animate-pulse rounded-[20px] bg-white/80 dark:bg-dark-800/60 lg:col-span-5"></div>
        </div>
      </div>

      <template v-else-if="detail">
        <!-- 1. Commercial Light Partner Rebate Hero + Instant Wallet Settlement -->
        <section
          class="relative overflow-hidden rounded-[24px] border border-[#dce6fb] bg-gradient-to-br from-white via-[#f5f8ff] to-[#eaf1ff] p-6 text-slate-900 shadow-[0_20px_48px_-28px_rgba(37,99,235,0.22)] dark:border-dark-700 dark:from-dark-900 dark:via-dark-900 dark:to-dark-800 dark:text-white sm:p-7"
        >
          <!-- Subtle Light Ambient Accents & Architectural Dot Pattern -->
          <div
            class="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl"
          ></div>
          <div
            class="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-indigo-500/10 blur-3xl"
          ></div>
          <div
            class="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(37,99,235,0.08)_1px,transparent_1px)] bg-[size:22px_22px] opacity-60 dark:opacity-20"
          ></div>

          <div class="relative grid gap-6 lg:grid-cols-12 lg:items-center">
            <!-- Left: Program Value Proposition & 3-Step Flow -->
            <div class="space-y-4 lg:col-span-7">
              <div class="flex flex-wrap items-center gap-2.5">
                <span
                  class="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50/90 px-3 py-1 text-[11px] font-bold text-blue-700 dark:border-blue-500/30 dark:bg-blue-500/15 dark:text-blue-200"
                >
                  <span class="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500"></span>
                  合伙人返利计划
                </span>
                <span
                  class="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-300"
                >
                  <Icon name="sparkles" size="xs" />
                  当前返佣 {{ formattedRebateRate }}%
                </span>
              </div>

              <div>
                <h2 class="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-[26px]">
                  {{ t('affiliate.title') }}
                </h2>
                <p class="mt-1.5 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {{ t('affiliate.description') }}
                </p>
              </div>

              <!-- 3-Step Commercial Flow -->
              <div class="grid gap-2.5 pt-1 sm:grid-cols-3">
                <div
                  class="flex items-start gap-2.5 rounded-2xl border border-[#dce6fb] bg-white/90 px-3.5 py-2.5 shadow-sm backdrop-blur-sm dark:border-dark-700 dark:bg-dark-800/80"
                >
                  <span
                    class="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[11px] font-bold text-blue-600 dark:bg-blue-500/20 dark:text-blue-300"
                  >
                    01
                  </span>
                  <div class="min-w-0">
                    <p class="text-xs font-semibold text-slate-900 dark:text-white">分发专属链接</p>
                    <p class="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">绑定终身邀请关系</p>
                  </div>
                </div>
                <div
                  class="flex items-start gap-2.5 rounded-2xl border border-[#dce6fb] bg-white/90 px-3.5 py-2.5 shadow-sm backdrop-blur-sm dark:border-dark-700 dark:bg-dark-800/80"
                >
                  <span
                    class="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-[11px] font-bold text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-300"
                  >
                    02
                  </span>
                  <div class="min-w-0">
                    <p class="text-xs font-semibold text-slate-900 dark:text-white">好友完成充值</p>
                    <p class="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">按 {{ formattedRebateRate }}% 自动计佣</p>
                  </div>
                </div>
                <div
                  class="flex items-start gap-2.5 rounded-2xl border border-[#dce6fb] bg-white/90 px-3.5 py-2.5 shadow-sm backdrop-blur-sm dark:border-dark-700 dark:bg-dark-800/80"
                >
                  <span
                    class="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-[11px] font-bold text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-300"
                  >
                    03
                  </span>
                  <div class="min-w-0">
                    <p class="text-xs font-semibold text-slate-900 dark:text-white">实时划转消费</p>
                    <p class="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">一键转入账户余额</p>
                  </div>
                </div>
              </div>
            </div>

            <!-- Right: Commission Settlement Wallet Card -->
            <div class="lg:col-span-5">
              <div
                class="rounded-2xl border border-[#dce6fb] bg-white/95 p-5 shadow-[0_14px_34px_-20px_rgba(37,99,235,0.28)] backdrop-blur-md dark:border-dark-700 dark:bg-dark-800/90"
              >
                <div class="flex items-center justify-between gap-2">
                  <div class="flex items-center gap-2.5">
                    <span
                      class="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-300"
                    >
                      <Icon name="dollar" size="sm" />
                    </span>
                    <div>
                      <p class="text-xs font-semibold text-slate-700 dark:text-slate-200">
                        {{ t('affiliate.stats.availableQuota') }}
                      </p>
                      <p class="text-[11px] text-slate-500 dark:text-slate-400">{{ t('affiliate.transfer.title') }}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    class="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 dark:border-dark-600 dark:bg-dark-700 dark:text-slate-300 dark:hover:text-white"
                    :disabled="refreshing"
                    :title="'刷新返利数据'"
                    @click="refreshData"
                  >
                    <Icon name="refresh" size="sm" :class="{ 'animate-spin': refreshing }" />
                  </button>
                </div>

                <div class="mt-4 flex items-baseline justify-between gap-3">
                  <p
                    class="font-mono text-3xl font-bold tracking-tight text-emerald-600 tabular-nums dark:text-emerald-400 sm:text-[34px]"
                  >
                    {{ formatCurrency(detail.aff_quota) }}
                  </p>
                  <span
                    v-if="detail.aff_frozen_quota > 0"
                    class="inline-flex items-center gap-1 rounded-lg border border-amber-200 bg-amber-50 px-2 py-0.5 text-[11px] font-medium text-amber-700 dark:border-amber-500/30 dark:bg-amber-500/15 dark:text-amber-300"
                  >
                    <Icon name="clock" size="xs" />
                    {{ t('affiliate.stats.frozenQuota') }} {{ formatCurrency(detail.aff_frozen_quota) }}
                  </span>
                </div>

                <div class="mt-3 flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-500 dark:border-dark-700 dark:text-slate-300">
                  <span>{{ t('affiliate.stats.totalQuota') }}</span>
                  <span class="font-mono font-semibold text-slate-900 tabular-nums dark:text-white">
                    {{ formatCurrency(detail.aff_history_quota) }}
                  </span>
                </div>

                <div class="mt-4 flex flex-col gap-2">
                  <button
                    type="button"
                    class="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#2563eb] via-[#4f46e5] to-[#6366f1] px-4 py-2.5 text-sm font-semibold text-white shadow-[0_10px_24px_-10px_rgba(37,99,235,0.65)] transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-45 disabled:shadow-none"
                    :disabled="transferring || detail.aff_quota <= 0"
                    @click="transferQuota"
                  >
                    <Icon v-if="transferring" name="refresh" size="sm" class="animate-spin" />
                    <Icon v-else name="bolt" size="sm" />
                    <span>
                      {{
                        transferring
                          ? t('affiliate.transfer.transferring')
                          : t('affiliate.transfer.button')
                      }}
                    </span>
                  </button>
                  <p class="text-center text-[11px] text-slate-500 dark:text-slate-400">
                    {{
                      detail.aff_quota <= 0
                        ? t('affiliate.transfer.empty')
                        : t('affiliate.transfer.description')
                    }}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- 2. Executive KPI Bento Cards -->
        <section class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <!-- KPI 1: Rebate Rate -->
          <div class="card relative overflow-hidden p-5">
            <div class="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-blue-500 to-indigo-500"></div>
            <div class="flex items-start justify-between gap-2">
              <div class="min-w-0">
                <p class="text-xs font-medium text-slate-500 dark:text-dark-400">
                  {{ t('affiliate.stats.rebateRate') }}
                </p>
                <p class="mt-2 font-mono text-2xl font-bold text-slate-900 tabular-nums dark:text-white">
                  {{ formattedRebateRate }}<span class="ml-0.5 text-base font-semibold text-blue-600 dark:text-blue-400">%</span>
                </p>
              </div>
              <span
                class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400"
              >
                <Icon name="trendingUp" size="md" />
              </span>
            </div>
            <p class="mt-2.5 truncate text-xs text-slate-400 dark:text-dark-400">
              {{ t('affiliate.stats.rebateRateHint') }}
            </p>
          </div>

          <!-- KPI 2: Invited Users -->
          <div class="card relative overflow-hidden p-5">
            <div class="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-indigo-500 to-violet-500"></div>
            <div class="flex items-start justify-between gap-2">
              <div class="min-w-0">
                <p class="text-xs font-medium text-slate-500 dark:text-dark-400">
                  {{ t('affiliate.stats.invitedUsers') }}
                </p>
                <p class="mt-2 font-mono text-2xl font-bold text-slate-900 tabular-nums dark:text-white">
                  {{ formatCount(detail.aff_count) }}
                </p>
              </div>
              <span
                class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400"
              >
                <Icon name="users" size="md" />
              </span>
            </div>
            <p class="mt-2.5 text-xs text-slate-500 dark:text-dark-400">
              有效返佣用户
              <span class="font-semibold text-indigo-600 dark:text-indigo-400">
                {{ formatCount(activeInviteesCount) }}
              </span>
              人
            </p>
          </div>

          <!-- KPI 3: Available Quota -->
          <div class="card relative overflow-hidden p-5">
            <div class="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-emerald-500 to-teal-500"></div>
            <div class="flex items-start justify-between gap-2">
              <div class="min-w-0">
                <p class="text-xs font-medium text-slate-500 dark:text-dark-400">
                  {{ t('affiliate.stats.availableQuota') }}
                </p>
                <p
                  class="mt-2 font-mono text-2xl font-bold text-emerald-600 tabular-nums dark:text-emerald-400"
                >
                  {{ formatCurrency(detail.aff_quota) }}
                </p>
              </div>
              <span
                class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400"
              >
                <Icon name="dollar" size="md" />
              </span>
            </div>
            <p class="mt-2.5 text-xs text-slate-500 dark:text-dark-400">
              {{ detail.aff_quota > 0 ? '随时可划转至主账户余额' : '好友充值后实时入账' }}
            </p>
          </div>

          <!-- KPI 4: Lifetime Total Quota -->
          <div class="card relative overflow-hidden p-5">
            <div class="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-amber-500 to-orange-500"></div>
            <div class="flex items-start justify-between gap-2">
              <div class="min-w-0">
                <p class="text-xs font-medium text-slate-500 dark:text-dark-400">
                  {{ t('affiliate.stats.totalQuota') }}
                </p>
                <p class="mt-2 font-mono text-2xl font-bold text-slate-900 tabular-nums dark:text-white">
                  {{ formatCurrency(detail.aff_history_quota) }}
                </p>
              </div>
              <span
                class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400"
              >
                <Icon name="trophy" size="md" />
              </span>
            </div>
            <p class="mt-2.5 text-xs text-slate-500 dark:text-dark-400">
              <template v-if="detail.aff_frozen_quota > 0">
                <span class="font-medium text-amber-600 dark:text-amber-400">
                  {{ t('affiliate.stats.frozenQuota') }}: {{ formatCurrency(detail.aff_frozen_quota) }}
                </span>
              </template>
              <template v-else>
                人均贡献
                <span class="font-mono font-semibold text-slate-700 dark:text-slate-200">
                  {{ formatCurrency(avgRebatePerInvitee) }}
                </span>
              </template>
            </p>
          </div>
        </section>

        <!-- 3. Distribution Channels & Interactive Commission Calculator -->
        <section class="grid gap-5 lg:grid-cols-12">
          <!-- Left: Exclusive Referral Channels + Ready-to-Share Pitch -->
          <div class="card flex flex-col justify-between p-6 lg:col-span-7">
            <div>
              <div class="flex flex-wrap items-center justify-between gap-3">
                <div class="flex items-center gap-3">
                  <span
                    class="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-sm"
                  >
                    <Icon name="link" size="md" />
                  </span>
                  <div>
                    <h3 class="text-base font-bold text-slate-900 dark:text-white">
                      专属推广通道与素材
                    </h3>
                    <p class="text-xs text-slate-500 dark:text-dark-400">
                      支持独立邀请码或直达注册链接，自动追踪归因
                    </p>
                  </div>
                </div>
                <span
                  class="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300"
                >
                  <Icon name="shield" size="xs" />
                  归因永久有效
                </span>
              </div>

              <div class="mt-5 space-y-4">
                <!-- Invite Code -->
                <div class="space-y-1.5">
                  <label class="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-dark-400">
                    {{ t('affiliate.yourCode') }}
                  </label>
                  <div
                    class="flex flex-col items-stretch gap-2 rounded-2xl border border-[#dce6fb] bg-[#f7faff] p-2.5 transition focus-within:border-blue-400 dark:border-dark-700 dark:bg-dark-900/80 sm:flex-row sm:items-center"
                  >
                    <code
                      class="min-w-0 break-all px-2 font-mono text-sm font-bold tracking-wide text-slate-900 dark:text-white sm:flex-1 sm:truncate"
                    >{{ detail.aff_code }}</code>
                    <button
                      type="button"
                      class="btn btn-secondary btn-sm w-full sm:w-auto sm:shrink-0"
                      @click="copyCode"
                    >
                      <Icon name="copy" size="sm" />
                      <span>{{ t('affiliate.copyCode') }}</span>
                    </button>
                  </div>
                </div>

                <!-- Invite Link -->
                <div class="space-y-1.5">
                  <label class="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-dark-400">
                    {{ t('affiliate.inviteLink') }}
                  </label>
                  <div
                    class="flex flex-col items-stretch gap-2 rounded-2xl border border-[#dce6fb] bg-[#f7faff] p-2.5 transition focus-within:border-blue-400 dark:border-dark-700 dark:bg-dark-900/80 sm:flex-row sm:items-center"
                  >
                    <code
                      class="min-w-0 break-all px-2 font-mono text-xs text-slate-700 dark:text-slate-300 sm:flex-1 sm:truncate"
                    >{{ inviteLink }}</code>
                    <button
                      type="button"
                      class="btn btn-primary btn-sm w-full sm:w-auto sm:shrink-0"
                      @click="copyInviteLink"
                    >
                      <Icon name="copy" size="sm" />
                      <span>{{ t('affiliate.copyLink') }}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <!-- One-Click Commercial Share Template -->
            <div
              class="mt-5 rounded-2xl border border-slate-200/80 bg-slate-50/80 p-4 dark:border-dark-700/80 dark:bg-dark-900/60"
            >
              <div class="flex flex-wrap items-center justify-between gap-2">
                <span class="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200">
                  <Icon name="sparkles" size="xs" class="text-blue-600 dark:text-blue-400" />
                  推荐推广话术（适合社群 / 博客 / 技术团队）
                </span>
                <button
                  type="button"
                  class="inline-flex items-center gap-1.5 rounded-lg border border-blue-200 bg-white px-2.5 py-1 text-xs font-semibold text-blue-600 transition hover:bg-blue-50 dark:border-blue-500/30 dark:bg-dark-800 dark:text-blue-400 dark:hover:bg-dark-700"
                  @click="copySharePitch"
                >
                  <Icon name="clipboard" size="xs" />
                  <span>复制推广文案</span>
                </button>
              </div>
              <p class="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {{ sharePitchPreview }}
              </p>
            </div>
          </div>

          <!-- Right: Interactive Earnings Simulator -->
          <div class="card flex flex-col justify-between p-6 lg:col-span-5">
            <div>
              <div class="flex items-center justify-between gap-2">
                <div class="flex items-center gap-2.5">
                  <span
                    class="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400"
                  >
                    <Icon name="chartBar" size="md" />
                  </span>
                  <div>
                    <h3 class="text-base font-bold text-slate-900 dark:text-white">收益测算器</h3>
                    <p class="text-xs text-slate-500 dark:text-dark-400">
                      基于当前 {{ formattedRebateRate }}% 返佣比例实时估算
                    </p>
                  </div>
                </div>
              </div>

              <div class="mt-5 space-y-4">
                <!-- Slider 1: Invitees -->
                <div>
                  <div class="flex items-center justify-between text-xs">
                    <span class="font-medium text-slate-600 dark:text-slate-300">预计邀请活跃客户</span>
                    <span class="font-mono font-bold text-blue-600 dark:text-blue-400">
                      {{ simInvitees }} 人
                    </span>
                  </div>
                  <input
                    v-model.number="simInvitees"
                    type="range"
                    min="1"
                    max="200"
                    step="1"
                    class="mt-2 h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-blue-600 dark:bg-dark-700"
                  />
                  <div class="mt-2 flex flex-wrap gap-1.5">
                    <button
                      v-for="preset in [5, 20, 50, 100]"
                      :key="preset"
                      type="button"
                      class="rounded-lg px-2 py-0.5 text-[11px] font-medium transition"
                      :class="
                        simInvitees === preset
                          ? 'bg-blue-600 text-white'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-dark-800 dark:text-slate-300 dark:hover:bg-dark-700'
                      "
                      @click="simInvitees = preset"
                    >
                      {{ preset }}人
                    </button>
                  </div>
                </div>

                <!-- Slider 2: Avg Monthly Spend -->
                <div>
                  <div class="flex items-center justify-between text-xs">
                    <span class="font-medium text-slate-600 dark:text-slate-300">人均月充值金额</span>
                    <span class="font-mono font-bold text-indigo-600 dark:text-indigo-400">
                      {{ formatCurrency(simMonthlySpend) }}
                    </span>
                  </div>
                  <input
                    v-model.number="simMonthlySpend"
                    type="range"
                    min="20"
                    max="2000"
                    step="20"
                    class="mt-2 h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-indigo-600 dark:bg-dark-700"
                  />
                  <div class="mt-2 flex flex-wrap gap-1.5">
                    <button
                      v-for="preset in [50, 200, 500, 1000]"
                      :key="preset"
                      type="button"
                      class="rounded-lg px-2 py-0.5 text-[11px] font-medium transition"
                      :class="
                        simMonthlySpend === preset
                          ? 'bg-indigo-600 text-white'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-dark-800 dark:text-slate-300 dark:hover:bg-dark-700'
                      "
                      @click="simMonthlySpend = preset"
                    >
                      {{ preset }} Credits
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <!-- Output Box -->
            <div
              class="mt-5 rounded-2xl border border-blue-200/80 bg-gradient-to-br from-blue-50 via-indigo-50/70 to-white p-4 dark:border-blue-500/25 dark:from-blue-950/40 dark:via-indigo-950/30 dark:to-dark-900"
            >
              <div class="grid grid-cols-2 gap-3">
                <div>
                  <p class="text-[11px] font-medium text-slate-500 dark:text-slate-400">预计月度返利</p>
                  <p class="mt-1 font-mono text-xl font-bold text-blue-600 tabular-nums dark:text-blue-400">
                    {{ formatCurrency(estimatedMonthlyRebate) }}
                  </p>
                </div>
                <div class="border-l border-blue-200/70 pl-3 dark:border-blue-500/20">
                  <p class="text-[11px] font-medium text-slate-500 dark:text-slate-400">预计年度被动收益</p>
                  <p class="mt-1 font-mono text-xl font-bold text-emerald-600 tabular-nums dark:text-emerald-400">
                    {{ formatCurrency(estimatedYearlyRebate) }}
                  </p>
                </div>
              </div>
              <p class="mt-2.5 text-[11px] text-slate-500 dark:text-slate-400">
                测算公式：{{ simInvitees }} 人 × {{ formatCurrency(simMonthlySpend) }}/月 × {{ formattedRebateRate }}%
              </p>
            </div>
          </div>
        </section>

        <!-- 3.5 Commercial Partner Tiers & Value Matrix -->
        <section class="card p-6">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div class="flex items-center gap-2">
                <span class="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400">
                  <Icon name="trophy" size="sm" />
                </span>
                <h3 class="text-base font-bold text-slate-900 dark:text-white">
                  商业合伙人权益与渠道赋能
                </h3>
              </div>
              <p class="mt-1 text-xs text-slate-500 dark:text-dark-400">
                面向技术博主、开源作者、AI 社群主理人与企业集成商，提供长期稳定的算力分润合作机制
              </p>
            </div>
            <span class="rounded-full border border-blue-200 bg-blue-50/80 px-3 py-1 text-[11px] font-semibold text-blue-700 dark:border-blue-500/30 dark:bg-blue-500/15 dark:text-blue-300">
              返利实时入账 · 终身归因锁定
            </span>
          </div>

          <div class="mt-4 grid gap-4 md:grid-cols-3">
            <!-- Tier 1 -->
            <div class="rounded-2xl border border-[#dce6fb] bg-gradient-to-b from-[#f8fbff] to-white p-4 dark:border-dark-700 dark:from-dark-800/80 dark:to-dark-900">
              <div class="flex items-center justify-between">
                <span class="rounded-lg bg-blue-50 px-2.5 py-1 text-[11px] font-bold text-blue-700 dark:bg-blue-500/20 dark:text-blue-300">
                  标准推广伙伴
                </span>
                <span class="font-mono text-xs font-bold text-blue-600 dark:text-blue-400">当前生效 {{ formattedRebateRate }}%</span>
              </div>
              <p class="mt-3 text-sm font-bold text-slate-900 dark:text-white">个人开发者 / 技术分享者</p>
              <p class="mt-1 text-xs leading-relaxed text-slate-500 dark:text-dark-400">
                注册即开通专属推广链接与邀请码，好友每次充值实时结算返佣，可随时一键划转至账户余额抵扣 API 消耗。
              </p>
            </div>

            <!-- Tier 2 -->
            <div class="rounded-2xl border border-indigo-200/90 bg-gradient-to-b from-[#f4f6ff] to-white p-4 shadow-sm dark:border-indigo-500/30 dark:from-indigo-950/30 dark:to-dark-900">
              <div class="flex items-center justify-between">
                <span class="rounded-lg bg-indigo-50 px-2.5 py-1 text-[11px] font-bold text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300">
                  金牌生态渠道
                </span>
                <span class="text-[11px] font-semibold text-indigo-600 dark:text-indigo-400">专属定制比例</span>
              </div>
              <p class="mt-3 text-sm font-bold text-slate-900 dark:text-white">开源项目 / 社群与教程博主</p>
              <p class="mt-1 text-xs leading-relaxed text-slate-500 dark:text-dark-400">
                累计有效客户达标后可联系商务申请专属阶梯返佣比例，享优先技术支持、联名推广素材与专属测试额度。
              </p>
            </div>

            <!-- Tier 3 -->
            <div class="rounded-2xl border border-emerald-200/80 bg-gradient-to-b from-[#f3fcf8] to-white p-4 dark:border-emerald-500/30 dark:from-emerald-950/20 dark:to-dark-900">
              <div class="flex items-center justify-between">
                <span class="rounded-lg bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300">
                  企业战略代理
                </span>
                <span class="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">对公结算 / 专享通道</span>
              </div>
              <p class="mt-3 text-sm font-bold text-slate-900 dark:text-white">AI 应用厂商 / 系统集成商</p>
              <p class="mt-1 text-xs leading-relaxed text-slate-500 dark:text-dark-400">
                支持高并发独立算力池、服务等级协议签署、企业对公转账与正规增值税发票，助力商业化产品稳定规模化增长。
              </p>
            </div>
          </div>
        </section>

        <!-- 4. Structured Commercial Rules -->
        <section class="card p-6">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex items-center gap-2.5">
              <span
                class="flex h-8 w-8 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400"
              >
                <Icon name="checkCircle" size="sm" />
              </span>
              <h3 class="text-sm font-bold text-slate-900 dark:text-white">
                {{ t('affiliate.tips.title') }}
              </h3>
            </div>
            <span class="text-xs text-slate-400 dark:text-dark-400">透明计佣 · 实时可查</span>
          </div>

          <div
            class="mt-4 grid gap-3 sm:grid-cols-2"
            :class="detail.aff_frozen_quota > 0 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'"
          >
            <div
              class="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 dark:border-dark-700/70 dark:bg-dark-900/50"
            >
              <span
                class="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-blue-600 text-[11px] font-bold text-white"
              >
                1
              </span>
              <p class="mt-2.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                {{ t('affiliate.tips.line1') }}
              </p>
            </div>
            <div
              class="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 dark:border-dark-700/70 dark:bg-dark-900/50"
            >
              <span
                class="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-indigo-600 text-[11px] font-bold text-white"
              >
                2
              </span>
              <p class="mt-2.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                {{ t('affiliate.tips.line2', { rate: `${formattedRebateRate}%` }) }}
              </p>
            </div>
            <div
              class="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 dark:border-dark-700/70 dark:bg-dark-900/50"
            >
              <span
                class="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-emerald-600 text-[11px] font-bold text-white"
              >
                3
              </span>
              <p class="mt-2.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                {{ t('affiliate.tips.line3') }}
              </p>
            </div>
            <div
              v-if="detail.aff_frozen_quota > 0"
              class="rounded-2xl border border-amber-200/80 bg-amber-50/60 p-4 dark:border-amber-500/25 dark:bg-amber-950/20"
            >
              <span
                class="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-amber-500 text-[11px] font-bold text-white"
              >
                4
              </span>
              <p class="mt-2.5 text-xs leading-relaxed text-amber-800 dark:text-amber-200">
                {{ t('affiliate.tips.line4') }}
              </p>
            </div>
          </div>
        </section>

        <!-- 5. Invited Users & Rebate Ledger -->
        <section class="card overflow-hidden">
          <div
            class="flex flex-col gap-3 border-b border-slate-100 px-6 py-4 dark:border-dark-800 sm:flex-row sm:items-center sm:justify-between"
          >
            <div class="flex items-center gap-2.5">
              <h3 class="text-base font-bold text-slate-900 dark:text-white">
                {{ t('affiliate.invitees.title') }}
              </h3>
              <span
                class="rounded-full bg-slate-100 px-2.5 py-0.5 font-mono text-xs font-semibold text-slate-600 dark:bg-dark-800 dark:text-slate-300"
              >
                {{ detail.invitees.length }}
              </span>
            </div>

            <!-- Filter & Search Controls -->
            <div v-if="detail.invitees.length > 0" class="flex flex-wrap items-center gap-2">
              <div class="inline-flex rounded-xl bg-slate-100 p-1 dark:bg-dark-800">
                <button
                  v-for="tab in ledgerFilterTabs"
                  :key="tab.value"
                  type="button"
                  class="rounded-lg px-2.5 py-1 text-xs font-medium transition"
                  :class="
                    ledgerFilter === tab.value
                      ? 'bg-white text-slate-900 shadow-sm dark:bg-dark-700 dark:text-white'
                      : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white'
                  "
                  @click="ledgerFilter = tab.value"
                >
                  {{ tab.label }}
                </button>
              </div>
              <div class="relative">
                <Icon
                  name="search"
                  size="xs"
                  class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  v-model.trim="searchQuery"
                  type="text"
                  placeholder="搜索邮箱或用户名..."
                  class="w-48 rounded-xl border border-slate-200 bg-white py-1.5 pl-8 pr-3 text-xs text-slate-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/15 dark:border-dark-700 dark:bg-dark-900 dark:text-white"
                />
              </div>
            </div>
          </div>

          <!-- Empty State -->
          <div v-if="detail.invitees.length === 0" class="px-6 py-14 text-center">
            <div
              class="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400"
            >
              <Icon name="userPlus" size="lg" />
            </div>
            <p class="mt-3 text-sm font-semibold text-slate-800 dark:text-white">
              {{ t('affiliate.invitees.empty') }}
            </p>
            <p class="mt-1 text-xs text-slate-500 dark:text-dark-400">
              分享您的专属邀请链接，好友注册并充值后将在此实时展示每一笔返佣贡献
            </p>
            <button
              type="button"
              class="btn btn-primary btn-sm mt-4"
              @click="copyInviteLink"
            >
              <Icon name="copy" size="sm" />
              <span>立即复制邀请链接</span>
            </button>
          </div>

          <!-- Filtered Empty -->
          <div v-else-if="filteredInvitees.length === 0" class="px-6 py-10 text-center text-sm text-slate-500 dark:text-dark-400">
            未找到匹配的邀请记录
          </div>

          <!-- Ledger Table -->
          <div v-else class="overflow-x-auto">
            <table class="table w-full min-w-[640px]">
              <thead>
                <tr>
                  <th>{{ t('affiliate.invitees.columns.email') }}</th>
                  <th>{{ t('affiliate.invitees.columns.username') }}</th>
                  <th>返佣状态</th>
                  <th class="text-right">{{ t('affiliate.invitees.columns.rebate') }}</th>
                  <th class="text-right">{{ t('affiliate.invitees.columns.joinedAt') }}</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="item in filteredInvitees" :key="item.user_id">
                  <td>
                    <div class="flex items-center gap-2.5">
                      <span
                        class="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500/15 to-indigo-500/20 text-xs font-bold uppercase text-blue-700 dark:text-blue-300"
                      >
                        {{ (item.email || item.username || 'U').slice(0, 1) }}
                      </span>
                      <span class="font-medium text-slate-900 dark:text-white">
                        {{ item.email || '-' }}
                      </span>
                    </div>
                  </td>
                  <td class="text-slate-600 dark:text-slate-300">
                    {{ item.username || '-' }}
                  </td>
                  <td>
                    <span
                      v-if="item.total_rebate > 0"
                      class="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300"
                    >
                      <span class="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
                      已产生返利
                    </span>
                    <span
                      v-else
                      class="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-600 dark:bg-dark-800 dark:text-slate-400"
                    >
                      <span class="h-1.5 w-1.5 rounded-full bg-slate-400"></span>
                      已注册待首充
                    </span>
                  </td>
                  <td class="text-right font-mono font-semibold tabular-nums">
                    <span
                      :class="
                        item.total_rebate > 0
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : 'text-slate-400 dark:text-dark-500'
                      "
                    >
                      {{ formatCurrency(item.total_rebate) }}
                    </span>
                  </td>
                  <td class="text-right font-mono text-xs text-slate-500 dark:text-dark-400">
                    {{ formatDateTime(item.created_at) || '-' }}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </template>
    </div>
  </AppLayout>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import AppLayout from '@/components/layout/AppLayout.vue'
import Icon from '@/components/icons/Icon.vue'
import userAPI from '@/api/user'
import type { UserAffiliateDetail } from '@/types'
import { useAppStore } from '@/stores/app'
import { useAuthStore } from '@/stores/auth'
import { useClipboard } from '@/composables/useClipboard'
import { formatCurrency, formatDateTime } from '@/utils/format'
import { extractApiErrorMessage } from '@/utils/apiError'

const { t } = useI18n()
const appStore = useAppStore()
const authStore = useAuthStore()
const { copyToClipboard } = useClipboard()

const loading = ref(true)
const refreshing = ref(false)
const transferring = ref(false)
const detail = ref<UserAffiliateDetail | null>(null)

// Interactive earnings simulator state
const simInvitees = ref(20)
const simMonthlySpend = ref(200)

// Ledger filters
const searchQuery = ref('')
const ledgerFilter = ref<'all' | 'rebated' | 'pending'>('all')
const ledgerFilterTabs = [
  { value: 'all' as const, label: '全部' },
  { value: 'rebated' as const, label: '已返佣' },
  { value: 'pending' as const, label: '待首充' },
]

const inviteLink = computed(() => {
  if (!detail.value) return ''
  if (typeof window === 'undefined') return `/register?aff=${encodeURIComponent(detail.value.aff_code)}`
  return `${window.location.origin}/register?aff=${encodeURIComponent(detail.value.aff_code)}`
})

// Rebate rate is a percentage in the range [0, 100]; backend already clamps it.
// We trim trailing zeros (e.g. 20.00 -> "20", 12.50 -> "12.5") for a cleaner UI.
const formattedRebateRate = computed(() => {
  const v = detail.value?.effective_rebate_rate_percent ?? 0
  const rounded = Math.round(v * 100) / 100
  return Number.isInteger(rounded) ? String(rounded) : rounded.toString()
})

const effectiveRateRatio = computed(() => (detail.value?.effective_rebate_rate_percent ?? 0) / 100)

const activeInviteesCount = computed(() => {
  if (!detail.value) return 0
  return detail.value.invitees.filter((item) => item.total_rebate > 0).length
})

const avgRebatePerInvitee = computed(() => {
  if (!detail.value || detail.value.aff_count <= 0) return 0
  return detail.value.aff_history_quota / detail.value.aff_count
})

const estimatedMonthlyRebate = computed(() => {
  return simInvitees.value * simMonthlySpend.value * effectiveRateRatio.value
})

const estimatedYearlyRebate = computed(() => estimatedMonthlyRebate.value * 12)

const sharePitchPreview = computed(() => {
  if (!inviteLink.value) return ''
  return `推荐一个稳定好用的企业级 AI 模型中转平台，一套 API Key 统一接入 Claude / OpenAI / Gemini 等主流模型，原生支持高并发与自动容灾。通过我的专属链接注册即可快速接入：${inviteLink.value}`
})

const filteredInvitees = computed(() => {
  if (!detail.value) return []
  const q = searchQuery.value.toLowerCase()
  return detail.value.invitees.filter((item) => {
    if (ledgerFilter.value === 'rebated' && item.total_rebate <= 0) return false
    if (ledgerFilter.value === 'pending' && item.total_rebate > 0) return false
    if (!q) return true
    return (
      (item.email || '').toLowerCase().includes(q) ||
      (item.username || '').toLowerCase().includes(q)
    )
  })
})

function formatCount(value: number): string {
  return value.toLocaleString()
}

async function loadAffiliateDetail(silent = false): Promise<void> {
  if (!silent) {
    loading.value = true
  }
  try {
    detail.value = await userAPI.getAffiliateDetail()
  } catch (error) {
    appStore.showError(extractApiErrorMessage(error, t('affiliate.loadFailed')))
  } finally {
    if (!silent) {
      loading.value = false
    }
  }
}

async function refreshData(): Promise<void> {
  if (refreshing.value) return
  refreshing.value = true
  try {
    await loadAffiliateDetail(true)
  } finally {
    refreshing.value = false
  }
}

async function copyCode(): Promise<void> {
  if (!detail.value?.aff_code) return
  await copyToClipboard(detail.value.aff_code, t('affiliate.codeCopied'))
}

async function copyInviteLink(): Promise<void> {
  if (!inviteLink.value) return
  await copyToClipboard(inviteLink.value, t('affiliate.linkCopied'))
}

async function copySharePitch(): Promise<void> {
  if (!sharePitchPreview.value) return
  await copyToClipboard(sharePitchPreview.value, '推广文案已复制')
}

async function transferQuota(): Promise<void> {
  if (!detail.value || detail.value.aff_quota <= 0 || transferring.value) return
  transferring.value = true
  try {
    const resp = await userAPI.transferAffiliateQuota()
    appStore.showSuccess(t('affiliate.transfer.success', { amount: formatCurrency(resp.transferred_quota) }))
    await Promise.all([
      loadAffiliateDetail(true),
      authStore.refreshUser().catch(() => undefined),
    ])
  } catch (error) {
    appStore.showError(extractApiErrorMessage(error, t('affiliate.transferFailed')))
  } finally {
    transferring.value = false
  }
}

onMounted(() => {
  void loadAffiliateDetail()
})
</script>
