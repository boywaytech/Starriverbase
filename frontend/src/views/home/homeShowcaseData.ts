export interface EcosystemVoice {
  name: string
  role: string
  tone: 'rose' | 'teal' | 'brand' | 'violet' | 'amber'
  icon: 'user' | 'company'
}

export interface EcosystemProject {
  id: string
  name: string
  stars: string
  forks: string
  repo: string
  url: string
  category: string
  license: string
  extraBadge?: string
  logo: string
  summary: string
  voices: EcosystemVoice[]
  quote: string
  highlights: string[]
}

export interface MarqueeProjectItem {
  name: string
  stars: string
  logo: string
  url: string
  category?: string
  description?: string
}

export interface IndustrySubConfig {
  id: string
  label: string
  filename: string
  envLines: string[]
  outputLines: string[]
  metricLabel: string
  metricValue: string
  metricPercent: number
}

export interface IndustrySolution {
  id: string
  label: string
  subtitle: string
  iconName: string
  title: string
  description: string
  models: { name: string; tag: string; iconModel: string }[]
  ctaLabel: string
  subConfigs: IndustrySubConfig[]
}

export interface DiamondModelItem {
  name: string
  sub: string
  iconModel?: string
  customIcon?: 'stepfun' | 'mimo'
  isCta?: boolean
}

export interface FaqItem {
  id: string
  question: string
  answer: string
}

export const HERO_TRUST_POINTS = [
  '官方渠道 · 100% 官方纯血模型',
  '价格低至官方 0.1 折 · 节省 99%',
  '覆盖 99% 主流文本·图像·视频等多模态模型',
  '极致网络优化 · 稳定低延迟',
  '输入·输出·缓存价格分项展示'
]

export const ECOSYSTEM_KPIS = [
  { value: '100+', label: '合作项目' },
  { value: '785k+', label: '累计 GitHub Star' },
  { value: '6', label: '覆盖主流 AI 场景' }
]

