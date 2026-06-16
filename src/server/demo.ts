import type { AnalysisMode, ImpactReport, ProviderId } from "../types";

export function demoReport(provider: ProviderId, model: string, mode: AnalysisMode): ImpactReport {
  return {
    providerLabel: provider === "kimi" ? "Kimi / Moonshot" : "OpenAI GPT",
    model,
    mode,
    demoMode: true,
    event: {
      title: "前沿模型被纳入出口管制的市场推演",
      summary:
        "事件指向 AI 模型能力、算力访问和跨境合规被进一步金融化与安全化。短期压制风险偏好，中期会强化国产算力、模型合规、安全审计和本地化部署主线。",
      sentiment: "mixed",
      confidence: 78
    },
    industries: [
      {
        industry: "国产算力与 AI 基础设施",
        direction: "positive",
        intensity: 86,
        logic: "外部模型供给不确定性上升，企业会提高本地推理、国产 GPU、服务器和数据中心冗余预算。"
      },
      {
        industry: "AI 应用与 Agent 平台",
        direction: "mixed",
        intensity: 72,
        logic: "合规门槛提高会拖慢跨境调用，但也会让企业级私有化、审计和权限管理产品获得溢价。"
      },
      {
        industry: "云服务与网络安全",
        direction: "positive",
        intensity: 68,
        logic: "模型访问控制、身份审查、数据出境和日志留痕需求增加，利好合规云和安全厂商。"
      },
      {
        industry: "海外前沿模型服务",
        direction: "negative",
        intensity: 64,
        logic: "政策不确定性使收入可见度下降，市场会重新折现高估值 AI 服务公司的监管风险。"
      }
    ],
    ashare: [
      {
        ticker: "688981",
        name: "中芯国际",
        market: "A股",
        direction: "positive",
        reason: "国产半导体替代预期升温，政策叙事对先进制程和成熟制程都有情绪支撑。",
        watch: "成交额放大、国产算力链同步性、出口管制细则。"
      },
      {
        ticker: "603019",
        name: "中科曙光",
        market: "A股",
        direction: "positive",
        reason: "服务器、智算中心和国产算力集群需求可能受益。",
        watch: "AI 服务器订单、毛利率、板块热度持续性。"
      },
      {
        ticker: "002230",
        name: "科大讯飞",
        market: "A股",
        direction: "mixed",
        reason: "国产大模型关注度提升，但应用变现和算力成本仍需验证。",
        watch: "模型更新节奏、政企订单、费用率。"
      }
    ],
    us: [
      {
        ticker: "NVDA",
        name: "NVIDIA",
        market: "美股",
        direction: "mixed",
        reason: "长期算力需求仍强，但出口限制会压制部分区域收入预期。",
        watch: "数据中心收入指引、合规芯片版本、毛利率。"
      },
      {
        ticker: "MSFT",
        name: "Microsoft",
        market: "美股",
        direction: "mixed",
        reason: "AI 平台需求仍稳，但跨境模型服务合规成本可能上升。",
        watch: "Azure AI 增速、企业客户续费、监管披露。"
      },
      {
        ticker: "CRWD",
        name: "CrowdStrike",
        market: "美股",
        direction: "positive",
        reason: "模型安全、身份治理和企业防护需求随 AI 合规升温。",
        watch: "ARR 增速、企业安全预算、同业估值。"
      }
    ],
    scenarios: [
      {
        name: "基准情景",
        probability: 55,
        description: "监管范围局部扩大，但保留许可证和合规白名单机制。",
        marketTone: "AI 板块分化，国产替代和安全合规相对占优。"
      },
      {
        name: "乐观情景",
        probability: 25,
        description: "企业快速找到合规调用路径，政策冲击被证明有限。",
        marketTone: "风险偏好修复，应用层反弹强于硬件层。"
      },
      {
        name: "压力情景",
        probability: 20,
        description: "更多模型、芯片和云服务被纳入管制，跨境 AI 供应链重新定价。",
        marketTone: "美股高估值 AI 承压，A股国产化主题短期强化但波动加大。"
      }
    ],
    monitors: [
      "美国 BIS / OFAC 后续公告和许可证口径",
      "国内 AI 算力、服务器、模型厂商成交额是否持续放大",
      "NVIDIA、微软、Anthropic、OpenAI 相关监管披露",
      "人民币汇率、纳指、费半指数与 A 股 AI 主题共振"
    ],
    risks: [
      "主题交易可能先涨后兑现，不能把政策叙事直接等同于订单兑现。",
      "出口管制细则可能反复变化，模型输出需结合最新公告复核。",
      "A股映射更多是情绪和产业链推演，不代表短期买卖建议。"
    ],
    conclusion:
      "事件本质是 AI 能力被纳入更高等级的国家安全框架。产业上利好本地化、合规化和安全化，市场上会形成“海外前沿模型监管折价 + 国产算力替代溢价”的跷跷板。"
  };
}
