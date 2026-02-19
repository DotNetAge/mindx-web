import { motion } from 'framer-motion';
import { Card, Tabs } from 'antd';
import { Icon } from '@iconify/react';
import './Features.css';

const coreFeatures = [
  {
    icon: <Icon icon="solar:brain-bold" width={40} />,
    title: '仿生大脑架构，决策更智能',
    description: '复刻人类大脑算力分配逻辑，将任务拆解为简单/复杂维度，分别由"潜意识""主意识"分层处理，让资源利用更高效。',
    highlights: ['分层思考', '动态切换', '精准意图识别', '算力利用率提升80%+'],
    gradient: 'linear-gradient(135deg, #00d4ff 0%, #00ff88 100%)',
  },
  {
    icon: <Icon icon="solar:shield-check-bold" width={40} />,
    title: '自主可控，更懂中国用户',
    description: '100%国人自主研发，深度贴合中国用户使用习惯与需求。全开源无套路，核心技术自主可控，数据安全有保障。',
    highlights: ['国人自主研发', '全开源', '核心技术自主可控', '数据安全有保障'],
    gradient: 'linear-gradient(135deg, #ff6b6b 0%, #ffa500 100%)',
  },
  {
    icon: <Icon icon="solar:bolt-bold" width={40} />,
    title: '多元成本控制，智能又省钱',
    description: '拒绝算力堆砌，聚焦实用价值，兼顾能力与成本最优解。轻量场景零成本，专业场景选对的。',
    highlights: ['轻量场景零成本', '专业场景选对的', '支持绑定专属最优模型', '最低成本匹配最强能力'],
    gradient: 'linear-gradient(135deg, #a855f7 0%, #ec4899 100%)',
  },
  {
    icon: <Icon icon="solar:magic-stick-3-bold" width={40} />,
    title: '自我演化能力，持续进化不设限',
    description: '无需复杂操作，让AI持续适配你的专属风格。500M轻量级底模，普通CPU即可训练。',
    highlights: ['专属模型定制', '低门槛训练', '无感自动训练', '长期持续进化'],
    gradient: 'linear-gradient(135deg, #00d4ff 0%, #7c3aed 100%)',
  },
  {
    icon: <Icon icon="solar:database-bold" width={40} />,
    title: '长时记忆系统，越用越懂你',
    description: '仿人类记忆原理打造可强化、可遗忘的记忆体系，弥补大模型"健忘"短板。',
    highlights: ['记忆自动沉淀', '智能记忆整理', '本地永久记忆', '专属数字分身'],
    gradient: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
  },
  {
    icon: <Icon icon="solar:cpu-bolt-bold" width={40} />,
    title: '轻量级架构，部署易如反掌',
    description: '企业级设计，兼顾高性能与易用性，全平台适配。Go语言原生开发，架构稳定、性能优异。',
    highlights: ['Go语言原生开发', '亿级数据处理', '极简部署', '全平台支持'],
    gradient: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
  },
  {
    icon: <Icon icon="solar:chat-round-dots-bold" width={40} />,
    title: '全场景社交兼容，连接无边界',
    description: '打通全球主流社交渠道，构建强大的Agent社交基础。覆盖钉钉、微信、QQ、飞书、WhatsApp等平台。',
    highlights: ['覆盖全球80%人群', '多渠道消息统一处理', '社交协作更高效', '全通信渠道支持'],
    gradient: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
  },
  {
    icon: <Icon icon="solar:code-square-bold" width={40} />,
    title: '灵活技能生态，拓展无门槛',
    description: '完全兼容OpenClaw生态，技能开发、使用更便捷。支持任意编程语言的CLI开发方式。',
    highlights: ['无缝兼容', '多语言开发', '即插即用', '智能推荐'],
    gradient: 'linear-gradient(135deg, #ec4899 0%, #f43f5e 100%)',
  },
];

const memoryFeatures = [
  {
    title: '永久记忆',
    description: 'AI 的核心能力，永不消逝',
    icon: <Icon icon="solar:database-bold" width={24} />,
    color: '#00d4ff',
  },
  {
    title: '长时记忆',
    description: '重要信息自动加权存储',
    icon: <Icon icon="solar:server-bold" width={24} />,
    color: '#00ff88',
  },
  {
    title: '短时记忆',
    description: '临时信息，可配置衰减周期',
    icon: <Icon icon="solar:clock-circle-bold" width={24} />,
    color: '#a855f7',
  },
];

