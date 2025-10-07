import Link from 'next/link';

export default function Footer() {
  const friendLinks = [
    { name: 'Kubernetes 官网', url: 'https://kubernetes.io' },
    { name: 'K0s 官方文档', url: 'https://docs.k0sproject.io' },
    { name: 'K0s GitHub', url: 'https://github.com/k0sproject/k0s' },
    { name: 'CNCF', url: 'https://www.cncf.io' },
    { name: 'Docker', url: 'https://www.docker.com' },
    { name: 'Mirantis', url: 'https://www.mirantis.com' },
  ];

  return (
    <footer className="bg-gray-900 text-gray-300 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* About Section */}
          <div>
            <h3 className="text-white text-lg font-bold mb-4">关于 K0s</h3>
            <p className="text-sm leading-relaxed">
              K0s 是一个简单、强大的 Kubernetes 发行版，
              专为边缘计算、物联网和嵌入式系统设计。
              本站由中文社区维护，提供中文文档和科普内容。
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white text-lg font-bold mb-4">快速链接</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-blue-400 transition">
                  首页
                </Link>
              </li>
              <li>
                <Link href="/docs" className="hover:text-blue-400 transition">
                  文档中心
                </Link>
              </li>
              <li>
                <Link href="/docs/quickstart" className="hover:text-blue-400 transition">
                  快速开始
                </Link>
              </li>
              <li>
                <a 
                  href="https://github.com/k0sproject/k0s" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-blue-400 transition"
                >
                  GitHub 仓库
                </a>
              </li>
            </ul>
          </div>

          {/* Community */}
          <div>
            <h3 className="text-white text-lg font-bold mb-4">社区</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a 
                  href="https://github.com/k0sproject/k0s/discussions" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-blue-400 transition"
                >
                  GitHub 讨论区
                </a>
              </li>
              <li>
                <a 
                  href="https://docs.k0sproject.io" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-blue-400 transition"
                >
                  官方文档
                </a>
              </li>
              <li>
                <a 
                  href="https://k8slens.dev" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-blue-400 transition"
                >
                  Lens IDE
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Friend Links */}
        <div className="border-t border-gray-700 pt-8 mb-8">
          <h3 className="text-white text-lg font-bold mb-4 text-center">友情链接</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {friendLinks.map((link) => (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm hover:text-blue-400 transition px-3 py-1 rounded-lg hover:bg-gray-800"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-700 pt-8 text-center text-sm">
          <p>
            © {new Date().getFullYear()} K0s 中文网 | 
            <span className="mx-2">由中文社区维护</span> | 
            <a 
              href="https://github.com/k0sproject/k0s" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-blue-400 transition ml-2"
            >
              贡献代码
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

