import { motion } from 'framer-motion';
import { Icon } from '@iconify/react';
import { Button } from 'antd';
import './JoinUs.css';

const contributionAreas = [
  {
    title: '核心架构',
    icon: <Icon icon="solar:programming-bold" width={32} />,
    description: '参与仿生大脑、记忆系统、技能调度等核心模块的设计与开发',
    skills: ['Go', '系统设计', 'AI/LLM'],
  },
  {
    title: '前端开发',
    icon: <Icon icon="solar:monitor-bold" width={32} />,
    description: '打造现代化的 Dashboard 和 TUI 界面，提升用户体验',
    skills: ['React', 'TypeScript', 'UI/UX'],
  },
  {
    title: '技能生态',
    icon: <Icon icon="solar:widget-bold" width={32} />,
    description: '开发各类技能插件，丰富 MindX 的能力边界',
    skills: ['Shell', 'Python', 'API 集成'],
  },
  {
    title: '文档与教程',
    icon: <Icon icon="solar:document-text-bold" width={32} />,
    description: '编写技术文档、使用教程和最佳实践指南',
    skills: ['技术写作', 'Markdown', '视频制作'],
  },
  {
    title: '测试与质量',
    icon: <Icon icon="solar:check-circle-bold" width={32} />,
    description: '编写测试用例，保证代码质量和系统稳定性',
    skills: ['单元测试', '集成测试', 'CI/CD'],
  },
  {
    title: '社区运营',
    icon: <Icon icon="solar:users-group-rounded-bold" width={32} />,
    description: '帮助新用户上手，组织社区活动，解答问题',
    skills: ['沟通能力', '社区管理', '内容运营'],
  },
];

const benefits = [
  {
    icon: <Icon icon="solar:star-bold" width={24} />,
    title: '核心贡献者荣誉',
    description: '成为前 100 名核心贡献者，永久记录在项目贡献者名单中',
  },
  {
    icon: <Icon icon="solar:diploma-bold" width={24} />,
    title: '技术成长',
    description: '深入参与 AI Agent、LLM 应用、系统架构等前沿技术实践',
  },
  {
    icon: <Icon icon="solar:hand-shake-bold" width={24} />,
    title: '开源影响力',
    description: '打造有影响力的开源项目，建立个人技术品牌',
  },
  {
    icon: <Icon icon="solar:chat-round-dots-bold" width={24} />,
    title: '社区交流',
    description: '与志同道合的开发者交流，拓展技术视野和人脉',
  },
];

const steps = [
  {
    step: '01',
    title: 'Fork 项目',
    description: '在 GitHub 上 Fork MindX 项目到你的账户',
  },
  {
    step: '02',
    title: '选择任务',
    description: '查看 Issues 列表，选择你感兴趣的 Good First Issue',
  },
  {
    step: '03',
    title: '提交 PR',
    description: '完成开发后提交 Pull Request，等待代码审查',
  },
  {
    step: '04',
    title: '成为贡献者',
    description: 'PR 合并后，你将正式成为 MindX 贡献者',
  },
];

export default function JoinUs() {
  return (
    <div className="joinus-page">
      <section className="joinus-hero">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="hero-badge">
              <Icon icon="solar:star-bold" width={16} />
              <span>寻找前 100 名核心贡献者</span>
            </div>
            <h1 className="page-title">
              加入 <span className="gradient-text">MindX</span> 开源社区
            </h1>
            <p className="page-subtitle">
              这是一个全新的开源项目，还有很多不完善的地方。<br />
              我们需要你的智慧和热情，一起打造真正属于用户的 AI 助手。
            </p>
            <div className="hero-actions">
              <Button
                type="primary"
                size="large"
                icon={<Icon icon="mdi:github" width={18} />}
                href="https://github.com"
                target="_blank"
              >
                在 GitHub 上参与
              </Button>
              <Button
                size="large"
                icon={<Icon icon="solar:document-text-bold" width={18} />}
                href="/docs"
              >
                阅读文档
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="why-join">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="section-title">为什么加入我们？</h2>
            <p className="section-desc">
              MindX 不仅仅是一个项目，更是一场关于 AI 助手未来的探索
            </p>
          </motion.div>
          <div className="benefits-grid">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                className="benefit-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="benefit-icon">{benefit.icon}</div>
                <h3>{benefit.title}</h3>
                <p>{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="contribution-areas">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="section-title">贡献领域</h2>
            <p className="section-desc">
              无论你的技术背景如何，都能找到适合自己的贡献方式
            </p>
          </motion.div>
          <div className="areas-grid">
            {contributionAreas.map((area, index) => (
              <motion.div
                key={area.title}
                className="area-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="area-icon">{area.icon}</div>
                <h3>{area.title}</h3>
                <p>{area.description}</p>
                <div className="area-skills">
                  {area.skills.map((skill) => (
                    <span key={skill} className="skill-tag">{skill}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="how-to-join">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="section-title">如何开始？</h2>
            <p className="section-desc">
              只需四步，成为 MindX 贡献者
            </p>
          </motion.div>
          <div className="steps-timeline">
            {steps.map((step, index) => (
              <motion.div
                key={step.step}
                className="step-item"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
              >
                <div className="step-number">{step.step}</div>
                <div className="step-content">
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="call-to-action">
        <div className="container">
          <motion.div
            className="cta-card"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2>准备好加入了吗？</h2>
            <p>
              MindX 的未来，由我们共同书写。每一个 PR、每一次讨论、每一个建议，<br />
              都将让这个项目变得更好。
            </p>
            <div className="cta-buttons">
              <Button
                type="primary"
                size="large"
                icon={<Icon icon="mdi:github" width={18} />}
                href="https://github.com"
                target="_blank"
              >
                立即参与
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
