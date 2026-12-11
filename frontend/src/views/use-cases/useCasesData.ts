export type UseCaseSlug =
  | 'coding'
  | 'research'
  | 'media-creation'
  | 'education'
  | 'automation'
  | 'rag-embeddings'
  | 'ecommerce'
  | 'cross-border'
  | 'customer-support'
  | 'short-drama'

export interface UseCaseModelCard {
  id: string
  iconModel: string
  role: string
  tag: string
}

export interface UseCaseCompareRow {
  before: string
  after: string
}

export interface UseCasePillar {
  icon: string
  title: string
  desc: string
}

export interface UseCaseEcoProject {
  name: string
  stars: string
  logo: string
  url: string
}

export interface UseCaseStepCard {
  step: string
  title: string
  desc: string
}

export interface UseCaseDetailItem {
  slug: UseCaseSlug
  label: string
  subtitle: string
  navDesc: string
  iconName: string
  eyebrow: string
  titlePrefix: string
  titleAccent: string
  lead: string
  primaryCta: string
  secondaryCta: string
  models: UseCaseModelCard[]
  comparisonTitlePrefix: string
  comparisonTitleAccent: string
  comparisonRows: UseCaseCompareRow[]
  pillars: UseCasePillar[]
  closingCtaTitle: string
  closingCtaDesc: string
  closingPrimaryBtn: string
  closingSecondaryBtn: string
  relatedTitle: string
  relatedLinks: { label: string; to: string }[]
  ecoTitle: string
  ecoProjects: UseCaseEcoProject[]
  extraStepsTitle?: string
  extraSteps?: UseCaseStepCard[]
}

