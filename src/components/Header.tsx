"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { label: "首页", href: "/" },
  { label: "产品设计", href: "/explore" },
  { label: "技能", href: "/explore?type=skill" },
  { label: "Figma资源", href: "/explore?type=plugin" },
  { label: "关于", href: "/about" },
];

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // 非首页（首页以外）始终白底黑字；首页透明→滚动后白底
  const solid = !isHome || scrolled;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        solid
          ? "bg-white border-b border-[#E8E8EE]"
          : "bg-transparent"
      }`}
    >
      <div className="container-az flex items-center justify-between h-[72px]">
        {/* Logo — 大写粗体 */}
        <Link href="/" className="flex items-center group">
          <span
            className={`font-bold text-[24px] tracking-[1px] transition-colors ${
              solid ? "text-[#000000]" : "text-white"
            }`}
            style={{ fontFamily: "var(--font-misans), system-ui, sans-serif" }}
          >
            YINKE DESIGN
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-12">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={`text-[14px] transition-colors ${
                solid
                  ? "!text-[#666666] hover:!text-[#000000]"
                  : "!text-white hover:!text-white/80"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className={`md:hidden w-10 h-10 flex items-center justify-center rounded-md transition-colors ${
            solid ? "hover:bg-black/10" : "hover:bg-white/10"
          }`}
          aria-label="Toggle menu"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            stroke={solid ? "currentColor" : "#ffffff"}
          >
            {mobileOpen ? (
              <path d="M5 5L15 15M15 5L5 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            ) : (
              <>
                <path d="M3 6H17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M3 10H17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M3 14H17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </>
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-b border-[#E8E8EE]">
          <nav className="container-az py-4 flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-3 text-sm text-[#666666] hover:text-[#000000] hover:bg-black/5 rounded-md transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
