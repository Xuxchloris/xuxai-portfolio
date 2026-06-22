export const profile = {
  name: '刘旭',
  title: 'AI Designer & Agent Builder',
  subtitle: '把 AI Agent、自动化工作流和产品体验落成可用系统的人',
  summary:
    '江苏师范大学人工智能专业本科在读，关注 AI 应用开发、Agent 工程化、RAG 知识库和自动化工作流。曾基于 Dify、n8n、Python 与大模型工具链完成企业级 AI Agent、外贸获客 Skills 工具包、时间序列预测和机器人动作数据研究。',
  contact: {
    phone: '19045031320',
    email: '3057344978@qq.com',
    blog: 'xuxai.top',
    github: 'github.com/Xuxchloris',
  },
  education: {
    school: '江苏师范大学',
    major: '人工智能专业（本科）',
    period: '2023.09 - 2027.06',
  },
  stats: [
    { value: '11', label: 'Agent Skills 封装' },
    { value: '87%', label: '自动化流程效率提升' },
    { value: '200+', label: '机器人动作数据标注' },
    { value: '0.569', label: 'Kaggle RMSLE' },
  ],
  experience: [
    {
      company: '南京云问网络技术有限公司',
      role: 'AI 应用开发实习生',
      period: '2025.07 - 2025.09',
      points: [
        '基于 Dify 搭建企业级 AI Agent 应用，落地 RAG 知识库问答、多轮对话和工具调用场景。',
        '主导 Prompt 工程优化，核心场景回答准确率从 68% 提升至 85%。',
        '设计 n8n 自动化工作流，将人工流程从平均 2 小时缩短至 15 分钟。',
      ],
    },
  ],
  projects: [
    {
      name: 'Hermes Export Skills',
      type: '开源 Agent Skills 工具包',
      period: '2026.03 - 至今',
      stack: 'Python / Agent Skills / YAML / Scrapling',
      link: 'github.com/Xuxchloris/hermes-export-skills',
      imageTone: 'signal',
      description:
        '将外贸获客 SOP 拆解为可复用 Agent Skills 与 Python 工具脚本，覆盖客户发现、背调、评分、决策人定位、开发信和报价导出。',
    },
    {
      name: 'Robot Motion Research',
      type: '本科导师研究助理',
      period: '2024.06 - 2025.10',
      stack: '数据采集 / 特征工程 / 运动学建模',
      link: 'NBA 2K 动作迁移至实体机器人',
      imageTone: 'motion',
      description:
        '负责投篮动作数据采集与标注，定义 6 维运动学特征并完成清洗、对齐、归一化，输出标准化数据集。',
    },
    {
      name: 'Store Sales Forecasting',
      type: 'Kaggle 时间序列预测',
      period: '2026.01 - 2026.03',
      stack: 'Python / LightGBM / Prophet',
      link: 'github.com/Xuxchloris/store-sales-forecasting',
      imageTone: 'forecast',
      description:
        '独立完成销售预测全流程，构建滞后特征、滑动窗口统计和节假日编码，对比 Prophet 与 LightGBM 全局模型。',
    },
  ],
  strengths: [
    {
      title: 'Agent 产品化',
      detail: '熟悉 RAG、上下文记忆、多步规划、工具调用和 MCP 协议，能把大模型能力组织成稳定流程。',
    },
    {
      title: '自动化工作流',
      detail: '能用 n8n、Dify、Python 和 API 串联数据采集、模型处理、通知和结果回写。',
    },
    {
      title: '工程化沉淀',
      detail: '重视配置解耦、批量流水线、结构校验、单元测试和 human-in-the-loop 安全设计。',
    },
    {
      title: '用户理解',
      detail: '做过 B 端私域用户访谈和反馈闭环，能把需求、体验问题和产品迭代连接起来。',
    },
  ],
};