export const TOP_ECOSYSTEM_PROJECTS: EcosystemProject[] = [
  {
    id: 'moneyprinter',
    name: 'MoneyPrinterTurbo',
    stars: '148.8k',
    forks: '24.1k',
    repo: 'harry0703/MoneyPrinterTurbo',
    url: 'https://github.com/harry0703/MoneyPrinterTurbo',
    category: '短视频生成',
    license: 'Python · MIT 协议',
    logo: '/endorse/moneyprinterturbo.svg',
    summary: '输入一个主题或关键词，自动完成文案、配音、字幕与素材匹配，一键产出高清短视频。',
    voices: [{ name: '技术爬爬虾', role: 'B站知名科技UP主 · 43.9 万粉丝', tone: 'rose', icon: 'user' }],
    quote: '零门槛、全免费，只需一句话，全自动完成文案、素材、配音和剪辑，批量生产短视频轻松做矩阵躺赚收益',
    highlights: [
      '2024 年 3 月开源，两年多持续维护更新',
      '上线约 29 个月收获 148.8k star',
      '被 24.1k 个仓库 fork，可本地部署并接入 OpenAI 兼容接口调用大模型'
    ]
  },
  {
    id: 'archify',
    name: 'Archify',
    stars: '107.7k',
    forks: '7.5k',
    repo: 'tt-a1i/archify',
    url: 'https://github.com/tt-a1i/archify',
    category: 'AI 图表生成',
    license: 'JavaScript · MIT 协议',
    logo: '/endorse/archify.svg',
    summary: '面向 Claude Code、Codex 等编程 Agent 的图表 Skill，用一句话描述或一个代码仓库，生成可交互、可分享的架构图与流程图。',
    voices: [
      { name: '量子位', role: 'AI 科技媒体 · 专题报道', tone: 'rose', icon: 'company' },
      { name: 'Trendshift', role: '开源趋势发现平台 · 全站日榜第 1', tone: 'teal', icon: 'company' }
    ],
    quote: '量子位专题报道其开发故事；2026 年 8 月 27 日起连续 3 天登上 GitHub Trending 全站日榜第 1',
    highlights: [
      '2026 年 4 月开源，上线约 6 个月收获 107.7k star，被 7.5k 个仓库 fork',
      '支持架构图、工作流、时序图、数据流与生命周期 5 类图表，交付前自动校验布局与连线',
      '输出单个 HTML 文件，离线打开即可交互，也能导出图片与分享卡片'
    ]
  },
  {
    id: 'cliproxyapi',
    name: 'CLIProxyAPI',
    stars: '60.5k',
    forks: '9.3k',
    repo: 'router-for-me/CLIProxyAPI',
    url: 'https://github.com/router-for-me/CLIProxyAPI',
    category: 'API 代理',
    license: 'Go 语言 · MIT 协议',
    logo: '/endorse/cliproxyapi.png',
    summary: '把 Codex、Claude Code、Gemini、Grok 等订阅包装成 OpenAI 兼容接口，支持多账号轮换。',
    voices: [{ name: 'Thibault Sottiaux', role: 'OpenAI Codex 负责人', tone: 'brand', icon: 'user' }],
    quote: '在 X 上公开推荐并演示：用 CLIProxyAPI 把 GPT-5.6 Sol 接进 Claude Code',
    highlights: [
      'linux.do 上有第三方写的 11 篇部署系列教程，单篇 17.6k 浏览、468 赞',
      '上线约 13 个月收获 60.5k star',
      '被 9.3k 个仓库 fork，衍生出桌面端 GUI 与管理面板等周边项目'
    ]
  },
  {
    id: 'claude-code-router',
    name: 'Claude Code Router',
    stars: '38.6k',
    forks: '3.3k',
    repo: 'musistudio/claude-code-router',
    url: 'https://github.com/musistudio/claude-code-router',
    category: 'Agent 路由',
    license: 'TypeScript · MIT 协议',
    logo: '/endorse/claude-code-router-v2.png',
    summary: 'AI Agent 的本地控制面，在多个模型供应商之间做路由、故障转移和调用观测。',
    voices: [{ name: '长秋', role: 'linux.do 文化宣导员', tone: 'teal', icon: 'user' }],
    quote: '配置起来很方便，把 Kimi、Qwen3-Coder 的整套实例配置分享给社区',
    highlights: [
      '登上过 GitHub Daily Trending',
      '上线约 17 个月收获 38.6k star，被 3.3k 个仓库 fork',
      '被 Claude Code、Codex、Grok CLI、Kimi CLI、OpenCode 等客户端用作统一网关'
    ]
  },
  {
    id: 'autoclip',
    name: 'AutoClip',
    stars: '23.8k',
    forks: '3.1k',
    repo: 'zhouxiaoka/autoclip',
    url: 'https://github.com/zhouxiaoka/autoclip',
    category: 'AI 高光剪辑',
    license: 'Python · MIT 协议',
    logo: '/endorse/autoclip.png',
    summary: '导入长视频，AI 分析字幕、找出精彩片段，自动剪成短视频与合集，适合访谈、播客、课程和直播回放。',
    voices: [{ name: 'Trendshift', role: '开源趋势发现平台 · Python 日榜第 7', tone: 'violet', icon: 'company' }],
    quote: '2026 年 9 月 21 日登上 GitHub Trending 全站第 3',
    highlights: [
      '基于字幕生成大纲与话题时间线，为片段打分并自动提炼标题',
      '支持本地视频与 YouTube、B 站链接导入，内置抖音、小红书、YouTube Shorts 与 B 站导出预设',
      '提供桌面版、Docker Web 与 CLI / MCP，可接入 OpenAI 兼容接口或 Ollama 本地模型'
    ]
  },
  {
    id: 'pyvideotrans',
    name: 'pyVideoTrans',
    stars: '20.0k',
    forks: '2.5k',
    repo: 'jianchang512/pyvideotrans',
    url: 'https://github.com/jianchang512/pyvideotrans',
    category: '视频翻译',
    license: 'Python · GPL-3.0 协议',
    logo: '/endorse/pyvideotrans.png',
    summary: '开源视频翻译与 AI 配音工具，串联语音识别、字幕翻译、多角色配音和音视频同步。',
    voices: [{ name: 'Campfirium', role: '动画字幕社区 · 同类工具横评', tone: 'teal', icon: 'company' }],
    quote: '同类工具横评：转录效果最好，降噪和断句也实用',
    highlights: [
      '从语音识别、字幕翻译到语音合成与视频合成，提供一键式自动工作流',
      '支持多角色配音、声音克隆及多种本地离线模型',
      '桌面 GUI、WebUI 与 CLI 覆盖本地操作、远程访问、服务器和 Docker 部署'
    ]
  },
  {
    id: 'weclone',
    name: 'WeClone',
    stars: '18.5k',
    forks: '1.5k',
    repo: 'xming521/WeClone',
    url: 'https://github.com/xming521/WeClone',
    category: '数字分身',
    license: 'Python · AGPL-3.0 协议',
    logo: '/endorse/weclone.png',
    summary: '用自己的聊天记录微调大模型，训练出说话风格一致的数字分身，再绑定到聊天机器人上。',
    voices: [
      { name: 'HelloGitHub', role: '开源项目发现与分享社区 · 第 109 期收录', tone: 'amber', icon: 'company' },
      { name: 'Trendshift', role: 'GitHub 开源趋势榜', tone: 'teal', icon: 'company' }
    ],
    quote: '登上 2025 年 5 月 13 日 GitHub Python 日榜第 1，并在当年第 20 周 Python 周榜位列第 1',
    highlights: [
      '2024 年 1 月开源，两年多持续维护更新',
      '上线约 31 个月收获 18.5k star，被 1.5k 个仓库 fork',
      '覆盖聊天记录导出、预处理、模型微调到部署的完整链路，可部署到 Telegram、微信、Discord、Slack'
    ]
  },
  {
    id: 'notegen',
    name: 'NoteGen',
    stars: '13.1k',
    forks: '999',
    repo: 'codexu/note-gen',
    url: 'https://github.com/codexu/note-gen',
    category: 'AI 知识管理',
    license: 'TypeScript · GPL-3.0 协议',
    logo: '/endorse/notegen.png',
    summary: '本地优先的开源 Markdown 笔记应用，把记录、知识库与 AI 辅助写作集中在一起。',
    voices: [
      { name: 'HelloGitHub', role: '开源项目发现与分享社区 · 评分 9.0', tone: 'amber', icon: 'company' },
      { name: 'Product Hunt', role: '全球产品发现社区 · Featured', tone: 'rose', icon: 'company' }
    ],
    quote: 'HelloGitHub 给出 9.0 评分，Product Hunt 将其收录为 Featured 产品',
    highlights: [
      '本地优先的 Markdown 笔记体验，支持多端同步',
      '集成知识库、RAG、MCP 与 Skills 等 AI 能力',
      '开源社区已收获 13.1k star，并被 999 个仓库 fork'
    ]
  },
  {
    id: 'infinite-canvas',
    name: '无限画布',
    stars: '11.1k',
    forks: '2.6k',
    repo: 'basketikun/infinite-canvas',
    url: 'https://github.com/basketikun/infinite-canvas',
    category: '多模态创作',
    license: 'TypeScript · MIT 协议',
    extraBadge: '已原生上架',
    logo: '/endorse/infinite-canvas.svg',
    summary: '面向 AI 创作的开源无限画布，生图、改图、视频与 Agent 编排在同一个界面里完成。',
    voices: [
      { name: 'AI-GitHub', role: '微博科技博主 · 21.5 万粉丝', tone: 'violet', icon: 'user' },
      { name: '叉叉', role: '中文创作者社区「天庭」运营者', tone: 'teal', icon: 'user' }
    ],
    quote: '共同推荐：素材、提示词和每一版结果摊在一张画布上，创作过程看得见、能复用、能接着改',
    highlights: [
      '上线不到 3 个月即收获 11.1k star',
      'fork 数达 2.6k，约为 star 数的四分之一',
      '兼容 OpenAI 接口生态，支持 chatgpt2api、grok2api、newapi 等渠道接入'
    ]
  },
  {
    id: 'awesome-llm',
    name: 'Awesome LLM Resources',
    stars: '9.2k',
    forks: '1.1k',
    repo: 'WangRongsheng/awesome-LLM-resources',
    url: 'https://github.com/WangRongsheng/awesome-LLM-resources',
    category: 'LLM 资料库',
    license: '资料合集 · Apache-2.0 协议',
    logo: '/endorse/awesome-llm-resources.png',
    summary: '中文 LLM 资料总集，把数据、微调、推理、评估、RAG、Agent 与 MCP 等方向的开源项目和论文整理成一份索引。',
    voices: [{ name: 'CSDN', role: '开发者技术内容平台 · 开源项目收录', tone: 'violet', icon: 'company' }],
    quote: '收录原创长文，按数据、微调、推理、评估、RAG、Agent 等方向逐栏拆解这份清单',
    highlights: [
      '2024 年 4 月开源，两年多持续更新',
      '上线约 29 个月收获 9.2k star，并被 1.1k 个仓库 fork',
      '分 30 个栏目归类，另附书籍、课程、教程与论文清单'
    ]
  }
]

