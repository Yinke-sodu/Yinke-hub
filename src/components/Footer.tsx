import Link from "next/link";

const CURRENT_YEAR = 2026;

export function Footer() {
  const year = CURRENT_YEAR;

  return (
    <footer className="border-t border-border-light bg-bg-secondary">
      <div className="container-az py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          {/* 品牌 */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-text-primary flex items-center justify-center">
                <span className="text-bg-primary text-[12px] font-semibold tracking-tighter">AZ</span>
              </div>
              <span className="font-semibold text-text-primary tracking-tight text-lg">
                AZ STUDIO
              </span>
            </div>
            <p className="text-sm text-text-secondary leading-relaxed max-w-sm">
              把想法变成工具，把创意变成现实。为创作者、设计师和开发者
              打造 AI 驱动的资源与体验。
            </p>
          </div>

          {/* 导航 */}
          <div className="md:col-span-3">
            <h4 className="text-xs font-medium text-text-tertiary uppercase tracking-wider mb-4">
              浏览
            </h4>
            <ul className="space-y-3">
              <li>
                <Link href="/explore" className="text-sm text-text-secondary hover:text-text-primary transition-colors">
                  全部资源
                </Link>
              </li>
              <li>
                <Link href="/explore?type=skill" className="text-sm text-text-secondary hover:text-text-primary transition-colors">
                  AI 技能
                </Link>
              </li>
              <li>
                <Link href="/explore?type=plugin" className="text-sm text-text-secondary hover:text-text-primary transition-colors">
                  AI 插件
                </Link>
              </li>
              <li>
                <Link href="/explore?type=workflow" className="text-sm text-text-secondary hover:text-text-primary transition-colors">
                  工作流
                </Link>
              </li>
            </ul>
          </div>

          {/* 联系 */}
          <div className="md:col-span-4">
            <h4 className="text-xs font-medium text-text-tertiary uppercase tracking-wider mb-4">
              关注我
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="https://github.com/az-studio"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-text-secondary hover:text-text-primary transition-colors inline-flex items-center gap-2"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.009-.866-.013-1.7-2.782.604-3.369-1.341-3.369-1.341-.455-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0 1 12 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.161 22 16.416 22 12c0-5.523-4.477-10-10-10z" />
                  </svg>
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href="https://twitter.com/az_studio"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-text-secondary hover:text-text-primary transition-colors inline-flex items-center gap-2"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                  Twitter / X
                </a>
              </li>
              <li>
                <a
                  href="https://dribbble.com/az-studio"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-text-secondary hover:text-text-primary transition-colors inline-flex items-center gap-2"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 21.6c-2.64 0-5.04-.96-6.9-2.55.1-.75.5-1.65 1.05-2.55.45.2 1.25.45 2.2.6 1.1-1.6 2.2-3.3 3-4.8 2.45.8 4.65 1 5.65.95-.35 2.25-1.65 4.15-3.4 5.45 2.75-.45 5.25-1.55 6.95-3.1.45.4 1 .75 1.55 1.05-1.95 2.4-4.85 4-8.1 4zM7.85 16.6c-.85-1.3-1.6-2.8-2.15-4.45.55-.05 1.75-.05 3.3.3-.3.6-.6 1.2-.9 1.8-.1.15-.2.35-.3.55zm5.65-8.2c-.55 1-1.35 2.4-2.1 3.75-1.7-.65-3.4-1-4.55-1-.35 0-.7 0-1.05.05-.15-.3-.3-.6-.4-.95.95-2.25 3.15-4 5.75-4 1.15 0 2.2.3 3.1.8-.4.2-.55.7-.75 1.35zM12 2.4c2.25 0 4.3.8 5.95 2.1-.5.2-1.35.25-2.35.15-1.5-2-3.3-3.4-5.25-3.55.55-.1 1.1-.15 1.65-.15z" />
                  </svg>
                  Dribbble
                </a>
              </li>
              <li>
                <a
                  href="mailto:hello@azstudio.design"
                  className="text-sm text-text-secondary hover:text-text-primary transition-colors inline-flex items-center gap-2"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="m22 7-10 5L2 7" />
                  </svg>
                  hello@azstudio.design
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="divider my-10" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-text-quaternary">
            © {year} AZ STUDIO. 保留所有权利。
          </p>
          <p className="text-xs text-text-quaternary">
            在上海用心打造。
          </p>
        </div>
      </div>
    </footer>
  );
}
