import { motion } from 'framer-motion';
import { Card, Timeline, Alert, Button, Collapse, Tabs } from 'antd';
import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';
import './QuickStart.css';

const systemRequirements = [
  {
    icon: <Icon icon="solar:monitor-bold" width={24} />,
    title: '操作系统',
    desc: 'macOS / Linux / Windows',
    note: '全平台支持',
  },
  {
    icon: <Icon icon="solar:server-bold" width={24} />,
    title: '内存',
    desc: '建议 8GB 以上',
    note: '16GB+ 更佳',
  },
  {
    icon: <Icon icon="solar:hard-drive-bold" width={24} />,
    title: '硬盘空间',
    desc: '建议 20GB 以上',
    note: '用于存储模型和数据',
  },
  {
    icon: <Icon icon="solar:wifi-router-bold" width={24} />,
    title: '网络',
    desc: '首次安装需要网络',
    note: '之后可离线使用',
  },
];

const downloadOptions = [
  {
    platform: 'macOS',
    icon: <Icon icon="solar:laptop-bold" width={20} />,
    files: [
      {
        name: 'Universal (Intel + Apple Silicon)',
        file: 'mindx-v1.0.0-darwin-universal.zip',
        url: 'https://github.com/DotNetAge/mindx/releases/download/v1.0.0/mindx-v1.0.0-darwin-universal.zip',
      },
    ],
  },
  {
    platform: 'Linux',
    icon: <Icon icon="solar:server-bold" width={20} />,
    files: [
      {
        name: 'x86_64',
        file: 'mindx-1.0.0-linux-amd64.tar.gz',
        url: 'https://github.com/DotNetAge/mindx/releases/download/v1.0.0/mindx-1.0.0-linux-amd64.tar.gz',
      },
      {
        name: 'ARM64',
        file: 'mindx-1.0.0-linux-arm64.tar.gz',
        url: 'https://github.com/DotNetAge/mindx/releases/download/v1.0.0/mindx-1.0.0-linux-arm64.tar.gz',
      },
    ],
  },
  {
    platform: 'Windows',
    icon: <Icon icon="solar:monitor-bold" width={20} />,
    files: [
      {
        name: 'x86_64',
        file: 'mindx-1.0.0-windows-amd64.zip',
        url: 'https://github.com/DotNetAge/mindx/releases/download/v1.0.0/mindx-1.0.0-windows-amd64.zip',
      },
      {
        name: 'ARM64',
        file: 'mindx-1.0.0-windows-arm64.zip',
        url: 'https://github.com/DotNetAge/mindx/releases/download/v1.0.0/mindx-1.0.0-windows-arm64.zip',
      },
    ],
  },
];

const installSteps = [
  {
    title: '下载发布包',
    icon: <Icon icon="solar:download-bold" width={16} />,
    isDownload: true,
  },
  {
    title: '解压安装包',
    icon: <Icon icon="solar:folder-open-bold" width={16} />,
    commands: `# macOS
unzip mindx-v1.0.0-darwin-universal.zip

# Linux
tar -xzf mindx-1.0.0-linux-amd64.tar.gz

# Windows
# 解压 mindx-1.0.0-windows-amd64.zip`,
  },
  {
    title: '执行安装脚本',
    icon: <Icon icon="solar:rocket-bold" width={16} />,
    commands: `cd mindx-v1.0.0-darwin-universal  # macOS
cd mindx-1.0.0-linux-amd64           # Linux
cd mindx-1.0.0-windows-amd64         # Windows
./install.sh`,
  },
  {
    title: '启动 MindX',
    icon: <Icon icon="solar:play-circle-bold" width={16} />,
    commands: `# 启动服务
mindx start

# 打开 Web 界面（默认地址：http://localhost:911）
mindx dashboard

# 使用 TUI 界面
mindx tui`,
  },
];

const sourceBuildSteps = [
  {
    title: '克隆代码库',
    icon: <Icon icon="solar:code-bold" width={16} />,
    commands: `git clone https://github.com/yourusername/mindx.git
cd mindx`,
  },
  {
    title: '安装开发依赖',
    icon: <Icon icon="solar:settings-bold" width={16} />,
    commands: `# 需要安装以下依赖：
# - Go 1.21+: 用于编译后端
# - Node.js 18+: 用于编译前端 Dashboard
# - npm 或 yarn: 用于管理前端依赖`,
  },
  {
    title: '构建项目',
    icon: <Icon icon="solar:build-bold" width={16} />,
    commands: `$ make build`,
  },
  {
    title: '安装或运行',
    icon: <Icon icon="solar:rocket-bold" width={16} />,
    commands: `# 安装到系统
$ make install

# 或直接运行（无需安装）
$ make run

# 或使用 go run
$ go run ./cmd/main.go dashboard`,
  },
];

const faqItems = [
  {
    question: '安装时提示 Ollama 未安装？',
    answer: '请确保已正确安装 Ollama 并启动服务。可以运行 `ollama list` 验证。',
  },
  {
    question: '如何更新 MindX？',
    answer: '下载最新的发布包，重新运行 `install.sh` 即可。',
  },
  {
    question: '数据存储在哪里？',
    answer: '所有数据都存储在您安装时指定的工作目录中，包括对话记录、记忆、配置等。',
  },
  {
    question: '如何卸载 MindX？',
    answer: '运行安装目录中的 `uninstall.sh` 脚本即可完全卸载。',
  },
];

