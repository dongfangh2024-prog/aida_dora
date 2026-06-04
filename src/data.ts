import { Ontology, DecisionPoint, StorySlice, ChatMessage } from './types';

export const INITIAL_ONTOLOGIES: Ontology[] = [
  {
    id: 'rd-efficiency',
    name: '研发效能拓扑本体',
    description: '关注软件交付生命周期效能，聚焦 DORA 核心指标体系。将组织中的代码提交、CI/CD 自动化、灰度发布、故障自愈及复盘经验，结构化为可推导、可重用的领域本体关系网。',
    code: 'RD_EFF_ONTOLOGY',
    isPublished: true,
    decisionPointsCount: 4
  },
  {
    id: 'it-assets',
    name: 'IT 资产流转本体',
    description: '涵盖云基础设施、云服务账单、本地数据中心和虚拟化产品生命周期。结构化许可资源、服务器能耗模型与云折旧估算规则，支持智能降本决策体系构建。',
    code: 'IT_ASSET_ONTOLOGY',
    isPublished: true,
    decisionPointsCount: 3
  },
  {
    id: 'org-agility',
    name: '组织治理与敏捷架构本体',
    description: '萃取团队拓扑结构、康威定律实践指南及敏捷矩阵治理经验。通过 DORA 组织效能和团队自驱度建模，将隐性流程规范沉淀为组织级演进本体。',
    code: 'ORG_AGILITY_ONTOLOGY',
    isPublished: false, // 未发布卡片置灰
    decisionPointsCount: 5
  },
  {
    id: 'cloud-native',
    name: '云原生高可用架构本体',
    description: '聚合多活容灾、混沌工程演练、分布式链路追踪等深水区架构治理知识。通过 DORA 一致性检验及自适应降级控制链，构建高可用工程体系。',
    code: 'CLOUD_NATIVE_ONTOLOGY',
    isPublished: false, // 未发布卡片置灰
    decisionPointsCount: 6
  }
];

export const INITIAL_DECISION_POINTS: DecisionPoint[] = [
  // 研发效能本地 的 4 个决策点
  {
    id: 'dp-sprint-delivery',
    ontologyId: 'rd-efficiency',
    name: '双周迭代交付决策链',
    description: '定义迭代启动阈值、非计划需求排期保护与变更交付前置时间（Lead Time for Changes）。构建变更风险分类与标准交付漏斗。',
    category: '软件交付生命周期',
    isCompleted: true, // 已点亮
    priority: 'HIGH',
    metricTarget: '变更前置时间 (Lead Time for Changes)'
  },
  {
    id: 'dp-pr-blocking',
    ontologyId: 'rd-efficiency',
    name: '代码合并阻碍自动定位机制',
    description: '设计多分支研发模型中的分支老化分析、大 PR 拆分指南及自动化质量门禁策略。控制主干分支代码合并摩擦。',
    category: '持续测试与交付',
    isCompleted: true, // 已点亮
    priority: 'MEDIUM',
    metricTarget: '变更失败率 (Change Failure Rate)'
  },
  {
    id: 'dp-incident-restore',
    ontologyId: 'rd-efficiency',
    name: '线上故障高效复盘与自愈决策体系',
    description: '核心攻关深水区。从多源警报日志与事件序列（Incident Event Timeline）中快速定位异常、决策回滚与故障隐性技术债的原子级结构化。',
    category: '高可用运维与复盘',
    isCompleted: false, // 初始未点亮！需要访谈
    priority: 'HIGH',
    metricTarget: '服务恢复时间 (Time to Restore Service - MTTR)'
  },
  {
    id: 'dp-unplanned-demand',
    ontologyId: 'rd-efficiency',
    name: '非计划需求插单熔断器',
    description: '确立研发容量上限（WIP Limits）、插单等级分类（P0-P3）及替换机制。维护研发节奏，降低上下文切换成本。',
    category: '产品需求管理',
    isCompleted: true, // 已点亮
    priority: 'LOW',
    metricTarget: '部署频率 (Deployment Frequency)'
  },

  // IT 资产流转本体 的决策点
  {
    id: 'dp-license-harvest',
    ontologyId: 'it-assets',
    name: '闲置 SaaS 许可自适应回收',
    description: '通过智能 API 检索用户登录日志及操作活跃度，自动化决策休眠许可的注销、降级及跨团队重划。',
    category: '软件资产优化',
    isCompleted: false,
    priority: 'LOW',
    metricTarget: '云资源投资收益 (Cloud ROI)'
  },
  {
    id: 'dp-datacenter-heat',
    ontologyId: 'it-assets',
    name: '机房折旧换代及绿色能效预测',
    description: '采集服务器硬件生命曲线与温控散热特征，利用能效数学模型智能规划新旧阵列更替。',
    category: '绿色计算与基建',
    isCompleted: false,
    priority: 'MEDIUM',
    metricTarget: '低碳算力指标 (PUE)'
  },
  {
    id: 'dp-depreciation',
    ontologyId: 'it-assets',
    name: '多云多租户软件成本对账链',
    description: '跨 AWS、GCP、阿里云账单异构字段归一化，自适应对账和多维度成本折算。',
    category: '财务运营 (FinOps)',
    isCompleted: false,
    priority: 'HIGH',
    metricTarget: '账单异常偏离率 (Bill Deviation)'
  }
];

