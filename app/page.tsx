import Link from 'next/link';

export default function Home() {
  const features = [
    {
      title: '零依赖',
      description: 'K0s 是一个单一的二进制文件，无需操作系统包管理器或额外的依赖项。一个命令即可启动完整的 Kubernetes 集群。',
      icon: '📦',
    },
    {
      title: '轻量高效',
      description: '内存占用小，启动速度快。专为资源受限的环境设计，如边缘设备、物联网设备和嵌入式系统。',
      icon: '⚡',
    },
    {
      title: '经过认证',
      description: 'K0s 通过了 CNCF 认证的 Kubernetes 一致性测试，确保与标准 Kubernetes API 完全兼容。',
      icon: '✅',
    },
    {
      title: '灵活部署',
      description: '支持单节点和多节点集群，可以作为控制平面、工作节点或单节点部署。适合各种使用场景。',
      icon: '🔧',
    },
    {
      title: '自动更新',
      description: '内置自动更新功能，支持零停机时间的集群升级，让 Kubernetes 版本管理变得简单。',
      icon: '🔄',
    },
    {
      title: '开箱即用',
      description: '预配置了常用组件，包括 Konnectivity、CoreDNS、Metrics Server 等，开箱即用，无需复杂配置。',
      icon: '🚀',
    },
  ];

  const useCases = [
    {
      title: '边缘计算',
      description: '在边缘位置运行 Kubernetes 工作负载，实现低延迟和本地数据处理。',
      emoji: '🌐',
    },
    {
      title: '物联网 (IoT)',
      description: '在物联网设备上部署容器化应用，实现设备管理和应用分发。',
      emoji: '📡',
    },
    {
      title: '嵌入式系统',
      description: '在资源受限的嵌入式设备上运行 Kubernetes，如工业控制系统。',
      emoji: '🏭',
    },
    {
      title: '开发环境',
      description: '快速搭建本地开发和测试环境，与生产环境保持一致。',
      emoji: '💻',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              K0s - 零摩擦 Kubernetes
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto leading-relaxed">
              世界上最简单的 Kubernetes 发行版
              <br />
              一个二进制文件，零依赖，开箱即用
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                href="/docs/quickstart"
                className="bg-white text-blue-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-blue-50 transition shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                快速开始 →
              </Link>
              <Link
                href="/docs"
                className="bg-blue-500 bg-opacity-20 backdrop-blur-sm border-2 border-white text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-opacity-30 transition"
              >
                查看文档
              </Link>
            </div>
            <div className="mt-12 bg-gray-900 bg-opacity-50 backdrop-blur-sm rounded-lg p-6 max-w-2xl mx-auto">
              <p className="text-sm text-gray-300 mb-3">一行命令启动 Kubernetes 集群：</p>
              <code className="text-left block bg-gray-800 px-6 py-4 rounded-md font-mono text-sm overflow-x-auto">
                curl -sSLf https://get.k0s.sh | sudo sh
                <br />
                sudo k0s install controller --single
                <br />
                sudo k0s start
              </code>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">为什么选择 K0s？</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              K0s 专为简单性和可靠性而设计，是边缘计算和资源受限环境的理想选择
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2"
              >
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">应用场景</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              K0s 适用于各种需要轻量级 Kubernetes 的场景
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {useCases.map((useCase, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-xl border-2 border-blue-100 hover:border-blue-300 transition"
              >
                <div className="text-4xl mb-4">{useCase.emoji}</div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{useCase.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{useCase.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-5xl font-bold mb-2">100MB</div>
              <div className="text-blue-200">二进制文件大小</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">&lt;1分钟</div>
              <div className="text-blue-200">集群启动时间</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">0</div>
              <div className="text-blue-200">外部依赖</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">100%</div>
              <div className="text-blue-200">Kubernetes 兼容</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">准备开始了吗？</h2>
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            查看我们的快速入门指南，几分钟内即可运行您的第一个 K0s 集群
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/docs/quickstart"
              className="bg-blue-600 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-blue-700 transition shadow-lg"
            >
              快速开始
            </Link>
            <a
              href="https://github.com/k0sproject/k0s"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gray-800 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-900 transition shadow-lg"
            >
              查看 GitHub
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
