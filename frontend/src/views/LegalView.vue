<template>
  <PublicSiteChrome>
    <div class="bg-gradient-to-b from-[#f4f7ff] via-white to-[#f8faff] pb-20 pt-[108px] dark:from-[#070d1d] dark:via-[#090f20] dark:to-[#070d1d]">
      <div class="mx-auto max-w-[1180px] px-5 sm:px-8">
        <!-- Header Banner -->
        <div class="rounded-[24px] border border-[#dce6fb] bg-white/95 p-7 shadow-[0_20px_50px_-34px_rgba(37,99,235,0.28)] sm:p-9 dark:border-slate-800 dark:bg-slate-900">
          <div class="flex flex-wrap items-center gap-2.5">
            <span class="inline-flex items-center gap-1.5 rounded-full bg-[#eef3ff] px-3 py-1 text-xs font-bold text-[#2563eb] dark:bg-indigo-950 dark:text-indigo-300">
              合规与法律中心
            </span>
            <span class="text-xs font-medium text-slate-400">
              生效与修订日期：2026 年 12 月
            </span>
          </div>
          <h1 class="mt-3.5 text-[28px] font-black tracking-tight text-[#07111f] sm:text-[34px] dark:text-white">
            {{ activeDoc.title }}
          </h1>
          <p class="mt-2.5 max-w-3xl text-[14.5px] leading-[1.7] text-[#506176] dark:text-slate-400">
            {{ activeDoc.subtitle }}
          </p>
          <div class="mt-4 inline-flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-slate-500 dark:text-slate-400">
            <span>运营主体：星河基座（浙江）人工智能应用软件有限公司</span>
            <span class="hidden sm:inline">·</span>
            <span>适用范围：星河基座 API 聚合网关、控制台及关联技术服务</span>
          </div>
        </div>

        <!-- Main Layout: Sidebar Tabs + Document Content -->
        <div class="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <!-- Left Navigation -->
          <aside class="lg:col-span-3">
            <nav
              aria-label="法律条款目录"
              class="sticky top-[88px] flex gap-2 overflow-x-auto rounded-[20px] border border-[#e3ebfa] bg-white p-2.5 shadow-sm lg:flex-col lg:overflow-visible dark:border-slate-800 dark:bg-slate-900"
            >
              <router-link
                v-for="doc in LEGAL_DOCS"
                :key="doc.slug"
                :to="`/legal/${doc.slug}`"
                class="flex shrink-0 items-center justify-between rounded-xl px-3.5 py-2.5 text-[13.5px] font-bold transition-all"
                :class="
                  activeSlug === doc.slug
                    ? 'bg-gradient-to-r from-[#2563eb] to-[#4f46e5] text-white shadow-md shadow-indigo-500/20'
                    : 'text-[#334155] hover:bg-[#f4f7ff] hover:text-[#2563eb] dark:text-slate-300 dark:hover:bg-slate-800'
                "
              >
                <span>{{ doc.title }}</span>
                <span
                  v-if="activeSlug === doc.slug"
                  class="ml-2 hidden h-1.5 w-1.5 rounded-full bg-white lg:inline-block"
                />
              </router-link>
            </nav>
          </aside>

          <!-- Right Document Body -->
          <article class="rounded-[24px] border border-[#e3ebfa] bg-white p-6 shadow-sm sm:p-9 lg:col-span-9 dark:border-slate-800 dark:bg-slate-900">
            <!-- Special Supported Regions Matrix when on supported-regions -->
            <div v-if="activeSlug === 'supported-regions'" class="mb-8">
              <div class="rounded-2xl border border-[#dce6fb] bg-[#f6f9ff] p-4 text-[13.5px] leading-relaxed text-[#334155] dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300">
                <strong class="font-bold text-[#1d4ed8] dark:text-indigo-300">全球加速与合规说明：</strong>
                星河基座通过分布式边缘接入节点提供稳定低延迟的模型调用服务。您在使用本平台服务时，应同时遵守您所在地法律法规以及对应上游模型厂商的合规要求。
              </div>

              <div class="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div
                  v-for="region in SUPPORTED_REGION_GROUPS"
                  :key="region.area"
                  class="rounded-2xl border border-slate-200/80 bg-[#fbfdff] p-4 dark:border-slate-800 dark:bg-slate-800/50"
                >
                  <div class="flex items-center justify-between">
                    <h3 class="text-[15px] font-extrabold text-[#07111f] dark:text-white">{{ region.area }}</h3>
                    <span class="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                      {{ region.badge }}
                    </span>
                  </div>
                  <p class="mt-2 text-[13px] leading-[1.7] text-[#506176] dark:text-slate-400">
                    {{ region.list }}
                  </p>
                </div>
              </div>
            </div>

            <!-- Structured Legal Sections -->
            <div class="space-y-7">
              <section v-for="(sec, idx) in activeDoc.sections" :key="sec.heading" class="scroll-mt-24">
                <h2 class="flex items-center gap-2.5 text-[18px] font-extrabold text-[#07111f] dark:text-white">
                  <span class="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#eef3ff] text-xs font-black text-[#2563eb] dark:bg-indigo-950 dark:text-indigo-300">
                    {{ idx + 1 }}
                  </span>
                  <span>{{ sec.heading }}</span>
                </h2>
                <div class="mt-3 space-y-2.5 pl-8 text-[14px] leading-[1.8] text-[#475569] dark:text-slate-300">
                  <p v-for="(para, pIdx) in sec.paragraphs" :key="pIdx">
                    {{ para }}
                  </p>
                  <ul v-if="sec.bullets && sec.bullets.length" class="list-disc space-y-1.5 pl-5">
                    <li v-for="(b, bIdx) in sec.bullets" :key="bIdx">{{ b }}</li>
                  </ul>
                </div>
              </section>
            </div>

            <!-- Bottom Contact Box -->
            <div class="mt-10 rounded-2xl border border-[#e3ebfa] bg-[#f8faff] p-5 text-[13px] leading-[1.75] text-[#506176] dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-400">
              <div class="font-bold text-[#07111f] dark:text-white">法务与合规联系</div>
              <p class="mt-1">
                如您对上述条款、企业数据合规协议（DPA）、对公合同或地区合规要求有任何疑问，请通过平台控制台工单或商务渠道联系
                <strong class="text-[#07111f] dark:text-white">星河基座（浙江）人工智能应用软件有限公司</strong>。
              </p>
            </div>
          </article>
        </div>
      </div>
    </div>
  </PublicSiteChrome>
