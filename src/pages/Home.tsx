import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Button } from 'antd';
import { Link } from 'react-router-dom';
import {
  RocketOutlined,
  GithubOutlined,
  StarOutlined,
  DownloadOutlined,
} from '@ant-design/icons';
import { Icon } from '@iconify/react';
import './Home.css';

const immersiveFeatures = [
  {
    id: 'brain',
    title: '仿生大脑',
    subtitle: '复刻人类大脑思考方式',
    highlight: '与其他产品超出一个维度的差异化优势',
    icon: <Icon icon="fluent:brain-circuit-20-filled" width={80} />,
    gradient: 'linear-gradient(135deg, #00d4ff 0%, #00ff88 100%)',
    color: '#00d4ff',
    points: [
      { label: '潜意识层', desc: '快速响应，低功耗，处理简单任务', icon: <Icon icon="solar:bolt-bold" width={24} /> },
      { label: '主意识层', desc: '深度思考，高质量，处理复杂推理', icon: <Icon icon="solar:programming-bold" width={24} /> },
    ],
    stats: [
      { value: '80%+', label: '算力利用率提升' },
      { value: '毫秒级', label: '简单任务响应' },
    ],
  },
  {
    id: 'cost',
    title: '多元成本控制',
    subtitle: '拒绝算力堆砌，聚焦实用价值',
    highlight: '兼顾能力与成本的最优解',
    icon: <Icon icon="solar:wallet-bold" width={80} />,
    gradient: 'linear-gradient(135deg, #a855f7 0%, #ec4899 100%)',
    color: '#a855f7',
    points: [
      { label: '轻量场景零成本', desc: '查天气、发消息、找文件，无需云端大模型', icon: <Icon icon="solar:bolt-bold" width={24} /> },
      { label: '专业场景选对的', desc: '编程、写作、绘画，绑定专属最优模型', icon: <Icon icon="solar:star-bold" width={24} /> },
    ],
    stats: [
      { value: '<10%', label: 'Token 消耗' },
      { value: '零', label: '日常场景成本' },
    ],
  },
  {
    id: 'memory',
    title: '长时记忆系统',
    subtitle: '仿人类记忆原理',
    highlight: '弥补大模型"健忘"短板',
    icon: <Icon icon="solar:database-bold" width={80} />,
    gradient: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
    color: '#10b981',
    points: [
      { label: '记忆自动沉淀', desc: '从多模型对话中提取有用信息，永久留存', icon: <Icon icon="solar:download-bold" width={24} /> },
      { label: '智能记忆整理', desc: '自动筛选、清理无效记忆，检索效率翻倍', icon: <Icon icon="solar:filter-bold" width={24} /> },
      { label: '本地永久记忆', desc: '核心记忆融入本地量化模型，隐私更安全', icon: <Icon icon="solar:shield-check-bold" width={24} /> },
    ],
    stats: [
      { value: '永久', label: '记忆留存' },
      { value: '2x', label: '检索效率' },
    ],
  },
  {
    id: 'evolution',
    title: '自我演化',
    subtitle: '持续进化不设限',
    highlight: '让AI持续适配你的专属风格',
    icon: <Icon icon="solar:magic-stick-3-bold" width={80} />,
    gradient: 'linear-gradient(135deg, #f59e0b 0%, #ef4444 100%)',
    color: '#f59e0b',
    points: [
      { label: '专属模型定制', desc: '基于你的对话与记忆训练，完美匹配个人习惯', icon: <Icon icon="solar:user-bold" width={24} /> },
      { label: '低门槛训练', desc: '500M轻量级底模，普通CPU即可训练', icon: <Icon icon="solar:cpu-bolt-bold" width={24} /> },
      { label: '无感自动训练', desc: '夜间后台自动完成，不占用白天使用时间', icon: <Icon icon="solar:moon-bold" width={24} /> },
    ],
    stats: [
      { value: '1周', label: '理解基础偏好' },
      { value: '6个月', label: '成为专属分身' },
    ],
  },
  {
    id: 'social',
    title: '全场景社交',
    subtitle: '连接无边界',
    highlight: '构建强大的Agent社交基础',
    icon: <Icon icon="solar:chat-round-dots-bold" width={80} />,
    gradient: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
    color: '#3b82f6',
    channels: [
      { name: '飞书', icon: <Icon icon="simple-icons:feishu" width={32} /> },
      { name: '微信', icon: <Icon icon="ic:baseline-wechat" width={32} /> },
      { name: '钉钉', icon: <Icon icon="ant-design:dingtalk-circle-filled" width={32} /> },
      { name: 'QQ', icon: <Icon icon="la:qq" width={32} /> },
      { name: 'WhatsApp', icon: <Icon icon="simple-icons:whatsapp" width={32} /> },
      { name: 'Telegram', icon: <Icon icon="mdi:telegram" width={32} /> },
      { name: 'Facebook', icon: <Icon icon="simple-icons:facebook" width={32} /> },
      { name: 'iMessage', icon: <Icon icon="solar:chat-round-dots-bold" width={32} /> },
    ],
    stats: [
      { value: '80%', label: '全球人群覆盖' },
      { value: '8+', label: '主流平台' },
    ],
  },
  {
    id: 'skills',
    title: '灵活技能生态',
    subtitle: '拓展无门槛',
    highlight: '完全兼容OpenClaw生态',
    icon: <Icon icon="solar:widget-bold" width={80} />,
    gradient: 'linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%)',
    color: '#06b6d4',
    points: [
      { label: '无缝兼容', desc: '直接复用OpenClaw技能，零修改即可上线', icon: <Icon icon="solar:link-bold" width={24} /> },
      { label: '多语言开发', desc: '支持任意编程语言的CLI开发方式', icon: <Icon icon="solar:code-bold" width={24} /> },
      { label: '即插即用', desc: '极简目录结构，一键安装、卸载、更新', icon: <Icon icon="solar:plug-circle-bold" width={24} /> },
    ],
    stats: [
      { value: '30+', label: '内置技能' },
      { value: '零', label: '学习成本' },
    ],
  },
  {
    id: 'mcp',
    title: 'MCP 协议',
    subtitle: '能力无限延伸',
    highlight: '连接无限可能',
    icon: <Icon icon="solar:infinity-bold" width={80} />,
    gradient: 'linear-gradient(135deg, #ec4899 0%, #8b5cf6 100%)',
    color: '#ec4899',
    points: [
      { label: '零学习成本', desc: 'SKILL.md格式完全不变，仅通过metadata标记', icon: <Icon icon="solar:document-bold" width={24} /> },
      { label: '统一体验', desc: 'MCP技能在前端显示、搜索、执行与普通技能一致', icon: <Icon icon="solar:layers-bold" width={24} /> },
      { label: '生态无限扩展', desc: '连接任何支持MCP协议的服务和工具', icon: <Icon icon="solar:global-bold" width={24} /> },
    ],
    stats: [
      { value: '无限', label: '能力边界' },
      { value: '原生', label: '协议支持' },
    ],
  },
  {
    id: 'architecture',
    title: '轻量架构',
    subtitle: '部署易如反掌',
    highlight: '企业级设计，兼顾高性能与易用性',
    icon: <Icon icon="solar:cpu-bolt-bold" width={80} />,
    gradient: 'linear-gradient(135deg, #f97316 0%, #eab308 100%)',
    color: '#f97316',
    points: [
      { label: 'Go语言原生开发', desc: '架构稳定、性能优异，资源占用远低于同类', icon: <Icon icon="solar:code-square-bold" width={24} /> },
      { label: '亿级数据处理', desc: '嵌入式KV数据库支撑亿级存储，毫秒级响应', icon: <Icon icon="solar:database-bold" width={24} /> },
      { label: '极简部署', desc: '单二进制文件，无需复杂依赖，一键启动', icon: <Icon icon="solar:rocket-bold" width={24} /> },
    ],
    stats: [
      { value: '8GB', label: '最低内存' },
      { value: '全平台', label: '完美适配' },
    ],
  },
];

