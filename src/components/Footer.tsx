import Link from "next/link";

export function Footer() {
  return (
    <footer
      className="bg-white border-t border-[#F4F4F7] py-[18px]"
    >
      <div className="container-az">
        <div className="flex items-center justify-between">
          {/* 左侧两个链接 — gap 80px */}
          <div
            className="flex items-center gap-20"
            style={{
              fontFamily: "-apple-system, PingFang SC, system-ui, sans-serif",
            }}
          >
            <Link
              href="/about"
              className="text-[14px] leading-[20px] text-[#666666] transition-colors hover:text-[#000000]"
            >
              关于
            </Link>
            <Link
              href="/about#contact"
              className="text-[14px] leading-[20px] text-[#666666] transition-colors hover:text-[#000000]"
            >
              微信联系
            </Link>
          </div>

          {/* 右侧版权 */}
          <p
            className="text-[14px] leading-[20px] text-[#666666]"
            style={{
              fontFamily: "-apple-system, PingFang SC, system-ui, sans-serif",
            }}
          >
            © 2026 AZ STUDIO. 保留所有权利
          </p>
        </div>
      </div>
    </footer>
  );
}