</template>

<script setup lang="ts">
import { computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import PublicSiteChrome from './use-cases/PublicSiteChrome.vue'

interface LegalSection {
  heading: string
  paragraphs: string[]
  bullets?: string[]
}

interface LegalDocument {
  slug: string
  title: string
  subtitle: string
  sections: LegalSection[]
}

const SUPPORTED_REGION_GROUPS = [
  {
    area: '中国大陆及港澳台地区',
    badge: '直连加速',
    list: '支持企业及个人开发者通过标准 HTTPS API 与控制台合规接入；提供境内低延迟路由加速、对公结算与增值税发票开具服务。'
  },
  {
    area: '亚太地区（APAC）',
    badge: '全面支持',
    list: '新加坡、日本、韩国、澳大利亚、新西兰、马来西亚、泰国、越南、印度尼西亚、菲律宾、印度等主要国家与地区。'
  },
  {
    area: '欧洲与英国（EMEA）',
    badge: '全面支持',
    list: '英国、德国、法国、荷兰、爱尔兰、瑞士、瑞典、芬兰、西班牙、意大利、波兰、挪威、丹麦、比利时、奥地利等。'
  },
  {
    area: '北美与南美地区（Americas）',
    badge: '全面支持',
    list: '美国、加拿大、墨西哥、巴西、智利、哥伦比亚、秘鲁、阿根廷等主流开发与云服务区域。'
  }
]

const LEGAL_DOCS: LegalDocument[] = [
  {
    slug: 'terms',
    title: '服务条款',
    subtitle: '本服务条款界定了您与星河基座（浙江）人工智能应用软件有限公司之间关于使用本平台 API 接口、控制台及相关算力调度服务的权利与义务。',
    sections: [
      {
        heading: '协议接受与主体说明',
        paragraphs: [
          '欢迎使用由星河基座（浙江）人工智能应用软件有限公司（以下简称“本公司”或“星河基座”）运营的大模型 API 聚合与调度平台。当您注册账户、创建 API Key、充值 Credits、订购套餐或通过接口调用任何模型服务时，即表示您已完整阅读并同意受本条款约束。',
          '若您代表企业、机构或其他法律实体使用本服务，您声明并保证您已获得充分授权代表该实体签署并履行本协议。'
        ]
      },
      {
        heading: '账户安全与 API 密钥责任',
        paragraphs: [
          '您应妥善保管账户凭据及生成的全部 API Key。通过您的 API Key 发起的所有调用请求及产生的 Credits 消耗，均视为您的合法授权行为。'
        ],
        bullets: [
          '请勿在公开代码仓库、前端源码或不可信客户端中明文暴露您的 API Key；',
          '如发现密钥泄露或异常用量波动，请立即在控制台禁用或轮换密钥；',
          '禁止未经书面授权的恶意刷单、批量注册虚假账号或绕过平台限流机制。'
        ]
      },
      {
        heading: '计费、Credits 与订阅套餐规则',
        paragraphs: [
          '本平台采用透明的按量计费（Credits）与周期性订阅套餐并行机制。所有模型调用费用以发起请求时控制台与首页公示的实时单价为准。',
          '充值到账的 Credits 余额无固定过期时间限制（活动赠送额度以具体活动说明为准）；周期性订阅套餐按所购天数与日/周/月滚动额度生效，到期后未使用的周期额度自动清零，不累计至下一周期。',
          '已消耗的 API 算力费用及已激活使用的周期性订阅服务不支持无理由退款；若因平台侧严重故障导致异常多扣费，经核实后将在 3 个工作日内原路退回至账户 Credits 余额。'
        ]
      },
      {
        heading: '服务可用性与免责声明',
        paragraphs: [
          '本公司通过多线路冗余与自动熔断机制持续保障高可用性，但鉴于上游基础模型厂商、跨境网络链路及不可抗力因素，本平台不对单一上游节点的绝对零中断作无限担保。',
          '人工智能模型生成的内容具有概率性，您应自行对生成结果在生产环境（尤其是医疗、法律、金融决策等高风险场景）中的准确性与合规性进行人工复核。'
        ]
      },
      {
        heading: '争议解决与法律适用',
        paragraphs: [
          '本条款的订立、执行和解释均适用中华人民共和国法律。因本服务产生的任何争议，双方应优先友好协商解决；协商不成的，提交本公司所在地（浙江省）有管辖权的人民法院诉讼解决。'
        ]
      }
    ]
  },
  {
    slug: 'usage-policy',
    title: '使用政策',
    subtitle: '为维护安全、合规、稳定的算力生态，所有通过星河基座平台调用大模型接口的用户与开发者均须严格遵守本使用政策（AUP）。',
    sections: [
      {
        heading: '严格禁止的内容与用途',
        paragraphs: ['您不得利用本平台提供的任何文本、代码、图像或语音模型接口从事或协助以下违法违规活动：'],
        bullets: [
          '生成、传播违反所在地法律法规、危害国家安全、煽动暴力极端主义或色情低俗的内容；',
          '实施网络攻击、编写恶意软件/勒索病毒、漏洞自动化利用或未经授权的系统渗透测试；',
          '伪造身份、实施电信网络诈骗、批量生成虚假评论/水军内容或恶意操控舆论；',
          '侵犯他人知识产权、商业秘密、肖像权、隐私权或其他合法权益的自动化内容生成。'
        ]
      },
      {
        heading: '公平使用与技术规范',
        paragraphs: [
          '为确保所有用户的响应速度与稳定性，您应遵循合理的并发控制与重试退避策略：'
        ],
        bullets: [
          '禁止通过高频无效探活、恶意构造超长畸形请求包等方式消耗平台网关资源；',
          '禁止利用自动化脚本恶意套取、爬取或逆向分析上游渠道密钥及内部路由拓扑；',
          '订阅制套餐仅限账号本人或约定团队正常开发与生产使用，禁止未经授权将订阅账号拆售或用于高并发商业转售（代理分销请通过官方招商加盟通道申请独立白标与商务授权）。'
        ]
      },
      {
        heading: '违规处置机制',
        paragraphs: [
          '若安全审计系统监测到账号存在违反本使用政策的行为，星河基座有权视情节轻重采取警告通知、临时限流、暂停特定 API Key、冻结账号直至永久终止服务等措施；涉及违法犯罪的，本公司将依法配合监管与司法机关提供必要记录。'
        ]
      }
    ]
  },
  {
    slug: 'supported-regions',
    title: '支持的国家和地区',
    subtitle: '了解星河基座 API 平台当前的全球覆盖范围、低延迟接入支持区域以及受限司法管辖区说明。',
    sections: [
      {
        heading: '跨境合规与出口管制受限地区',
        paragraphs: [
          '依据国际合规准则及上游云算力供应商的服务限制，本平台暂不向受国际制裁或出口管制限制的国家、地区及相关实体/个人提供 API 服务。',
          '若系统检测到访问源来自受限地区或涉及规避合规限制的异常代理流量，平台有权自动拦截请求并暂停对应密钥。'
        ]
      },
      {
        heading: '中国大陆企业与开发者接入说明',
        paragraphs: [
          '星河基座在中国大陆地区由星河基座（浙江）人工智能应用软件有限公司合规运营，面向企业研发团队、高校科研机构及独立开发者提供稳定加速通道、对公结算与正规增值税发票服务。',
          '企业客户如将模型能力集成至面向中国大陆公众开放的互联网产品中，应依法履行算法备案、生成式人工智能服务备案及内容安全审核等主体义务。'
        ]
      },
      {
        heading: '多区域节点与就近路由',
        paragraphs: [
          '平台已部署多地域智能调度网关，默认根据您发起请求的来源网络自动分配最优加速线路，无需手动配置复杂代理，即可在 Claude Code、Cursor、Python/Node SDK 等工具中开箱即用。'
        ]
      }
    ]
  },
  {
    slug: 'service-terms',
    title: '服务特定条款',
    subtitle: '针对 API 聚合网关、图像生成、Prompt Cache 缓存计费、订阅套餐及企业白标代理等专项服务的补充约定。',
    sections: [
      {
        heading: '模型路由与多源兜底条款',
        paragraphs: [
          '为确保生产级可用性，本平台针对主流模型维护多路官方及合规授权渠道。当单一上游节点出现限流、超时或维护时，系统将自动进行无感故障切换，保证同一模型 ID 的协议与能力一致性。',
          '模型列表、上下文窗口及单价可能随上游厂商版本迭代或成本变动而动态更新，具体以控制台及首页「模型覆盖」实时公示为准。'
        ]
      },
      {
        heading: 'Prompt Cache 与长上下文计费说明',
        paragraphs: [
          '对于支持 Prompt Cache（提示词缓存）的模型（如 Claude、OpenAI、DeepSeek、Gemini 等系列），系统将按上游实际返回的缓存写入与缓存读取 Token 数量分别精准计费。缓存命中率受请求间隔、前缀一致性及上游缓存池状态影响，平台不对固定命中率作绝对承诺。'
        ]
      },
      {
        heading: '图像生成专用服务条款',
        paragraphs: [
          '使用 ChatGPT 生图或 Gemini 多模态图像生成接口时，生成失败或上游返回非 200 状态码的请求不扣除 Credits；已成功返回图像数据的调用按次或按 Token 实时扣费。您应确保输入的提示词及参考图不涉及侵权或违禁内容。'
        ]
      },
      {
        heading: '企业对公、开票与白标代理专项条款',
        paragraphs: [
          '企业用户支持对公银行转账充值及开具增值税电子普通发票/专用发票，开票金额以实际支付到账的人民币金额为准（不含平台赠送的测试或活动 Credits）。',
          '签约白标代理商与渠道合作伙伴的独立域名配置、分成比例、结算周期及品牌授权范围，以双方另行签署的书面《渠道合作协议》为准。'
        ]
      }
    ]
  },
  {
    slug: 'privacy',
    title: '隐私政策',
    subtitle: '星河基座高度重视您的数据安全与隐私保护。本政策说明我们如何收集、使用、存储及保护您的账户信息与 API 传输数据。',
    sections: [
      {
        heading: 'API 请求内容零训练承诺',
        paragraphs: [
          '星河基座作为中立的企业级算力网关，遵循“只转发、不训练”原则：我们不会将您通过 API 发送的业务代码、文档、对话提示词或模型输出结果用于任何形式的模型训练，亦不会向无关第三方出售或共享您的业务数据。'
        ]
      },
      {
        heading: '我们收集的最小必要信息',
        paragraphs: ['为提供账户认证、计费对账、风控审计与账单开票服务，我们仅收集以下必要信息：'],
        bullets: [
          '账户基本信息：注册邮箱、登录认证哈希、余额及充值/订阅订单记录；',
          '调用计量元数据：请求时间、调用模型名称、消耗 Token 数量、响应延迟与 HTTP 状态码（用于用量统计与故障排查）；',
          '企业开票信息：仅在您主动申请开票或对公转账时收集的抬头、税号及联系方式。'
        ]
      },
      {
        heading: '传输加密与权限隔离',
        paragraphs: [
          '所有控制台访问与 API 调用均强制采用 TLS 1.2/1.3 全链路加密传输；用户 API Key 经过加密与脱敏处理，不同租户与账户间实行严格的权限与计量隔离。'
        ]
      }
    ]
  }
]

const route = useRoute()

const activeSlug = computed(() => {
  const param = String(route.params.section || 'terms').toLowerCase()
  const exists = LEGAL_DOCS.some((d) => d.slug === param)
  return exists ? param : 'terms'
})

const activeDoc = computed(
  () => LEGAL_DOCS.find((d) => d.slug === activeSlug.value) || LEGAL_DOCS[0]
)

watch(activeSlug, () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
})
</script>