export const USE_CASES_LIST: UseCaseDetailItem[] = [
  {
    slug: 'coding',
    label: 'AI 编程',
    subtitle: '终端与 IDE',
    navDesc: 'Claude Code、Codex、Cursor 原生多协议直连与长仓缓存',
    iconName: 'terminal',
    eyebrow: 'AI 编程 · 终端与 IDE',
    titlePrefix: '改两行配置，',
    titleAccent: '接通全部编程模型',
    lead: '一个 API Key 驱动 Claude Code、Codex 与 Cursor，原生支持长仓库 Prompt Cache，单路异常自动无缝换线。',
    primaryCta: '创建编程 API Key',
    secondaryCta: '查看客户端教程',
    models: [
      { id: 'claude-opus-5-5', iconModel: 'claude-3', role: '架构设计与长仓重构', tag: 'Anthropic 原生' },
      { id: 'claude-sonnet-5-5', iconModel: 'claude-3', role: '日常开发与代码审查', tag: 'Prompt Cache' },
      { id: 'deepseek-v4-pro', iconModel: 'deepseek-chat', role: '单测补全与批量脚本', tag: '高吞吐并发' }
    ],
    comparisonTitlePrefix: '告别多账号折腾，',
    comparisonTitleAccent: '把精力留给核心开发',
    comparisonRows: [
      {
        before: 'Claude、OpenAI、DeepSeek 各买各的账号，海外卡支付与封号风险高',
        after: '一个统一账户与 API Key 接入全平台旗舰编程模型，随时按任务切换'
      },
      {
        before: '长仓库反复发送全量代码上下文，无缓存命中导致输入 Token 费用飙升',
        after: '原生透传 Anthropic / OpenAI Prompt Cache，长仓多轮迭代缓存命中率高达 92%'
      },
      {
        before: '单路节点高峰期触发 429 限流或断流，IDE 对话和 Agent 重构直接中断',
        after: '内置均衡稳定 / 质量优先多源号池，单路异常毫秒级自动无感换线'
      }
    ],
    pillars: [
      {
        icon: 'bolt',
        title: '原生协议不降级',
        desc: '原生支持 Anthropic Messages、OpenAI Responses 与 Chat Completions，完整保留工具调用、思考链与缓存字段。'
      },
      {
        icon: 'shield',
        title: '每日真模型实测',
        desc: '所有编程主力线路每日自动运行代码与协议真实调用复测，异常线路自动摘除下线并补位。'
      },
      {
        icon: 'key',
        title: '团队子 Key 独立管控',
        desc: '按成员或项目签发独立 API Key，可设置总额度、日限额与模型白名单，研发成本清晰可追溯。'
      }
    ],
    closingCtaTitle: '两行配置，让团队立刻用上全栈编程模型',
    closingCtaDesc: '无需自建复杂中转或维护海外支付，注册即可创建支持 Claude Code、Codex 与 Cursor 的统一 API Key。',
    closingPrimaryBtn: '立即创建编程 API Key',
    closingSecondaryBtn: '查看模型与价格',
    relatedTitle: '常用编程模型与协议指南',
    relatedLinks: [
      { label: '自动化 Agent 方案', to: '/use-cases/automation' },
      { label: '知识库检索 RAG', to: '/use-cases/rag-embeddings' },
      { label: '科研学术核验', to: '/use-cases/research' },
      { label: '全部行业方案', to: '/use-cases' }
    ],
    ecoTitle: '高频编程生态 原生兼容',
    ecoProjects: [
      { name: 'Claude Code Router', stars: '★ 38.6k', logo: '/endorse/claude-code-router-v2.png', url: 'https://github.com/musistudio/claude-code-router' },
      { name: 'Serena', stars: '★ 32.1k', logo: '/endorse/serena.png', url: 'https://github.com/oraios/serena' },
      { name: 'superpowers-zh', stars: '★ 8.7k', logo: '/endorse/superpowers-zh.svg', url: 'https://github.com/jnMetaCode/superpowers-zh' },
      { name: 'electerm', stars: '★ 15.8k', logo: '/endorse/electerm.jpg', url: 'https://github.com/electerm/electerm' }
    ]
  },
  {
    slug: 'research',
    label: '科研学术',
    subtitle: '双模型核验',
    navDesc: '一篇论文多旗舰并排核验，支持课题组对公与专票',
    iconName: 'book',
    eyebrow: '科研学术 · 论文与推导',
    titlePrefix: '一篇论文多旗舰并排核验，',
    titleAccent: '推理推导更可信',
    lead: '用统一账户随时调度百万字超长上下文与顶级推理模型，完成文献精读、公式推导、实验复核与课题组合规报销。',
    primaryCta: '开始科研试用',
    secondaryCta: '查看模型与价格',
    models: [
      { id: 'gpt-6.2-astra', iconModel: 'gpt-4o', role: '数学推导与方法论评审', tag: '深度推理' },
      { id: 'gemini-4-hydrogen', iconModel: 'gemini-2.5', role: '整本 PDF 与长文献精读', tag: '百万上下文' },
      { id: 'kimi-k3', iconModel: 'moonshot-v1', role: '中文综述整理与交叉检索', tag: '长文检索' }
    ],
    comparisonTitlePrefix: '告别单一模型幻觉，',
    comparisonTitleAccent: '让科研工作流合规可复现',
    comparisonRows: [
      {
        before: '单一模型推导公式容易产生隐蔽幻觉，人工逐行核验耗时费力',
        after: '同一窗口或同一脚本并行调用 GPT 与 Gemini 双旗舰交叉核验，显著降低幻觉风险'
      },
      {
        before: '数十篇 PDF 文献被迫截断分段，丢失跨章节公式与实验对照上下文',
        after: '直连百万级上下文窗口模型，整篇论文与附录代码一次喂入精准问答'
      },
      {
        before: '海外个人订阅无法开具国内增值税发票，高校与课题组报销困难',
        after: '支持国内企业对公转账、合同签署与增值税电子专票/普票，科研经费合规入账'
      }
    ],
    pillars: [
      { icon: 'sparkles', title: '多旗舰交叉复核', desc: '一个余额同时调用 GPT、Claude、Gemini、DeepSeek 与 Kimi，关键推导轻松双模型互验。' },
      { icon: 'document', title: '课题组对公与专票', desc: '支持公对公充值、采购合同与正规电子专票/普票，适配高校与研究所财务流程。' },
      { icon: 'shield', title: '未发表论文隐私保护', desc: '调用内容不用于模型训练，租户数据与日志严格隔离，保护未公开手稿与实验数据。' }
    ],
    closingCtaTitle: '让多旗舰推理成为课题组的日常基础设施',
    closingCtaDesc: '按实际 Token 透明计费，余额永不过期，支持课题组成员子 Key 独立配额管理。',
    closingPrimaryBtn: '创建科研 API Key',
    closingSecondaryBtn: '查看全部行业方案',
    relatedTitle: '相关学术与知识库方案',
    relatedLinks: [
      { label: '知识库检索 RAG', to: '/use-cases/rag-embeddings' },
      { label: 'AI 编程工作流', to: '/use-cases/coding' },
      { label: '教育学习方案', to: '/use-cases/education' },
      { label: '全部行业方案', to: '/use-cases' }
    ],
    ecoTitle: '高频科研开源工具 原生直连',
    ecoProjects: [
      { name: 'PaperForge', stars: '★ 634', logo: '/endorse/paperforge.jpg', url: 'https://github.com/QJHWC/PaperForge' },
      { name: 'MathModeling-skills', stars: '★ 1.1k', logo: '/endorse/mathmodeling-skills.svg', url: 'https://github.com/zhnnky329/MathModeling-skills' },
      { name: 'Data-Analysis-Agent', stars: '★ 2.6k', logo: '/endorse/data-analysis-agent.jpg', url: 'https://github.com/Zafer-Liu/Data-Analysis-Agent' },
      { name: 'NoteGen', stars: '★ 13.1k', logo: '/endorse/notegen.png', url: 'https://github.com/codexu/note-gen' }
    ]
  },
  {
    slug: 'media-creation',
    label: '媒体创作',
    subtitle: '图 / 视频 / 剪辑',
    navDesc: '文案、出图、生视频一站出片，失败自动退回、作品私密',
    iconName: 'sparkles',
    eyebrow: '媒体创作 · 图 / 视频 / 剪辑',
    titlePrefix: '文案、出图、生视频，',
    titleAccent: '一站出片失败全退',
    lead: '同一工作台串联文案构思、高质量图像与异步视频生成；失败任务自动退回，个人作品仅本人可见。',
    primaryCta: '进入 AI 创作工作台',
    secondaryCta: '查看批量媒体 API',
    models: [
      { id: 'gpt-image-2.5-flare', iconModel: 'gpt-4o', role: '高质量商业图像生成', tag: '文生图 / 改图' },
      { id: 'jimeng-image-4.6', iconModel: 'doubao-pro', role: '中文海报与精准排字', tag: '中文排版' },
      { id: 'MiniMax-H3', iconModel: 'minimax-01', role: '电影级镜头与动态短片', tag: '异步视频' }
    ],
    comparisonTitlePrefix: '告别废片扣费与素材外泄，',
    comparisonTitleAccent: '专注商业级稳定出片',
    comparisonRows: [
      {
        before: '文案、生图、生视频分散在四五个平台，反复充会员且积分到期作废',
        after: '统一余额打通文本、图像与视频全栈模型，按实际结果结算且余额永不过期'
      },
      {
        before: '上游超时、审核拦截或生成失败照样扣除昂贵点数，试错成本极高',
        after: '严格按成功结果计费，任务失败、取消或无有效输出时预扣费用自动全额退回'
      },
      {
        before: '免费或公用画图社区默认公开作品，品牌商业素材面临提前泄露风险',
        after: '所有生成作品默认严格私密存储，仅本人或授权团队可见，保障商业版权安全'
      }
    ],
    pillars: [
      { icon: 'check', title: '失败自动全额退回', desc: '图片与视频生成按最终有效结果结算，任何失败或异常任务均自动退回预扣额度。' },
      { icon: 'shield', title: '商业素材严格私密', desc: '创作任务与素材严格租户隔离，不上公共广场、不用于模型训练，适合 MCN 与品牌方。' },
      { icon: 'bolt', title: '工作台与批量 API 互通', desc: '创作者可在网页零代码出片，技术团队可用同一余额接入 MoneyPrinterTurbo / AutoClip 批量生产。' }
    ],
    closingCtaTitle: '用更低试错成本，批量产出高质感商业视听内容',
    closingCtaDesc: '生成前透明看价、失败全额退回，个人创作者与 MCN 工作室都能即开即用。',
    closingPrimaryBtn: '立即开始创作',
    closingSecondaryBtn: '查看全部行业方案',
    relatedTitle: '相关视觉与视频方案',
    relatedLinks: [
      { label: '电商视觉方案', to: '/use-cases/ecommerce' },
      { label: '漫剧与游戏制作', to: '/use-cases/short-drama' },
      { label: '出海本地化配音', to: '/use-cases/cross-border' },
      { label: '全部行业方案', to: '/use-cases' }
    ],
    ecoTitle: '开源媒体工具生态 原生直连',
    ecoProjects: [
      { name: 'MoneyPrinterTurbo', stars: '★ 148.8k', logo: '/endorse/moneyprinterturbo.svg', url: 'https://github.com/harry0703/MoneyPrinterTurbo' },
      { name: 'pyVideoTrans', stars: '★ 20.0k', logo: '/endorse/pyvideotrans.png', url: 'https://github.com/jianchang512/pyvideotrans' },
      { name: 'AutoClip', stars: '★ 23.8k', logo: '/endorse/autoclip.png', url: 'https://github.com/zhouxiaoka/autoclip' },
      { name: 'OpenPencil', stars: '★ 7.5k', logo: '/endorse/openpencil.png', url: 'https://github.com/ZSeven-W/openpencil' }
    ]
  },
  {
    slug: 'education',
    label: '教育学习',
    subtitle: '辅导与绘本课件',
    navDesc: '免代码启发式讲题、教培物料与水彩绘本模板',
    iconName: 'document',
    eyebrow: '教育学习 · 辅导与绘本课件',
    titlePrefix: '启发式分步讲题，',
    titleAccent: '零代码制作绘本与课件',
    lead: '面向教师、教培机构与学习者，在同一平台完成分步苏格拉底式答疑、水彩绘本插画生成与结构化课件制作。',
    primaryCta: '免费开始体验',
    secondaryCta: '查看模型与价格',
    models: [
      { id: 'claude-sonnet-5-5', iconModel: 'claude-3', role: '启发式分步讲题与作文批改', tag: '清晰表达' },
      { id: 'deepseek-v4.1-flash', iconModel: 'deepseek-chat', role: '数理化步骤拆解与错题归因', tag: '超高性价比' },
      { id: 'doubao-seedream-5-0-flash', iconModel: 'doubao-pro', role: '水彩绘本与课堂配图生成', tag: '视觉课件' }
    ],
    extraStepsTitle: '从备课到课后辅导，三步打通教学全流程',
    extraSteps: [
      { step: '01', title: '课前出课件与绘本', desc: '输入知识点或故事大纲，一键生成教学 PPT 大纲、分层练习题与统一风格的水彩绘本插图。' },
      { step: '02', title: '课后多模型讲难题', desc: '不直接抛答案，引导式分步拆解思路；遇到复杂压轴题可随时切换多模型交叉讲透。' },
      { step: '03', title: '批量出题与网课笔记', desc: '接入 NoteGen、Youwee 等开源工具自动提炼网课字幕、生成思维导图与复习闪卡。' }
    ],
    comparisonTitlePrefix: '让优质个性化辅导，',
    comparisonTitleAccent: '以极低成本触达每位学生',
    comparisonRows: [
      { before: '传统搜题工具只给冰冷答案，学生抄完依然不懂推导逻辑', after: '用旗舰模型设定启发式讲题角色，一步步追问引导真正理解考点' },
      { before: '老师备课找配图、画绘本、做分层习题耗费大量课余时间', after: '文本与视觉模型统一入口，几分钟生成全套图文并茂的课堂物料' },
      { before: '教培机构采购多套 AI 工具按人头高额续费，闲置浪费严重', after: '统一余额按实际用量扣费，寒暑假低峰零固定月租负担' }
    ],
    pillars: [
      { icon: 'sparkles', title: '免代码开箱即用', desc: '老师与学生无需配置环境，在网页或桌面客户端输入需求即可直接对话与出图。' },
      { icon: 'chart', title: '低成本批量备课', desc: 'DeepSeek、Flash 等高性价比模型单次讲题与出题成本低至几厘钱。' },
      { icon: 'users', title: '班级/校区配额隔离', desc: '教培机构可为不同学科组分配独立 API Key 与日限额，用量一目了然。' }
    ],
    closingCtaTitle: '把重复备课交给 AI，把时间留给真正的因材施教',
    closingCtaDesc: '一个账户覆盖讲题、批改、课件与绘本插画，注册即可免费试用。',
    closingPrimaryBtn: '立即免费试用',
    closingSecondaryBtn: '查看全部行业方案',
    relatedTitle: '相关教育与内容方案',
    relatedLinks: [
      { label: '科研学术核验', to: '/use-cases/research' },
      { label: '媒体创作工作台', to: '/use-cases/media-creation' },
      { label: '知识库检索 RAG', to: '/use-cases/rag-embeddings' },
      { label: '全部行业方案', to: '/use-cases' }
    ],
    ecoTitle: '高频学习与课件开源工具',
    ecoProjects: [
      { name: 'slides_maker', stars: '★ 544', logo: '/endorse/slides-maker.jpg', url: 'https://github.com/addsumtech/slides_maker' },
      { name: 'NoteGen', stars: '★ 13.1k', logo: '/endorse/notegen.png', url: 'https://github.com/codexu/note-gen' },
      { name: 'Youwee', stars: '★ 1.7k', logo: '/endorse/youwee.png', url: 'https://github.com/vanloctech/youwee' },
      { name: 'sklearn-doc-zh', stars: '★ 5.2k', logo: '/endorse/sklearn-doc-zh.png', url: 'https://github.com/apachecn/sklearn-doc-zh' }
    ]
  },
  {
    slug: 'automation',
    label: '自动化 Agent',
    subtitle: '多路自动换线',
    navDesc: 'n8n、Dify、OpenClaw 多路容灾与单 Key 额度护栏',
    iconName: 'bolt',
    eyebrow: '自动化 Agent · 多路容灾',
    titlePrefix: '7×24 多路自动换线，',
    titleAccent: '让 Agent 流水线永不断流',
    lead: '专为 n8n、Dify、OpenClaw 与自研多智能体设计：主线异常自动切备线，每个自动化流程配置独立 Key 硬限额，杜绝死循环烧钱。',
    primaryCta: '创建 Agent 专用 Key',
    secondaryCta: '查看模型与价格',
    models: [
      { id: 'gemini-3.8-flash', iconModel: 'gemini-2.5', role: '高并发结构化提取与路由', tag: '极速低价' },
      { id: 'gpt-6.2-sol', iconModel: 'gpt-4o', role: '复杂工具调用与规划决策', tag: '精准 Function Call' },
      { id: 'claude-haiku-5-5', iconModel: 'claude-3', role: '低延迟摘要与状态判定', tag: '毫秒首字' }
    ],
    comparisonTitlePrefix: '告别半夜报警与失控账单，',
    comparisonTitleAccent: '生产级 Agent 稳如磐石',
    comparisonRows: [
      { before: '定时任务凌晨跑批遇到上游限流或超时，整条工作流报错退出', after: '网关内置主备多源号池，主线异常自动无感切换至健康备线继续返回 200 OK' },
      { before: 'Agent 陷入死循环重试，一觉醒来把整个主账户余额全部烧光', after: '为每条工作流签发独立子 Key 并设置硬性日限额/总额度，超额立即熔断止损' },
      { before: '不同节点需要同时调用便宜小模型与强推理大模型，维护多套鉴权', after: '单一 Base URL 与 API Key 按 model 参数自由编排，全链路统一审计计费' }
    ],
    pillars: [
      { icon: 'bolt', title: '毫秒级故障转移', desc: '单路 429/5xx 自动切换至同规格健康备线，无需在 n8n / Dify 中编写复杂重试分支。' },
      { icon: 'shield', title: '单 Key 预算护栏', desc: '支持为每个 Agent 设置日限额、总限额与模型白名单，彻底杜绝异常死循环透支。' },
      { icon: 'chart', title: '全链路用量可观测', desc: '控制台实时追踪每条工作流的请求量、延迟、缓存命中率与精准成本核算。' }
    ],
    closingCtaTitle: '给你的 7×24 自动化 Agent 装上高可用引擎与安全阀',
    closingCtaDesc: '无缝对接 n8n、Dify、Coze、LangGraph 与自研编排引擎。',
    closingPrimaryBtn: '创建自动化 API Key',
    closingSecondaryBtn: '查看全部行业方案',
    relatedTitle: '相关工程与检索方案',
    relatedLinks: [
      { label: 'AI 编程工作流', to: '/use-cases/coding' },
      { label: '知识库检索 RAG', to: '/use-cases/rag-embeddings' },
      { label: '智能客服系统', to: '/use-cases/customer-support' },
      { label: '全部行业方案', to: '/use-cases' }
    ],
    ecoTitle: '高频 Agent 编排开源生态',
    ecoProjects: [
      { name: 'Agentlas-OS', stars: '★ 1.6k', logo: '/endorse/agentlas-os.jpg', url: 'https://github.com/agentlas-ai/Agentlas-OS' },
      { name: 'Pi-Harness', stars: '★ 160', logo: '/endorse/pi-harness.png', url: 'https://github.com/wangmiaozero/pi-harness' },
      { name: 'Claude Code Router', stars: '★ 38.6k', logo: '/endorse/claude-code-router-v2.png', url: 'https://github.com/musistudio/claude-code-router' },
      { name: 'NoteGen', stars: '★ 13.1k', logo: '/endorse/notegen.png', url: 'https://github.com/codexu/note-gen' }
    ]
  },
  {
    slug: 'rag-embeddings',
    label: '知识库检索',
    subtitle: '嵌入 · 重排 · 生成',
    navDesc: '/v1/embeddings、/v1/rerank 与带引用问答一条链路打通',
    iconName: 'database',
    eyebrow: '知识库检索 · RAG 全链路',
    titlePrefix: '嵌入、重排与带引用生成，',
    titleAccent: '一条接口全链路打通',
    lead: '同一 API Key 串联 /v1/embeddings 向量化、/v1/rerank 精准精排与大模型带出处问答，消除企业知识库幻觉。',
    primaryCta: '接入 RAG 统一接口',
    secondaryCta: '查看模型与价格',
    models: [
      { id: 'baai-bge-m3', iconModel: 'qwen-max', role: '中英多语种高维向量化', tag: '/v1/embeddings' },
      { id: 'baai-bge-reranker-v2-m3', iconModel: 'qwen-max', role: 'Top-K 候选片段精准重排', tag: '/v1/rerank' },
      { id: 'qwen4-max', iconModel: 'qwen-max', role: '严格依据召回片段生成带引用回答', tag: '低幻觉问答' }
    ],
    comparisonTitlePrefix: '告别三套服务拼凑，',
    comparisonTitleAccent: '让企业知识库答得准、有出处',
    comparisonRows: [
      { before: 'Embedding、Rerank 与 LLM 分别部署或采购自三家平台，运维账单割裂', after: '单一网关统一暴露 /v1/embeddings、/v1/rerank 与 Chat 接口，一个余额结算' },
      { before: '纯向量检索容易召回无关段落，大模型胡编乱造无法追溯原文', after: 'BGE-M3 粗排 + Reranker 精排把高相关条款顶到前列，强制输出 [1][2] 原文引用' },
      { before: '自建 GPU 推理集群维护成本高，低峰算力闲置、高峰并发排队', after: '按实际 Token 弹性调用，零运维成本即可支撑高并发企业知识库检索' }
    ],
    pillars: [
      { icon: 'database', title: '三段式标准协议', desc: '原生兼容 OpenAI Embeddings、标准 Rerank 与 Chat 接口，无缝接入 Dify、RAGFlow、FastGPT。' },
      { icon: 'check', title: '高精度中文检索', desc: '针对中文合同、制度、FAQ 场景优选 BGE-M3 与 Reranker-v2，召回准确率大幅领先。' },
      { icon: 'shield', title: '企业文档安全隔离', desc: '加密传输、请求内容不用于训练，支持权限隔离与审计追踪。' }
    ],
    closingCtaTitle: '用一条标准接口，把企业沉淀文档变成精准问答引擎',
    closingCtaDesc: '几分钟接入 Dify、RAGFlow 或自研检索系统，按量透明计费。',
    closingPrimaryBtn: '立即创建 RAG API Key',
    closingSecondaryBtn: '查看全部行业方案',
    relatedTitle: '相关企业与客服方案',
    relatedLinks: [
      { label: '智能客服系统', to: '/use-cases/customer-support' },
      { label: '自动化 Agent', to: '/use-cases/automation' },
      { label: '科研学术核验', to: '/use-cases/research' },
      { label: '全部行业方案', to: '/use-cases' }
    ],
    ecoTitle: '开源知识库与分析生态',
    ecoProjects: [
      { name: 'NoteGen', stars: '★ 13.1k', logo: '/endorse/notegen.png', url: 'https://github.com/codexu/note-gen' },
      { name: 'Data-Analysis-Agent', stars: '★ 2.6k', logo: '/endorse/data-analysis-agent.jpg', url: 'https://github.com/Zafer-Liu/Data-Analysis-Agent' },
      { name: 'Archify', stars: '★ 107.7k', logo: '/endorse/archify.svg', url: 'https://github.com/tt-a1i/archify' },
      { name: 'OpenPencil', stars: '★ 7.5k', logo: '/endorse/openpencil.png', url: 'https://github.com/ZSeven-W/openpencil' }
    ]
  },
  {
    slug: 'ecommerce',
    label: '电商视觉',
    subtitle: '商业视觉模板',
    navDesc: '白底图转棚拍主图、AI 试衣、美食与包装视觉模板',
    iconName: 'grid',
    eyebrow: '电商视觉 · 商业棚拍出图',
    titlePrefix: '白底图秒变棚拍主图，',
    titleAccent: 'SKU 上新效率提升 10 倍',
    lead: '无需预约摄影棚与模特，通过商业视觉模板与批量生图接口，快速完成商品场景图、AI 试衣与多尺寸详情页海报。',
    primaryCta: '开启电商视觉创作',
    secondaryCta: '查看模型与价格',
    models: [
      { id: 'gemini-nano-banana-2.1', iconModel: 'gemini-2.5', role: '商品主体强一致场景替换', tag: '多参考图' },
      { id: 'qwen-image-3.0-pro', iconModel: 'qwen-max', role: '中文促销海报与精准排字', tag: '中文文字渲染' },
      { id: 'jimeng-video-3.0', iconModel: 'doubao-pro', role: '静态主图一键转动态商品展示视频', tag: '图生视频' }
    ],
    extraStepsTitle: '高频电商视觉模板，上传白底图即可成片',
    extraSteps: [
      { step: '01', title: '电商主图棚拍', desc: '保持商品包装与 Logo 100% 不变形，自动匹配光影、倒影与高级质感场景。' },
      { step: '02', title: 'AI 虚拟试衣', desc: '上传平铺服装与人台图，批量生成多肤色、多场景真人穿搭展示图。' },
      { step: '03', title: '美食与包装视觉', desc: '强化食材色泽与礼盒质感，直接输出适配淘宝、抖音、亚马逊的详情页视觉。' }
    ],
    comparisonTitlePrefix: '告别高昂棚拍与漫长排期，',
    comparisonTitleAccent: '让爆款测图快人一步',
    comparisonRows: [
      { before: '单款新品请摄影师、租影棚、修图动辄数千元，周期长达一周', after: '上传白底图几分钟批量产出多套棚拍风格主图，单张成本低至几毛钱' },
      { before: '普通生图工具容易把商品文字、包装细节画歪画糊，无法直接上架', after: '精选主体一致性强的商业图像与中文排字模型，细节清晰可直接投放' },
      { before: '批量测图时失败废片同样扣费，大幅拉高综合素材成本', after: '生成失败自动全额退回，只为最终可用的高质量商拍成片买单' }
    ],
    pillars: [
      { icon: 'grid', title: '批量 SKU 并发出图', desc: '支持异步批量出图接口，上百款 SKU 新品视觉可一键排队自动生成。' },
      { icon: 'check', title: '失败任务全额退回', desc: '严格按成功结果计费，废片不花冤枉钱，放心做大规模 A/B 测图。' },
      { icon: 'shield', title: '新品素材私密保护', desc: '未上市新品图稿严格私有隔离，防止竞品提前抄袭款式。' }
    ],
    closingCtaTitle: '用 AI 棚拍加速每一次新品上架与大促测图',
    closingCtaDesc: '支持网页免代码出图与企业批量 API 接入，按量付费无月租。',
    closingPrimaryBtn: '立即开始电商出图',
    closingSecondaryBtn: '查看全部行业方案',
    relatedTitle: '相关电商与出海方案',
    relatedLinks: [
      { label: '出海本地化方案', to: '/use-cases/cross-border' },
      { label: '媒体创作工作台', to: '/use-cases/media-creation' },
      { label: '智能客服导购', to: '/use-cases/customer-support' },
      { label: '全部行业方案', to: '/use-cases' }
    ],
    ecoTitle: '电商内容与剪辑开源工具',
    ecoProjects: [
      { name: 'OpenPencil', stars: '★ 7.5k', logo: '/endorse/openpencil.png', url: 'https://github.com/ZSeven-W/openpencil' },
      { name: 'AutoClip', stars: '★ 23.8k', logo: '/endorse/autoclip.png', url: 'https://github.com/zhouxiaoka/autoclip' },
      { name: 'MoneyPrinterTurbo', stars: '★ 148.8k', logo: '/endorse/moneyprinterturbo.svg', url: 'https://github.com/harry0703/MoneyPrinterTurbo' },
      { name: 'SmartSub', stars: '★ 6.3k', logo: '/endorse/smartsub.png', url: 'https://github.com/buxuku/SmartSub' }
    ]
  },
  {
    slug: 'cross-border',
    label: '出海本地化',
    subtitle: '多语种与海外素材',
    navDesc: '多语种商品精译、视频字幕配音与海外社媒素材本地化',
    iconName: 'globe',
    eyebrow: '出海本地化 · 跨境增长',
    titlePrefix: '地道多语种精译与配音，',
    titleAccent: '一套接口覆盖全球站点',
    lead: '按北美、日本、欧洲等目标市场语境自动调度最强语种模型，打通商品详情精译、短视频多语配音与海报视觉换字。',
    primaryCta: '接入出海本地化 API',
    secondaryCta: '查看模型与价格',
    models: [
      { id: 'gpt-5.6-sol', iconModel: 'gpt-4o', role: '欧美站点地道营销文案与合规改写', tag: '欧美语境' },
      { id: 'gemini-4-carbon', iconModel: 'gemini-2.5', role: '日韩与欧洲小语种精准本地化', tag: '多语种覆盖' },
      { id: 'deepseek-v4-pro', iconModel: 'deepseek-chat', role: '海量 SKU 属性与字幕批量分片翻译', tag: '极低批量单价' }
    ],
    extraStepsTitle: '三大跨境本地化流水线，全面降本提速',
    extraSteps: [
      { step: '01', title: '商品与评论批量精译', desc: '锁定品牌术语表与平台合规词，将中文母版一键转化为符合 Amazon / Shopify 风格的五点卖点。' },
      { step: '02', title: '短视频字幕翻译与配音', desc: '直连 pyVideoTrans 与 SmartSub，自动完成语音识别、地道字幕翻译与多语种配音。' },
      { step: '03', title: '详情页与海报视觉换字', desc: '保持原海报排版和商品主体不变，快速替换目标市场语言文字与促销标签。' }
    ],
    comparisonTitlePrefix: '告别生硬机翻与高昂人工，',
    comparisonTitleAccent: '让海外转化率显著跃升',
    comparisonRows: [
      { before: '传统机翻缺乏本地消费语境，容易触发平台违禁词导致 Listing 下架', after: '大模型结合目标站消费习惯与合规词库精译，表达地道自然' },
      { before: '十几个站点分别找外包翻译商品与视频，上新周期慢、沟通成本高', after: '一套接口并发处理多语种文本、字幕与视觉素材，当天即可同步多国上线' },
      { before: '海量商品库翻译按字数计费价格高昂，利润空间被严重压缩', after: '依托低至官方 0.1 折的透明批量计费，万级 SKU 本地化成本大幅下降' }
    ],
    pillars: [
      { icon: 'globe', title: '按语种优选模型', desc: '英语/德语选 GPT/Claude，日韩/东南亚选 Gemini/Qwen，一个 Key 灵活路由。' },
      { icon: 'bolt', title: '万级 SKU 并发吞吐', desc: '多源号池自动调度与容灾换线，大批量翻译与字幕跑批稳定不中断。' },
      { icon: 'chart', title: '成本可控清晰核算', desc: '按店铺或站点签发独立 API Key，单站点本地化 ROI 清晰可查。' }
    ],
    closingCtaTitle: '用本土化质感的内容，赢下每一个海外增量市场',
    closingCtaDesc: '兼容主流开源翻译、字幕配音与跨境 ERP 系统，即刻接入。',
    closingPrimaryBtn: '创建出海 API Key',
    closingSecondaryBtn: '查看全部行业方案',
    relatedTitle: '相关电商与媒体方案',
    relatedLinks: [
      { label: '电商视觉方案', to: '/use-cases/ecommerce' },
      { label: '智能客服方案', to: '/use-cases/customer-support' },
      { label: '媒体创作工作台', to: '/use-cases/media-creation' },
      { label: '全部行业方案', to: '/use-cases' }
    ],
    ecoTitle: '跨境视频与翻译开源生态',
    ecoProjects: [
      { name: 'pyVideoTrans', stars: '★ 20.0k', logo: '/endorse/pyvideotrans.png', url: 'https://github.com/jianchang512/pyvideotrans' },
      { name: 'SmartSub', stars: '★ 6.3k', logo: '/endorse/smartsub.png', url: 'https://github.com/buxuku/SmartSub' },
      { name: 'Youwee', stars: '★ 1.7k', logo: '/endorse/youwee.png', url: 'https://github.com/vanloctech/youwee' },
      { name: 'BallonsTranslator', stars: '★ 5.4k', logo: '/endorse/ballons-translator.svg', url: 'https://github.com/dmMaze/BallonsTranslator' }
    ]
  },
  {
    slug: 'customer-support',
    label: '智能客服',
    subtitle: '售前导购与增长',
    navDesc: '7×24 售前导购、售后工单分流、质检复盘与大促高并发',
    iconName: 'shield',
    eyebrow: '智能客服 · 售前与高并发',
    titlePrefix: '毫秒级流式响应，',
    titleAccent: '大促高峰 7×24 稳定承接',
    lead: '结合知识库精准召回与多线路高并发容灾，覆盖售前导购推荐、售后工单分流与全量会话质检，提升转化同时守住服务底线。',
    primaryCta: '搭建智能客服网关',
    secondaryCta: '查看模型与价格',
    models: [
      { id: 'gpt-5.6-luna', iconModel: 'gpt-4o', role: '自然亲和的售前导购与情绪安抚', tag: '高情商对话' },
      { id: 'claude-sonnet-5-5', iconModel: 'claude-3', role: '复杂售后政策核对与工单定责', tag: '严谨遵循规则' },
      { id: 'baai-bge-reranker-v2-m3', iconModel: 'qwen-max', role: '退换货政策与商品参数精准召回', tag: '政策 0 幻觉' }
    ],
    extraStepsTitle: '覆盖售前、售后与质检三大客服核心闭环',
    extraSteps: [
      { step: '01', title: '售前导购与精准推荐', desc: '结合商品库与买家诉求，毫秒级流式回复尺码、参数对比与优惠攻略，提升询单转化率。' },
      { step: '02', title: '售后工单分流与情绪安抚', desc: '自动识别情绪波动与退换货意图，先安抚再按规则核验订单，疑难工单无缝转接人工。' },
      { step: '03', title: '全量会话质检与私域运营', desc: '每日自动复盘全部聊天记录，提炼高频痛点与话术短板，持续优化转化率。' }
    ],
    comparisonTitlePrefix: '告别大促掉线与乱承诺，',
    comparisonTitleAccent: '打造高转化 7×24 金牌客服',
    comparisonRows: [
      { before: '大促高峰咨询量暴涨 10 倍，单通道限流导致买家长时间无响应流失', after: '多源线路自动负载均衡与无感换线，大促峰值稳定维持低延迟流式应答' },
      { before: '大模型未绑定最新售后政策，乱承诺退款或优惠引发客诉纠纷', after: 'Rerank 精准召回企业政策条款，严格按规则边界回复并支持一键转人工' },
      { before: '夜班与节假日人工客服排班成本高，响应慢导致夜间订单大量流失', after: '7×24 小时全天候毫秒级首字响应，单会话成本极低且永不疲惫' }
    ],
    pillars: [
      { icon: 'bolt', title: '380ms 级首字响应', desc: '极致网络优化与流式输出，买家发问瞬间开始打字，对话体验自然流畅。' },
      { icon: 'shield', title: '大促高并发自动容灾', desc: '多线路冗余热备，单线路抖动自动切走，保障双 11 / 618 核心链路不中断。' },
      { icon: 'key', title: '隐私合规与权限隔离', desc: '买家对话不用于训练，支持审计日志与企业保密协议签署。' }
    ],
    closingCtaTitle: '让每一次买家咨询，都变成快速、准确且有温度的成交机会',
    closingCtaDesc: '支持接入企微、飞书、Web 客服插件与主流开源聊天系统。',
    closingPrimaryBtn: '创建客服 API Key',
    closingSecondaryBtn: '查看全部行业方案',
    relatedTitle: '相关知识库与自动化方案',
    relatedLinks: [
      { label: '知识库检索 RAG', to: '/use-cases/rag-embeddings' },
      { label: '自动化 Agent', to: '/use-cases/automation' },
      { label: '出海本地化', to: '/use-cases/cross-border' },
      { label: '全部行业方案', to: '/use-cases' }
    ],
    ecoTitle: '开源客服与聊天机器人生态',
    ecoProjects: [
      { name: 'HuLa', stars: '★ 7.9k', logo: '/endorse/hula.png', url: 'https://github.com/HuLaSpark/HuLa' },
      { name: 'WeClone', stars: '★ 18.5k', logo: '/endorse/weclone.png', url: 'https://github.com/xming521/WeClone' },
      { name: 'AxonHub', stars: '★ 5.5k', logo: '/endorse/axonhub.jpg', url: 'https://github.com/looplj/axonhub' },
      { name: 'Metapi', stars: '★ 3.4k', logo: '/endorse/metapi.png', url: 'https://github.com/cita-777/metapi' }
    ]
  },
  {
    slug: 'short-drama',
    label: '漫剧与游戏',
    subtitle: '分镜与美术原画',
    navDesc: 'AI 漫剧分镜、角色三视图一致性出图、批量图生视频与游戏资产',
    iconName: 'play',
    eyebrow: '漫剧与游戏 · 工业化量产',
    titlePrefix: '从剧本分镜到角色一致成片，',
    titleAccent: '全链路工业化量产',
    lead: '面向 AI 漫剧工作室与独立游戏团队，统一调度剧本拆镜、角色三视图、场景原画与多模型批量图生视频，大幅缩短制作周期。',
    primaryCta: '开启漫剧创作',
    secondaryCta: '查看模型与价格',
    models: [
      { id: 'doubao-seedance-2-5-260628', iconModel: 'doubao-pro', role: '高动态连贯镜头与音画同步视频', tag: '首尾帧成片' },
      { id: 'kling-v3-omni', iconModel: 'minimax-01', role: '电影级运镜与复杂动作演绎', tag: '高保真运动' },
      { id: 'jimeng-image-4.6', iconModel: 'doubao-pro', role: '角色三视图与统一画风原画资产', tag: '角色一致性' }
    ],
    extraStepsTitle: '漫剧与游戏美术三大工业化管线',
    extraSteps: [
      { step: '01', title: '剧本大纲与分镜拆解', desc: '输入小说或剧情梗概，自动拆解镜头编号、景别运镜、对白旁白与标准化画面提示词。' },
      { step: '02', title: '角色三视图与游戏原画', desc: '先定妆生成角色正/侧/背三视图与场景设定图，作为后续分镜的强一致性参考底图。' },
      { step: '03', title: '多模型批量首尾帧成片', desc: '并行调度 Seedance、Kling 与 MiniMax 视频接口批量图生视频，失败自动退费。' }
    ],
    comparisonTitlePrefix: '告别角色崩脸与高昂渲染成本，',
    comparisonTitleAccent: '小团队也能日更精品漫剧',
    comparisonRows: [
      { before: '逐个视频平台充会员抢算力，角色跨镜头严重崩脸无法连贯剪辑', after: '角色三视图定妆 + 多视频模型首尾帧控制，统一画布与 API 批量稳定输出' },
      { before: '视频生成抽卡失败率高，大量废镜头消耗昂贵积分拉爆预算', after: '严格按成功结果结算，超时、审核拦截或失败任务全额自动退回' },
      { before: '剧本、生图、生视频工具割裂，团队协作资产难以复用', after: '兼容无限画布、融光等开源节点工作流，全团队共享统一余额与模型池' }
    ],
    pillars: [
      { icon: 'play', title: '多视频模型自由混用', desc: '文戏选 Seedance、武打运镜选 Kling/MiniMax，同一 API Key 按镜头特点灵活调度。' },
      { icon: 'check', title: '异步并发与失败退费', desc: '原生支持批量异步视频任务轮询，生成失败预扣费用 100% 退回。' },
      { icon: 'shield', title: 'IP 资产严格保密', desc: '原创剧本、角色设定与游戏原画均严格私密隔离，保障 IP 版权。' }
    ],
    closingCtaTitle: '用统一多模态算力底座，加速下一部爆款漫剧与独立游戏诞生',
    closingCtaDesc: '一站接入文本分镜、角色三视图与顶级图生视频模型，按量结算无月租。',
    closingPrimaryBtn: '立即开始创作',
    closingSecondaryBtn: '查看全部行业方案',
    relatedTitle: '相关创作与视觉方案',
    relatedLinks: [
      { label: '媒体创作工作台', to: '/use-cases/media-creation' },
      { label: '电商视觉方案', to: '/use-cases/ecommerce' },
      { label: '教育绘本课件', to: '/use-cases/education' },
      { label: '全部行业方案', to: '/use-cases' }
    ],
    ecoTitle: '漫剧与游戏开源创作生态',
    ecoProjects: [
      { name: '融光 (ai-fusion-video)', stars: '★ 1.9k', logo: '/endorse/ai-fusion-video.png', url: 'https://github.com/Stonewuu/ai-fusion-video' },
      { name: '无限画布', stars: '★ 11.1k', logo: '/endorse/infinite-canvas.svg', url: 'https://github.com/basketikun/infinite-canvas' },
      { name: 'awesome-gamedev-agent-skills', stars: '★ 1.4k', logo: '/endorse/awesome-gamedev-agent-skills.jpg', url: 'https://github.com/gamedev-skills/awesome-gamedev-agent-skills' },
      { name: 'hand-drawn-styles', stars: '★ 1.4k', logo: '/endorse/hand-drawn-styles.jpg', url: 'https://github.com/threerocks/hand-drawn-styles' }
    ]
  }
]

export function getUseCaseBySlug(slug: string): UseCaseDetailItem {
  return USE_CASES_LIST.find((item) => item.slug === slug) ?? USE_CASES_LIST[0]
}
