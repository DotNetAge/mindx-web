import { motion } from 'framer-motion';
import { Collapse } from 'antd';
import { Icon } from '@iconify/react';
import './Architecture.css';

const architectureLayers = [
  {
    name: '用户层',
    icon: <Icon icon="solar:user-bold" width={24} />,
    color: '#00d4ff',
    components: ['用户', '多渠道接入'],
    desc: '用户通过各种渠道与 MindX 交互',
  },
  {
    name: '通信层',
    icon: <Icon icon="solar:chat-round-dots-bold" width={24} />,
    color: '#00ff88',
    components: ['飞书', '微信', '钉钉', 'QQ', 'Telegram', 'Web Dashboard'],
    desc: '统一的消息网关，支持多平台消息路由',
  },
  {
    name: '消息网关',
    icon: <Icon icon="solar:widget-bold" width={24} />,
    color: '#a855f7',
    components: ['消息解析', '路由分发', '会话管理'],
    desc: '处理消息的解析、路由和会话状态管理',
  },
  {
    name: '仿生大脑',
    icon: <Icon icon="solar:brain-bold" width={24} />,
    color: '#ec4899',
    components: ['左脑-潜意识', '右脑-行为脑', '核心意识', '记忆增强'],
    desc: '核心智能处理单元，模拟人脑分工协作',
  },
  {
    name: '技能系统',
    icon: <Icon icon="solar:rocket-bold" width={24} />,
    color: '#f59e0b',
    components: ['技能加载器', '技能执行器', '技能搜索器', '技能索引器'],
    desc: '可扩展的技能生态，支持自定义开发',
  },
  {
    name: '记忆系统',
    icon: <Icon icon="solar:database-bold" width={24} />,
    color: '#10b981',
    components: ['记忆获取', '记忆整合', '记忆遗忘', '记忆检索'],
    desc: '三层记忆架构，自动归纳整理',
  },
  {
    name: '自训练系统',
    icon: <Icon icon="solar:cpu-bolt-bold" width={24} />,
    color: '#6366f1',
    components: ['数据收集', '模型训练', '模型部署'],
    desc: '增量 LoRA 训练，持续进化',
  },
];

const brainComponents = [
  {
    name: '潜意识',
    icon: <Icon icon="solar:bolt-bold" width={32} />,
    color: '#00d4ff',
    model: 'Qwen3:0.6b',
    responsibilities: [
      '处理简单任务和日常对话',
      '意图识别和关键词提取',
      '快速响应，低资源消耗',
      '判断是否需要升级处理',
    ],
    features: [
      { label: '响应速度', value: '<100ms' },
      { label: '资源占用', value: '极低' },
      { label: 'Token 消耗', value: '本地免费' },
    ],
  },
  {
    name: '行为脑',
    icon: <Icon icon="solar:code-bold" width={32} />,
    color: '#00ff88',
    model: 'FunctionGemma',
    responsibilities: [
      '工具调用决策',
      '函数参数生成',
      'CLI 命令执行',
      '技能调度管理',
    ],
    features: [
      { label: '工具支持', value: '30+' },
      { label: '执行精度', value: '95%+' },
      { label: '兼容性', value: 'OpenClaw' },
    ],
  },
  {
    name: '主意识',
    icon: <Icon icon="solar:programming-bold" width={32} />,
    color: '#a855f7',
    model: '云端大模型',
    responsibilities: [
      '复杂推理和深度分析',
      '专业领域知识问答',
      '创意内容生成',
      '多轮对话理解',
    ],
    features: [
      { label: '智能程度', value: '最高' },
      { label: '调用频率', value: '按需' },
      { label: 'Token 消耗', value: '可控' },
    ],
  },
];

const dataFlow = [
  { step: 1, title: '用户输入', desc: '通过任意渠道发送消息' },
  { step: 2, title: '消息路由', desc: '网关解析并路由到大脑' },
  { step: 3, title: '左脑分析', desc: '意图识别，判断任务复杂度' },
  { step: 4, title: '任务分发', desc: '简单任务本地处理，复杂任务升级' },
  { step: 5, title: '记忆注入', desc: '检索相关历史记忆' },
  { step: 6, title: '执行响应', desc: '生成回复或执行技能' },
  { step: 7, title: '记忆更新', desc: '更新对话记忆，优化未来响应' },
];