export const REF_STORY_SLICES: StorySlice[] = [
  {
    id: 'story-1',
    title: '大厂 P0 级线上故障复盘制度.md',
    source: '组织 Wiki 效能智库',
    content: '【故障定级与恢复指令】若核心服务可用性下跌 >= 5% 且持续超过 3 分钟，立即判定为 P1/P0 事件。首要原子决策为一键降级非核心依赖，并扩容 API Gateway。禁止在现场抓包调试超过 5 分钟不执行降级。',
    tag: '制度规范'
  },
  {
    id: 'story-2',
    title: '云数据库主备暂态延迟异常实录',
    source: '架构监控网关 / Story 切片',
    content: '在 2026-05-18 的交易链路雪崩案中，云数据库主备出现排队死锁，从库延迟拉长到 120 秒。监控警报未能区分“CPU 暂态飙升”与“连接池耗尽”。值班架构师未掌握“断开局部微服务注册，利用离线 Redis 缓存兜底”的隐性经验。',
    tag: '系统现象'
  },
  {
    id: 'story-3',
    title: 'DORA MTTR 指标深水区改进阻碍',
    source: '研发线效能自评报告',
    content: '当前 MTTR 瓶颈不在于机器拉起慢，而在于决策阻碍：1. 故障责任归属争议（30% 耗时）；2. 缺乏标准化复盘库（“以前怎么解决的这次就怎么看”）；3. 架构降级按钮散落在 5 个不同的控制台上，未做本体化集成。',
    tag: '核心痛点'
  }
];

export const PRESET_CHATS: ChatMessage[] = [
  {
    id: 'msg-1',
    role: 'system',
    content: '🚀 DORA 经验萃取引擎已接通：【线上故障高效复盘与自愈决策体系】。准备执行隐性经验结构化本体提取。',
    timestamp: '16:40:02'
  },
  {
    id: 'msg-2',
    role: 'interviewer',
    content: '您好！今天我们将针对“如何将团队故障应急处理中的隐性经验转化为自动决策本体”进行访谈。我们注意到 DORA 指标中，核心服务的 Time to Restore Service (MTTR) 是大厂效能之本。在遇到类似 5-18 这样的数据库备延迟雪崩时，最有决定性的隐性决策点是什么？',
    timestamp: '16:40:15'
  },
  {
    id: 'msg-3',
    role: 'interviewee',
    content: '其实最关键的不是调试网络，而是“决策两段切换”。首先在 3 分钟内判断出是主备延迟，此时必须切断从库读操作，激活本地持久化内存作为脏数据暂存区，而不是继续让熔断器死磕。但是，这个知识只存在于资深 DBA 的脑子里，没有写入系统行为。',
    timestamp: '16:40:50'
  },
  {
    id: 'msg-4',
    role: 'interviewer',
    content: '太棒了！这是一个经典的“状态跳转本体”。我们可以把这个隐性决策拆解为：判定因子（主备延迟 > 60s && 错误率 > 5%）-> 触发原子操作（API 熔断从数据库，并在服务层挂载本地暂存 MemoryCache） -> 生成故障拓扑。我们可以把这个关系织入您的“研发效能本体”中。',
    timestamp: '16:41:20'
  },
  {
    id: 'msg-5',
    role: 'interviewee',
    content: '没错。我们需要建立这样的实体类：决策因子（DecisionFactor）、自愈策略（HeuristicAction）和关联指标（DoraMetric）。让它们与系统的 API Gateway 熔断配置产生约束。',
    timestamp: '16:42:00'
  }
];
