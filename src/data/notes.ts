export interface NoteSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  codeBlock?: {
    language: string;
    caption: string;
    code: string;
  };
}

export interface EngineeringNote {
  slug: string;
  title: string;
  subtitle: string;
  publishedAt: string;
  readingMinutes: number;
  tags: string[];
  summary: string;
  sections: NoteSection[];
  takeaways: string[];
}

export const notes: EngineeringNote[] = [
  {
    slug: "outbox-async-orchestration",
    title: "Outbox 异步编排与治理：如何让主交易后的副作用不丢不乱",
    subtitle: "从支付后置任务踩坑到 Spring Boot 3 Outbox 框架抽象的工程复盘",
    publishedAt: "2026-09-18",
    readingMinutes: 6,
    tags: ["Java", "Outbox", "分布式事务", "状态机"],
    summary:
      "主交易提交后直接发 MQ 或调远程接口，在进程重启与网络抖动面前几乎必然出现数据撕裂。本文整理基于本地事件表、状态机抢占与人工治理面板的 Outbox 异步编排设计。",
    sections: [
      {
        heading: "为什么「事务后发 MQ」迟早会出事",
        paragraphs: [
          "在医疗支付与慢病履约链路中，一笔订单支付成功后通常伴随着建档、发通知、扣权益、同步院内系统等多个后置动作。如果把这些动作直接写在主事务里，外部超时会拖垮核心库连接池；如果改成事务提交后异步发送 MQ，又会在「数据库已提交、进程宕机或 Broker 抖动」的窗口期丢消息。",
          "更棘手的是顺序与重复问题：同一业务聚合下往往存在前后依赖（例如先建患者档案再触发随访计划），单纯丢进并发消费者队列很容易乱序失败。",
        ],
      },
      {
        heading: "核心机制：同库落盘 + 状态机抢占 + 聚合串行",
        paragraphs: [
          "Outbox 模式的本质很朴素：在主业务的同一个本地数据库事务中，将待执行的异步意图（Action）写入 outbox_action 表。只要主事务提交成功，副作用意图就一定持久化；主事务回滚，意图随之回滚。",
          "真正决定线上体验的是执行期的治理模型：我们需要一个清晰的状态机约束并发抢占，并对同一 biz_key 维持串行或显式依赖。",
        ],
        codeBlock: {
          language: "text",
          caption: "Outbox Action 状态流转与抢占模型",
          code: `[PENDING] --(claim: lease_until + version++)--> [RUNNING]
   ^                                               |
   |----(retryable error & backoff_at)-------------+
                                                   |
   [DEAD_LETTER] <--(max_attempts / fatal error)---+
        |                                          |
   (manual replay)                                 v
        +------------------------------------> [SUCCEEDED]`,
        },
        bullets: [
          "租约抢占（Lease）：Worker 扫描到期任务时通过乐观锁更新状态与 lease_until，避免多实例重复执行，也能在节点崩溃后自动回收。",
          "指数退避与抖动：对网络超时类错误设置递增延迟，避免下游恢复瞬间被重试风暴二次打垮。",
          "幂等键贯穿：每个 Action 携带稳定 idempotency_key，要求下游处理天然可重入。",
        ],
      },
      {
        heading: "容易被忽略的最后一公里：人工治理与可观测",
        paragraphs: [
          "没有任何重试策略能解决业务数据本身缺失或第三方接口结构变更。当任务进入 DEAD_LETTER 状态后，系统必须提供低成本的排查与恢复手段，而不是让研发去线上手动改表。",
          "在 action-guard 的抽象里，我们将失败堆栈、请求快照、当前尝试次数与一键重放 / 跳过操作统一收口，并按业务类型输出积压告警指标，让异常从「事后客诉发现」前移到「分钟级感知」。",
        ],
      },
    ],
    takeaways: [
      "可靠性优先靠「同库事务落盘」守住底线，再靠内存快速触发优化实时性。",
      "把重试、租约回收、死信重放抽成统一基础设施，比在每个业务 Service 里写补偿定时任务省心十倍。",
      "设计异步框架时第一天就要把「人工怎么查、怎么重放」当成一等公民。",
    ],
  },
  {
    slug: "medical-react-agent-hitl-eval",
    title: "医疗场景下的 ReAct Agent：路由、HITL 挂起恢复与回归评测",
    subtitle: "把大模型能力做成可控临床辅助服务的四个工程支点",
    publishedAt: "2026-06-12",
    readingMinutes: 7,
    tags: ["Spring AI", "AI Agent", "ReAct", "Eval"],
    summary:
      "演示级 Agent 写起来很快，但落到医生助手与健康管理业务时，幻觉风险、长会话漂移与模型升级回退才是主战场。分享我们在路由分层、HITL 状态恢复和版本化 Eval 上的实践。",
    sections: [
      {
        heading: "两级路由：别让大模型包办确定性工作",
        paragraphs: [
          "最初把所有工具一股脑塞给单一 ReAct Loop 时，很快会遇到两个问题：一是简单查询延迟高、Token 浪费；二是工具描述过多导致模型选错工具或参数缺字段。",
          "后来我们把入口拆成两级：第一级先做轻量意图分类与规则短路，明确属于高频确定性查询（如指标趋势、既往处方）的直接走受控流程；只有需要多步检索、综合评估或跨工具推理的请求才进入 ReAct 编排层，并按场景动态裁剪可见工具集。",
        ],
      },
      {
        heading: "HITL 挂起恢复：把人工确认变成可持久化状态",
        paragraphs: [
          "医疗辅助场景下，涉及高敏感建议、结构化表单写入或关键信息补问时，Agent 不能自作主张一路跑到终点。我们需要在工具调用前引入 Human-in-the-Loop（HITL）检查点。",
          "工程上最关键的是把「挂起态」彻底持久化，而不是留在内存线程里等回调：",
        ],
        codeBlock: {
          language: "json",
          caption: "Agent 会话快照与 HITL 挂起点结构示意",
          code: `{
  "sessionId": "consult_20260612_8841",
  "checkpointId": "chk_03_confirm_plan",
  "status": "WAITING_HUMAN",
  "profileSnapshot": { "ageGroup": "35-45", "goal": "weight_control" },
  "pendingToolCall": {
    "tool": "draft_followup_plan",
    "args": { "cycleDays": 14, "focus": ["diet", "sleep"] }
  },
  "resumeToken": "rtk_9f2c1a..."
}`,
        },
        bullets: [
          "挂起时落盘当前推理轨迹、用户画像快照与待确认工具参数，前端渲染清晰的结构化确认卡片。",
          "医生或用户修改参数并确认后，服务端校验 resumeToken 与幂等版本，从检查点恢复执行剩余步骤。",
          "结合灰度开关与超时熔断，一旦上游模型不可用自动降级到安全话术或固定模板，保证主流程不断。",
        ],
      },
      {
        heading: "没有回归评测（Eval），Prompt 优化就是在蒙眼走钢丝",
        paragraphs: [
          "改一句系统提示词修好了案例 A，却悄悄弄坏了案例 B，是 Agent 开发最常见的挫败感来源。为此我们把典型问诊样本、边界拒答场景和结构化 JSON 校验整理成版本化评测集。",
          "每次调整 Prompt、切换底层模型或改动工具 Schema 前，先跑一遍离线 Eval：同时统计工具命中率、结构化合规率、拒答准确率与 P95 耗时，用数据而不是体感决定是否放量。",
        ],
      },
    ],
    takeaways: [
      "确定性逻辑留给代码，开放推理留给模型；工具集合越小，ReAct 越稳。",
      "HITL 不是前端弹窗技巧，而是带检查点持久化的状态机恢复能力。",
      "把 Eval 接入日常迭代，是让 AI 应用真正具备工程可维护性的分水岭。",
    ],
  },
  {
    slug: "mysql-to-yashandb-sql-verify",
    title: "MySQL 到崖山迁移：双库 SQL 兼容性验证工具的设计思路",
    subtitle: "用自动化提取、参数采样与双库回放替代人工逐条肉眼排查",
    publishedAt: "2026-10-09",
    readingMinutes: 5,
    tags: ["Java", "MySQL", "崖山数据库", "MyBatis"],
    summary:
      "国产数据库迁移最怕上线后才在冷门分支爆出方言语法差异或排序行为变化。本文介绍 sql-verify 如何从 MyBatis 资产中批量提取 SQL，生成可执行参数并在双库比对差异。",
    sections: [
      {
        heading: "迁移中最隐蔽的坑，不在建表而在动态 SQL",
        paragraphs: [
          "表结构 DDL 往往有现成的迁移工具，但业务代码里散落着成百上千条 MyBatis XML 与 MyBatis-Plus 条件构造 SQL：隐式类型转换、GROUP BY 严格模式、日期函数方言、LIMIT/OFFSET 写法、NULL 排序默认行为，只要有一条在冷门查询条件下不兼容，就可能变成线上事故。",
          "靠测试同学把所有前端筛选条件点一遍成本太高，也很难覆盖动态 `<if>` / `<choose>` 的组合路径。",
        ],
      },
      {
        heading: "sql-verify 的三段式流水线",
        paragraphs: [
          "为了把核查前移到研发和联调阶段，我们将验证拆成「静态提取 → 参数采样 → 双库回放比对」三个解耦步骤：",
        ],
        codeBlock: {
          language: "text",
          caption: "双库 SQL 核查流水线",
          code: `Mapper XML / Annotation
        |
        v  [1. AST / DynamicSqlNode 展开]
  标准 SQL 候选集 + 参数占位符清单
        |
        v  [2. Schema 元数据 + 脱敏样本采样]
  可执行的绑定参数批次
        |
        v  [3. MySQL & 崖山双库只读回放]
  差异报告 (语法报错 / 行数偏差 / 字段类型 / 耗时对比)`,
        },
        bullets: [
          "提取阶段基于 MyBatis 自身节点模型展开常见分支，保留语句来源（Mapper ID 与行号），方便一键定位代码。",
          "参数采样阶段结合表结构字段类型与测试库脱敏样本生成有效值，避开「全是空结果集导致假通过」的陷阱。",
          "回放阶段强制只读事务（或写操作事务内回滚）保障环境安全，并自动归类高频方言问题，帮助团队集中批量修复。",
        ],
      },
      {
        heading: "从一次性脚本演进为持续门禁",
        paragraphs: [
          "工具跑通第一轮迁移后，更大的价值在于防止「新需求又写回不兼容方言」。只要把差异报告接入定期巡检或 PR 核查，新增 Mapper SQL 就能在合入前暴露兼容性隐患，让双库共存期的维护成本始终可控。",
        ],
      },
    ],
    takeaways: [
      "静态正则扫描很容易漏掉动态 SQL 拼接，尽量复用 MyBatis 自身的解析能力。",
      "双库验证既要看「能不能执行」，也要看「行数、空值排序和耗时有没有偏离」。",
      "把问题按规则聚类并反标 Mapper 位置，才能真正提高研发修复效率。",
    ],
  },
];

export function getAllNotes(): EngineeringNote[] {
  return [...notes].sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1));
}

export function getNoteBySlug(slug: string): EngineeringNote | undefined {
  return notes.find((note) => note.slug === slug);
}