export const MARQUEE_ROWS: MarqueeProjectItem[][] = [
  [
    { name: 'MoneyPrinterTurbo', stars: '★ 148.8k', logo: '/endorse/moneyprinterturbo.svg', url: 'https://github.com/harry0703/MoneyPrinterTurbo' },
    { name: 'Youwee', stars: '★ 1.7k', logo: '/endorse/youwee.png', url: 'https://github.com/vanloctech/youwee' },
    { name: 'awesome-gamedev-agent-skills', stars: '★ 1.4k', logo: '/endorse/awesome-gamedev-agent-skills.jpg', url: 'https://github.com/gamedev-skills/awesome-gamedev-agent-skills' },
    { name: 'Cybermes', stars: '★ 1.1k', logo: '/endorse/cybermes.jpg', url: 'https://github.com/Zyrexnn/Cybermes' },
    { name: 'phi', stars: '★ 1.0k', logo: '/endorse/phi.png', url: 'https://github.com/pulseaiclub/phi' },
    { name: 'dsh_desktop', stars: '★ 776', logo: '/endorse/dsh-desktop.png', url: 'https://github.com/myYangyunfan/dsh_desktop' },
    { name: 'PaperForge', stars: '★ 634', logo: '/endorse/paperforge.jpg', url: 'https://github.com/QJHWC/PaperForge' },
    { name: 'SmartSub', stars: '★ 6.3k', logo: '/endorse/smartsub.png', url: 'https://github.com/buxuku/SmartSub' },
    { name: 'BallonsTranslator', stars: '★ 5.4k', logo: '/endorse/ballons-translator.svg', url: 'https://github.com/dmMaze/BallonsTranslator' },
    { name: 'design-extract', stars: '★ 4.5k', logo: '/endorse/design-extract.svg', url: 'https://github.com/Manavarya09/design-extract' },
    { name: 'Top-Conf Figure Gallery', stars: '★ 2.9k', logo: '/endorse/topconf-figure-gallery.svg', url: 'https://github.com/qwdwqfwq/topconf-paper-figure-gallery' }
  ],
  [
    { name: 'Archify', stars: '★ 107.7k', logo: '/endorse/archify.svg', url: 'https://github.com/tt-a1i/archify' },
    { name: 'Serena', stars: '★ 32.1k', logo: '/endorse/serena.png', url: 'https://github.com/oraios/serena' },
    { name: 'WeClone', stars: '★ 18.5k', logo: '/endorse/weclone.png', url: 'https://github.com/xming521/WeClone' },
    { name: 'opencode-antigravity-auth', stars: '★ 11.2k', logo: '/endorse/opencode-antigravity-auth.jpg', url: 'https://github.com/NoeFabris/opencode-antigravity-auth' },
    { name: 'superpowers-zh', stars: '★ 8.7k', logo: '/endorse/superpowers-zh.svg', url: 'https://github.com/jnMetaCode/superpowers-zh' },
    { name: 'OpenPencil', stars: '★ 7.5k', logo: '/endorse/openpencil.png', url: 'https://github.com/ZSeven-W/openpencil' },
    { name: 'chinese-novelist', stars: '★ 6.2k', logo: '/endorse/chinese-novelist-skill.jpg', url: 'https://github.com/PenglongHuang/chinese-novelist-skill' },
    { name: 'sklearn-doc-zh', stars: '★ 5.2k', logo: '/endorse/sklearn-doc-zh.png', url: 'https://github.com/apachecn/sklearn-doc-zh' },
    { name: 'CPA-Manager-Plus', stars: '★ 4.1k', logo: '/endorse/cpa-manager-plus.svg', url: 'https://github.com/seakee/CPA-Manager-Plus' },
    { name: 'Data-Analysis-Agent', stars: '★ 2.6k', logo: '/endorse/data-analysis-agent.jpg', url: 'https://github.com/Zafer-Liu/Data-Analysis-Agent' },
    { name: 'PromptHub', stars: '★ 1.8k', logo: '/endorse/prompthub.png', url: 'https://github.com/legeling/PromptHub' }
  ],
  [
    { name: 'AutoClip', stars: '★ 23.8k', logo: '/endorse/autoclip.png', url: 'https://github.com/zhouxiaoka/autoclip' },
    { name: 'electerm', stars: '★ 15.8k', logo: '/endorse/electerm.jpg', url: 'https://github.com/electerm/electerm' },
    { name: '无限画布', stars: '★ 11.1k', logo: '/endorse/infinite-canvas.svg', url: 'https://github.com/basketikun/infinite-canvas' },
    { name: 'Webnovel Writer', stars: '★ 8.2k', logo: '/endorse/webnovel-writer.png', url: 'https://github.com/lingfengQAQ/webnovel-writer' },
    { name: 'AxonHub', stars: '★ 5.5k', logo: '/endorse/axonhub.jpg', url: 'https://github.com/looplj/axonhub' },
    { name: 'All API Hub', stars: '★ 5.1k', logo: '/endorse/all-api-hub.png', url: 'https://github.com/qixing-jk/all-api-hub' },
    { name: 'Metapi', stars: '★ 3.4k', logo: '/endorse/metapi.png', url: 'https://github.com/cita-777/metapi' },
    { name: 'Navop', stars: '★ 2.4k', logo: '/endorse/navop.png', url: 'https://github.com/feigeCode/navop' },
    { name: '融光 (ai-fusion-video)', stars: '★ 1.9k', logo: '/endorse/ai-fusion-video.png', url: 'https://github.com/Stonewuu/ai-fusion-video' },
    { name: 'TapCanvas', stars: '★ 752', logo: '/endorse/tapcanvas.svg', url: 'https://github.com/anymouschina/TapCanvas' },
    { name: 'WitNote', stars: '★ 572', logo: '/endorse/witnote.png', url: 'https://github.com/hooosberg/WitNote' }
  ],
  [
    { name: 'CLIProxyAPI', stars: '★ 60.5k', logo: '/endorse/cliproxyapi.png', url: 'https://github.com/router-for-me/CLIProxyAPI' },
    { name: 'Claude Code Router', stars: '★ 38.6k', logo: '/endorse/claude-code-router-v2.png', url: 'https://github.com/musistudio/claude-code-router' },
    { name: 'pyVideoTrans', stars: '★ 20.0k', logo: '/endorse/pyvideotrans.png', url: 'https://github.com/jianchang512/pyvideotrans' },
    { name: 'NoteGen', stars: '★ 13.1k', logo: '/endorse/notegen.png', url: 'https://github.com/codexu/note-gen' },
    { name: 'Awesome LLM Resources', stars: '★ 9.2k', logo: '/endorse/awesome-llm-resources.png', url: 'https://github.com/WangRongsheng/awesome-LLM-resources' },
    { name: 'HuLa', stars: '★ 7.9k', logo: '/endorse/hula.png', url: 'https://github.com/HuLaSpark/HuLa' },
    { name: 'Awesome AI Tools', stars: '★ 6.4k', logo: '/endorse/awesome-aitools.jpg', url: 'https://github.com/ikaijua/Awesome-AITools' },
    { name: 'BeefTV', stars: '★ 2.9k', logo: '/endorse/beeftv.png', url: 'https://github.com/glanderness/BeefTV' },
    { name: 'TongFlow', stars: '★ 1.1k', logo: '/endorse/tongflow.svg', url: 'https://github.com/tong-io/tongflow' },
    { name: 'PriceAI', stars: '官网', logo: '/endorse/priceai.svg', url: 'https://priceai.cc' },
    { name: '卡网大全', stars: '官网', logo: '/endorse/cardnav.png', url: 'https://cardnav.xyz' }
  ]
]

