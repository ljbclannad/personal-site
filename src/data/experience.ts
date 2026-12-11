export interface CaseStudy {
  id: string;
  domain: string;
  title: string;
  summary: string;
  challenge: string;
  architecture: string[];
  keywords: string[];
}

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  items: string[];
}

export interface ExperienceItem {
  id: string;
  period: string;
  company: string;
  location: string;
  role: string;
  current?: boolean;
  highlights: string[];
}

export interface EducationItem {
  school: string;
  degree: string;
  major: string;
  period: string;
}

export const caseStudies: CaseStudy[] = [
  {
    id: "doctor-react-agent",
    domain: "AI Agent 工程",
    title: "医生助手 ReAct Agent 与 AI 健康服务",
    summary:
      "面向临床辅助与体重管理场景，构建可灰度、可挂起恢复、可量化回归的医疗 AI Agent 服务体系。",
    challenge:
      "医疗对话对上下文连续性、结构化输出准确性与模型波动容错要求高，单次 Prompt 难以应对多工具协作与人工确认环节。",
    architecture: [
      "基于 Spring AI 统一封装多模型调用，结合用户画像与会话记忆快照维持连续健康对话。",
      "设计两级意图路由、ReAct 工具编排与 HITL（人工介入）挂起恢复机制，支持结构化医疗辅助。",
      "配套灰度流量切分、熔断降级兜底及版本化回归评测（Eval），让 Prompt 与工具变更可量化验收。",
    ],
    keywords: [
      "Spring AI",
      "ReAct 编排",
      "HITL 挂起恢复",
      "会话记忆快照",
      "灰度熔断",
      "Agent Eval",
    ],
  },
  {
    id: "dynamic-rbac",
    domain: "多端权限架构",
    title: "多端动态角色权限体系",
    summary:
      "将传统静态角色演进为按机构、科室、岗位多维组合的动态授权模型，兼顾细粒度隔离与高并发读取性能。",
    challenge:
      "跨机构与多终端业务并存时，硬编码角色迅速膨胀；权限变更后既要避免越权窗口，又不能让每次请求穿透复杂联表查询。",
    architecture: [
      "抽象机构 / 科室 / 岗位多端可配置岗位授权模型，以交集范围校验收口数据可见边界。",
      "通过 Redis 令牌权限快照承载高频鉴权，并在主库事务提交后递增权限版本号触发无感刷新。",
      "严格隔离角色继承与显式撤权语义，确保上级变更不会意外覆盖特定岗位的显式收回规则。",
    ],
    keywords: [
      "动态岗位授权",
      "交集范围校验",
      "Redis 权限快照",
      "事务提交后刷新",
      "继承与撤权隔离",
    ],
  },
  {
    id: "reliable-async-medical",
    domain: "高可靠异步与数据链路",
    title: "高可靠异步与医疗数据链路",
    summary:
      "围绕支付结算、跨机构转诊与年度质管统计，沉淀出一套面向故障常态化的异步状态机与批量计算方案。",
    challenge:
      "医疗支付回调、三方机构数据同步与大体量质管报表往往面临网络抖动、重复投递与长事务锁竞争。",
    architecture: [
      "支付后置动作采用 Outbox 异步任务状态机与乐观锁抢占重试，保障主交易提交后副作用不丢不乱。",
      "针对微信支付链路建立业务幂等键与定时查单补偿机制，闭合回调丢失或乱序到达场景。",
      "跨机构转诊通过事务日志异步同步解耦，年度质管统计采用 MongoDB 结合线程池分批聚合提升吞吐。",
    ],
    keywords: [
      "Outbox 状态机",
      "微信支付幂等",
      "定时查单补偿",
      "跨机构转诊同步",
      "MongoDB 分批聚合",
    ],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    id: "backend",
    title: "后端架构",
    subtitle: "Backend & Distributed",
    items: [
      "Java",
      "Spring Boot / Cloud",
      "MyBatis / MyBatis-Plus",
      "Nacos",
      "Sentinel",
    ],
  },
  {
    id: "data-middleware",
    title: "数据与中间件",
    subtitle: "Data & Middleware",
    items: [
      "MySQL 索引与慢 SQL 优化",
      "Redis 缓存与快照",
      "RabbitMQ（异步 / 死信 / 延时）",
      "MongoDB",
      "MinIO",
    ],
  },
  {
    id: "ai-agent",
    title: "AI 与 Agent 工程",
    subtitle: "AI & Agent Engineering",
    items: [
      "Spring AI 多模型接入",
      "Prompt 工程",
      "ReAct 工具编排",
      "HITL 状态恢复",
      "Agent Eval 回归评测",
    ],
  },
  {
    id: "delivery",
    title: "工程交付与探索",
    subtitle: "Delivery & Craft",
    items: [
      "Docker",
      "CI/CD",
      "K8s",
      "AI 辅助研发（Codex / Claude）",
      "Swift macOS 小工具",
    ],
  },
];

export const experiences: ExperienceItem[] = [
  {
    id: "yizhrui",
    period: "2026.08 – 至今",
    company: "医智锐科技",
    location: "杭州",
    role: "Java 后端开发",
    current: true,
    highlights: [
      "主导多端动态角色权限体系设计与落地，实现机构 / 科室 / 岗位细粒度授权与版本化快照刷新。",
      "研发 MySQL / 崖山双库 SQL 兼容性验证工具，系统性降低国产数据库迁移风险。",
      "建设慢病数据中台 Mock 联调方案，缩短多方并行开发等待周期。",
    ],
  },
  {
    id: "shulan",
    period: "2022.01 – 2026.07",
    company: "杭州树兰集团旗下相关公司",
    location: "杭州",
    role: "核心后端 & AI 应用开发",
    highlights: [
      "负责体重管理小程序后端与医生助手 ReAct Agent 研发，落地多模型路由、HITL 恢复与回归评测。",
      "深耕慢病智管平台与医院核心业务，完成慢 SQL 治理、支付幂等补偿与 Outbox 异步任务重构。",
      "落地慢性肝病检查报告 OCR 解析与 MinIO 对象存储链路，支撑临床数据自动化归档。",
    ],
  },
  {
    id: "dbapp",
    period: "2021.04 – 2022.01",
    company: "杭州安恒信息",
    location: "杭州",
    role: "后端开发",
    highlights: [
      "参与自动化运维云平台研发，完成多厂商安全设备统一适配接入与核心调度模块重构。",
    ],
  },
  {
    id: "hundsun",
    period: "2020.03 – 2021.04",
    company: "恒生电子",
    location: "杭州",
    role: "后端开发",
    highlights: [
      "负责金融 CRM 核心业务模块需求研发、版本上线交付与线上稳定性维护。",
    ],
  },
  {
    id: "insigma",
    period: "2018.08 – 2020.03",
    company: "浙大网新",
    location: "杭州",
    role: "后端开发",
    highlights: [
      "负责多地医保局结算接口对接研发与联调，积累高合规场景下的接口规范与容错实践。",
    ],
  },
];

export const education: EducationItem = {
  school: "浙江科技学院",
  degree: "本科",
  major: "电子信息工程",
  period: "2014 – 2018",
};
