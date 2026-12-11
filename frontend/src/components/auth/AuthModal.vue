<template>
  <Teleport to="body">
    <Transition name="auth-modal">
      <div
        v-if="open"
        class="fixed inset-0 z-50 flex items-center justify-center bg-[#04060d]/65 p-4 backdrop-blur-md"
        @click.self="close"
      >
        <div
          class="auth-modal-card relative grid w-full max-w-[840px] grid-cols-1 overflow-hidden rounded-[28px] border border-[#dce6fb]/80 bg-white shadow-[0_36px_100px_-24px_rgba(7,17,31,0.75)] md:grid-cols-12 dark:border-slate-700/80 dark:bg-slate-900"
          role="dialog"
          aria-modal="true"
        >
          <!-- Close Button (Floating Top-Right) -->
          <button
            type="button"
            class="absolute right-4 top-4 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition-colors hover:bg-slate-200 hover:text-slate-900 dark:bg-slate-800 dark:text-slate-400 dark:hover:bg-slate-700 dark:hover:text-white"
            aria-label="关闭"
            @click="close"
          >
            <svg viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>

          <!-- Left Commercial Cosmic Value Panel (Desktop) -->
          <aside class="auth-modal-banner relative hidden flex-col justify-between overflow-hidden p-7 text-white md:col-span-5 md:flex">
            <div class="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(129,140,248,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(129,140,248,0.07)_1px,transparent_1px)] bg-[size:36px_36px]"></div>

            <div class="relative z-10 flex items-center gap-3">
              <div class="auth-modal-logo flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-[11px] shadow-md">
                <img
                  v-if="siteLogo"
                  :src="siteLogo"
                  alt="Logo"
                  class="h-7 w-7 rounded-[6px] bg-white/95 object-contain p-0.5"
                />
                <svg v-else viewBox="0 0 32 32" class="h-7 w-7" fill="none">
                  <circle cx="16" cy="16" r="6.5" fill="#ffffff" />
                  <ellipse cx="16" cy="16" rx="13" ry="4.8" transform="rotate(-24 16 16)" stroke="#e0e7ff" stroke-width="2" />
                </svg>
              </div>
              <div class="min-w-0">
                <div class="truncate text-[18px] font-black leading-tight tracking-tight">{{ siteName }}</div>
                <div class="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.24em] text-indigo-200/80">INFISTAR GATEWAY</div>
              </div>
            </div>

            <div class="relative z-10 my-6 space-y-5">
              <div>
                <div class="inline-flex items-center gap-1.5 rounded-full border border-indigo-400/25 bg-indigo-500/20 px-2.5 py-0.5 text-[11px] font-bold text-indigo-200">
                  <span class="h-1.5 w-1.5 rounded-full bg-emerald-400"></span>
                  <span>企业级多模型统一网关</span>
                </div>
                <h3 class="mt-3 text-[22px] font-black leading-[1.25] tracking-tight">
                  一个 API Key，<br />
                  <span class="bg-gradient-to-r from-[#60a5fa] via-[#c084fc] to-[#22d3ee] bg-clip-text text-transparent">
                    畅连 211+ 官方模型
                  </span>
                </h3>
              </div>

              <!-- Real Model Brand Chips -->
              <div class="flex flex-wrap gap-1.5">
                <span
                  v-for="b in modalBrandPills"
                  :key="b.name"
                  class="inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-white/[0.07] py-1 pl-1.5 pr-2.5 text-[11px] font-bold text-white/95"
                >
                  <span class="flex h-4 w-4 items-center justify-center rounded bg-white p-0.5">
                    <ModelIcon :model="b.iconModel" size="11px" />
                  </span>
                  <span>{{ b.name }}</span>
                </span>
              </div>

              <!-- 3 Commercial Trust Highlights -->
              <ul class="space-y-2.5 text-[12.5px] text-slate-200">
                <li class="flex items-center gap-2">
                  <span class="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-[10px] font-bold text-emerald-300">✓</span>
                  <span>价格低至官方 0.1 折 · 官方价封顶</span>
                </li>
                <li class="flex items-center gap-2">
                  <span class="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-[10px] font-bold text-emerald-300">✓</span>
                  <span>OpenAI / Claude / Gemini 原生多协议</span>
                </li>
                <li class="flex items-center gap-2">
                  <span class="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-[10px] font-bold text-emerald-300">✓</span>
                  <span>统一余额永不过期 · 支持对公专票</span>
                </li>
              </ul>
            </div>

            <div class="relative z-10 grid grid-cols-2 gap-2.5 border-t border-white/10 pt-4">
              <div class="rounded-xl bg-white/[0.06] px-3 py-2">
                <div class="text-[16px] font-black text-white">99.9%</div>
                <div class="text-[10.5px] text-slate-300">多路自动换线 SLA</div>
              </div>
              <div class="rounded-xl bg-white/[0.06] px-3 py-2">
                <div class="text-[16px] font-black text-cyan-300">失败全退</div>
                <div class="text-[10.5px] text-slate-300">按有效结果透明计费</div>
              </div>
            </div>
          </aside>

          <!-- Mobile Compact Banner -->
          <div class="auth-modal-banner flex items-center gap-3 px-6 py-4 text-white md:hidden">
            <div class="auth-modal-logo flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px]">
              <img v-if="siteLogo" :src="siteLogo" alt="Logo" class="h-6 w-6 rounded bg-white/95 object-contain p-0.5" />
              <svg v-else viewBox="0 0 32 32" class="h-6 w-6" fill="none">
                <circle cx="16" cy="16" r="6.5" fill="#ffffff" />
                <ellipse cx="16" cy="16" rx="13" ry="4.8" transform="rotate(-24 16 16)" stroke="#e0e7ff" stroke-width="2" />
              </svg>
            </div>
            <div class="min-w-0 pr-8">
              <div class="truncate text-[16px] font-black">{{ siteName }}</div>
              <div class="truncate text-[11.5px] text-indigo-200/85">一个 API Key，调用全平台主流大模型</div>
            </div>
          </div>

          <!-- Right Unified Form Body -->
          <div class="max-h-[calc(100vh-110px)] overflow-y-auto px-6 pb-7 pt-6 sm:px-8 md:col-span-7">
            <div class="mb-4 pr-8">
              <h2 class="text-[22px] font-black tracking-tight text-[#07111f] dark:text-white">
                {{ activeTab === 'login' ? '欢迎回来' : '免费创建账号' }}
              </h2>
              <p class="mt-1 text-[13px] font-medium text-[#506176] dark:text-slate-400">
                {{ activeTab === 'login' ? `登录 ${siteName} 控制台管理密钥与用量` : `30 秒完成注册，立即获取全平台统一 API Key` }}
              </p>
            </div>

            <!-- Segmented Mode Switcher -->
            <div
              v-if="registrationEnabled || activeTab === 'register'"
              class="mb-5 grid grid-cols-2 gap-1 rounded-[14px] bg-[#f4f7ff] p-1 dark:bg-slate-800/80"
            >
              <button
                type="button"
                class="h-9 rounded-[11px] text-[13.5px] font-extrabold transition-all"
                :class="
                  activeTab === 'login'
                    ? 'bg-white text-[#2563eb] shadow-xs dark:bg-slate-900 dark:text-indigo-400'
                    : 'text-[#64748b] hover:text-[#07111f] dark:text-slate-400 dark:hover:text-white'
                "
                @click="switchTab('login')"
              >
                账号登录
              </button>
              <button
                type="button"
                class="h-9 rounded-[11px] text-[13.5px] font-extrabold transition-all"
                :class="
                  activeTab === 'register'
                    ? 'bg-white text-[#2563eb] shadow-xs dark:bg-slate-900 dark:text-indigo-400'
                    : 'text-[#64748b] hover:text-[#07111f] dark:text-slate-400 dark:hover:text-white'
                "
                @click="switchTab('register')"
              >
                免费注册
              </button>
            </div>

            <!-- Inline Error -->
            <div
              v-if="errorMessage"
              class="mb-4 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50/90 px-3.5 py-2.5 text-[13px] text-red-700 dark:border-red-900/50 dark:bg-red-950/40 dark:text-red-300"
            >
              <Icon name="exclamationCircle" size="sm" class="mt-0.5 shrink-0 text-red-500" />
              <span class="leading-snug">{{ errorMessage }}</span>
            </div>

            <!-- ==================== LOGIN TAB ==================== -->
            <form v-if="activeTab === 'login'" class="space-y-4" @submit.prevent="handleLogin">
              <div>
                <label class="mb-1.5 block text-[13px] font-bold text-[#07111f] dark:text-slate-200">
                  {{ t('auth.emailLabel') }}
                </label>
                <div class="relative">
                  <div class="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5">
                    <Icon name="mail" size="sm" class="text-slate-400" />
                  </div>
                  <input
                    v-model="loginForm.email"
                    type="email"
                    required
                    autocomplete="email"
                    :disabled="isSubmitting"
                    class="h-11 w-full rounded-[12px] border border-[#dce6fb] bg-[#f8faff] pl-10 pr-4 text-[13.5px] text-[#07111f] placeholder:text-slate-400 focus:border-[#2563eb] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#2563eb]/12 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                    :placeholder="t('auth.emailPlaceholder')"
                  />
                </div>
              </div>

              <div>
                <div class="mb-1.5 flex items-center justify-between">
                  <label class="block text-[13px] font-bold text-[#07111f] dark:text-slate-200">
                    {{ t('auth.passwordLabel') }}
                  </label>
                  <router-link
                    v-if="passwordResetEnabled"
                    to="/forgot-password"
                    class="text-[12px] font-bold text-[#2563eb] hover:underline dark:text-indigo-400"
                    @click="close"
                  >
                    {{ t('auth.forgotPassword') }}
                  </router-link>
                </div>
                <div class="relative">
                  <div class="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5">
                    <Icon name="lock" size="sm" class="text-slate-400" />
                  </div>
                  <input
                    v-model="loginForm.password"
                    :type="showPassword ? 'text' : 'password'"
                    required
                    autocomplete="current-password"
                    :disabled="isSubmitting"
                    class="h-11 w-full rounded-[12px] border border-[#dce6fb] bg-[#f8faff] pl-10 pr-10 text-[13.5px] text-[#07111f] placeholder:text-slate-400 focus:border-[#2563eb] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#2563eb]/12 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                    :placeholder="t('auth.passwordPlaceholder')"
                  />
                  <button
                    type="button"
                    class="absolute inset-y-0 right-0 flex items-center pr-3.5 text-slate-400 hover:text-[#2563eb]"
                    @click="showPassword = !showPassword"
                  >
                    <Icon v-if="showPassword" name="eyeOff" size="sm" />
                    <Icon v-else name="eye" size="sm" />
                  </button>
                </div>
              </div>

              <!-- Captcha -->
              <div v-if="captchaEnabled">
                <TurnstileWidget
                  ref="turnstileRef"
                  :turnstile-enabled="turnstileEnabled"
                  :turnstile-site-key="turnstileSiteKey"
                  :tencent-enabled="tencentCaptchaEnabled"
                  :tencent-app-id="tencentCaptchaAppId"
                  :tencent-region="tencentCaptchaRegion"
                  :aliyun-enabled="aliyunCaptchaEnabled"
                  :aliyun-scene-id="aliyunCaptchaSceneId"
                  :aliyun-prefix="aliyunCaptchaPrefix"
                  :aliyun-region="aliyunCaptchaRegion"
                  @verify="onTurnstileVerify"
                  @expire="onTurnstileExpire"
                  @error="onTurnstileError"
                />
              </div>

              <button
                type="submit"
                :disabled="isSubmitting || (turnstileEnabled && !turnstileToken)"
                class="flex h-11 w-full items-center justify-center gap-2 rounded-[13px] bg-gradient-to-r from-[#2563eb] via-[#7c3aed] to-[#06b6d4] text-[14.5px] font-bold text-white shadow-[0_14px_28px_-16px_rgba(37,99,235,0.85)] transition-all hover:opacity-95 disabled:opacity-60"
              >
                <svg v-if="isSubmitting" class="h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                <span>{{ isSubmitting ? t('auth.signingIn') : t('auth.signIn') }}</span>
              </button>
            </form>

            <!-- ==================== REGISTER TAB ==================== -->
            <div v-else>
              <div
                v-if="!registrationEnabled && settingsLoaded"
                class="rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-[13px] text-amber-700 dark:border-amber-800/50 dark:bg-amber-900/20 dark:text-amber-300"
              >
                {{ t('auth.registrationDisabled') }}
              </div>

              <form v-else class="space-y-3.5" @submit.prevent="handleRegister">
                <div>
                  <label class="mb-1 block text-[13px] font-bold text-[#07111f] dark:text-slate-200">
                    {{ t('auth.emailLabel') }}
                  </label>
                  <div class="relative">
                    <div class="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5">
                      <Icon name="mail" size="sm" class="text-slate-400" />
                    </div>
                    <input
                      v-model="regForm.email"
                      type="email"
                      required
                      autocomplete="email"
                      :disabled="isSubmitting"
                      class="h-10 w-full rounded-[12px] border border-[#dce6fb] bg-[#f8faff] pl-10 pr-4 text-[13.5px] text-[#07111f] placeholder:text-slate-400 focus:border-[#2563eb] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#2563eb]/12 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                      :placeholder="t('auth.emailPlaceholder')"
                    />
                  </div>
                </div>

                <div>
                  <label class="mb-1 block text-[13px] font-bold text-[#07111f] dark:text-slate-200">
                    {{ t('auth.passwordLabel') }}
                  </label>
                  <div class="relative">
                    <div class="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5">
                      <Icon name="lock" size="sm" class="text-slate-400" />
                    </div>
                    <input
                      v-model="regForm.password"
                      :type="showPassword ? 'text' : 'password'"
                      required
                      autocomplete="new-password"
                      :disabled="isSubmitting"
                      class="h-10 w-full rounded-[12px] border border-[#dce6fb] bg-[#f8faff] pl-10 pr-10 text-[13.5px] text-[#07111f] placeholder:text-slate-400 focus:border-[#2563eb] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#2563eb]/12 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                      :placeholder="t('auth.createPasswordPlaceholder')"
                    />
                    <button
                      type="button"
                      class="absolute inset-y-0 right-0 flex items-center pr-3.5 text-slate-400 hover:text-[#2563eb]"
                      @click="showPassword = !showPassword"
                    >
                      <Icon v-if="showPassword" name="eyeOff" size="sm" />
                      <Icon v-else name="eye" size="sm" />
                    </button>
                  </div>
                </div>

                <div>
                  <label class="mb-1 block text-[13px] font-bold text-[#07111f] dark:text-slate-200">
                    {{ t('auth.confirmPassword') }}
                  </label>
                  <div class="relative">
                    <div class="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5">
                      <Icon name="lock" size="sm" class="text-slate-400" />
                    </div>
                    <input
                      v-model="regForm.confirmPassword"
                      :type="showConfirmPassword ? 'text' : 'password'"
                      required
                      autocomplete="new-password"
                      :disabled="isSubmitting"
                      class="h-10 w-full rounded-[12px] border border-[#dce6fb] bg-[#f8faff] pl-10 pr-10 text-[13.5px] text-[#07111f] placeholder:text-slate-400 focus:border-[#2563eb] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#2563eb]/12 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                      :placeholder="t('auth.confirmPasswordPlaceholder')"
                    />
                    <button
                      type="button"
                      class="absolute inset-y-0 right-0 flex items-center pr-3.5 text-slate-400 hover:text-[#2563eb]"
                      @click="showConfirmPassword = !showConfirmPassword"
                    >
                      <Icon v-if="showConfirmPassword" name="eyeOff" size="sm" />
                      <Icon v-else name="eye" size="sm" />
                    </button>
                  </div>
                </div>

                <div v-if="invitationCodeEnabled">
                  <label class="mb-1 block text-[13px] font-bold text-[#07111f] dark:text-slate-200">
                    {{ t('auth.invitationCodeLabel') }}
                  </label>
                  <input
                    v-model="regForm.invitation_code"
                    type="text"
                    required
                    :disabled="isSubmitting"
                    class="h-10 w-full rounded-[12px] border border-[#dce6fb] bg-[#f8faff] px-3.5 text-[13.5px] text-[#07111f] focus:border-[#2563eb] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#2563eb]/12 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                    :placeholder="t('auth.invitationCodePlaceholder')"
                  />
                </div>

                <div v-if="promoCodeEnabled">
                  <label class="mb-1 block text-[13px] font-bold text-[#07111f] dark:text-slate-200">
                    {{ t('auth.promoCodeLabel') }}
                    <span class="ml-1 text-xs font-normal text-slate-400">({{ t('common.optional') }})</span>
                  </label>
                  <input
                    v-model="regForm.promo_code"
                    type="text"
                    :disabled="isSubmitting"
                    class="h-10 w-full rounded-[12px] border border-[#dce6fb] bg-[#f8faff] px-3.5 text-[13.5px] text-[#07111f] focus:border-[#2563eb] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#2563eb]/12 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                    :placeholder="t('auth.promoCodePlaceholder')"
                  />
                </div>

                <!-- Captcha -->
                <div v-if="captchaEnabled">
                  <TurnstileWidget
                    ref="turnstileRef"
                    :turnstile-enabled="turnstileEnabled"
                    :turnstile-site-key="turnstileSiteKey"
                    :tencent-enabled="tencentCaptchaEnabled"
                    :tencent-app-id="tencentCaptchaAppId"
                    :tencent-region="tencentCaptchaRegion"
                    :aliyun-enabled="aliyunCaptchaEnabled"
                    :aliyun-scene-id="aliyunCaptchaSceneId"
                    :aliyun-prefix="aliyunCaptchaPrefix"
                    :aliyun-region="aliyunCaptchaRegion"
                    @verify="onTurnstileVerify"
                    @expire="onTurnstileExpire"
                    @error="onTurnstileError"
                  />
                </div>

                <button
                  type="submit"
                  :disabled="isSubmitting || (turnstileEnabled && !turnstileToken)"
                  class="flex h-11 w-full items-center justify-center gap-2 rounded-[13px] bg-gradient-to-r from-[#2563eb] via-[#7c3aed] to-[#06b6d4] text-[14.5px] font-bold text-white shadow-[0_14px_28px_-16px_rgba(37,99,235,0.85)] transition-all hover:opacity-95 disabled:opacity-60"
                >
                  <svg v-if="isSubmitting" class="h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  <span>
                    {{
                      isSubmitting
                        ? t('auth.processing')
                        : emailVerifyEnabled
                          ? t('auth.continue')
                          : t('auth.createAccount')
                    }}
                  </span>
                </button>
              </form>
            </div>

            <!-- OAuth Providers (If Configured) -->
            <div v-if="showOAuthLogin" class="mt-4 space-y-2.5">
              <div class="flex items-center gap-3">
                <div class="h-px flex-1 bg-[#e5ecf8] dark:bg-slate-800"></div>
                <span class="text-[11.5px] font-medium text-slate-400">{{ t('auth.oauthOrContinue') }}</span>
                <div class="h-px flex-1 bg-[#e5ecf8] dark:bg-slate-800"></div>
              </div>
              <EmailOAuthButtons
                :disabled="isSubmitting"
                :github-enabled="githubOAuthEnabled"
                :google-enabled="googleOAuthEnabled"
                :show-divider="false"
                @start="handleOAuthStart"
              />
              <LinuxDoOAuthSection
                v-if="linuxdoOAuthEnabled"
                :disabled="isSubmitting"
                :show-divider="false"
                @start="handleOAuthStart"
              />
              <WechatOAuthSection
                v-if="wechatOAuthEnabled"
                :disabled="isSubmitting"
                :show-divider="false"
                @start="handleOAuthStart"
              />
              <OidcOAuthSection
                v-if="oidcOAuthEnabled"
                :disabled="isSubmitting"
                :provider-name="oidcOAuthProviderName"
                :show-divider="false"
                @start="handleOAuthStart"
              />
            </div>

            <!-- Subtle Trust Footer -->
            <div class="mt-5 flex items-center justify-center gap-1.5 border-t border-[#eef2f8] pt-3.5 text-[11.5px] text-[#64748b] dark:border-slate-800 dark:text-slate-400">
              <Icon name="shield" size="xs" class="text-[#2563eb] dark:text-indigo-400" />
              <span>统一余额永不过期 · 全链路加密传输</span>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>

  <!-- 2FA Modal -->
  <TotpLoginModal
    v-if="show2FAModal"
    ref="totpModalRef"
    :temp-token="totpTempToken"
    :user-email-masked="totpUserEmailMasked"
    @verify="handle2FAVerify"
    @cancel="handle2FACancel"
  />
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, reactive, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useAuthStore, useAppStore } from '@/stores'
import Icon from '@/components/icons/Icon.vue'
import ModelIcon from '@/components/common/ModelIcon.vue'
import TurnstileWidget from '@/components/CaptchaChallenge.vue'
import TotpLoginModal from '@/components/auth/TotpLoginModal.vue'
import EmailOAuthButtons from '@/components/auth/EmailOAuthButtons.vue'
import LinuxDoOAuthSection from '@/components/auth/LinuxDoOAuthSection.vue'
import WechatOAuthSection from '@/components/auth/WechatOAuthSection.vue'
import OidcOAuthSection from '@/components/auth/OidcOAuthSection.vue'
import { sanitizeUrl } from '@/utils/url'
import { extractI18nErrorMessage } from '@/utils/apiError'
import {
  buildOAuthLoginStartURL,
  getPublicSettings,
  isTotp2FARequired,
  isWeChatWebOAuthEnabled,
  type OAuthLoginStart
} from '@/api/auth'

