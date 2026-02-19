import { motion } from 'framer-motion';
import { Card, Menu } from 'antd';
import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';
import './Documentation.css';

const docSections = [
  {
    id: 'getting-started',
    title: '快速开始',
    icon: <Icon icon="solar:rocket-bold" width={16} />,
    content: [
      {
        title: '环境要求',
        text: `在开始之前，请确保您的系统满足以下要求：`,
        code: `- Go: 1.21 或更高版本
- Node.js: 18 或更高版本（仅用于构建 Dashboard）
- Ollama: 必选（用于本地模型推理）
- 操作系统: Linux / macOS / Windows`,
      },
      {
        title: '安装步骤',
        text: `按照以下步骤快速安装 MindX：`,
        code: `# 1. 克隆项目
git clone https://github.com/yourusername/mindx.git
cd mindx

# 2. 安装依赖
go mod download

# 3. 构建项目
make build

# 4. 安装到系统
make install

# 5. 启动服务
make run`,
      },
      {
        title: '配置 Ollama',
        text: `MindX 依赖 Ollama 运行本地模型。请按以下步骤配置：`,
        code: `# 拉取推荐模型
ollama pull qwen3:0.6b
ollama pull qwen3:1.7b
ollama pull functiongemma:270m

# 验证安装
ollama list`,
      },
    ],
  },
  {
    id: 'configuration',
    title: '配置指南',
    icon: <Icon icon="solar:settings-bold" width={16} />,
    content: [
      {
        title: '配置文件位置',
        text: `MindX 的主配置文件位于 \`config/server.yml\`，包含服务器、模型和内存等核心配置：`,
        code: `server:
  version: "0.0.1"
  host: localhost
  port: 911
  ws_port: 1314`,
      },
      {
        title: '服务器基础配置',
        text: `服务器运行参数：`,
        code: `server:
  version: "0.0.1"     # 服务版本号
  host: localhost       # 服务主机地址
  port: 911            # HTTP 服务端口
  ws_port: 1314        # WebSocket 服务端口`,
      },
      {
        title: '向量存储配置',
        text: `向量数据库用于记忆索引：`,
        code: `vector_store:
  type: "badger"       # 向量存储类型，使用 Badger 内嵌数据库`,
      },
      {
        title: 'Token 预算配置',
        text: `控制对话上下文的 Token 使用：`,
        code: `token_budget:
  reserved_output_tokens: 8192   # 预留给输出的 Token 数
  min_history_rounds: 5          # 最小历史对话轮数
  avg_tokens_per_round: 200      # 单轮对话平均 Token 数（用于估算）`,
      },
      {
        title: '潜意识层模型配置',
        text: `潜意识层处理简单任务和日常对话：`,
        code: `subconscious:
  default: "qwen3:0.6b"    # 默认模型
  left: "qwen3:0.6b"       # 左脑模型（意图识别）
  right: "qwen3:0.6b"      # 右脑模型（工具调用）`,
      },
      {
        title: '意识层模型配置',
        text: `意识层处理复杂推理和专业任务：`,
        code: `consciousness:
  default: "qwen3:1.7b"    # 默认模型
  left: "qwen3:0.6b"       # 左脑模型
  right: "qwen3:1.7b"      # 右脑模型（复杂推理）`,
      },
      {
        title: '记忆与索引模型',
        text: `记忆系统和向量索引使用的模型：`,
        code: `memory_model: "qwen3:0.6b"                    # 记忆处理模型
index_model: "qwen3:0.6b"                     # 向量索引模型
embedding_model: "qllama/bge-small-zh-v1.5:latest"  # 文本嵌入模型
default_model: "qwen3:0.6b"                   # 全局默认模型`,
      },
      {
        title: '完整配置示例',
        text: `server.yml 完整配置：`,
        code: `server:
  version: "0.0.1"
  host: localhost
  port: 911
  ws_port: 1314
  vector_store:
    type: "badger"
  token_budget:
    reserved_output_tokens: 8192
    min_history_rounds: 5
    avg_tokens_per_round: 200
  subconscious: 
    default: "qwen3:0.6b"
    left: "qwen3:0.6b"
    right: "qwen3:0.6b"
  consciousness: 
    default: "qwen3:1.7b"
    left: "qwen3:0.6b"
    right: "qwen3:1.7b"
  memory_model: "qwen3:0.6b"
  index_model: "qwen3:0.6b"
  embedding_model: "qllama/bge-small-zh-v1.5:latest"
  default_model: "qwen3:0.6b"`,
      },
    ],
  },
  {
    id: 'skills',
    title: '技能开发',
    icon: <Icon icon="solar:code-square-bold" width={16} />,
    content: [
      {
        title: '目录结构',
        text: `一个标准的 Skill 目录结构如下：`,
        code: `my-skill/
├── SKILL.md           # 技能定义文件（必需）
├── my-skill_cli.sh    # 命令行入口脚本
├── lib/               # 依赖库（可选）
└── references/        # 参考文档（可选）
    └── API_REFERENCE.md`,
      },
      {
        title: 'SKILL.md 文件结构',
        text: `SKILL.md 是技能的核心定义文件，由 YAML Frontmatter 和 Markdown 文档两部分组成：`,
        code: `---
# YAML Frontmatter（技能元数据）
name: my-skill
description: 技能的简短描述
version: 1.0.0
category: general
tags:
  - tag1
  - tag2
os:
  - darwin
  - linux
enabled: true
timeout: 30
command: ./my-skill_cli.sh
parameters:
  param1:
    type: string
    description: 参数描述
    required: true
---

# Markdown 文档（技能详细说明）

这里是技能的详细文档...`,
      },
      {
        title: '基础字段',
        text: `YAML Frontmatter 基础字段说明：`,
        code: `name        # 技能唯一标识符，使用小写字母和连字符
description # 技能的简短描述，用于搜索匹配和展示
version     # 版本号，遵循语义化版本规范
category    # 技能分类，用于分组展示
tags        # 标签列表，用于搜索和分类
enabled     # 是否启用该技能
os          # 支持的操作系统列表（可选）`,
      },
      {
        title: '执行配置',
        text: `执行相关配置字段：`,
        code: `command  # 执行命令，相对于技能目录的路径
timeout  # 执行超时时间（秒），默认 30 秒`,
      },
      {
        title: '参数定义',
        text: `parameters 定义技能接受的参数：`,
        code: `parameters:
  city:
    type: string
    description: 城市名称，如"北京"、"New York"
    required: true
  days:
    type: number
    description: 查询天数，默认1天
    required: false

# 参数类型支持：string、number、boolean、array、object`,
      },
      {
        title: '依赖声明',
        text: `requires 声明技能运行所需的外部依赖：`,
        code: `requires:
  bins:
    - curl
    - jq
  env:
    - API_KEY
    - API_HOST

# bins: 需要的二进制文件（命令行工具）
# env: 需要的环境变量`,
      },
      {
        title: '安装方法',
        text: `install 定义依赖的安装方法：`,
        code: `install:
  - id: install-curl
    kind: brew
    package: curl
    label: 安装 curl
  - id: install-jq
    kind: brew
    formula: jq
    label: 安装 jq
    os:
      - darwin

# kind 支持：brew、apt、yum、dnf、npm、pip、snap、choco`,
      },
      {
        title: '完整示例',
        text: `天气查询技能完整示例：`,
        code: `---
name: weather
description: 天气查询技能，支持全球城市天气信息查询
version: 1.0.0
category: general
tags:
  - weather
  - forecast
os:
  - darwin
  - linux
enabled: true
timeout: 30
command: ./weather_cli.sh
parameters:
  city:
    type: string
    description: 城市名称，如"北京"、"New York"
    required: true
  days:
    type: number
    description: 查询天数，默认1天
    required: false
---

# 天气技能

查询全球城市的天气信息，支持未来多天预报。`,
      },
      {
        title: '命令行脚本 - 输入',
        text: `参数通过标准输入 (stdin) 以 JSON 格式传入：`,
        code: `#!/bin/bash

# 读取 JSON 参数
read -r json_input

# 解析参数（使用 jq）
city=$(echo "$json_input" | jq -r '.city // empty')
days=$(echo "$json_input" | jq -r '.days // 1')`,
      },
      {
        title: '命令行脚本 - 输出',
        text: `输出结果到标准输出 (stdout)，推荐使用 JSON 格式：`,
        code: `# 输出 JSON 结果
echo "{\\"city\\": \\"$city\\", \\"temperature\\": 25}"

# 错误信息输出到标准错误 (stderr)
if [ -z "$city" ]; then
    echo "错误：缺少必需参数 city" >&2
    exit 1
fi`,
      },
      {
        title: '搜索优化 - description',
        text: `description 是搜索匹配的核心字段，应该清晰描述功能：`,
        code: `# 好的示例
description: 查询全球城市天气信息，支持当前天气和未来预报

# 不好的示例
description: 天气技能`,
      },
      {
        title: '搜索优化 - tags 和 category',
        text: `标签和分类用于辅助搜索：`,
        code: `# 标签建议 2-5 个
tags:
  - system      # 通用标签
  - weather     # 功能标签
  - macos       # 平台标签

# 预定义分类
category: general  # general, system, communication, productivity, media, automation`,
      },
      {
        title: 'MCP 技能',
        text: `系统支持通过 MCP (Model Context Protocol) 协议连接外部工具和服务：`,
        code: `---
name: mcp-filesystem
description: 通过 MCP 协议访问文件系统
version: 1.0.0
category: system
tags:
  - mcp
  - filesystem
enabled: true
parameters:
  path:
    type: string
    description: 文件或目录路径
    required: true
metadata:
  mcp:
    server: "filesystem"
    tool: "filesystem_operation"
---

# MCP 文件系统技能

通过 MCP 协议提供文件系统操作能力。`,
      },
      {
        title: '本地测试',
        text: `发布前进行本地测试：`,
        code: `# 进入技能目录
cd skills/my-skill

# 测试脚本
echo '{"city": "北京"}' | ./my-skill_cli.sh

# 检查输出格式
echo '{"city": "北京"}' | ./my-skill_cli.sh | jq .`,
      },
      {
        title: '发布清单',
        text: `发布技能前请确认：`,
        code: `[ ] SKILL.md 包含所有必需字段
[ ] description 清晰描述技能功能
[ ] tags 和 category 正确分类
[ ] 参数定义完整且描述清晰
[ ] 命令行脚本可执行
[ ] 错误处理完善
[ ] 本地测试通过
[ ] 跨平台兼容性已考虑`,
      },
    ],
  },
  {
    id: 'cli',
    title: '命令参考',
    icon: <Icon icon="solar:terminal-bold" width={16} />,
    content: [
      {
        title: '命令概览',
        text: `MindX 提供完整的命令行工具：`,
        code: `mindx              # 显示帮助信息
mindx version      # 显示版本信息
mindx dashboard    # 打开 Web 控制台
mindx tui          # 启动终端聊天界面
mindx kernel       # 服务控制命令
mindx model        # 模型管理和测试
mindx skill        # 技能管理
mindx train        # 模型训练`,
      },
      {
        title: '服务管理',
        text: `管理 MindX 服务的启动、停止和状态：`,
        code: `# 前台运行（开发调试）
mindx kernel run

# 后台服务管理
mindx kernel start    # 启动服务
mindx kernel stop     # 停止服务
mindx kernel restart  # 重启服务
mindx kernel status   # 查看状态`,
      },
      {
        title: '终端聊天',
        text: `启动终端聊天界面，通过 WebSocket 连接到主服务：`,
        code: `# 使用默认端口连接
mindx tui

# 指定端口
mindx tui --port 8080

# 指定会话 ID
mindx tui --session abc123`,
      },
      {
        title: '模型测试',
        text: `测试模型是否支持函数工具：`,
        code: `# 测试配置中的所有模型
mindx model test

# 测试特定模型
mindx model test qwen3:1.7b`,
      },
      {
        title: '技能管理',
        text: `管理已安装的技能：`,
        code: `# 列出所有技能
mindx skill list

# 验证技能
mindx skill validate github

# 启用/禁用技能
mindx skill enable github
mindx skill disable github

# 重新加载技能
mindx skill reload`,
      },
      {
        title: '模型训练',
        text: `基于记忆系统中的数据创建个性化模型：`,
        code: `# 消息注入模式（默认，快速）
mindx train --run-once

# LoRA 微调模式
mindx train --run-once --mode lora

# 自定义基础模型
mindx train --run-once --model qwen3:1.7b

# 指定最小语料量
mindx train --run-once --min-corpus 100`,
      },
    ],
  },
];

