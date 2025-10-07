import Link from 'next/link';

export default function DocsPage() {
  const docSections = [
    {
      title: '入门指南',
      description: '快速了解 K0s 并开始使用',
      links: [
        { name: '快速开始', href: '/docs/quickstart', description: '5分钟内启动你的第一个 K0s 集群' },
        { name: '安装指南', href: '/docs/guide', description: '详细的安装和配置说明' },
        { name: '系统要求', href: '/docs/guide#requirements', description: '运行 K0s 所需的最低系统要求' },
      ],
      icon: '🚀',
    },
    {
      title: '核心概念',
      description: '理解 K0s 的架构和工作原理',
      links: [
        { name: 'K0s 架构', href: '/docs/guide#architecture', description: 'K0s 的设计理念和架构组件' },
        { name: '网络架构', href: '/docs/guide#networking', description: 'K0s 的网络配置和 CNI 插件' },
        { name: '存储选项', href: '/docs/guide#storage', description: '持久化存储和卷管理' },
      ],
      icon: '🏗️',
    },
    {
      title: '部署模式',
      description: '不同场景下的部署方式',
      links: [
        { name: '单节点模式', href: '/docs/guide#single-node', description: '开发和测试环境的最简单部署' },
        { name: '高可用集群', href: '/docs/guide#ha-cluster', description: '生产环境的高可用配置' },
        { name: '边缘部署', href: '/docs/guide#edge', description: '边缘计算场景的特殊配置' },
      ],
      icon: '📦',
    },
    {
      title: '操作管理',
      description: '日常运维和管理任务',
      links: [
        { name: '集群管理', href: '/docs/guide#management', description: '添加/删除节点，集群配置' },
        { name: '升级指南', href: '/docs/guide#upgrade', description: '安全地升级 K0s 版本' },
        { name: '备份恢复', href: '/docs/guide#backup', description: '备份和恢复集群数据' },
      ],
      icon: '⚙️',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-bold mb-4">K0s 文档中心</h1>
          <p className="text-xl text-blue-100 max-w-3xl">
            欢迎来到 K0s 中文文档！这里包含了从入门到精通 K0s 所需的所有信息。
          </p>
        </div>
      </div>

      {/* Search Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="relative">
            <input
              type="text"
              placeholder="搜索文档..."
              className="w-full px-6 py-4 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none text-lg"
            />
            <div className="absolute right-4 top-4 text-gray-400">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Doc Sections */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {docSections.map((section, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition"
            >
              <div className="flex items-center mb-6">
                <div className="text-5xl mr-4">{section.icon}</div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">{section.title}</h2>
                  <p className="text-gray-600">{section.description}</p>
                </div>
              </div>
              <div className="space-y-4">
                {section.links.map((link, linkIndex) => (
                  <Link
                    key={linkIndex}
                    href={link.href}
                    className="block p-4 rounded-lg hover:bg-blue-50 transition group"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 mb-1">
                          {link.name}
                        </h3>
                        <p className="text-sm text-gray-600">{link.description}</p>
                      </div>
                      <svg
                        className="w-5 h-5 text-gray-400 group-hover:text-blue-600 transition"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl shadow-lg p-8 text-white">
          <h2 className="text-3xl font-bold mb-6">快速链接</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <a
              href="https://docs.k0sproject.io"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white bg-opacity-20 backdrop-blur-sm rounded-lg p-6 hover:bg-opacity-30 transition"
            >
              <h3 className="font-bold text-xl mb-2">官方文档</h3>
              <p className="text-blue-100">查看英文原版文档</p>
            </a>
            <a
              href="https://github.com/k0sproject/k0s"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white bg-opacity-20 backdrop-blur-sm rounded-lg p-6 hover:bg-opacity-30 transition"
            >
              <h3 className="font-bold text-xl mb-2">GitHub 仓库</h3>
              <p className="text-blue-100">查看源代码和贡献</p>
            </a>
            <a
              href="https://github.com/k0sproject/k0s/discussions"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white bg-opacity-20 backdrop-blur-sm rounded-lg p-6 hover:bg-opacity-30 transition"
            >
              <h3 className="font-bold text-xl mb-2">社区讨论</h3>
              <p className="text-blue-100">加入社区，获取帮助</p>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