interface Props {
  open: boolean
  mode?: 'login' | 'register'
}

const props = withDefaults(defineProps<Props>(), {
  mode: 'login'
})

const emit = defineEmits<{
  (e: 'update:open', value: boolean): void
}>()

const { t } = useI18n()
const router = useRouter()
const authStore = useAuthStore()
const appStore = useAppStore()

const activeTab = ref<'login' | 'register'>(props.mode)
const isSubmitting = ref(false)
const errorMessage = ref('')
const showPassword = ref(false)
const showConfirmPassword = ref(false)
const settingsLoaded = ref(false)

const modalBrandPills = [
  { name: 'ChatGPT', iconModel: 'gpt-4o' },
  { name: 'Claude', iconModel: 'claude-3' },
  { name: 'Gemini', iconModel: 'gemini-2.5' },
  { name: 'DeepSeek', iconModel: 'deepseek-chat' },
  { name: '通义千问', iconModel: 'qwen-max' },
  { name: 'Kimi', iconModel: 'moonshot-v1' }
]

const loginForm = reactive({
  email: '',
  password: ''
})

const regForm = reactive({
  email: '',
  password: '',
  confirmPassword: '',
  invitation_code: '',
  promo_code: ''
})

// Settings
const siteName = computed(() => appStore.cachedPublicSettings?.site_name || appStore.siteName || 'Sub2API')
const siteLogo = computed(() =>
  sanitizeUrl(appStore.cachedPublicSettings?.site_logo || appStore.siteLogo || '', {
    allowRelative: true,
    allowDataUrl: true
  })
)

