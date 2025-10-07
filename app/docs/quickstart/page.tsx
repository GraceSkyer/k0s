export default function QuickstartPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-3">快速开始</h1>
          <p className="text-xl text-blue-100">
            5分钟内启动你的第一个 K0s 集群
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <div className="prose prose-lg max-w-none">
            {/* Prerequisites */}
            <section className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">前置要求</h2>
              <div className="bg-blue-50 border-l-4 border-blue-500 p-6 mb-6">
                <p className="text-gray-700">
                  在开始之前，请确保你的系统满足以下要求：
                </p>
              </div>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <span className="text-blue-600 font-bold mr-3">✓</span>
                  <span><strong>操作系统：</strong>Linux (kernel 3.10+)，推荐使用 Ubuntu 20.04+, CentOS 7+, 或 RHEL 7+</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 font-bold mr-3">✓</span>
                  <span><strong>CPU：</strong>至少 1 核心（推荐 2 核心或以上）</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 font-bold mr-3">✓</span>
                  <span><strong>内存：</strong>至少 1GB RAM（推荐 2GB 或以上）</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 font-bold mr-3">✓</span>
                  <span><strong>磁盘空间：</strong>至少 2GB 可用空间</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 font-bold mr-3">✓</span>
                  <span><strong>网络：</strong>需要访问互联网以下载容器镜像</span>
                </li>
              </ul>
            </section>

            {/* Installation */}
            <section className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">安装 K0s</h2>
              <p className="text-gray-700 mb-6">
                K0s 提供了一个便捷的安装脚本，可以自动下载并安装最新版本：
              </p>
              <div className="bg-gray-900 rounded-lg p-6 mb-6">
                <code className="text-green-400 font-mono text-sm block">
                  curl -sSLf https://get.k0s.sh | sudo sh
                </code>
              </div>
              <p className="text-gray-700 mb-4">
                或者手动下载二进制文件：
              </p>
              <div className="bg-gray-900 rounded-lg p-6 mb-6">
                <code className="text-green-400 font-mono text-sm block whitespace-pre">
{`# 下载最新版本
wget https://github.com/k0sproject/k0s/releases/download/v1.28.4+k0s.0/k0s-v1.28.4+k0s.0-amd64

# 重命名并添加执行权限
sudo mv k0s-v1.28.4+k0s.0-amd64 /usr/local/bin/k0s
sudo chmod +x /usr/local/bin/k0s`}
                </code>
              </div>
            </section>

            {/* Start Cluster */}
            <section className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">启动集群</h2>
              <p className="text-gray-700 mb-6">
                使用单节点模式快速启动一个完整的 Kubernetes 集群：
              </p>
              <div className="bg-gray-900 rounded-lg p-6 mb-6">
                <code className="text-green-400 font-mono text-sm block whitespace-pre">
{`# 安装为控制器 + 工作节点（单节点模式）
sudo k0s install controller --single

# 启动 K0s 服务
sudo k0s start

# 检查服务状态
sudo k0s status`}
                </code>
              </div>
              <div className="bg-green-50 border-l-4 border-green-500 p-6">
                <p className="text-gray-700">
                  <strong>提示：</strong> <code className="bg-green-100 px-2 py-1 rounded">--single</code> 标志表示在单个节点上运行控制平面和工作负载。
                  这对于开发和测试环境非常理想。
                </p>
              </div>
            </section>

            {/* Access Cluster */}
            <section className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">访问集群</h2>
              <p className="text-gray-700 mb-6">
                生成 kubeconfig 文件以使用 kubectl 访问集群：
              </p>
              <div className="bg-gray-900 rounded-lg p-6 mb-6">
                <code className="text-green-400 font-mono text-sm block whitespace-pre">
{`# 生成 kubeconfig
sudo k0s kubeconfig admin > ~/.kube/k0s-config

# 设置 KUBECONFIG 环境变量
export KUBECONFIG=~/.kube/k0s-config

# 或者使用 k0s 内置的 kubectl
sudo k0s kubectl get nodes`}
                </code>
              </div>
            </section>

            {/* Verify */}
            <section className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">验证安装</h2>
              <p className="text-gray-700 mb-6">
                检查集群状态和节点信息：
              </p>
              <div className="bg-gray-900 rounded-lg p-6 mb-6">
                <code className="text-green-400 font-mono text-sm block whitespace-pre">
{`# 查看节点状态
sudo k0s kubectl get nodes

# 查看所有 Pod
sudo k0s kubectl get pods -A

# 查看集群信息
sudo k0s kubectl cluster-info`}
                </code>
              </div>
              <p className="text-gray-700 mb-4">
                如果一切正常，你应该看到类似以下的输出：
              </p>
              <div className="bg-gray-100 rounded-lg p-6 mb-6">
                <code className="text-gray-800 font-mono text-sm block whitespace-pre">
{`NAME       STATUS   ROLES           AGE   VERSION
node-001   Ready    control-plane   2m    v1.28.4+k0s`}
                </code>
              </div>
            </section>

            {/* Deploy App */}
            <section className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">部署第一个应用</h2>
              <p className="text-gray-700 mb-6">
                让我们部署一个简单的 Nginx 应用来测试集群：
              </p>
              <div className="bg-gray-900 rounded-lg p-6 mb-6">
                <code className="text-green-400 font-mono text-sm block whitespace-pre">
{`# 创建 Deployment
sudo k0s kubectl create deployment nginx --image=nginx

# 暴露服务
sudo k0s kubectl expose deployment nginx --port=80 --type=NodePort

# 查看服务
sudo k0s kubectl get service nginx`}
                </code>
              </div>
            </section>

            {/* Next Steps */}
            <section>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">下一步</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <a
                  href="/docs/guide"
                  className="block bg-blue-50 border-2 border-blue-200 rounded-lg p-6 hover:border-blue-400 transition"
                >
                  <h3 className="font-bold text-xl text-blue-600 mb-2">📖 使用指南</h3>
                  <p className="text-gray-700">了解更多关于 K0s 的配置和管理</p>
                </a>
                <a
                  href="https://docs.k0sproject.io"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block bg-green-50 border-2 border-green-200 rounded-lg p-6 hover:border-green-400 transition"
                >
                  <h3 className="font-bold text-xl text-green-600 mb-2">🌐 官方文档</h3>
                  <p className="text-gray-700">查看完整的英文官方文档</p>
                </a>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}