const skills = [
  { name: '天气查询', icon: <Icon icon="solar:cloud-sun-bold" width={24} />, desc: '实时天气信息查询' },
  { name: '日历管理', icon: <Icon icon="solar:calendar-bold" width={24} />, desc: '日程安排与提醒' },
  { name: '终端执行', icon: <Icon icon="solar:terminal-bold" width={24} />, desc: '执行系统命令' },
  { name: '文件搜索', icon: <Icon icon="solar:file-search-bold" width={24} />, desc: '智能文件检索' },
  { name: '邮件发送', icon: <Icon icon="solar:letter-bold" width={24} />, desc: '邮件撰写与发送' },
  { name: '截图功能', icon: <Icon icon="solar:camera-bold" width={24} />, desc: '屏幕截图与处理' },
  { name: '网页打开', icon: <Icon icon="solar:global-bold" width={24} />, desc: '打开网页链接' },
  { name: '音量控制', icon: <Icon icon="solar:volume-loud-bold" width={24} />, desc: '系统音量调节' },
  { name: '通知提醒', icon: <Icon icon="solar:bell-bold" width={24} />, desc: '系统通知发送' },
  { name: '文件夹搜索', icon: <Icon icon="solar:folder-search-bold" width={24} />, desc: '快速定位文件夹' },
  { name: 'GitHub 集成', icon: <Icon icon="mdi:github" width={24} />, desc: 'GitHub 操作支持' },
  { name: '代码执行', icon: <Icon icon="solar:code-bold" width={24} />, desc: '代码片段运行' },
];

const channels = [
  { name: '飞书', icon: <Icon icon="simple-icons:feishu" width={32} />, desc: '企业协作平台', features: ['消息收发', '富文本支持', '卡片消息'] },
  { name: '微信', icon: <Icon icon="ic:baseline-wechat" width={32} />, desc: '国民级通讯工具', features: ['个人号接入', '公众号支持', '小程序集成'] },
  { name: '钉钉', icon: <Icon icon="ic:baseline-dingtalk" width={32} />, desc: '企业办公平台', features: ['机器人接入', '群消息推送', '审批流程'] },
  { name: 'QQ', icon: <Icon icon="ic:baseline-qq" width={32} />, desc: '即时通讯软件', features: ['QQ 机器人', '群管理', '消息转发'] },
  { name: 'WhatsApp', icon: <Icon icon="simple-icons:whatsapp" width={32} />, desc: '全球通讯应用', features: ['消息收发', '群组支持', '文件分享'] },
  { name: 'Facebook', icon: <Icon icon="simple-icons:facebook" width={32} />, desc: '社交网络平台', features: ['Messenger 集成', '群组管理', '消息推送'] },
  { name: 'iMessage', icon: <Icon icon="solar:chat-round-dots-bold" width={32} />, desc: 'Apple 原生通讯', features: ['iMessage 支持', '富媒体', '群组对话'] },
  { name: 'Telegram', icon: <Icon icon="mdi:telegram" width={32} />, desc: '国际化通讯', features: ['Bot API', 'Inline 查询', 'Webhook 支持'] },
  { name: 'WebSocket', icon: <Icon icon="solar:wifi-square-bold" width={32} />, desc: '实时通信', features: ['双向通信', '低延迟', '实时推送'] },
  { name: 'Webhook', icon: <Icon icon="solar:link-square-bold" width={32} />, desc: 'Webhook 支持', features: ['事件推送', '自定义回调', '第三方集成'] },
  { name: 'Web Dashboard', icon: <Icon icon="solar:monitor-bold" width={32} />, desc: 'Web 管理界面', features: ['实时对话', '会话管理', '系统监控'] },
];

