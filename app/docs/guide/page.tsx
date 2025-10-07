export default function GuidePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-3">使用指南</h1>
          <p className="text-xl text-blue-100">
            深入了解 K0s 的配置、管理和最佳实践
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <div className="prose prose-lg max-w-none">
            {/* Table of Contents */}
            <nav className="bg-gray-50 rounded-lg p-6 mb-12">
              <h3 className="text-xl font-bold text-gray-900 mb-4">目录</h3>
              <ul className="space-y-2 text-blue-600">
                <li><a href="#requirements" className="hover:underline">系统要求</a></li>
                <li><a href="#architecture" className="hover:underline">K0s 架构</a></li>
                <li><a href="#single-node" className="hover:underline">单节点部署</a></li>
                <li><a href="#ha-cluster" className="hover:underline">高可用集群</a></li>
                <li><a href="#networking" className="hover:underline">网络配置</a></li>
                <li><a href="#storage" className="hover:underline">存储管理</a></li>
                <li><a href="#management" className="hover:underline">集群管理</a></li>
                <li><a href="#upgrade" className="hover:underline">版本升级</a></li>
                <li><a href="#backup" className="hover:underline">备份与恢复</a></li>
                <li><a href="#edge" className="hover:underline">边缘计算场景</a></li>
              </ul>
            </nav>

            {/* Requirements */}
            <section id="requirements" className="mb-12 scroll-mt-20">
              <h2 className="text-3xl font-bold text-gray-900 mb-6 border-b-2 border-gray-200 pb-3">
                系统要求
              </h2>
              <div className="bg-blue-50 border-l-4 border-blue-500 p-6 mb-6">
                <h3 className="font-bold text-lg mb-2">最低配置</h3>
                <ul className="space-y-2 text-gray-700">
                  <li><strong>CPU：</strong>1 核心（x86-64, ARM64, ARMv7）</li>
                  <li><strong>内存：</strong>1GB RAM</li>
                  <li><strong>磁盘：</strong>2GB 可用空间</li>
                  <li><strong>操作系统：</strong>Linux kernel 3.10+</li>
                </ul>
              </div>
              <div className="bg-green-50 border-l-4 border-green-500 p-6">
                <h3 className="font-bold text-lg mb-2">推荐配置</h3>
                <ul className="space-y-2 text-gray-700">
                  <li><strong>CPU：</strong>2 核心或以上</li>
                  <li><strong>内存：</strong>4GB RAM 或以上</li>
                  <li><strong>磁盘：</strong>20GB SSD</li>
                  <li><strong>网络：</strong>1Gbps 或更高</li>
                </ul>
              </div>
            </section>

            {/* Architecture */}
            <section id="architecture" className="mb-12 scroll-mt-20">
              <h2 className="text-3xl font-bold text-gray-900 mb-6 border-b-2 border-gray-200 pb-3">
                K0s 架构
              </h2>
              <p className="text-gray-700 mb-6">
                K0s 采用模块化设计，将 Kubernetes 的所有组件打包在一个二进制文件中。主要特点包括：
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-lg border border-blue-200">
                  <h3 className="font-bold text-xl mb-3 text-blue-900">控制平面</h3>
                  <ul className="space-y-2 text-gray-700 text-sm">
                    <li>✓ kube-apiserver</li>
                    <li>✓ kube-controller-manager</li>
                    <li>✓ kube-scheduler</li>
                    <li>✓ etcd（嵌入式或外部）</li>
                  </ul>
                </div>
                <div className="bg-gradient-to-br from-green-50 to-teal-50 p-6 rounded-lg border border-green-200">
                  <h3 className="font-bold text-xl mb-3 text-green-900">工作节点</h3>
                  <ul className="space-y-2 text-gray-700 text-sm">
                    <li>✓ kubelet</li>
                    <li>✓ kube-proxy</li>
                    <li>✓ containerd（内置）</li>
                    <li>✓ CNI 插件</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Single Node */}
            <section id="single-node" className="mb-12 scroll-mt-20">
              <h2 className="text-3xl font-bold text-gray-900 mb-6 border-b-2 border-gray-200 pb-3">
                单节点部署
              </h2>
              <p className="text-gray-700 mb-6">
                单节点模式适合开发、测试和小规模生产环境：
              </p>
              <div className="bg-gray-900 rounded-lg p-6 mb-6">
                <code className="text-green-400 font-mono text-sm block whitespace-pre">
{`# 安装单节点集群
sudo k0s install controller --single

# 启动服务
sudo k0s start

# 查看状态
sudo k0s status`}
                </code>
              </div>
            </section>

            {/* HA Cluster */}
            <section id="ha-cluster" className="mb-12 scroll-mt-20">
              <h2 className="text-3xl font-bold text-gray-900 mb-6 border-b-2 border-gray-200 pb-3">
                高可用集群
              </h2>
              <p className="text-gray-700 mb-6">
                生产环境推荐使用至少 3 个控制器节点的高可用配置：
              </p>
              <div className="bg-yellow-50 border-l-4 border-yellow-500 p-6 mb-6">
                <p className="text-gray-700">
                  <strong>注意：</strong>高可用集群需要 3 个或更多的控制器节点（奇数个）。
                </p>
              </div>
              <div className="bg-gray-900 rounded-lg p-6 mb-6">
                <code className="text-green-400 font-mono text-sm block whitespace-pre">
{`# 在第一个控制器节点上
sudo k0s install controller --enable-worker

# 生成 join token
sudo k0s token create --role=controller

# 在其他控制器节点上
sudo k0s install controller --token-file /path/to/token

# 添加工作节点
sudo k0s token create --role=worker
sudo k0s install worker --token-file /path/to/token`}
                </code>
              </div>
            </section>

            {/* Networking */}
            <section id="networking" className="mb-12 scroll-mt-20">
              <h2 className="text-3xl font-bold text-gray-900 mb-6 border-b-2 border-gray-200 pb-3">
                网络配置
              </h2>
              <p className="text-gray-700 mb-6">
                K0s 支持多种 CNI 插件，默认使用 Kube-router：
              </p>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start">
                  <span className="text-blue-600 font-bold mr-3 mt-1">•</span>
                  <span className="text-gray-700"><strong>Kube-router：</strong>默认，轻量级，适合大多数场景</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 font-bold mr-3 mt-1">•</span>
                  <span className="text-gray-700"><strong>Calico：</strong>功能强大，支持网络策略</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 font-bold mr-3 mt-1">•</span>
                  <span className="text-gray-700"><strong>自定义 CNI：</strong>可以集成其他 CNI 插件</span>
                </li>
              </ul>
            </section>

            {/* Storage */}
            <section id="storage" className="mb-12 scroll-mt-20">
              <h2 className="text-3xl font-bold text-gray-900 mb-6 border-b-2 border-gray-200 pb-3">
                存储管理
              </h2>
              <p className="text-gray-700 mb-6">
                K0s 支持多种存储方案：
              </p>
              <div className="grid grid-cols-1 gap-4 mb-6">
                <div className="border border-gray-200 rounded-lg p-6">
                  <h3 className="font-bold text-lg mb-2">OpenEBS</h3>
                  <p className="text-gray-700 text-sm">云原生存储解决方案，支持动态卷供应</p>
                </div>
                <div className="border border-gray-200 rounded-lg p-6">
                  <h3 className="font-bold text-lg mb-2">Local Path Provisioner</h3>
                  <p className="text-gray-700 text-sm">使用本地存储路径，适合单节点和测试环境</p>
                </div>
                <div className="border border-gray-200 rounded-lg p-6">
                  <h3 className="font-bold text-lg mb-2">NFS / Ceph</h3>
                  <p className="text-gray-700 text-sm">网络文件系统，适合共享存储需求</p>
                </div>
              </div>
            </section>

            {/* Management */}
            <section id="management" className="mb-12 scroll-mt-20">
              <h2 className="text-3xl font-bold text-gray-900 mb-6 border-b-2 border-gray-200 pb-3">
                集群管理
              </h2>
              <h3 className="text-xl font-bold mb-4">常用管理命令</h3>
              <div className="bg-gray-900 rounded-lg p-6 mb-6">
                <code className="text-green-400 font-mono text-sm block whitespace-pre">
{`# 查看集群状态
sudo k0s status

# 停止 K0s
sudo k0s stop

# 重启 K0s
sudo k0s restart

# 查看日志
sudo journalctl -u k0scontroller

# 重置集群
sudo k0s reset`}
                </code>
              </div>
            </section>

            {/* Upgrade */}
            <section id="upgrade" className="mb-12 scroll-mt-20">
              <h2 className="text-3xl font-bold text-gray-900 mb-6 border-b-2 border-gray-200 pb-3">
                版本升级
              </h2>
              <p className="text-gray-700 mb-6">
                K0s 支持平滑升级，建议按以下步骤进行：
              </p>
              <div className="bg-gray-900 rounded-lg p-6 mb-6">
                <code className="text-green-400 font-mono text-sm block whitespace-pre">
{`# 1. 备份集群数据
sudo k0s backup --save-path /backup

# 2. 下载新版本
wget https://github.com/k0sproject/k0s/releases/download/vX.Y.Z/k0s

# 3. 停止服务
sudo k0s stop

# 4. 替换二进制文件
sudo mv k0s /usr/local/bin/k0s
sudo chmod +x /usr/local/bin/k0s

# 5. 启动服务
sudo k0s start`}
                </code>
              </div>
            </section>

            {/* Backup */}
            <section id="backup" className="mb-12 scroll-mt-20">
              <h2 className="text-3xl font-bold text-gray-900 mb-6 border-b-2 border-gray-200 pb-3">
                备份与恢复
              </h2>
              <h3 className="text-xl font-bold mb-4">备份集群</h3>
              <div className="bg-gray-900 rounded-lg p-6 mb-6">
                <code className="text-green-400 font-mono text-sm block whitespace-pre">
{`# 创建备份
sudo k0s backup --save-path /backup/k0s-backup.tar.gz`}
                </code>
              </div>
              <h3 className="text-xl font-bold mb-4">恢复集群</h3>
              <div className="bg-gray-900 rounded-lg p-6 mb-6">
                <code className="text-green-400 font-mono text-sm block whitespace-pre">
{`# 从备份恢复
sudo k0s restore /backup/k0s-backup.tar.gz`}
                </code>
              </div>
            </section>

            {/* Edge Computing */}
            <section id="edge" className="mb-12 scroll-mt-20">
              <h2 className="text-3xl font-bold text-gray-900 mb-6 border-b-2 border-gray-200 pb-3">
                边缘计算场景
              </h2>
              <p className="text-gray-700 mb-6">
                K0s 特别适合边缘计算场景，具有以下优势：
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-blue-50 rounded-lg p-6 border-2 border-blue-200">
                  <h3 className="font-bold text-lg mb-3 text-blue-900">资源占用小</h3>
                  <p className="text-gray-700 text-sm">适合运行在资源受限的边缘设备上</p>
                </div>
                <div className="bg-green-50 rounded-lg p-6 border-2 border-green-200">
                  <h3 className="font-bold text-lg mb-3 text-green-900">部署简单</h3>
                  <p className="text-gray-700 text-sm">单一二进制文件，无需复杂依赖</p>
                </div>
                <div className="bg-purple-50 rounded-lg p-6 border-2 border-purple-200">
                  <h3 className="font-bold text-lg mb-3 text-purple-900">离线运行</h3>
                  <p className="text-gray-700 text-sm">支持断网环境下的持续运行</p>
                </div>
                <div className="bg-orange-50 rounded-lg p-6 border-2 border-orange-200">
                  <h3 className="font-bold text-lg mb-3 text-orange-900">ARM 支持</h3>
                  <p className="text-gray-700 text-sm">原生支持 ARM64 和 ARMv7 架构</p>
                </div>
              </div>
            </section>

            {/* More Resources */}
            <section className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl p-8 text-white">
              <h2 className="text-3xl font-bold mb-4">需要更多帮助？</h2>
              <p className="mb-6 text-blue-100">
                查看官方文档或加入社区获取支持
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  href="https://docs.k0sproject.io"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white text-blue-600 px-6 py-3 rounded-lg font-bold hover:bg-blue-50 transition"
                >
                  官方文档
                </a>
                <a
                  href="https://github.com/k0sproject/k0s/discussions"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-blue-500 bg-opacity-50 border-2 border-white text-white px-6 py-3 rounded-lg font-bold hover:bg-opacity-70 transition"
                >
                  社区讨论
                </a>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}