const menuItems = docSections.map((section) => ({
  key: section.id,
  icon: section.icon,
  label: section.title,
}));

export default function Documentation() {
  return (
    <div className="docs-page">
      <section className="docs-hero">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="page-title">
              <span className="gradient-text">文档</span>
            </h1>
            <p className="page-subtitle">
              全面了解 MindX 的配置、开发和命令参考
            </p>
          </motion.div>
        </div>
      </section>

      <section className="docs-content">
        <div className="container">
          <div className="docs-layout">
            <aside className="docs-sidebar">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
              >
                <Menu
                  mode="inline"
                  defaultSelectedKeys={['getting-started']}
                  items={menuItems}
                  className="docs-menu"
                  onClick={({ key }) => {
                    document.getElementById(key)?.scrollIntoView({ behavior: 'smooth' });
                  }}
                />
              </motion.div>
            </aside>

            <main className="docs-main">
              {docSections.map((section, sectionIndex) => (
                <motion.div
                  key={section.id}
                  id={section.id}
                  className="doc-section"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: sectionIndex * 0.1 }}
                >
                  <div className="section-header">
                    <span className="section-icon">{section.icon}</span>
                    <h2>{section.title}</h2>
                  </div>

                  {section.content.map((item, itemIndex) => (
                    <div key={itemIndex} className="doc-item">
                      {item.title && <h3>{item.title}</h3>}
                      {item.text && <p>{item.text}</p>}
                      {item.code && (
                        <pre className="code-block">
                          <code>{item.code}</code>
                        </pre>
                      )}
                    </div>
                  ))}
                </motion.div>
              ))}
            </main>
          </div>
        </div>
      </section>

      <section className="docs-cta">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Card className="cta-card">
              <div className="cta-content">
                <Icon icon="solar:question-circle-bold" width={48} style={{ color: 'var(--primary-color)' }} />
                <h3>需要更多帮助？</h3>
                <p>加入我们的社区，获取技术支持和交流经验</p>
                <div className="cta-buttons">
                  <a href="https://github.com" target="_blank" rel="noopener noreferrer">
                    GitHub Issues
                  </a>
                  <Link to="/quick-start">快速开始</Link>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