export default function Features() {
  return (
    <div className="features-page">
      <section className="features-hero">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="page-title">
              强大的 <span className="gradient-text">核心特性</span>
            </h1>
            <p className="page-subtitle">
              创新的仿生大脑架构，让 AI 真正成为你的数字孪生
            </p>
          </motion.div>
        </div>
      </section>

      <section className="core-features">
        <div className="container">
          <div className="features-list">
            {coreFeatures.map((feature, index) => (
              <motion.div
                key={feature.title}
                className="feature-detail-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="feature-header">
                  <div className="feature-icon-large" style={{ background: feature.gradient }}>
                    {feature.icon}
                  </div>
                  <div className="feature-info">
                    <h3>{feature.title}</h3>
                    <p>{feature.description}</p>
                  </div>
                </div>
                <div className="feature-highlights">
                  {feature.highlights.map((h) => (
                    <span key={h} className="highlight-tag">
                      {h}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="memory-section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="section-title">
              <span className="gradient-text">三层记忆</span> 系统
            </h2>
            <p className="section-subtitle">
              模拟人类记忆机制，自动归纳整理，告别 AI 健忘症
            </p>
          </motion.div>

          <div className="memory-visualization">
            <div className="memory-flow">
              <motion.div
                className="memory-node input"
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <Icon icon="solar:chat-round-dots-bold" width={32} />
                <span>输入信息</span>
              </motion.div>
              
              <div className="memory-arrow">→</div>
              
              <motion.div
                className="memory-node processor"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                <Icon icon="solar:cpu-bolt-bold" width={32} />
                <span>智能分析</span>
              </motion.div>
              
              <div className="memory-arrow">→</div>
              
              <motion.div
                className="memory-node output"
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
              >
                <Icon icon="solar:database-bold" width={32} />
                <span>分层存储</span>
              </motion.div>
            </div>

            <div className="memory-layers">
              {memoryFeatures.map((mem, index) => (
                <motion.div
                  key={mem.title}
                  className="memory-layer-card"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  style={{ borderColor: mem.color }}
                >
                  <div className="memory-icon" style={{ color: mem.color }}>
                    {mem.icon}
                  </div>
                  <h4>{mem.title}</h4>
                  <p>{mem.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="skills-section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="section-title">
              丰富的 <span className="gradient-text">技能生态</span>
            </h2>
            <p className="section-subtitle">
              30+ 内置技能，支持自定义扩展，兼容 OpenClaw 技能体系
            </p>
          </motion.div>

          <div className="skills-grid">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                className="skill-card"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <div className="skill-icon">{skill.icon}</div>
                <h4>{skill.name}</h4>
                <p>{skill.desc}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="skill-dev-cta"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Card className="cta-card">
              <div className="cta-content">
                <Icon icon="solar:code-square-bold" width={48} style={{ color: 'var(--primary-color)' }} />
                <h3>开发自定义技能</h3>
                <p>支持任何编程语言开发技能，只需实现 CLI 接口即可接入</p>
                <a href="/docs" className="cta-link">查看开发文档 →</a>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>

      <section className="channels-section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="section-title">
              全渠道 <span className="gradient-text">无缝接入</span>
            </h2>
            <p className="section-subtitle">
              支持主流通讯平台，随时随地与你的数字孪生对话
            </p>
          </motion.div>

          <div className="channels-detail-grid">
            {channels.map((channel, index) => (
              <motion.div
                key={channel.name}
                className="channel-detail-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="channel-header">
                  <span className="channel-emoji">{channel.icon}</span>
                  <div>
                    <h4>{channel.name}</h4>
                    <p>{channel.desc}</p>
                  </div>
                </div>
                <div className="channel-features">
                  {channel.features.map((f) => (
                    <span key={f} className="feature-chip">{f}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="tech-stack-section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="section-title">
              技术 <span className="gradient-text">栈</span>
            </h2>
            <p className="section-subtitle">
              采用现代化技术栈，确保高性能与可维护性
            </p>
          </motion.div>

          <Tabs
            defaultActiveKey="backend"
            items={[
              {
                key: 'backend',
                label: '后端',
                children: (
                  <div className="tech-grid">
                    <div className="tech-item">
                      <Icon icon="mdi:language-go" width={32} style={{ color: '#00ADD8', marginBottom: 8 }} />
                      <span className="tech-name">Go 1.25+</span>
                      <span className="tech-desc">高性能后端语言</span>
                    </div>
                    <div className="tech-item">
                      <Icon icon="simple-icons:ollama" width={32} style={{ color: '#fff', marginBottom: 8 }} />
                      <span className="tech-name">Ollama</span>
                      <span className="tech-desc">本地 LLM 运行时</span>
                    </div>
                    <div className="tech-item">
                      <Icon icon="mdi:database" width={32} style={{ color: '#00d4ff', marginBottom: 8 }} />
                      <span className="tech-name">SQLite</span>
                      <span className="tech-desc">主数据存储</span>
                    </div>
                    <div className="tech-item">
                      <Icon icon="solar:server-bold" width={32} style={{ color: '#00ff88', marginBottom: 8 }} />
                      <span className="tech-name">BadgerDB</span>
                      <span className="tech-desc">向量存储</span>
                    </div>
                    <div className="tech-item">
                      <Icon icon="solar:programming-bold" width={32} style={{ color: '#a855f7', marginBottom: 8 }} />
                      <span className="tech-name">WebSocket</span>
                      <span className="tech-desc">实时通信</span>
                    </div>
                    <div className="tech-item">
                      <Icon icon="solar:cpu-bolt-bold" width={32} style={{ color: '#f59e0b', marginBottom: 8 }} />
                      <span className="tech-name">Goroutines</span>
                      <span className="tech-desc">高并发处理</span>
                    </div>
                  </div>
                ),
              },
              {
                key: 'frontend',
                label: '前端',
                children: (
                  <div className="tech-grid">
                    <div className="tech-item">
                      <Icon icon="mdi:react" width={32} style={{ color: '#61DAFB', marginBottom: 8 }} />
                      <span className="tech-name">React 18</span>
                      <span className="tech-desc">UI 框架</span>
                    </div>
                    <div className="tech-item">
                      <Icon icon="mdi:language-typescript" width={32} style={{ color: '#3178C6', marginBottom: 8 }} />
                      <span className="tech-name">TypeScript</span>
                      <span className="tech-desc">类型安全</span>
                    </div>
                    <div className="tech-item">
                      <Icon icon="simple-icons:vite" width={32} style={{ color: '#646CFF', marginBottom: 8 }} />
                      <span className="tech-name">Vite</span>
                      <span className="tech-desc">构建工具</span>
                    </div>
                    <div className="tech-item">
                      <Icon icon="mdi:tailwind-css" width={32} style={{ color: '#06B6D4', marginBottom: 8 }} />
                      <span className="tech-name">Tailwind CSS</span>
                      <span className="tech-desc">样式框架</span>
                    </div>
                    <div className="tech-item">
                      <Icon icon="simple-icons:tdesign" width={32} style={{ color: '#0052D9', marginBottom: 8 }} />
                      <span className="tech-name">TDesign</span>
                      <span className="tech-desc">UI 组件库</span>
                    </div>
                  </div>
                ),
              },
              {
                key: 'ai',
                label: 'AI 模型',
                children: (
                  <div className="tech-grid">
                    <div className="tech-item">
                      <Icon icon="solar:brain-bold" width={32} style={{ color: '#00d4ff', marginBottom: 8 }} />
                      <span className="tech-name">Qwen3:0.6b</span>
                      <span className="tech-desc">左脑轻量模型</span>
                    </div>
                    <div className="tech-item">
                      <Icon icon="solar:brain-bold" width={32} style={{ color: '#00ff88', marginBottom: 8 }} />
                      <span className="tech-name">Qwen3:4b</span>
                      <span className="tech-desc">增强性能模型</span>
                    </div>
                    <div className="tech-item">
                      <Icon icon="solar:code-bold" width={32} style={{ color: '#a855f7', marginBottom: 8 }} />
                      <span className="tech-name">FunctionGemma</span>
                      <span className="tech-desc">函数调用模型</span>
                    </div>
                    <div className="tech-item">
                      <Icon icon="solar:magic-stick-3-bold" width={32} style={{ color: '#ec4899', marginBottom: 8 }} />
                      <span className="tech-name">LoRA</span>
                      <span className="tech-desc">增量训练</span>
                    </div>
                    <div className="tech-item">
                      <Icon icon="solar:text-bold" width={32} style={{ color: '#f59e0b', marginBottom: 8 }} />
                      <span className="tech-name">TF-IDF</span>
                      <span className="tech-desc">文本嵌入</span>
                    </div>
                  </div>
                ),
              },
            ]}
          />
        </div>
      </section>
    </div>
  );
}