export default function QuickStart() {
  return (
    <div className="quickstart-page">
      <section className="qs-hero">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="page-title">
              快速 <span className="gradient-text">开始</span>
            </h1>
            <p className="page-subtitle">
              只需几分钟，即可部署属于你的 AI 数字孪生
            </p>
          </motion.div>
        </div>
      </section>

      <section className="requirements-section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="section-title">
              系统 <span className="gradient-text">要求</span>
            </h2>
          </motion.div>

          <div className="requirements-grid">
            {systemRequirements.map((req, index) => (
              <motion.div
                key={req.title}
                className="requirement-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="req-icon">{req.icon}</div>
                <h3>{req.title}</h3>
                <div className="req-desc">{req.desc}</div>
                <div className="req-note">{req.note}</div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Alert
              type="info"
              showIcon
              message="无需 GPU"
              description="MindX 所有功能均可在 CPU 上运行。如需更好的性能，可使用支持 GPU 的 Ollama 版本。"
              className="info-alert"
            />
          </motion.div>
        </div>
      </section>

      <section className="install-section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="section-title">
              安装 <span className="gradient-text">方式</span>
            </h2>
          </motion.div>

          <Tabs
            defaultActiveKey="prebuilt"
            items={[
              {
                key: 'prebuilt',
                label: (
                  <span className="tab-label">
                    <Icon icon="solar:download-bold" width={16} />
                    预编译包（推荐）
                  </span>
                ),
                children: (
                  <div className="install-timeline">
                    <Timeline
                      items={installSteps.map((step, index) => ({
                        dot: <div className="timeline-dot">{step.icon}</div>,
                        children: (
                          <motion.div
                            className="install-step"
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                          >
                            <h3>
                              <span className="step-number">步骤 {index + 1}</span>
                              {step.title}
                            </h3>
                            {step.isDownload ? (
                              <div className="download-section">
                                <div className="download-grid">
                                  {downloadOptions.map((option) => (
                                    <div key={option.platform} className="download-platform">
                                      <div className="platform-header">
                                        {option.icon}
                                        <span>{option.platform}</span>
                                      </div>
                                      <div className="download-files">
                                        {option.files.map((file) => (
                                          <a
                                            key={file.file}
                                            href={file.url}
                                            className="download-link"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                          >
                                            <Icon icon="solar:download-bold" width={14} />
                                            <span className="file-name">{file.name}</span>
                                            <span className="file-ext">.{file.file.split('.').slice(-1)[0]}</span>
                                          </a>
                                        ))}
                                      </div>
                                    </div>
                                  ))}
                                </div>
                                <a
                                  href="https://github.com/DotNetAge/mindx/releases"
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="view-all-releases"
                                >
                                  <Icon icon="solar:link-bold" width={14} />
                                  查看所有版本
                                </a>
                              </div>
                            ) : (
                              <pre className="command-block">
                                <code>{step.commands}</code>
                              </pre>
                            )}
                          </motion.div>
                        ),
                      }))}
                    />
                  </div>
                ),
              },
              {
                key: 'source',
                label: (
                  <span className="tab-label">
                    <Icon icon="solar:code-bold" width={16} />
                    从源码编译
                  </span>
                ),
                children: (
                  <div className="install-timeline">
                    <Timeline
                      items={sourceBuildSteps.map((step, index) => ({
                        dot: <div className="timeline-dot">{step.icon}</div>,
                        children: (
                          <motion.div
                            className="install-step"
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                          >
                            <h3>
                              <span className="step-number">步骤 {index + 1}</span>
                              {step.title}
                            </h3>
                            <pre className="command-block">
                              <code>{step.commands}</code>
                            </pre>
                          </motion.div>
                        ),
                      }))}
                    />
                  </div>
                ),
              },
            ]}
          />
        </div>
      </section>

      <section className="dev-section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="section-title">
              开发环境 <span className="gradient-text">运行</span>
            </h2>
            <p className="section-subtitle">
              如果您想要在开发环境中运行 MindX
            </p>
          </motion.div>

          <motion.div
            className="dev-content"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <pre className="command-block">
              <code>{`# 在项目根目录下
make dev

# 这将启动：
# - 后端服务（热重载）
# - 前端开发服务器（热重载）

# 访问 http://localhost:5173 查看前端界面`}</code>
            </pre>
          </motion.div>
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
            className="faq-content"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Collapse
              accordion
              items={faqItems.map((item, index) => ({
                key: index.toString(),
                label: item.question,
                children: <p>{item.answer}</p>,
              }))}
            />
          </motion.div>
        </div>
      </section>

      <section className="next-steps">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Card className="next-card">
              <div className="next-content">
                <Icon icon="solar:check-circle-bold" width={48} style={{ color: '#00ff88' }} />
                <h3>安装完成！接下来做什么？</h3>
                <div className="next-actions">
                  <Link to="/docs">
                    <Button type="primary" size="large" icon={<Icon icon="solar:code-bold" width={16} />}>
                      阅读文档
                    </Button>
                  </Link>
                  <Link to="/">
                    <Button size="large" icon={<Icon icon="solar:home-bold" width={16} />}>
                      返回首页
                    </Button>
                  </Link>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