const registrationEnabled = ref(true)
const emailVerifyEnabled = ref(false)
const passwordResetEnabled = ref(false)
const invitationCodeEnabled = ref(false)
const promoCodeEnabled = ref(appStore.cachedPublicSettings?.promo_code_enabled === true)
const turnstileEnabled = ref(false)
const turnstileSiteKey = ref('')
const tencentCaptchaEnabled = ref(false)
const tencentCaptchaAppId = ref('')
const tencentCaptchaRegion = ref('cn')
const aliyunCaptchaEnabled = ref(false)
const aliyunCaptchaSceneId = ref('')
const aliyunCaptchaPrefix = ref('')
const aliyunCaptchaRegion = ref('cn')

const githubOAuthEnabled = ref(false)
const googleOAuthEnabled = ref(false)
const linuxdoOAuthEnabled = ref(false)
const wechatOAuthEnabled = ref(false)
const oidcOAuthEnabled = ref(false)
const oidcOAuthProviderName = ref('OIDC')

const turnstileRef = ref<InstanceType<typeof TurnstileWidget> | null>(null)
const turnstileToken = ref('')
const tencentCaptchaRandstr = ref('')

const captchaEnabled = computed(
  () =>
    (turnstileEnabled.value && Boolean(turnstileSiteKey.value)) ||
    (tencentCaptchaEnabled.value && Boolean(tencentCaptchaAppId.value)) ||
    (aliyunCaptchaEnabled.value && Boolean(aliyunCaptchaSceneId.value) && Boolean(aliyunCaptchaPrefix.value))
)