const faqItems = [
  {
    key: '1',
    label: '为什么选择仿生大脑架构？',
    children: (
      <p>
        仿生大脑架构模拟人脑的分工协作机制，将任务按照复杂度分配给不同的处理单元。
        左脑处理简单任务，响应快速且不消耗云端 Token；核心意识仅在需要时调用云端大模型，
        大幅降低成本的同时保证智能水平。
      </p>
    ),
  },
  {
    key: '2',
    label: '如何保证数据隐私？',
    children: (
      <p>
        MindX 采用本地优先设计，所有数据存储在本地 SQLite 和 BadgerDB 中。
        默认情况下，只有核心意识需要调用云端模型时才会发送必要的数据。
        您可以完全禁用云端模型，实现 100% 本地运行。
      </p>
    ),
  },
  {
    key: '3',
    label: '自训练系统如何工作？',
    children: (
      <p>
        MindX 使用增量 LoRA 训练技术，在夜间自动收集您的对话数据作为训练样本。
        训练过程 CPU 友好，无需 GPU。训练后的模型会逐渐学习您的语言风格和工作习惯，
        成为真正的数字孪生。
      </p>
    ),
  },
  {
    key: '4',
    label: '如何扩展技能系统？',
    children: (
      <p>
        MindX 的技能系统支持任何编程语言开发。只需创建一个 SKILL.md 文件定义技能元数据，
        并提供可执行的 CLI 脚本即可。系统会自动加载和索引您的技能，支持向量语义搜索。
      </p>
    ),
  },
  {
    key: '5',
    label: '系统资源需求如何？',
    children: (
      <p>
        MindX 设计为轻量级应用，最低配置为 8GB 内存即可运行。
        推荐配置：16GB 内存，如需运行更大的本地模型（如 Qwen3:4b）建议 32GB。
        无需专用 GPU，所有功能均可在 CPU 上运行。
      </p>
    ),
  },
];

export default function Architecture() {
  return (
    <div className="architecture-page">
      <section className="arch-hero">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="page-title">
              系统 <span className="gradient-text">架构</span>
            </h1>
            <p className="page-subtitle">
              深入了解 MindX 的技术架构和设计理念
            </p>
          </motion.div>
        </div>
      </section>

      <section className="arch-overview">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="section-title">
              整体 <span className="gradient-text">架构</span>
            </h2>
            <p className="section-subtitle">
              七层架构设计，模块化、可扩展、高性能
            </p>
          </motion.div>

          <div className="arch-diagram">
            {architectureLayers.map((layer, index) => (
              <motion.div
                key={layer.name}
                className="arch-layer"
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                style={{ borderColor: layer.color }}
              >
                <div className="layer-header">
                  <div className="layer-icon" style={{ color: layer.color }}>
                    {layer.icon}
                  </div>
                  <h3>{layer.name}</h3>
                </div>
                <p className="layer-desc">{layer.desc}</p>
                <div className="layer-components">
                  {layer.components.map((comp) => (
                    <span key={comp} className="component-tag" style={{ borderColor: layer.color }}>
                      {comp}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="brain-detail">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="section-title">
              仿生大脑 <span className="gradient-text">详解</span>
            </h2>
            <p className="section-subtitle">
              三层智能处理单元，各司其职，协同工作
            </p>
          </motion.div>

          <div className="brain-components">
            {brainComponents.map((comp, index) => (
              <motion.div
                key={comp.name}
                className="brain-component-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="comp-header" style={{ borderColor: comp.color }}>
                  <div className="comp-icon" style={{ color: comp.color }}>
                    {comp.icon}
                  </div>
                  <div className="comp-title">
                    <h3>{comp.name}</h3>
                    <span className="comp-model">{comp.model}</span>
                  </div>
                </div>

                <div className="comp-responsibilities">
                  <h4>核心职责</h4>
                  <ul>
                    {comp.responsibilities.map((r) => (
                      <li key={r}>{r}</li>
                    ))}
                  </ul>
                </div>

                <div className="comp-features">
                  {comp.features.map((f) => (
                    <div key={f.label} className="feature-stat">
                      <span className="stat-value" style={{ color: comp.color }}>{f.value}</span>
                      <span className="stat-label">{f.label}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="data-flow-section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="section-title">
              数据 <span className="gradient-text">流转</span>
            </h2>
            <p className="section-subtitle">
              从用户输入到智能响应的完整流程
            </p>
          </motion.div>

          <div className="flow-diagram">
            {dataFlow.map((item, index) => (
              <motion.div
                key={item.step}
                className="flow-step"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="step-number">{item.step}</div>
                <div className="step-content">
                  <h4>{item.title}</h4>
                  <p>{item.desc}</p>
                </div>
                {index < dataFlow.length - 1 && (
                  <Icon icon="solar:arrow-right-bold" width={20} className="step-arrow" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="faq-section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="section-title">
              常见 <span className="gradient-text">问题</span>
            </h2>
          </motion.div>

          <motion.div
            className="faq-container"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Collapse
              accordion
              items={faqItems}
              className="faq-collapse"
            />
          </motion.div>
        </div>
      </section>
    </div>
  );
}
