# K0s 中文网

基于 Next.js 15 构建的 K0s 中文社区网站，提供中文文档和科普内容。

## 📋 项目简介

K0s 是一个简单、强大的 Kubernetes 发行版，专为边缘计算、物联网和嵌入式系统设计。本站由中文社区维护，提供：

- 🌐 K0s 中文科普内容
- 📚 详细的中文文档
- 🚀 快速开始指南
- 🔧 使用教程和最佳实践
- 🔗 友情链接和社区资源

## 🚀 快速开始

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

访问 [http://localhost:3000](http://localhost:3000) 查看网站。

### 构建生产版本

```bash
npm run build
npm start
```

## 📁 项目结构

```
k0s/
├── app/
│   ├── components/       # React 组件
│   │   ├── Navbar.tsx   # 导航栏
│   │   └── Footer.tsx   # 底部（含友情链接）
│   ├── docs/            # 文档页面
│   │   ├── page.tsx     # 文档中心
│   │   ├── quickstart/  # 快速开始
│   │   └── guide/       # 使用指南
│   ├── layout.tsx       # 根布局
│   ├── page.tsx         # 首页
│   └── globals.css      # 全局样式
├── public/              # 静态资源
└── package.json         # 项目配置
```

## 🛠️ 技术栈

- **框架**: [Next.js 15.5.4](https://nextjs.org/) (App Router)
- **语言**: TypeScript
- **样式**: Tailwind CSS 4
- **运行时**: React 19.1.0
- **构建**: Turbopack

## 📖 页面说明

### 首页 (/)
- K0s 产品介绍
- 核心特性展示
- 应用场景说明
- 统计数据展示

### 文档中心 (/docs)
- 入门指南
- 核心概念
- 部署模式
- 操作管理

### 快速开始 (/docs/quickstart)
- 前置要求
- 安装步骤
- 集群启动
- 应用部署

### 使用指南 (/docs/guide)
- 系统要求
- 架构说明
- 部署配置
- 管理运维

## 🤝 贡献

欢迎贡献代码、报告问题或提供建议！

## 📝 许可证

本项目遵循 MIT 许可证。

## 🔗 相关链接

- [K0s 官方网站](https://k0sproject.io)
- [K0s GitHub](https://github.com/k0sproject/k0s)
- [K0s 官方文档](https://docs.k0sproject.io)
- [Kubernetes 官网](https://kubernetes.io)

---

由 K0s 中文社区维护 | © 2025