const showOAuthLogin = computed(
  () =>
    githubOAuthEnabled.value ||
    googleOAuthEnabled.value ||
    linuxdoOAuthEnabled.value ||
    wechatOAuthEnabled.value ||
    oidcOAuthEnabled.value
)

// 2FA
const show2FAModal = ref(false)
const totpTempToken = ref('')
const totpUserEmailMasked = ref('')
const totpModalRef = ref<InstanceType<typeof TotpLoginModal> | null>(null)

watch(
  () => props.mode,
  (val) => {
    activeTab.value = val
    errorMessage.value = ''
  }
)

watch(
  () => props.open,
  async (val) => {
    if (val) {
      activeTab.value = props.mode
      errorMessage.value = ''
      if (!settingsLoaded.value) {
        await loadSettings()
      }
    }
  }
)

function close() {
  emit('update:open', false)
}

function switchTab(tab: 'login' | 'register') {
  activeTab.value = tab
  errorMessage.value = ''
}

function onTurnstileVerify(token: string, randstr?: string) {
  turnstileToken.value = token
  tencentCaptchaRandstr.value = randstr || ''
}

function onTurnstileExpire() {
  turnstileToken.value = ''
  tencentCaptchaRandstr.value = ''
}

function onTurnstileError() {
  turnstileToken.value = ''
  tencentCaptchaRandstr.value = ''
}