const stats = [
  { value: '<10%', label: 'Token 消耗', desc: '相比传统方案' },
  { value: '100%', label: '本地运行', desc: '隐私保护' },
  { value: '8GB', label: '最低内存', desc: '即可运行' },
  { value: '30+', label: '内置技能', desc: '开箱即用' },
];

interface ParticleData {
  id: number;
  x: number;
  y: number;
  duration: number;
  delay: number;
  xOffset: number;
}

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const heroOpacity = useTransform(scrollYProgress, [0, 1], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 0.95]);
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 100]);

  const particles: ParticleData[] = [
    { id: 0, x: 12, y: 45, duration: 4.2, delay: 0.3, xOffset: 5 },
    { id: 1, x: 28, y: 78, duration: 3.8, delay: 1.2, xOffset: -3 },
    { id: 2, x: 55, y: 23, duration: 4.5, delay: 0.8, xOffset: 7 },
    { id: 3, x: 89, y: 67, duration: 3.2, delay: 2.1, xOffset: -8 },
    { id: 4, x: 34, y: 91, duration: 4.8, delay: 0.5, xOffset: 4 },
    { id: 5, x: 72, y: 12, duration: 3.6, delay: 1.8, xOffset: -6 },
    { id: 6, x: 8, y: 56, duration: 4.1, delay: 2.5, xOffset: 9 },
    { id: 7, x: 63, y: 88, duration: 3.9, delay: 0.2, xOffset: -2 },
    { id: 8, x: 45, y: 34, duration: 4.3, delay: 1.5, xOffset: 6 },
    { id: 9, x: 91, y: 45, duration: 3.5, delay: 0.9, xOffset: -4 },
    { id: 10, x: 18, y: 82, duration: 4.7, delay: 2.3, xOffset: 8 },
    { id: 11, x: 77, y: 19, duration: 3.4, delay: 0.6, xOffset: -7 },
    { id: 12, x: 52, y: 63, duration: 4.0, delay: 1.1, xOffset: 3 },
    { id: 13, x: 25, y: 47, duration: 3.7, delay: 2.8, xOffset: -5 },
    { id: 14, x: 83, y: 71, duration: 4.4, delay: 0.4, xOffset: 2 },
    { id: 15, x: 39, y: 28, duration: 3.3, delay: 1.9, xOffset: -9 },
    { id: 16, x: 66, y: 94, duration: 4.6, delay: 0.7, xOffset: 6 },
    { id: 17, x: 14, y: 36, duration: 3.8, delay: 2.2, xOffset: -3 },
    { id: 18, x: 95, y: 59, duration: 4.2, delay: 1.4, xOffset: 7 },
    { id: 19, x: 47, y: 15, duration: 3.6, delay: 0.1, xOffset: -8 },
  ];

  return (
    <div className="home">
      <section className="hero" ref={heroRef}>
        <div className="hero-bg">
          <div className="hero-grid" />
          <div className="hero-glow" />
          <div className="hero-particles">
            {particles.map((particle) => (
              <motion.div
                key={particle.id}
                className="particle"
                initial={{ opacity: 0 }}
                animate={{
                  opacity: [0, 1, 0],
                  y: [0, -100],
                  x: particle.xOffset,
                }}
                transition={{
                  duration: particle.duration,
                  repeat: Infinity,
                  delay: particle.delay,
                }}
                style={{
                  left: `${particle.x}%`,
                  top: `${particle.y}%`,
                }}
              />
            ))}
          </div>
        </div>

        <motion.div
          className="hero-content"
          style={{ opacity: heroOpacity, scale: heroScale, y: heroY }}
        >
          <motion.div
            className="hero-badge"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Icon icon="solar:magic-stick-3-bold" width={14} />
            <span>自进化的 AI 数字孪生</span>
          </motion.div>

          <motion.h1
            className="hero-title"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <span className="gradient-text">MindX</span>
            <br />
            <span className="hero-subtitle">仿生大脑 · 隐私优先 · 自我进化</span>
          </motion.h1>

          <motion.p
            className="hero-description"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            一个有脑子又能自我演进成长的数字化分身，率先采用创新的仿生大脑架构，
            <br />
            充分发挥本地大模型在无算力环境下完成绝大多数日常任务，让云端大模型在必要时再执行。
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Link to="/quick-start">
              <Button type="primary" size="large" icon={<RocketOutlined />} className="hero-btn primary">
                立即开始
              </Button>
            </Link>
            <Link to="/docs">
              <Button size="large" icon={<Icon icon="solar:code-bold" width={16} />} className="hero-btn secondary">
                技术文档
              </Button>
            </Link>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer">
              <Button size="large" icon={<GithubOutlined />} className="hero-btn github">
                <StarOutlined /> GitHub
              </Button>
            </a>
          </motion.div>

          <motion.div
            className="hero-stats"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                className="stat-item"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.7 + index * 0.1 }}
              >
                <div className="stat-value gradient-text">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
                <div className="stat-desc">{stat.desc}</div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          className="scroll-indicator"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 10, 0] }}
          transition={{ delay: 1, duration: 2, repeat: Infinity }}
        >
          <div className="scroll-line" />
        </motion.div>
      </section>

      {immersiveFeatures.map((feature, featureIndex) => (
        <section key={feature.id} className="immersive-feature-section" id={`feature-${feature.id}`}>
          <div className="immersive-bg" style={{ background: feature.gradient, opacity: 0.03 }} />
          <div className="container immersive-container">
            <motion.div
              className="immersive-content"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8 }}
            >
              <motion.div
                className="immersive-header"
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <motion.div
                  className="immersive-icon"
                  style={{ background: feature.gradient }}
                  initial={{ scale: 0, rotate: -180 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.3, type: 'spring' }}
                >
                  {feature.icon}
                </motion.div>
                <motion.p
                  className="immersive-subtitle"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 }}
                >
                  {feature.subtitle}
                </motion.p>
                <motion.h2
                  className="immersive-title"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5, duration: 0.6 }}
                >
                  <span style={{ background: feature.gradient, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                    {feature.title}
                  </span>
                </motion.h2>
                <motion.p
                  className="immersive-highlight"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.6 }}
                >
                  {feature.highlight}
                </motion.p>
              </motion.div>

              {feature.channels ? (
                <motion.div
                  className="immersive-channels"
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.7, duration: 0.6 }}
                >
                  <div className="channels-flow">
                    {feature.channels.map((channel, index) => (
                      <motion.div
                        key={channel.name}
                        className="channel-bubble"
                        initial={{ opacity: 0, scale: 0 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.8 + index * 0.1, type: 'spring' }}
                        whileHover={{ scale: 1.1, y: -5 }}
                      >
                        <span className="channel-bubble-icon">{channel.icon}</span>
                        <span className="channel-bubble-name">{channel.name}</span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  className="immersive-points"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.7 }}
                >
                  {feature.points.map((point, index) => (
                    <motion.div
                      key={point.label}
                      className="immersive-point"
                      initial={{ opacity: 0, x: -30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.8 + index * 0.15, duration: 0.5 }}
                    >
                      <div className="point-icon" style={{ color: feature.color }}>
                        {point.icon}
                      </div>
                      <div className="point-content">
                        <h4 className="point-label">{point.label}</h4>
                        <p className="point-desc">{point.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              )}

              <motion.div
                className="immersive-stats"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 1.2, duration: 0.6 }}
              >
                {feature.stats.map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    className="immersive-stat"
                    initial={{ scale: 0.8 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 1.3 + index * 0.1, type: 'spring' }}
                  >
                    <span className="stat-value-large" style={{ color: feature.color }}>{stat.value}</span>
                    <span className="stat-label-small">{stat.label}</span>
                  </motion.div>
                ))}
              </motion.div>

              {featureIndex < immersiveFeatures.length - 1 && (
                <motion.div
                  className="feature-divider"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 1.5 }}
                >
                  <div className="divider-line" style={{ background: `linear-gradient(90deg, transparent, ${feature.color}, transparent)` }} />
                </motion.div>
              )}
            </motion.div>
          </div>
        </section>
      ))}

      <section className="cta-section">
        <div className="container">
          <motion.div
            className="cta-content"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2>
              准备好开始你的 <span className="gradient-text">数字孪生</span> 之旅了吗？
            </h2>
            <p>
              只需几分钟，即可部署属于你的 AI 助手
            </p>
            <div className="cta-actions">
              <Link to="/quick-start">
                <Button type="primary" size="large" icon={<DownloadOutlined />}>
                  快速安装
                </Button>
              </Link>
              <Link to="/docs">
                <Button size="large" icon={<Icon icon="solar:code-bold" width={16} />}>
                  阅读文档
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