export const INDUSTRY_SOLUTIONS: IndustrySolution[] = [
  {
    id: 'coding',
    label: 'AI 编程',
    subtitle: '终端与 IDE',
    iconName: 'terminal',
    title: '改两行配置，接通全部编程模型',
    description: '一个 API Key 驱动 Claude Code、Codex 与 Cursor，原生支持长仓库 Prompt Cache，单路异常自动无感换线。',
    models: [
      { name: 'claude-opus-5-5', tag: 'Anthropic 原生', iconModel: 'claude' },
      { name: 'claude-sonnet-5-5', tag: 'Prompt Cache', iconModel: 'claude' }
    ],
    ctaLabel: '创建编程 API Key',
    subConfigs: [
      {
        id: 'claude-code',
        label: 'Claude Code',
        filename: '~/.claude/settings.json',
        envLines: [
          'export ANTHROPIC_BASE_URL="{BASE_ORIGIN}"',
          'export ANTHROPIC_AUTH_TOKEN="sk-••••••••••••"',
          'claude --model claude-sonnet-5-5'
        ],
        outputLines: [
          '✓ Connected to unified gateway · HTTP/2 TLS 1.3',
          '✓ Repo context indexed (128k tokens) · 200 OK',
          '✓ Prompt Cache HIT · Saved 92% input token cost'
        ],
        metricLabel: '长仓库 Prompt Cache 命中',
        metricValue: '92%',
        metricPercent: 92
      },
      {
        id: 'codex',
        label: 'Codex',
        filename: '~/.codex/config.toml',
        envLines: [
          'model_provider = "gateway"',
          'base_url = "{BASE_URL}"',
          'api_key = "sk-••••••••••••"'
        ],
        outputLines: [
          '✓ OpenAI Responses API connected · 200 OK',
          '✓ Reasoning effort: high · Tool calls active',
          '✓ Multi-account failover pool standing by'
        ],
        metricLabel: '多号池并发稳定性',
        metricValue: '99.9%',
        metricPercent: 99
      },
      {
        id: 'cursor',
        label: 'Cursor',
        filename: 'Cursor → OpenAI Base URL',
        envLines: [
          'Base URL: {BASE_URL}',
          'API Key: sk-••••••••••••',
          'Models: claude-sonnet-5-5, gpt-6.2-astra, deepseek-v4-pro'
        ],
        outputLines: [
          '✓ Composite routing enabled · Auto model dispatch',
          '✓ Tab autocomplete & Composer streaming ready',
          '✓ 200 OK · Average TTFT 0.6s'
        ],
        metricLabel: '多模型切换响应速度',
        metricValue: '95%',
        metricPercent: 95
      }
    ]
  },
  {
    id: 'research',
    label: '科研学术',
    subtitle: '双模型核验',
    iconName: 'book',
    title: '百万字文献精读、公式推导与论文润色',
    description: '一键调度超长上下文与深度推理模型，高效完成文献综述、LaTeX 公式校验、实验数据解读与英文润色。',
    models: [
      { name: 'gemini-4-carbon', tag: '百万上下文', iconModel: 'gemini' },
      { name: 'claude-opus-5-5', tag: '深度推理', iconModel: 'claude' }
    ],
    ctaLabel: '创建科研 API Key',
    subConfigs: [
      {
        id: 'zotero',
        label: 'Python / Zotero',
        filename: 'paper_review.py',
        envLines: [
          'client = OpenAI(base_url="{BASE_URL}", api_key="sk-***")',
          'resp = client.chat.completions.create(',
          '    model="gemini-4-carbon", messages=papers)'
        ],
        outputLines: [
          '✓ 48 PDF papers parsed (320k tokens)',
          '✓ Citation matrix & methodology diff generated',
          '✓ 200 OK · Token cost itemized'
        ],
        metricLabel: '长文献上下文承载能力',
        metricValue: '96%',
        metricPercent: 96
      }
    ]
  },
  {
    id: 'media',
    label: '媒体创作',
    subtitle: '图 / 视频 / 剪辑',
    iconName: 'sparkles',
    title: '爆款脚本、异步生图与视频全链路量产',
    description: '打通文案生成、高清文生图、批量出图与异步视频任务，生成失败自动不扣费，助力自媒体与内容团队效率翻倍。',
    models: [
      { name: 'gpt-image-1', tag: '异步高清生图', iconModel: 'openai' },
      { name: 'gemini-2.5-flash-image', tag: '批量出图', iconModel: 'gemini' }
    ],
    ctaLabel: '开启创作 API Key',
    subConfigs: [
      {
        id: 'async-img',
        label: 'Async Images',
        filename: 'create_visuals.sh',
        envLines: [
          'curl {BASE_URL}/images/generations/async \\',
          '  -H "Authorization: Bearer sk-***" \\',
          '  -d \'{"model":"gpt-image-1","prompt":"Hero visual"}\''
        ],
        outputLines: [
          '✓ 202 Accepted · task_id: imgtask_a91f02',
          '✓ Result offloaded to object storage',
          '✓ Completed · Failed tasks never billed'
        ],
        metricLabel: '长耗时生图防超时成功率',
        metricValue: '99.5%',
        metricPercent: 99
      }
    ]
  },
  {
    id: 'education',
    label: '教育学习',
    subtitle: '辅导与绘本课件',
    iconName: 'document',
    title: '个人学习与教研团队的统一多模型底座',
    description: '支持按学员或课题组分配独立 API Key 与消费上限，覆盖数学推导、编程答疑、外语陪练与课件生成。',
    models: [
      { name: 'deepseek-v4-pro', tag: '分步推理', iconModel: 'deepseek' },
      { name: 'gpt-6.2-astra', tag: '综合辅导', iconModel: 'openai' }
    ],
    ctaLabel: '立即体验',
    subConfigs: [
      {
        id: 'tutor',
        label: 'OpenAI SDK',
        filename: 'study_assistant.ts',
        envLines: [
          'const client = new OpenAI({ baseURL: "{BASE_URL}", apiKey })',
          'await client.chat.completions.create({ model: "deepseek-v4-pro", messages })'
        ],
        outputLines: [
          '✓ Daily quota guard active',
          '✓ Step-by-step reasoning streamed',
          '✓ 200 OK · 0.6s TTFT'
        ],
        metricLabel: '配额与防超支管控',
        metricValue: '100%',
        metricPercent: 100
      }
    ]
  },
  {
    id: 'agent',
    label: '自动化 Agent',
    subtitle: '多路自动换线',
    iconName: 'bolt',
    title: '高并发多智能体编排与自动容灾换线',
    description: '面向 LangChain、Dify、n8n 与自研 Agent 集群，多源账号池并发调度与自动换线确保 7×24 无人值守稳定执行。',
    models: [
      { name: 'claude-sonnet-5-5', tag: '精准工具调用', iconModel: 'claude' },
      { name: 'grok-4.3', tag: '高速推理', iconModel: 'grok' }
    ],
    ctaLabel: '配置 Agent 网关',
    subConfigs: [
      {
        id: 'agent-sdk',
        label: 'Multi-Agent',
        filename: 'agent_worker.py',
        envLines: [
          'OPENAI_BASE_URL="{BASE_URL}"',
          'OPENAI_API_KEY="sk-agent-***"',
          'MODEL="claude-sonnet-5-5"'
        ],
        outputLines: [
          '✓ 32 concurrent tool calls dispatched',
          '✓ Route 1 rate-limited → Switched to Route 2 (16ms)',
          '✓ 200 OK · Zero dropped tasks'
        ],
        metricLabel: '自动容灾换线成功率',
        metricValue: '99.9%',
        metricPercent: 99
      }
    ]
  },
  {
    id: 'rag',
    label: '知识库检索',
    subtitle: '嵌入 · 重排 · 生成',
    iconName: 'database',
    title: 'Embedding + 强推理模型一站式企业 RAG',
    description: '同一入口统一调用向量模型与对话推理模型，无缝对接 RAGFlow、FastGPT 与企业文档问答系统。',
    models: [
      { name: 'text-embedding-3-large', tag: '高精度向量', iconModel: 'openai' },
      { name: 'gemini-4-carbon', tag: '长文档召回', iconModel: 'gemini' }
    ],
    ctaLabel: '接入知识库',
    subConfigs: [
      {
        id: 'rag-api',
        label: 'Embeddings + Chat',
        filename: 'rag_pipeline.py',
        envLines: [
          'vec = client.embeddings.create(model="text-embedding-3-large", input=chunks)',
          'ans = client.chat.completions.create(model="gemini-4-carbon", messages=ctx)'
        ],
        outputLines: [
          '✓ 128 chunks embedded in 310ms',
          '✓ Grounded answer generated with citations',
          '✓ 200 OK · Unified balance billed'
        ],
        metricLabel: '检索与生成一体接入',
        metricValue: '94%',
        metricPercent: 94
      }
    ]
  },
  {
    id: 'ecommerce',
    label: '电商视觉',
    subtitle: '商业视觉模板',
    iconName: 'grid',
    title: '商品主图批量出图与多语种详情页自动化',
    description: '结合参考图一致性批量出图与卖点文案生成，快速完成 SKU 上新、场景图替换与跨境广告素材制作。',
    models: [
      { name: 'gemini-3-pro-image', tag: '多参考图', iconModel: 'gemini' },
      { name: 'gpt-6.2-astra', tag: '卖点文案', iconModel: 'openai' }
    ],
    ctaLabel: '开启电商工作流',
    subConfigs: [
      {
        id: 'batch-sku',
        label: 'Batch Image API',
        filename: 'sku_batch.json',
        envLines: [
          'POST {BASE_URL}/images/batches',
          '{ "model": "gemini-2.5-flash-image", "items": [ ...50 SKUs ] }'
        ],
        outputLines: [
          '✓ 50 SKU hero images queued in worker pool',
          '✓ Completed 50/50 · ZIP archive ready',
          '✓ Only successful outputs billed'
        ],
        metricLabel: '单次批量任务产能',
        metricValue: '200 张',
        metricPercent: 90
      }
    ]
  },
  {
    id: 'global',
    label: '出海本地化',
    subtitle: '多语种与海外素材',
    iconName: 'globe',
    title: '多语种地道翻译、本地化润色与合规审核',
    description: '按地区语境动态切换最擅长该语种的模型，一套接口完成 App 文案、客服话术与营销内容出海本地化。',
    models: [
      { name: 'claude-sonnet-5-5', tag: '地道语感', iconModel: 'claude' },
      { name: 'qwen4-max', tag: '亚太语种强项', iconModel: 'qwen' }
    ],
    ctaLabel: '接入翻译接口',
    subConfigs: [
      {
        id: 'i18n',
        label: 'Localization API',
        filename: 'translate_batch.ts',
        envLines: [
          'baseURL: "{BASE_URL}"',
          'model: "claude-sonnet-5-5" // en, ja, ko, fr, de, vi'
        ],
        outputLines: [
          '✓ 1,240 i18n keys localized across 7 languages',
          '✓ Terminology glossary strictly preserved',
          '✓ 200 OK · Schema verified'
        ],
        metricLabel: '术语一致性与格式达标率',
        metricValue: '98%',
        metricPercent: 98
      }
    ]
  },
  {
    id: 'support',
    label: '智能客服',
    subtitle: '售前导购与增长',
    iconName: 'shield',
    title: '低延迟流式应答与 7×24 高可用保障',
    description: '多渠道冗余与毫秒级首字响应，保障高峰期客服机器人稳定在线，同时精准控制单会话 Token 成本。',
    models: [
      { name: 'qwen4-max', tag: '中文高性价比', iconModel: 'qwen' },
      { name: 'deepseek-v4-pro', tag: '精准意图识别', iconModel: 'deepseek' }
    ],
    ctaLabel: '搭建客服网关',
    subConfigs: [
      {
        id: 'cs-bot',
        label: 'Streaming Bot',
        filename: 'support_handler.go',
        envLines: [
          'Endpoint: "{BASE_URL}/chat/completions"',
          'Model: "deepseek-v4-pro", Stream: true'
        ],
        outputLines: [
          '✓ First token received in 280ms',
          '✓ Auto-failover pool ready (healthy)',
          '✓ 200 OK · Full audit trace recorded'
        ],
        metricLabel: '高峰并发响应稳定率',
        metricValue: '99.9%',
        metricPercent: 99
      }
    ]
  },
  {
    id: 'gaming',
    label: '漫剧与游戏',
    subtitle: '分镜与美术原画',
    iconName: 'play',
    title: '剧本分镜、角色设定图与动态视频生成',
    description: '一站式打通剧本创作、风格一致的角色设定图与异步视频任务，助力独立工作室与漫剧团队高效量产。',
    models: [
      { name: 'doubao-seedance', tag: '异步视频', iconModel: 'doubao' },
      { name: 'claude-sonnet-5-5', tag: '剧情分镜', iconModel: 'claude' }
    ],
    ctaLabel: '立即开启创作',
    subConfigs: [
      {
        id: 'video-task',
        label: 'Seedance Video',
        filename: 'create_scene.sh',
        envLines: [
          'POST {BASE_ORIGIN}/api/v3/contents/generations/tasks',
          '{ "model": "seedance-video", "duration": 5, "ratio": "16:9" }'
        ],
        outputLines: [
          '✓ Video generation task created · native Ark protocol',
          '✓ Status: succeeded · 720p + audio ready',
          '✓ Billed strictly on completion_tokens'
        ],
        metricLabel: '文本+图片+视频全链路',
        metricValue: '95%',
        metricPercent: 95
      }
    ]
  }
]