async function loadSettings() {
  try {
    const s = await getPublicSettings()
    registrationEnabled.value = s.registration_enabled
    emailVerifyEnabled.value = s.email_verify_enabled
    passwordResetEnabled.value = s.password_reset_enabled
    invitationCodeEnabled.value = s.invitation_code_enabled
    promoCodeEnabled.value = s.promo_code_enabled
    turnstileEnabled.value = s.turnstile_enabled
    turnstileSiteKey.value = s.turnstile_site_key || ''
    tencentCaptchaEnabled.value = s.tencent_captcha_enabled === true
    tencentCaptchaAppId.value = s.tencent_captcha_app_id || ''
    tencentCaptchaRegion.value = s.tencent_captcha_region || 'cn'
    aliyunCaptchaEnabled.value = s.aliyun_captcha_enabled === true
    aliyunCaptchaSceneId.value = s.aliyun_captcha_scene_id || ''
    aliyunCaptchaPrefix.value = s.aliyun_captcha_prefix || ''
    aliyunCaptchaRegion.value = s.aliyun_captcha_region || 'cn'
    githubOAuthEnabled.value = s.github_oauth_enabled === true
    googleOAuthEnabled.value = s.google_oauth_enabled === true
    linuxdoOAuthEnabled.value = s.linuxdo_oauth_enabled === true
    wechatOAuthEnabled.value = isWeChatWebOAuthEnabled(s)
    oidcOAuthEnabled.value = s.oidc_oauth_enabled === true
    oidcOAuthProviderName.value = s.oidc_oauth_provider_name || 'OIDC'
  } catch {
    // keep safe defaults
  } finally {
    settingsLoaded.value = true
  }
}

