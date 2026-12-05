import Link from "next/link";
import { Button } from "@/components/Button";
import { ResourceCard } from "@/components/ResourceCard";
import { RippleDistortion } from "@/components/RippleDistortion";
import { VariableProximity } from "@/components/VariableProximity";
import { getFeaturedResources } from "@/lib/resources";

export default function HomePage() {
  const featured = getFeaturedResources(6);

  return (
    <>
      {/* ============================================
          HERO — 可交互波纹背景 + 左对齐大标题
      ============================================ */}
      <section className="relative w-full overflow-hidden h-screen flex items-center pt-[120px] pb-32 md:pt-[168px] md:pb-40">
        {/* 可交互波纹背景层 — 覆盖到 body 顶部 */}
        <div className="absolute inset-x-0 top-0 bottom-0 -z-0">
          <RippleDistortion
            brushSize={120}
            strength={0.2}
            swirl={0.9}
            rings={4}
            spread={5}
            fade={3}
            spacing={20}
            clickStrength={2}
            dispersion={0}
            glint={0.7}
            tint="#000000"
            tintAmount={0.2}
            highlightColor="#ffffff"
            trigger="hover"
            quality="low"
            grayscale={false}
            enabled={true}
          />
        </div>

        {/* 内容层 */}
        <div className="container-az relative z-10 text-left">
          <div className="space-y-11">
            {/* 第一行 */}
            <p
              className="text-[44px] sm:text-[52px] md:text-[60px] leading-[1.33] text-white"
              style={{ fontFamily: "var(--font-misans), system-ui, sans-serif" }}
            >
              <VariableProximity
                label="你来了"
                fromColor="rgba(255,255,255,0.40)"
                toColor="rgba(255,255,255,0.85)"
                fromFontVariationSettings="'wght' 305, 'opsz' 44"
                toFontVariationSettings="'wght' 600, 'opsz' 60"
                radius={220}
                scale={1.06}
                lift={0.04}
                smoothing={0.18}
              />
            </p>

            {/* 第二组 */}
            <div className="space-y-1">
              <p
                className="text-[44px] sm:text-[52px] md:text-[60px] leading-[1.33] text-white"
                style={{ fontFamily: "var(--font-misans), system-ui, sans-serif" }}
              >
                <VariableProximity
                  label="粼光便与你相拥"
                  fromColor="rgba(255,255,255,0.55)"
                  toColor="#ffffff"
                  fromFontVariationSettings="'wght' 630, 'opsz' 44"
                  toFontVariationSettings="'wght' 900, 'opsz' 60"
                  radius={220}
                  scale={1.08}
                  lift={0.05}
                  smoothing={0.18}
                />
              </p>
              <p
                className="text-[44px] sm:text-[52px] md:text-[60px] leading-[1.33] text-white"
                style={{ fontFamily: "var(--font-misans), system-ui, sans-serif" }}
              >
                <VariableProximity
                  label="澄澈而炽烈"
                  fromColor="rgba(255,255,255,0.40)"
                  toColor="rgba(255,255,255,0.85)"
                  fromFontVariationSettings="'wght' 305, 'opsz' 44"
                  toFontVariationSettings="'wght' 600, 'opsz' 60"
                  radius={220}
                  scale={1.06}
                  lift={0.04}
                  smoothing={0.18}
                />
              </p>
            </div>

            {/* 第三组 */}
            <div className="space-y-1">
              <p
                className="text-[44px] sm:text-[52px] md:text-[60px] leading-[1.33] text-white"
                style={{ fontFamily: "var(--font-misans), system-ui, sans-serif" }}
              >
                <VariableProximity
                  label="自由黎明"
                  fromColor="rgba(255,255,255,0.55)"
                  toColor="#ffffff"
                  fromFontVariationSettings="'wght' 630, 'opsz' 44"
                  toFontVariationSettings="'wght' 900, 'opsz' 60"
                  radius={220}
                  scale={1.08}
                  lift={0.05}
                  smoothing={0.18}
                />
              </p>
              <p
                className="text-[44px] sm:text-[52px] md:text-[60px] leading-[1.33] text-white"
                style={{ fontFamily: "var(--font-misans), system-ui, sans-serif" }}
              >
                <VariableProximity
                  label="你来了"
                  fromColor="rgba(255,255,255,0.40)"
                  toColor="rgba(255,255,255,0.85)"
                  fromFontVariationSettings="'wght' 305, 'opsz' 44"
                  toFontVariationSettings="'wght' 600, 'opsz' 60"
                  radius={220}
                  scale={1.06}
                  lift={0.04}
                  smoothing={0.18}
                />
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================
          精选作品 — 白色背景 + 三列圆角卡片
      ============================================ */}
      <section className="py-[72px]">
        <div className="container-az">
          {/* 标题区 */}
          <div className="space-y-3 mb-11">
            <h2
              className="text-[32px] md:text-[44px] font-bold leading-[1.32] tracking-[1px] text-[#000000]"
              style={{ fontFamily: "var(--font-misans), system-ui, sans-serif" }}
            >
              精选作品
            </h2>
            <p
              className="text-[18px] md:text-[24px] font-normal leading-[1.33] text-[#000000] opacity-60"
              style={{ fontFamily: "var(--font-misans), system-ui, sans-serif" }}
            >
              专注于 AI 产品、桌面端体验与可扩展设计系统的 UI/UX 设计师。
            </p>
          </div>

          {/* 三列卡片网格 */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {featured.slice(0, 3).map((resource, i) => (
              <ResourceCard key={resource.id} resource={resource} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ============================================
          About — 浅灰背景 + 左标题右描述
      ============================================ */}
      <section className="bg-[#F8F8F8] py-[72px]">
        <div className="container-az">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16">
            {/* 左侧大标题 */}
            <div className="md:col-span-5">
              <h2
                className="text-[32px] md:text-[44px] font-bold leading-[1.33] tracking-[1px] text-[#000000]"
                style={{ fontFamily: "var(--font-misans), system-ui, sans-serif" }}
              >
                独立创作者
                <br />
                为 AI 时代打造工具
              </h2>
            </div>

            {/* 右侧描述 + 按钮 */}
            <div className="md:col-span-7 space-y-6">
              <p
                className="text-[18px] md:text-[24px] font-normal leading-[1.33] text-[#000000] opacity-60"
                style={{ fontFamily: "var(--font-misans), system-ui, sans-serif" }}
              >
                我是一位设计师兼开发者，探索创意思维与人工智能交汇时会发生什么。这里的每一份资源，
                都是一次小型实验、一件实用工具，或是迈向新事物的一步。
              </p>
              <Button
                href="/about"
                className="!bg-transparent !text-[#181819] !rounded-[44px] !h-12 !px-[26px] text-[16px] !font-medium !border !border-[#181819] hover:!bg-[#181819] hover:!text-white transition-colors"
              >
                了解更多
              </Button>
            </div>
          </div>

          {/* 下方卡片占位 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-12">
            {featured.slice(3, 7).length > 0 ? (
              featured.slice(3, 7).map((resource, i) => (
                <Link
                  key={resource.id}
                  href={`/explore/${resource.slug}`}
                  className="block bg-white rounded-[12px] overflow-hidden hover:shadow-md transition-shadow"
                >
                  <div className="aspect-[305/340] bg-[#E0E0E0] relative">
                    {resource.thumbnail && (
                      <img
                        src={resource.thumbnail}
                        alt={resource.name}
                        className="w-full h-full object-cover"
                      />
                    )}
                  </div>
                  <div className="p-4">
                    <div className="text-[18px] font-semibold text-[#000000]">
                      {resource.name}
                    </div>
                    <div className="text-[15px] text-[#000000] opacity-60 mt-1">
                      {resource.summary}
                    </div>
                  </div>
                </Link>
              ))
            ) : (
              // 占位卡片
              Array.from({ length: 4 }).map((_, i) => (
                <div
                  key={i}
                  className="bg-white rounded-[12px] aspect-[305/477]"
                />
              ))
            )}
          </div>
        </div>
      </section>
    </>
  );
}
