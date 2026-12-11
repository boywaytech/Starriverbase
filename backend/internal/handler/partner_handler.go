package handler

import (
	"encoding/json"
	"net"
	"net/http"
	"os"
	"path/filepath"
	"sort"
	"strings"
	"sync"
	"time"

	"github.com/Wei-Shaw/sub2api/internal/pkg/response"
	"github.com/gin-gonic/gin"
)

// PartnerApplication represents an inbound white-label / agency franchise application.
type PartnerApplication struct {
	ID          string `json:"id"`
	BrandName   string `json:"brand_name"`
	Domain      string `json:"domain"`
	Tier        string `json:"tier"`
	ContactName string `json:"contact_name"`
	ContactWay  string `json:"contact_way"`
	Remark      string `json:"remark"`
	Status      string `json:"status"` // pending | approved | rejected
	AdminNote   string `json:"admin_note"`
	CreatedAt   string `json:"created_at"`
	UpdatedAt   string `json:"updated_at"`
}

// PartnerTenant represents an active or disabled white-label partner domain mapping.
type PartnerTenant struct {
	ID                string  `json:"id"`
	Domain            string  `json:"domain"`
	BrandName         string  `json:"brand_name"`
	SiteSubtitle      string  `json:"site_subtitle"`
	SiteLogo          string  `json:"site_logo"`
	ContactInfo       string  `json:"contact_info"`
	AffCode           string  `json:"aff_code"`
	RebateRatePercent float64 `json:"rebate_rate_percent"`
	Status            string  `json:"status"` // active | disabled
	CreatedAt         string  `json:"created_at"`
	UpdatedAt         string  `json:"updated_at"`
}

type partnerStoreData struct {
	Applications []PartnerApplication `json:"applications"`
	Tenants      []PartnerTenant      `json:"tenants"`
}

type partnerStore struct {
	mu       sync.RWMutex
	filePath string
	data     partnerStoreData
}

var (
	globalPartnerStoreMu sync.RWMutex
	globalPartnerStore   *partnerStore
)

func initPartnerStore(dataDir string) *partnerStore {
	globalPartnerStoreMu.Lock()
	defer globalPartnerStoreMu.Unlock()

	dir := strings.TrimSpace(dataDir)
	if dir == "" {
		dir = "data"
	}
	store := &partnerStore{
		filePath: filepath.Join(dir, "partners_store.json"),
		data: partnerStoreData{
			Applications: []PartnerApplication{},
			Tenants:      []PartnerTenant{},
		},
	}
	store.load()
	globalPartnerStore = store
	return store
}

func (s *partnerStore) load() {
	s.mu.Lock()
	defer s.mu.Unlock()
	raw, err := os.ReadFile(s.filePath)
	if err != nil {
		return
	}
	var parsed partnerStoreData
	if err := json.Unmarshal(raw, &parsed); err != nil {
		return
	}
	if parsed.Applications == nil {
		parsed.Applications = []PartnerApplication{}
	}
	if parsed.Tenants == nil {
		parsed.Tenants = []PartnerTenant{}
	}
	s.data = parsed
}

func (s *partnerStore) saveLocked() error {
	if err := os.MkdirAll(filepath.Dir(s.filePath), 0o755); err != nil {
		return err
	}
	raw, err := json.MarshalIndent(s.data, "", "  ")
	if err != nil {
		return err
	}
	tmpPath := s.filePath + ".tmp"
	if err := os.WriteFile(tmpPath, raw, 0o644); err != nil {
		return err
	}
	return os.Rename(tmpPath, s.filePath)
}

func normalizePartnerHost(rawHost string) string {
	h := strings.TrimSpace(strings.ToLower(rawHost))
	h = strings.TrimPrefix(h, "https://")
	h = strings.TrimPrefix(h, "http://")
	if idx := strings.IndexByte(h, '/'); idx >= 0 {
		h = h[:idx]
	}
	if hostOnly, _, err := net.SplitHostPort(h); err == nil {
		h = hostOnly
	}
	return strings.TrimSuffix(strings.TrimSpace(h), ".")
}