async function handleLogin() {
  errorMessage.value = ''
  if (!loginForm.email.trim() || !loginForm.password) return
  isSubmitting.value = true
  try {
    const res = await authStore.login({
      email: loginForm.email.trim(),
      password: loginForm.password,
      turnstile_token: turnstileEnabled.value ? turnstileToken.value : undefined
    })
    if (isTotp2FARequired(res)) {
      totpTempToken.value = res.temp_token || ''
      totpUserEmailMasked.value = res.user_email_masked || ''
      show2FAModal.value = true
      return
    }
    appStore.showSuccess(t('auth.loginSuccess'))
    close()
    await router.push(authStore.isAdmin ? '/admin/dashboard' : '/dashboard')
  } catch (err: unknown) {
    errorMessage.value = extractI18nErrorMessage(err, t, 'auth.errors', t('auth.loginFailed'))
    if (turnstileRef.value) {
      turnstileRef.value.reset()
      turnstileToken.value = ''
    }
  } finally {
    isSubmitting.value = false
  }
}

async function handle2FAVerify(code: string) {
  try {
    await authStore.login2FA(totpTempToken.value, code)
    show2FAModal.value = false
    appStore.showSuccess(t('auth.loginSuccess'))
    close()
    await router.push(authStore.isAdmin ? '/admin/dashboard' : '/dashboard')
  } catch (err: unknown) {
    totpModalRef.value?.setError(extractI18nErrorMessage(err, t, 'auth.errors', t('auth.totpVerifyFailed')))
  }
}

