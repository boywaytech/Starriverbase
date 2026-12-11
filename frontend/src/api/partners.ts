import { apiClient } from './client'

export interface PartnerApplicationItem {
  id: string
  brand_name: string
  domain: string
  tier: string
  contact_name: string
  contact_way: string
  remark: string
  status: 'pending' | 'approved' | 'rejected'
  admin_note: string
  created_at: string
  updated_at: string
}

export interface PartnerTenantItem {
  id: string
  domain: string
  brand_name: string
  site_subtitle: string
  site_logo: string
  contact_info: string
  aff_code: string
  rebate_rate_percent: number
  status: 'active' | 'disabled'
  created_at: string
  updated_at: string
}

export interface AdminPartnersOverview {
  summary: {
    total_applications: number
    pending_applications: number
    total_tenants: number
    active_tenants: number
  }
  applications: PartnerApplicationItem[]
  tenants: PartnerTenantItem[]
}

export interface SubmitPartnerApplicationPayload {
  brand_name: string
  domain?: string
  tier?: string
  contact_name: string
  contact_way: string
  remark?: string
}

export interface SavePartnerTenantPayload {
  domain: string
  brand_name: string
  site_subtitle?: string
  site_logo?: string
  contact_info?: string
  aff_code?: string
  rebate_rate_percent?: number
  status?: 'active' | 'disabled'
}

export async function submitPartnerApplication(payload: SubmitPartnerApplicationPayload): Promise<PartnerApplicationItem> {
  const { data } = await apiClient.post<PartnerApplicationItem>('/public/partner-applications', payload)
  return data
}

export async function getAdminPartnersOverview(): Promise<AdminPartnersOverview> {
  const { data } = await apiClient.get<AdminPartnersOverview>('/admin/partners/overview')
  return data
}

export async function reviewPartnerApplication(
  id: string,
  payload: {
    status: 'pending' | 'approved' | 'rejected'
    admin_note?: string
    auto_create_tenant?: boolean
    aff_code?: string
    rebate_rate_percent?: number
  },
): Promise<{ application: PartnerApplicationItem; created_tenant?: PartnerTenantItem | null }> {
  const { data } = await apiClient.put<{ application: PartnerApplicationItem; created_tenant?: PartnerTenantItem | null }>(
    `/admin/partners/applications/${encodeURIComponent(id)}`,
    payload,
  )
  return data
}

export async function deletePartnerApplication(id: string): Promise<void> {
  await apiClient.delete(`/admin/partners/applications/${encodeURIComponent(id)}`)
}

export async function createPartnerTenant(payload: SavePartnerTenantPayload): Promise<PartnerTenantItem> {
  const { data } = await apiClient.post<PartnerTenantItem>('/admin/partners/tenants', payload)
  return data
}

export async function updatePartnerTenant(id: string, payload: SavePartnerTenantPayload): Promise<PartnerTenantItem> {
  const { data } = await apiClient.put<PartnerTenantItem>(`/admin/partners/tenants/${encodeURIComponent(id)}`, payload)
  return data
}

export async function deletePartnerTenant(id: string): Promise<void> {
  await apiClient.delete(`/admin/partners/tenants/${encodeURIComponent(id)}`)
}
