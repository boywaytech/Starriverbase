<template>
  <AppLayout>
    <div class="space-y-6">
      <!-- Commercial Header -->
      <section class="relative overflow-hidden rounded-[22px] border border-[#dce6fb] bg-gradient-to-br from-white via-[#f7faff] to-[#edf3ff] p-6 text-slate-900 shadow-[0_18px_42px_-28px_rgba(37,99,235,0.2)] dark:border-dark-700 dark:from-dark-900 dark:via-dark-900 dark:to-dark-800 dark:text-white">
        <div class="relative z-10 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <span class="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50/90 px-3 py-0.5 text-[11px] font-bold text-[#2563eb] dark:border-indigo-500/30 dark:bg-indigo-500/15 dark:text-indigo-300">
              <span class="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500"></span>
              多租户白标引擎已就绪
            </span>
            <h2 class="mt-2 text-2xl font-black tracking-tight text-slate-900 dark:text-white">
              招商加盟审核与白标域名管理
            </h2>
            <p class="mt-1 text-xs text-slate-600 dark:text-slate-300">
              审批来自前台「招商加盟」页的代理申请，管理代理商独立域名绑定；当客户通过绑定域名访问时，后端自动下发该代理的品牌名称、图标与客服信息。
            </p>
          </div>
          <div class="flex shrink-0 flex-wrap items-center gap-2.5">
            <button type="button" class="btn btn-secondary btn-sm rounded-xl" :disabled="loading" @click="loadOverview">
              <Icon name="refresh" size="xs" :class="{ 'animate-spin': loading }" />
              <span>刷新</span>
            </button>
            <button type="button" class="btn btn-primary btn-sm rounded-xl" @click="openTenantModal()">
              <Icon name="plus" size="xs" />
              <span>新增白标代理站</span>
            </button>
          </div>
        </div>
      </section>

      <!-- 4 KPI Cards -->
      <section class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div class="card p-5">
          <p class="text-xs font-medium text-slate-500 dark:text-dark-400">待审核加盟申请</p>
          <p class="mt-2 font-mono text-2xl font-black text-amber-600 tabular-nums dark:text-amber-400">
            {{ overview.summary.pending_applications }}
          </p>
        </div>
        <div class="card p-5">
          <p class="text-xs font-medium text-slate-500 dark:text-dark-400">累计加盟申请</p>
          <p class="mt-2 font-mono text-2xl font-black text-slate-900 tabular-nums dark:text-white">
            {{ overview.summary.total_applications }}
          </p>
        </div>
        <div class="card p-5">
          <p class="text-xs font-medium text-slate-500 dark:text-dark-400">运行中白标站点</p>
          <p class="mt-2 font-mono text-2xl font-black text-emerald-600 tabular-nums dark:text-emerald-400">
            {{ overview.summary.active_tenants }}
          </p>
        </div>
        <div class="card p-5">
          <p class="text-xs font-medium text-slate-500 dark:text-dark-400">已配置白标域名总数</p>
          <p class="mt-2 font-mono text-2xl font-black text-[#2563eb] tabular-nums dark:text-indigo-400">
            {{ overview.summary.total_tenants }}
          </p>
        </div>
      </section>

      <!-- Tab Switcher -->
      <div class="inline-flex rounded-2xl border border-[#dce6fb] bg-white p-1 shadow-xs dark:border-dark-700 dark:bg-dark-900">
        <button
          type="button"
          class="rounded-xl px-4 py-2 text-xs font-bold transition"
          :class="activeTab === 'applications' ? 'bg-gradient-to-r from-[#2563eb] to-[#4f46e5] text-white' : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'"
          @click="activeTab = 'applications'"
        >
          加盟申请审核台（{{ overview.applications.length }}）
        </button>
        <button
          type="button"
          class="rounded-xl px-4 py-2 text-xs font-bold transition"
          :class="activeTab === 'tenants' ? 'bg-gradient-to-r from-[#2563eb] to-[#4f46e5] text-white' : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'"
          @click="activeTab = 'tenants'"
        >
          白标域名管理（{{ overview.tenants.length }}）
        </button>
      </div>

      <!-- Tab 1: Franchise Applications Table -->
      <section v-if="activeTab === 'applications'" class="card overflow-hidden">
        <div v-if="overview.applications.length === 0" class="px-6 py-14 text-center text-sm text-slate-500 dark:text-dark-400">
          暂无加盟申请记录，访客在前台「招商加盟」页面提交申请后会实时出现在此处
        </div>
        <div v-else class="overflow-x-auto">
          <table class="table w-full min-w-[760px]">
            <thead>
              <tr>
                <th>意向品牌 / 域名</th>
                <th>合作等级</th>
                <th>联系人与方式</th>
                <th>状态</th>
                <th>提交时间</th>
                <th class="text-right">审核操作</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="app in overview.applications" :key="app.id">
                <td>
                  <div class="font-bold text-slate-900 dark:text-white">{{ app.brand_name }}</div>
                  <div class="font-mono text-xs text-slate-500">{{ app.domain || '未填写域名' }}</div>
                  <div v-if="app.remark" class="mt-0.5 max-w-[260px] truncate text-xs text-slate-400" :title="app.remark">
                    {{ app.remark }}
                  </div>
                </td>
                <td class="text-xs font-semibold text-slate-700 dark:text-slate-300">{{ app.tier }}</td>
                <td>
                  <div class="text-sm font-medium text-slate-900 dark:text-white">{{ app.contact_name }}</div>
                  <div class="text-xs text-slate-500">{{ app.contact_way }}</div>
                </td>
                <td>
                  <span
                    class="inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-bold"
                    :class="
                      app.status === 'approved'
                        ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300'
                        : app.status === 'rejected'
                          ? 'bg-rose-50 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300'
                          : 'bg-amber-50 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300'
                    "
                  >
                    {{ app.status === 'approved' ? '已通过' : app.status === 'rejected' ? '已驳回' : '待审核' }}
                  </span>
                </td>
                <td class="font-mono text-xs text-slate-500">{{ formatDateTime(app.created_at) }}</td>
                <td class="text-right">
                  <div class="flex items-center justify-end gap-1.5">
                    <button
                      v-if="app.status !== 'approved'"
                      type="button"
                      class="rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700 transition hover:bg-emerald-100 dark:bg-emerald-500/20 dark:text-emerald-300"
                      @click="handleApprove(app, Boolean(app.domain))"
                    >
                      {{ app.domain ? '通过并开通白标' : '通过' }}
                    </button>
                    <button
                      v-if="app.status !== 'rejected'"
                      type="button"
                      class="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600 transition hover:bg-slate-200 dark:bg-dark-800 dark:text-slate-300"
                      @click="handleReject(app)"
                    >
                      驳回
                    </button>
                    <button
                      type="button"
                      class="rounded-lg px-2 py-1 text-xs font-semibold text-rose-600 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-900/20"
                      @click="handleDeleteApplication(app.id)"
                    >
                      删除
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <!-- Tab 2: White-Label Tenants Table -->
      <section v-else class="card overflow-hidden">
        <div v-if="overview.tenants.length === 0" class="px-6 py-14 text-center text-sm text-slate-500 dark:text-dark-400">
          暂未配置白标独立域名，点击右上角「新增白标代理站」即可为代理商绑定专属域名与品牌名
        </div>
        <div v-else class="overflow-x-auto">
          <table class="table w-full min-w-[760px]">
            <thead>
              <tr>
                <th>独立域名</th>
                <th>白标品牌名</th>
                <th>专属客服 / 邀请码</th>
                <th>返佣比例</th>
                <th>状态</th>
                <th class="text-right">管理</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="tenant in overview.tenants" :key="tenant.id">
                <td class="font-mono text-xs font-bold text-[#2563eb] dark:text-indigo-300">{{ tenant.domain }}</td>
                <td>
                  <div class="font-bold text-slate-900 dark:text-white">{{ tenant.brand_name }}</div>
                  <div v-if="tenant.site_subtitle" class="text-xs text-slate-500">{{ tenant.site_subtitle }}</div>
                </td>
                <td>
                  <div class="text-xs text-slate-700 dark:text-slate-300">{{ tenant.contact_info || '-' }}</div>
                  <div v-if="tenant.aff_code" class="font-mono text-[11px] text-slate-400">归因码: {{ tenant.aff_code }}</div>
                </td>
                <td class="font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400">
                  {{ tenant.rebate_rate_percent || 0 }}%
                </td>
                <td>
                  <span
                    class="inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-bold"
                    :class="tenant.status === 'active' ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300' : 'bg-slate-100 text-slate-500 dark:bg-dark-800 dark:text-slate-400'"
                  >
                    {{ tenant.status === 'active' ? '已生效' : '已停用' }}
                  </span>
                </td>
                <td class="text-right">
                  <div class="flex items-center justify-end gap-1.5">
                    <button
                      type="button"
                      class="rounded-lg bg-blue-50 px-2.5 py-1 text-xs font-bold text-blue-700 hover:bg-blue-100 dark:bg-blue-500/20 dark:text-blue-300"
                      @click="openTenantModal(tenant)"
                    >
                      编辑
                    </button>
                    <button
                      type="button"
                      class="rounded-lg px-2 py-1 text-xs font-semibold text-rose-600 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-900/20"
                      @click="handleDeleteTenant(tenant.id)"
                    >
                      删除
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <!-- Create / Edit Tenant Modal -->
      <div
        v-if="tenantModalOpen"
        class="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-xs"
        @click.self="tenantModalOpen = false"
      >
        <div class="w-full max-w-lg rounded-[22px] border border-[#dce6fb] bg-white p-6 shadow-2xl dark:border-dark-700 dark:bg-dark-900">
          <h3 class="text-lg font-black text-slate-900 dark:text-white">
            {{ editingTenantId ? '编辑白标代理站' : '新增白标代理站' }}
          </h3>
          <form class="mt-4 space-y-3.5" @submit.prevent="saveTenant">
            <div class="grid gap-3 sm:grid-cols-2">
              <div>
                <label class="text-xs font-bold text-slate-700 dark:text-slate-300">独立域名 *</label>
                <input v-model.trim="tenantForm.domain" type="text" required placeholder="ai.partner.com" class="input mt-1 h-9 font-mono text-xs" />
              </div>
              <div>
                <label class="text-xs font-bold text-slate-700 dark:text-slate-300">品牌名称 *</label>
                <input v-model.trim="tenantForm.brand_name" type="text" required placeholder="极光智算" class="input mt-1 h-9 text-sm" />
              </div>
            </div>
            <div>
              <label class="text-xs font-bold text-slate-700 dark:text-slate-300">品牌副标题</label>
              <input v-model.trim="tenantForm.site_subtitle" type="text" placeholder="企业级多模型算力网关" class="input mt-1 h-9 text-sm" />
            </div>
            <div class="grid gap-3 sm:grid-cols-2">
              <div>
                <label class="text-xs font-bold text-slate-700 dark:text-slate-300">专属客服联系方式</label>
                <input v-model.trim="tenantForm.contact_info" type="text" placeholder="微信 / 邮箱" class="input mt-1 h-9 text-sm" />
              </div>
              <div>
                <label class="text-xs font-bold text-slate-700 dark:text-slate-300">归因邀请码</label>
                <input v-model.trim="tenantForm.aff_code" type="text" placeholder="选填" class="input mt-1 h-9 font-mono text-xs" />
              </div>
            </div>
            <div class="grid gap-3 sm:grid-cols-2">
              <div>
                <label class="text-xs font-bold text-slate-700 dark:text-slate-300">返佣比例 (%)</label>
                <input v-model.number="tenantForm.rebate_rate_percent" type="number" min="0" max="100" step="0.5" class="input mt-1 h-9 font-mono text-sm" />
              </div>
              <div>
                <label class="text-xs font-bold text-slate-700 dark:text-slate-300">站点状态</label>
                <select v-model="tenantForm.status" class="input mt-1 h-9 text-sm">
                  <option value="active">已生效</option>
                  <option value="disabled">已停用</option>
                </select>
              </div>
            </div>
            <div>
              <label class="text-xs font-bold text-slate-700 dark:text-slate-300">自定义站标 Logo URL（选填）</label>
              <input v-model.trim="tenantForm.site_logo" type="text" placeholder="https://.../logo.png" class="input mt-1 h-9 font-mono text-xs" />
            </div>
            <div class="flex justify-end gap-2 pt-2">
              <button type="button" class="btn btn-secondary btn-sm rounded-xl" @click="tenantModalOpen = false">取消</button>
              <button type="submit" class="btn btn-primary btn-sm rounded-xl" :disabled="saving">
                {{ saving ? '保存中...' : '保存配置' }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </AppLayout>
</template>

<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue'
import AppLayout from '@/components/layout/AppLayout.vue'
import Icon from '@/components/icons/Icon.vue'
import { useAppStore } from '@/stores/app'
import { formatDateTime } from '@/utils/format'
import {
  createPartnerTenant,
  deletePartnerApplication,
  deletePartnerTenant,
  getAdminPartnersOverview,
  reviewPartnerApplication,
  updatePartnerTenant,
  type AdminPartnersOverview,
  type PartnerApplicationItem,
  type PartnerTenantItem,
} from '@/api/partners'

const appStore = useAppStore()
const loading = ref(false)
const saving = ref(false)
const activeTab = ref<'applications' | 'tenants'>('applications')

const overview = ref<AdminPartnersOverview>({
  summary: { total_applications: 0, pending_applications: 0, total_tenants: 0, active_tenants: 0 },
  applications: [],
  tenants: [],
})

const tenantModalOpen = ref(false)
const editingTenantId = ref<string | null>(null)
const tenantForm = reactive({
  domain: '',
  brand_name: '',
  site_subtitle: '',
  site_logo: '',
  contact_info: '',
  aff_code: '',
  rebate_rate_percent: 25,
  status: 'active' as 'active' | 'disabled',
})

async function loadOverview() {
  loading.value = true
  try {
    overview.value = await getAdminPartnersOverview()
  } catch (error: any) {
    appStore.showError(error?.message || '加载招商与白标数据失败')
  } finally {
    loading.value = false
  }
}

async function handleApprove(app: PartnerApplicationItem, autoCreateTenant: boolean) {
  try {
    await reviewPartnerApplication(app.id, {
      status: 'approved',
      auto_create_tenant: autoCreateTenant,
      rebate_rate_percent: 25,
    })
    appStore.showSuccess(autoCreateTenant ? '已通过并自动开通白标站点' : '已通过该加盟申请')
    await loadOverview()
  } catch (error: any) {
    appStore.showError(error?.message || '操作失败')
  }
}

async function handleReject(app: PartnerApplicationItem) {
  try {
    await reviewPartnerApplication(app.id, { status: 'rejected' })
    appStore.showSuccess('已驳回该加盟申请')
    await loadOverview()
  } catch (error: any) {
    appStore.showError(error?.message || '操作失败')
  }
}

async function handleDeleteApplication(id: string) {
  try {
    await deletePartnerApplication(id)
    appStore.showSuccess('已删除申请记录')
    await loadOverview()
  } catch (error: any) {
    appStore.showError(error?.message || '删除失败')
  }
}

function openTenantModal(tenant?: PartnerTenantItem) {
  if (tenant) {
    editingTenantId.value = tenant.id
    tenantForm.domain = tenant.domain
    tenantForm.brand_name = tenant.brand_name
    tenantForm.site_subtitle = tenant.site_subtitle || ''
    tenantForm.site_logo = tenant.site_logo || ''
    tenantForm.contact_info = tenant.contact_info || ''
    tenantForm.aff_code = tenant.aff_code || ''
    tenantForm.rebate_rate_percent = tenant.rebate_rate_percent ?? 25
    tenantForm.status = tenant.status
  } else {
    editingTenantId.value = null
    tenantForm.domain = ''
    tenantForm.brand_name = ''
    tenantForm.site_subtitle = ''
    tenantForm.site_logo = ''
    tenantForm.contact_info = ''
    tenantForm.aff_code = ''
    tenantForm.rebate_rate_percent = 25
    tenantForm.status = 'active'
  }
  tenantModalOpen.value = true
}

async function saveTenant() {
  saving.value = true
  try {
    if (editingTenantId.value) {
      await updatePartnerTenant(editingTenantId.value, { ...tenantForm })
      appStore.showSuccess('白标站点配置已更新')
    } else {
      await createPartnerTenant({ ...tenantForm })
      appStore.showSuccess('白标代理站已创建并生效')
    }
    tenantModalOpen.value = false
    await loadOverview()
  } catch (error: any) {
    appStore.showError(error?.response?.data?.message || error?.message || '保存失败')
  } finally {
    saving.value = false
  }
}

async function handleDeleteTenant(id: string) {
  try {
    await deletePartnerTenant(id)
    appStore.showSuccess('已删除白标域名配置')
    await loadOverview()
  } catch (error: any) {
    appStore.showError(error?.message || '删除失败')
  }
}

onMounted(() => {
  void loadOverview()
})
</script>