function handle2FACancel() {
  show2FAModal.value = false
  totpTempToken.value = ''
}

async function handleRegister() {
  errorMessage.value = ''
  if (regForm.password.length < 6) {
    errorMessage.value = t('auth.passwordMinLength')
    return
  }
  if (regForm.password !== regForm.confirmPassword) {
    errorMessage.value = t('auth.passwordsDoNotMatch')
    return
  }
  isSubmitting.value = true
  try {
    if (emailVerifyEnabled.value) {
      sessionStorage.setItem(
        'register_data',
        JSON.stringify({
          email: regForm.email.trim(),
          password: regForm.password,
          invitation_code: regForm.invitation_code.trim() || undefined,
          promo_code: regForm.promo_code.trim() || undefined
        })
      )
      close()
      await router.push('/email-verify')
      return
    }
    await authStore.register({
      email: regForm.email.trim(),
      password: regForm.password,
      invitation_code: regForm.invitation_code.trim() || undefined,
      promo_code: regForm.promo_code.trim() || undefined,
      turnstile_token: turnstileEnabled.value ? turnstileToken.value : undefined
    })
    appStore.showSuccess(t('auth.accountCreatedSuccess', { siteName: siteName.value }))
    close()
    await router.push(authStore.isAdmin ? '/admin/dashboard' : '/dashboard')
  } catch (err: unknown) {
    errorMessage.value = extractI18nErrorMessage(err, t, 'auth.errors', t('auth.registrationFailed'))
    if (turnstileRef.value) {
      turnstileRef.value.reset()
      turnstileToken.value = ''
    }
  } finally {
    isSubmitting.value = false
  }
}