export const DIAMOND_MODELS_ROW_1: DiamondModelItem[] = [
  { name: 'ChatGPT', sub: 'OpenAI', iconModel: 'gpt-4' },
  { name: 'DeepSeek', sub: 'DeepSeek', iconModel: 'deepseek-r1' },
  { name: 'Claude', sub: 'Anthropic', iconModel: 'claude-3' },
  { name: 'Gemini', sub: 'Google', iconModel: 'gemini-2.5' },
  { name: '通义千问', sub: 'Qwen', iconModel: 'qwen-max' },
  { name: '豆包', sub: 'Doubao', iconModel: 'doubao-pro' },
  { name: '腾讯混元', sub: 'Hunyuan', iconModel: 'hunyuan-pro' }
]

export const DIAMOND_MODELS_ROW_2: DiamondModelItem[] = [
  { name: 'Grok', sub: 'xAI', iconModel: 'grok-4' },
  { name: '智谱 GLM', sub: 'Zhipu AI', iconModel: 'glm-4' },
  { name: 'Kimi', sub: 'Moonshot', iconModel: 'kimi-k2' },
  { name: '阶跃星辰', sub: 'StepFun', customIcon: 'stepfun' },
  { name: 'MiniMax', sub: 'MiniMax', iconModel: 'minimax-01' },
  { name: '在售模型', sub: '悬停查看全部', isCta: true }
]

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'start',
    question: '我是新手，应该从哪里开始？',
    answer: '不写代码的话，直接用 AI 对话或 AI 创作；要接入自己的程序或工具，创建一个 API Key，预设选均衡稳定就行。'
  },
  {
    id: 'presets',
    question: '三种预设有什么区别？',
    answer: '文字模型按公示顺序选渠道：成本优先选便宜渠道，均衡稳定优先厂商订阅，质量优先官方渠道。同一渠道内兼顾稳定与速度。图片、视频和语音仍按各自的计价和选路规则调用。'
  },
  {
    id: 'price-change',
    question: '价格会变吗？',
    answer: '会跟着拿货成本自动调整，但任何时候都不高于官方原价。每个模型的实时价格以模型广场为准。'
  },
  {
    id: 'anti-fake',
    question: '你们怎么避免假模型？',
    answer: '上架前核对型号身份、能力结果和协议表现；上架后每条文字线路每天自动复测，不过关的自动停售。'
  },
  {
    id: 'media-fail',
    question: '图片、视频生成失败会扣钱吗？',
    answer: '不会。图片和视频按实际生成结果结算，失败、取消或没有有效结果时，预扣的费用全额退回。'
  },
  {
    id: 'balance',
    question: '余额会过期吗？',
    answer: '不会。统一余额，一次充值可用于所有可用模型，不做套餐捆绑和有效期限制。'
  }
]