// ResolvePartnerTenantByHost resolves an active white-label partner tenant for the incoming HTTP host.
func ResolvePartnerTenantByHost(rawHost string) *PartnerTenant {
	globalPartnerStoreMu.RLock()
	store := globalPartnerStore
	globalPartnerStoreMu.RUnlock()
	if store == nil {
		return nil
	}
	host := normalizePartnerHost(rawHost)
	if host == "" || host == "localhost" || host == "127.0.0.1" {
		return nil
	}

	store.mu.RLock()
	defer store.mu.RUnlock()
	for i := range store.data.Tenants {
		t := store.data.Tenants[i]
		if t.Status == "active" && normalizePartnerHost(t.Domain) == host {
			copied := t
			return &copied
		}
	}
	return nil
}

// RegisterPartnerRoutes registers public franchise application and admin white-label management routes.
func RegisterPartnerRoutes(v1 *gin.RouterGroup, dataDir string, adminAuth gin.HandlerFunc) {
	store := initPartnerStore(dataDir)

	// Public: submit franchise application from /partner
	v1.POST("/public/partner-applications", func(c *gin.Context) {
		var req struct {
			BrandName   string `json:"brand_name"`
			Domain      string `json:"domain"`
			Tier        string `json:"tier"`
			ContactName string `json:"contact_name"`
			ContactWay  string `json:"contact_way"`
			Remark      string `json:"remark"`
		}
		if err := c.ShouldBindJSON(&req); err != nil {
			response.BadRequest(c, "请求参数格式错误")
			return
		}
		brand := strings.TrimSpace(req.BrandName)
		contactName := strings.TrimSpace(req.ContactName)
		contactWay := strings.TrimSpace(req.ContactWay)
		if brand == "" || contactName == "" || contactWay == "" {
			response.BadRequest(c, "请完整填写意向平台名称、联系人与联系方式")
			return
		}
		tier := strings.TrimSpace(req.Tier)
		if tier == "" {
			tier = "白标品牌代理"
		}
		now := time.Now().Format(time.RFC3339)
		app := PartnerApplication{
			ID:          "pa_" + time.Now().Format("20060102150405.000000"),
			BrandName:   brand,
			Domain:      normalizePartnerHost(req.Domain),
			Tier:        tier,
			ContactName: contactName,
			ContactWay:  contactWay,
			Remark:      strings.TrimSpace(req.Remark),
			Status:      "pending",
			CreatedAt:   now,
			UpdatedAt:   now,
		}

		store.mu.Lock()
		store.data.Applications = append([]PartnerApplication{app}, store.data.Applications...)
		err := store.saveLocked()
		store.mu.Unlock()
		if err != nil {
			response.InternalError(c, "保存加盟申请失败")
			return
		}
		response.Success(c, app)
	})

	// Admin partner & white-label management endpoints
	adminPartners := v1.Group("/admin/partners")
	adminPartners.Use(adminAuth)
	{
		adminPartners.GET("/overview", func(c *gin.Context) {
			store.mu.RLock()
			apps := make([]PartnerApplication, len(store.data.Applications))
			copy(apps, store.data.Applications)
			tenants := make([]PartnerTenant, len(store.data.Tenants))
			copy(tenants, store.data.Tenants)
			store.mu.RUnlock()

			sort.Slice(apps, func(i, j int) bool { return apps[i].CreatedAt > apps[j].CreatedAt })
			sort.Slice(tenants, func(i, j int) bool { return tenants[i].CreatedAt > tenants[j].CreatedAt })

			pendingCount := 0
			for _, a := range apps {
				if a.Status == "pending" {
					pendingCount++
				}
			}
			activeTenantCount := 0
			for _, t := range tenants {
				if t.Status == "active" {
					activeTenantCount++
				}
			}

			response.Success(c, gin.H{
				"summary": gin.H{
					"total_applications":   len(apps),
					"pending_applications": pendingCount,
					"total_tenants":        len(tenants),
					"active_tenants":       activeTenantCount,
				},
				"applications": apps,
				"tenants":      tenants,
			})
		})

		adminPartners.PUT("/applications/:id", func(c *gin.Context) {
			id := c.Param("id")
			var req struct {
				Status           string  `json:"status"`
				AdminNote        string  `json:"admin_note"`
				AutoCreateTenant bool    `json:"auto_create_tenant"`
				AffCode          string  `json:"aff_code"`
				RebateRate       float64 `json:"rebate_rate_percent"`
			}
			if err := c.ShouldBindJSON(&req); err != nil {
				response.BadRequest(c, "请求参数格式错误")
				return
			}
			if req.Status != "pending" && req.Status != "approved" && req.Status != "rejected" {
				response.BadRequest(c, "无效的审核状态")
				return
			}

			store.mu.Lock()
			defer store.mu.Unlock()

			idx := -1
			for i := range store.data.Applications {
				if store.data.Applications[i].ID == id {
					idx = i
					break
				}
			}
			if idx < 0 {
				response.NotFound(c, "未找到该加盟申请")
				return
			}

			now := time.Now().Format(time.RFC3339)
			store.data.Applications[idx].Status = req.Status
			store.data.Applications[idx].AdminNote = strings.TrimSpace(req.AdminNote)
			store.data.Applications[idx].UpdatedAt = now
			updatedApp := store.data.Applications[idx]

			var createdTenant *PartnerTenant
			if req.Status == "approved" && req.AutoCreateTenant && updatedApp.Domain != "" {
				exists := false
				for _, t := range store.data.Tenants {
					if normalizePartnerHost(t.Domain) == normalizePartnerHost(updatedApp.Domain) {
						exists = true
						break
					}
				}
				if !exists {
					rate := req.RebateRate
					if rate <= 0 {
						rate = 25
					}
					tenant := PartnerTenant{
						ID:                "pt_" + time.Now().Format("20060102150405.000000"),
						Domain:            normalizePartnerHost(updatedApp.Domain),
						BrandName:         updatedApp.BrandName,
						SiteSubtitle:      updatedApp.BrandName + " · 企业级多模型算力网关",
						ContactInfo:       updatedApp.ContactWay,
						AffCode:           strings.TrimSpace(req.AffCode),
						RebateRatePercent: rate,
						Status:            "active",
						CreatedAt:         now,
						UpdatedAt:         now,
					}
					store.data.Tenants = append([]PartnerTenant{tenant}, store.data.Tenants...)
					createdTenant = &tenant
				}
			}

			if err := store.saveLocked(); err != nil {
				response.InternalError(c, "更新审核状态失败")
				return
			}
			response.Success(c, gin.H{
				"application":    updatedApp,
				"created_tenant": createdTenant,
			})
		})

		adminPartners.DELETE("/applications/:id", func(c *gin.Context) {
			id := c.Param("id")
			store.mu.Lock()
			defer store.mu.Unlock()
			next := make([]PartnerApplication, 0, len(store.data.Applications))
			found := false
			for _, a := range store.data.Applications {
				if a.ID == id {
					found = true
					continue
				}
				next = append(next, a)
			}
			if !found {
				response.NotFound(c, "未找到该加盟申请")
				return
			}
			store.data.Applications = next
			if err := store.saveLocked(); err != nil {
				response.InternalError(c, "删除失败")
				return
			}
			response.Success(c, gin.H{"deleted": true})
		})

		adminPartners.POST("/tenants", func(c *gin.Context) {
			var req struct {
				Domain            string  `json:"domain"`
				BrandName         string  `json:"brand_name"`
				SiteSubtitle      string  `json:"site_subtitle"`
				SiteLogo          string  `json:"site_logo"`
				ContactInfo       string  `json:"contact_info"`
				AffCode           string  `json:"aff_code"`
				RebateRatePercent float64 `json:"rebate_rate_percent"`
				Status            string  `json:"status"`
			}
			if err := c.ShouldBindJSON(&req); err != nil {
				response.BadRequest(c, "请求参数格式错误")
				return
			}
			domain := normalizePartnerHost(req.Domain)
			brand := strings.TrimSpace(req.BrandName)
			if domain == "" || brand == "" {
				response.BadRequest(c, "独立域名与品牌名称不能为空")
				return
			}
			status := req.Status
			if status != "disabled" {
				status = "active"
			}

			store.mu.Lock()
			defer store.mu.Unlock()
			for _, t := range store.data.Tenants {
				if normalizePartnerHost(t.Domain) == domain {
					response.Error(c, http.StatusConflict, "该独立域名已被绑定")
					return
				}
			}

			now := time.Now().Format(time.RFC3339)
			tenant := PartnerTenant{
				ID:                "pt_" + time.Now().Format("20060102150405.000000"),
				Domain:            domain,
				BrandName:         brand,
				SiteSubtitle:      strings.TrimSpace(req.SiteSubtitle),
				SiteLogo:          strings.TrimSpace(req.SiteLogo),
				ContactInfo:       strings.TrimSpace(req.ContactInfo),
				AffCode:           strings.TrimSpace(req.AffCode),
				RebateRatePercent: req.RebateRatePercent,
				Status:            status,
				CreatedAt:         now,
				UpdatedAt:         now,
			}
			store.data.Tenants = append([]PartnerTenant{tenant}, store.data.Tenants...)
			if err := store.saveLocked(); err != nil {
				response.InternalError(c, "保存白标站点失败")
				return
			}
			response.Success(c, tenant)
		})

		adminPartners.PUT("/tenants/:id", func(c *gin.Context) {
			id := c.Param("id")
			var req struct {
				Domain            string  `json:"domain"`
				BrandName         string  `json:"brand_name"`
				SiteSubtitle      string  `json:"site_subtitle"`
				SiteLogo          string  `json:"site_logo"`
				ContactInfo       string  `json:"contact_info"`
				AffCode           string  `json:"aff_code"`
				RebateRatePercent float64 `json:"rebate_rate_percent"`
				Status            string  `json:"status"`
			}
			if err := c.ShouldBindJSON(&req); err != nil {
				response.BadRequest(c, "请求参数格式错误")
				return
			}
			domain := normalizePartnerHost(req.Domain)
			brand := strings.TrimSpace(req.BrandName)
			if domain == "" || brand == "" {
				response.BadRequest(c, "独立域名与品牌名称不能为空")
				return
			}

			store.mu.Lock()
			defer store.mu.Unlock()
			idx := -1
			for i := range store.data.Tenants {
				if store.data.Tenants[i].ID == id {
					idx = i
				} else if normalizePartnerHost(store.data.Tenants[i].Domain) == domain {
					response.Error(c, http.StatusConflict, "该独立域名已被其他代理商占用")
					return
				}
			}
			if idx < 0 {
				response.NotFound(c, "未找到该白标站点")
				return
			}

			status := req.Status
			if status != "disabled" {
				status = "active"
			}
			store.data.Tenants[idx].Domain = domain
			store.data.Tenants[idx].BrandName = brand
			store.data.Tenants[idx].SiteSubtitle = strings.TrimSpace(req.SiteSubtitle)
			store.data.Tenants[idx].SiteLogo = strings.TrimSpace(req.SiteLogo)
			store.data.Tenants[idx].ContactInfo = strings.TrimSpace(req.ContactInfo)
			store.data.Tenants[idx].AffCode = strings.TrimSpace(req.AffCode)
			store.data.Tenants[idx].RebateRatePercent = req.RebateRatePercent
			store.data.Tenants[idx].Status = status
			store.data.Tenants[idx].UpdatedAt = time.Now().Format(time.RFC3339)

			if err := store.saveLocked(); err != nil {
				response.InternalError(c, "更新白标站点失败")
				return
			}
			response.Success(c, store.data.Tenants[idx])
		})

		adminPartners.DELETE("/tenants/:id", func(c *gin.Context) {
			id := c.Param("id")
			store.mu.Lock()
			defer store.mu.Unlock()
			next := make([]PartnerTenant, 0, len(store.data.Tenants))
			found := false
			for _, t := range store.data.Tenants {
				if t.ID == id {
					found = true
					continue
				}
				next = append(next, t)
			}
			if !found {
				response.NotFound(c, "未找到该白标站点")
				return
			}
			store.data.Tenants = next
			if err := store.saveLocked(); err != nil {
				response.InternalError(c, "删除失败")
				return
			}
			response.Success(c, gin.H{"deleted": true})
		})
	}
}