async function handleOAuthStart(request: OAuthLoginStart) {
  errorMessage.value = ''
  try {
    const startUrl = buildOAuthLoginStartURL(request)
    if (startUrl) {
      window.location.assign(startUrl)
    }
  } catch (err: unknown) {
    errorMessage.value = extractI18nErrorMessage(err, t, 'auth.errors', t('auth.loginFailed'))
  }
}

function handleKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape' && props.open) close()
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<style scoped>
.auth-modal-banner {
  background:
    radial-gradient(90% 100% at 85% 0%, rgba(124, 58, 237, 0.45), transparent 65%),
    radial-gradient(80% 100% at 15% 100%, rgba(6, 182, 212, 0.25), transparent 65%),
    linear-gradient(135deg, #050918 0%, #0f1738 58%, #1e194b 100%);
}

.auth-modal-logo {
  background: linear-gradient(135deg, #2563eb, #6366f1 60%, #8b5cf6);
}

.auth-modal-enter-active,
.auth-modal-leave-active {
  transition: opacity 0.2s ease;
}

.auth-modal-enter-active .auth-modal-card,
.auth-modal-leave-active .auth-modal-card {
  transition: transform 0.22s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.2s ease;
}

.auth-modal-enter-from,
.auth-modal-leave-to {
  opacity: 0;
}

.auth-modal-enter-from .auth-modal-card,
.auth-modal-leave-to .auth-modal-card {
  opacity: 0;
  transform: scale(0.95) translateY(8px);
}
</style>
