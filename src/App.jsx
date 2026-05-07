import React, { useState, useEffect } from "react";
import {
  ArrowRight,
  Menu,
  X,
  Phone,
  Mail,
  MessageCircle,
  ChevronDown,
  Globe
} from "lucide-react";

/* =========================================================
   FUTURE CANVAS (퓨쳐캔버스) — v2
   Editorial design system inspired by Mastercard
   - Canvas Cream surface, pill geometry, circular portraits
   - Brand palette: pink / mint / blue / orange (from logo)
   - Single-file React. Production: split into per-section files.
   ========================================================= */

const C = {
  // surfaces
  canvas: "#F3F0EE",       // Canvas Cream (page bg)
  lifted: "#FCFBFA",       // Lifted Cream (raised surfaces)
  white: "#FFFFFF",
  ghost: "#E8E2DA",        // ghost watermark cream-on-cream
  // ink
  ink: "#141413",
  inkSoft: "#555555",
  slate: "#696969",
  dust: "#D1CDC7",
  // brand (from logo)
  pink: "#E94B7C",
  pinkDeep: "#CC3D6A",
  pinkSoft: "#FCE2EB",
  mint: "#22C7A9",
  mintSoft: "#D9F2EB",
  blue: "#5566D6",
  blueSoft: "#E1E4F8",
  orange: "#FF8C42",
  orangeSoft: "#FFE6D4",
};

export default function FutureCanvasSite() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div
      className="min-h-screen w-full"
      style={{
        background: C.canvas,
        color: C.ink,
        fontFamily:
          "'Pretendard', 'Sofia Sans', -apple-system, BlinkMacSystemFont, system-ui, sans-serif",
      }}
    >
      <GlobalStyles />
      <Nav menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <Hero />
      <ApproachSection />
      <ProgramsSection />
      <CaseSection />
      <TeacherSection />
      <AboutSection />
      <ContactSection />
      <Footer />
    </div>
  );
}

/* ---------- Global font + utility CSS ---------- */
function GlobalStyles() {
  return (
    <style>{`
      @import url('https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.css');
      @import url('https://fonts.googleapis.com/css2?family=Sofia+Sans:wght@400;450;500;700&display=swap');

      html { scroll-behavior: smooth; }
      body { letter-spacing: -0.01em; }

      .display { font-family: 'Sofia Sans', 'Pretendard', sans-serif; letter-spacing: -0.025em; }
      .ko-tight { letter-spacing: -0.03em; }

      /* body copy weight 450 (Mastercard signature) */
      .body-450 { font-weight: 450; }

      /* eyebrow — • SECTION style */
      .eyebrow {
        display: inline-flex; align-items: center; gap: 8px;
        font-family: 'Sofia Sans', 'Pretendard', sans-serif;
        font-size: 13px; font-weight: 700;
        letter-spacing: 0.18em; text-transform: uppercase;
        color: ${C.ink};
      }
      .eyebrow::before{
        content:''; width: 8px; height: 8px; border-radius: 999px; background: ${C.pink};
        display: inline-block;
      }

      /* circular portrait — gradient placeholder using brand palette */
      .portrait {
        position: relative; border-radius: 9999px; overflow: hidden;
        box-shadow: 0 24px 48px rgba(0,0,0,0.08);
      }
      .portrait .ph-tag {
        position: absolute; left: 50%; bottom: 18px; transform: translateX(-50%);
        background: rgba(255,255,255,0.9);
        backdrop-filter: blur(6px);
        font-size: 11px; font-weight: 600; letter-spacing: 0.04em;
        padding: 6px 12px; border-radius: 999px; color: ${C.inkSoft};
        white-space: nowrap;
      }
      .portrait::after{
        content:''; position:absolute; inset:0;
        background-image: radial-gradient(rgba(20,20,19,0.05) 1px, transparent 1px);
        background-size: 18px 18px;
        mix-blend-mode: multiply;
      }

      /* satellite CTA — white circle with arrow, docks on portrait */
      .satellite {
        position: absolute; width: 56px; height: 56px; border-radius: 9999px;
        background: ${C.white}; display: grid; place-items: center;
        box-shadow: 0 6px 18px rgba(0,0,0,0.10);
        transition: transform .25s ease;
      }
      .satellite:hover { transform: scale(1.06) rotate(-6deg); }

      /* stadium photo card (carousel pills) */
      .stadium {
        border-radius: 40px; overflow: hidden; position: relative;
        box-shadow: 0 24px 48px rgba(0,0,0,0.08);
      }

      /* full pill */
      .pill { border-radius: 9999px; }

      /* primary ink pill button */
      .btn-ink {
        background: ${C.ink}; color: ${C.canvas};
        border: 1.5px solid ${C.ink};
        padding: 10px 24px; border-radius: 20px;
        font-size: 15px; font-weight: 500; letter-spacing: -0.02em;
        display: inline-flex; align-items: center; gap: 8px;
        transition: transform .2s ease, background .2s ease;
        cursor: pointer;
      }
      .btn-ink:hover { transform: translateY(-1px); }

      /* secondary outlined pill */
      .btn-outline {
        background: ${C.white}; color: ${C.ink};
        border: 1.5px solid ${C.ink};
        padding: 10px 24px; border-radius: 20px;
        font-size: 15px; font-weight: 450; letter-spacing: -0.02em;
        display: inline-flex; align-items: center; gap: 8px;
        transition: transform .2s ease;
        cursor: pointer;
      }
      .btn-outline:hover { transform: translateY(-1px); }

      /* nav pill */
      .nav-pill {
        background: rgba(255,255,255,0.92);
        backdrop-filter: blur(14px);
        border-radius: 9999px;
        box-shadow: 0 4px 24px rgba(0,0,0,0.04);
        border: 1px solid rgba(20,20,19,0.04);
      }

      /* fade up */
      @keyframes fadeUp {
        from { opacity: 0; transform: translateY(18px); }
        to { opacity: 1; transform: translateY(0); }
      }
      .fade-up { animation: fadeUp .9s ease both; }

      /* ghost watermark — cream on cream */
      .watermark {
        font-family: 'Sofia Sans', sans-serif;
        font-weight: 500; letter-spacing: -0.025em;
        color: ${C.ghost};
        line-height: 0.95;
      }

      /* pill input */
      .pill-input {
        width: 100%; background: ${C.white};
        border: 1px solid rgba(20,20,19,0.12);
        border-radius: 9999px;
        padding: 14px 22px; font-size: 15px;
        font-weight: 450; color: ${C.ink};
        outline: none;
        transition: border-color .2s;
        font-family: inherit;
      }
      .pill-input:focus { border-color: ${C.ink}; }

      .pill-textarea {
        width: 100%; background: ${C.white};
        border: 1px solid rgba(20,20,19,0.12);
        border-radius: 28px;
        padding: 18px 22px; font-size: 15px;
        font-weight: 450; color: ${C.ink};
        outline: none; resize: none;
        font-family: inherit;
      }
      .pill-textarea:focus { border-color: ${C.ink}; }

      /* checkbox tag (feature list) */
      .feature-pill {
        display: inline-flex; align-items: center; gap: 10px;
        padding: 12px 20px;
        background: ${C.white};
        border: 1px solid rgba(20,20,19,0.08);
        border-radius: 9999px;
        font-size: 14px; font-weight: 500;
      }

      /* responsive watermark sizing */
      .h-display {
        font-family: 'Sofia Sans', 'Pretendard', sans-serif;
        font-weight: 500; letter-spacing: -0.025em;
        line-height: 1.02;
      }
    `}</style>
  );
}

/* =========================================================
   LOGO — SVG recreation of the actual logo (ㅍ + ㅊ)
   Replace with <img src="/logo.png" /> in production.
   ========================================================= */
function LogoSymbol({ size = 36 }) {
  // viewBox 200×120
  return (
    <svg
      viewBox="0 0 200 120"
      width={size}
      height={size * (120 / 200)}
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Future Canvas"
    >
      {/* ㅍ — pink dominant, mint + orange accents */}
      <g>
        {/* top accent bar: orange + mint */}
        <rect x="6" y="22" width="14" height="14" fill={C.orange} />
        <rect x="20" y="22" width="58" height="14" fill={C.mint} />
        {/* pink top horizontal of ㅍ */}
        <rect x="0" y="36" width="84" height="12" fill={C.pink} />
        {/* pillars */}
        <rect x="10" y="48" width="14" height="36" fill={C.pink} />
        <rect x="60" y="48" width="14" height="36" fill={C.pink} />
        {/* bottom: pink + small mint accent */}
        <rect x="6" y="84" width="62" height="14" fill={C.pink} />
        <rect x="68" y="84" width="14" height="14" fill={C.mint} />
      </g>
      {/* ㅊ — blue + light leg, orange dot */}
      <g transform="translate(98, 0)">
        {/* dot/lollipop */}
        <rect x="42" y="14" width="6" height="14" fill={C.orange} />
        <circle cx="45" cy="16" r="7" fill={C.orange} />
        {/* horizontal blue bar */}
        <rect x="0" y="32" width="92" height="12" fill={C.blue} />
        {/* diagonal legs */}
        <polygon points="40,44 18,98 30,98 52,44" fill={C.blue} />
        <polygon points="52,44 80,98 68,98 40,44" fill="#C7CCE0" />
      </g>
    </svg>
  );
}

/* =========================================================
   NAVIGATION — floating pill
   ========================================================= */
function Nav({ menuOpen, setMenuOpen }) {
  const links = [
    { label: "프로그램", href: "#programs" },
    { label: "운영 사례", href: "#cases" },
    { label: "교사용 안내", href: "#teachers" },
    { label: "회사 소개", href: "#about" },
  ];

  return (
    <header className="sticky z-50 px-4 md:px-6" style={{ top: "16px" }}>
      <div className="mx-auto max-w-6xl">
        <div className="nav-pill flex items-center justify-between px-4 md:px-6 py-2.5 md:py-3">
          {/* left: logo + wordmark */}
          <a href="#home" className="flex items-center gap-2.5 pl-1">
            <LogoSymbol size={32} />
            <span className="display text-[15px] md:text-[16px] font-bold" style={{ color: C.pink, letterSpacing: "-0.02em" }}>
              FUTURE CANVAS
            </span>
          </a>

          {/* center links */}
          <nav className="hidden lg:flex items-center gap-9">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="text-[15px] font-medium ko-tight transition-colors"
                style={{ color: C.ink }}
              >
                {l.label}
              </a>
            ))}
          </nav>

          {/* right CTA */}
          <div className="hidden lg:flex items-center gap-2">
            <a href="#contact" className="btn-ink">
              운영 문의
              <ArrowRight size={15} />
            </a>
          </div>

          {/* mobile menu */}
          <button
            aria-label="menu"
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden grid place-items-center w-10 h-10 rounded-full"
            style={{ border: `1px solid rgba(20,20,19,0.12)`, background: C.white }}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        {/* mobile drawer */}
        {menuOpen && (
          <div
            className="lg:hidden mt-2 p-4"
            style={{
              background: C.white,
              borderRadius: 24,
              border: `1px solid rgba(20,20,19,0.06)`,
            }}
          >
            <ul className="flex flex-col">
              {links.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    onClick={() => setMenuOpen(false)}
                    className="block py-3 text-[15px] font-medium ko-tight"
                    style={{ borderBottom: "1px solid rgba(20,20,19,0.06)" }}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="btn-ink mt-4 w-full justify-center"
              style={{ width: "100%", justifyContent: "center" }}
            >
              운영 문의 <ArrowRight size={14} />
            </a>
          </div>
        )}
      </div>
    </header>
  );
}

/* =========================================================
   HERO
   ========================================================= */
function Hero() {
  return (
    <section id="home" className="relative pt-12 md:pt-20 pb-20 md:pb-28 overflow-hidden">
      <div className="mx-auto max-w-6xl px-5 md:px-6">
        {/* eyebrow */}
        <div className="eyebrow fade-up">학교 출강형 미래교육 · EST. SEJONG</div>

        {/* layout */}
        <div className="mt-8 grid lg:grid-cols-12 gap-10 lg:gap-14 items-end relative">
          {/* headline */}
          <div className="lg:col-span-7 fade-up">
            <h1
              className="h-display ko-tight"
              style={{
                fontSize: "clamp(2.4rem, 6.4vw, 5rem)",
                color: C.ink,
              }}
            >
              학생이 직접 그리는 <br />
              <span style={{ color: C.pink }}>미래</span>를,
              <br />
              교실에서 시작합니다.
            </h1>

            <p
              className="body-450 mt-7 max-w-xl ko-tight"
              style={{
                color: C.inkSoft,
                fontSize: "17px",
                lineHeight: 1.65,
              }}
            >
              퓨쳐캔버스는 중·고등학생을 위한 AI · 4차산업 진로교육을
              학교 현장에서 직접 운영하는 <b style={{ color: C.ink, fontWeight: 500 }}>미래교육 전문기업</b>
              입니다. 강사 · 교구 · 운영안 모두 포함된 출강형 프로그램으로, 담당
              선생님의 부담을 최소화합니다.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a href="#programs" className="btn-ink">
                프로그램 보기
                <ArrowRight size={15} />
              </a>
              <a href="#contact" className="btn-outline">
                운영 문의하기
                <ArrowRight size={15} />
              </a>
            </div>

            {/* tagline pill */}
            <div className="mt-12 inline-flex items-center gap-2">
              <span
                className="display text-[12px] font-bold"
                style={{ color: C.pink, letterSpacing: "0.2em" }}
              >
                ─ DRAW YOUR DREAM
              </span>
            </div>
          </div>

          {/* hero portrait + satellite */}
          <div className="lg:col-span-5 fade-up relative">
            <div className="relative mx-auto" style={{ maxWidth: 420 }}>
              {/* main circle */}
              <div
                className="portrait mx-auto"
                style={{
                  aspectRatio: "1 / 1",
                  width: "100%",
                  background: `radial-gradient(120% 90% at 30% 30%, ${C.pinkSoft} 0%, ${C.orangeSoft} 45%, ${C.mintSoft} 80%, ${C.canvas} 100%)`,
                }}
              >
                <span className="ph-tag">학생 활동 사진 · 메인</span>
              </div>

              {/* satellite CTA */}
              <button
                aria-label="explore"
                className="satellite"
                style={{ right: -8, bottom: 30 }}
              >
                <ArrowRight size={22} style={{ color: C.ink }} strokeWidth={2.2} />
              </button>

              {/* small floating mini portrait */}
              <div
                className="portrait absolute"
                style={{
                  width: 96,
                  height: 96,
                  top: -14,
                  left: -22,
                  background: `radial-gradient(120% 90% at 30% 30%, ${C.blueSoft} 0%, ${C.canvas} 80%)`,
                }}
              />

              {/* orbit arc decorative */}
              <svg
                className="absolute pointer-events-none"
                width="100%"
                height="60"
                style={{ left: "-20%", bottom: -40, width: "140%" }}
                viewBox="0 0 600 60"
                preserveAspectRatio="none"
              >
                <path
                  d="M 0 30 Q 300 -10 600 40"
                  stroke={C.pink}
                  strokeWidth="1.4"
                  fill="none"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   APPROACH (replaces stats)
   "운영 방식" — 4 value props as cream cards
   ========================================================= */
function ApproachSection() {
  const items = [
    {
      n: "01",
      title: "학교 출강형 운영",
      desc: "강사·교구가 학교를 직접 방문해 교실에서 그대로 운영합니다. 담당 선생님은 별도 준비물 없이 진행 가능합니다.",
      tone: C.pink,
      bg: C.pinkSoft,
    },
    {
      n: "02",
      title: "학생이 만드는 결과물",
      desc: "이론 강의가 아닌, 학생이 직접 만들고 발표하는 활동 중심 수업으로 결과물이 남습니다.",
      tone: C.mint,
      bg: C.mintSoft,
    },
    {
      n: "03",
      title: "교과 · 학년 맞춤",
      desc: "중1부터 고3까지, 학년·교과 단원에 맞춰 난이도와 차시 구성을 유연하게 조정합니다.",
      tone: C.blue,
      bg: C.blueSoft,
    },
    {
      n: "04",
      title: "결과 정리 제공",
      desc: "운영 후 학생 활동 사진, 결과물, 후기 정리를 학교에 함께 전달드립니다.",
      tone: C.orange,
      bg: C.orangeSoft,
    },
  ];

  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <div className="eyebrow">OUR APPROACH</div>
            <h2
              className="h-display ko-tight mt-4"
              style={{ fontSize: "clamp(1.9rem, 4vw, 3rem)", color: C.ink }}
            >
              학교 현장에 맞춘,
              <br />
              <span style={{ color: C.pink }}>네 가지 운영 원칙.</span>
            </h2>
          </div>
          <p
            className="body-450 max-w-md ko-tight"
            style={{ color: C.inkSoft, fontSize: 15, lineHeight: 1.7 }}
          >
            퓨쳐캔버스의 모든 프로그램은 아래 네 가지 원칙 위에서 설계되고
            운영됩니다. 학교 담당 선생님이 가장 편한 방식으로요.
          </p>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {items.map((it) => (
            <article
              key={it.n}
              className="p-7 transition-transform hover:-translate-y-1"
              style={{
                background: C.lifted,
                borderRadius: 28,
                border: "1px solid rgba(20,20,19,0.05)",
              }}
            >
              <div
                className="display text-[12px] font-bold tracking-[0.18em] inline-flex items-center gap-2 px-3 py-1 pill"
                style={{ background: it.bg, color: it.tone }}
              >
                <span style={{ width: 6, height: 6, borderRadius: 999, background: it.tone, display: "inline-block" }} />
                {it.n}
              </div>
              <h3
                className="display mt-6 ko-tight"
                style={{ fontSize: 22, fontWeight: 500, color: C.ink, letterSpacing: "-0.02em" }}
              >
                {it.title}
              </h3>
              <p
                className="body-450 mt-3 ko-tight"
                style={{ color: C.inkSoft, fontSize: 14, lineHeight: 1.7 }}
              >
                {it.desc}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   PROGRAMS — circular portrait constellation, alternating
   ========================================================= */
function ProgramsSection() {
  const groups = [
    {
      key: "ai",
      tag: "01 / AI CREATIVE",
      title: "AI를 도구로 다루는 창작 수업",
      tone: C.pink,
      bg: C.pinkSoft,
      gradient: `radial-gradient(120% 90% at 30% 30%, ${C.pinkSoft} 0%, ${C.orangeSoft} 60%, ${C.canvas} 100%)`,
      caption: "AI 크리에이터 · 시나리오 · 프로듀서",
      items: [
        { name: "AI 크리에이터", desc: "생성형 AI 활용 콘텐츠 제작 · 프롬프트 실습" },
        { name: "AI 시나리오 작가", desc: "AI 기반 스토리·세계관 설계, 영상·웹툰 기획" },
        { name: "AI 프로듀서", desc: "AI 활용 영상·광고·디지털 콘텐츠 제작" },
      ],
    },
    {
      key: "future",
      tag: "02 / FUTURE TECH",
      title: "직접 조작하고 미션을 수행하는 체험 수업",
      tone: C.blue,
      bg: C.blueSoft,
      gradient: `radial-gradient(120% 90% at 70% 30%, ${C.blueSoft} 0%, ${C.mintSoft} 60%, ${C.canvas} 100%)`,
      caption: "드론 · 자율주행 · 스마트시티 · 스마트팩토리",
      items: [
        { name: "드론", desc: "비행 원리 · 산업 드론 · 미션 수행" },
        { name: "자율주행", desc: "센서 이해 · 코딩 기반 제어 · 자율주행 체험" },
        { name: "스마트시티", desc: "미래 도시 · 도시 문제 해결 · 스마트 인프라" },
        { name: "스마트팩토리", desc: "자동화 시스템 · 생산 공정 · IoT 기반 제조" },
      ],
    },
    {
      key: "digital",
      tag: "03 / DIGITAL LITERACY",
      title: "데이터·AI 시대의 기본 디지털 역량",
      tone: C.mint,
      bg: C.mintSoft,
      gradient: `radial-gradient(120% 90% at 40% 60%, ${C.mintSoft} 0%, ${C.blueSoft} 60%, ${C.canvas} 100%)`,
      caption: "블록체인 · 빅데이터 · 디지털 리터러시",
      items: [
        { name: "블록체인", desc: "디지털 자산 · 블록체인 원리 · 보드게임 활동" },
        { name: "빅데이터", desc: "데이터 분석 · 시각화 · AI 데이터 활용" },
        { name: "디지털 리터러시", desc: "AI 시대 정보 활용 · 디지털 윤리 · 미디어 이해" },
      ],
    },
    {
      key: "maker",
      tag: "04 / MAKER",
      title: "아이디어를 손으로 만드는 창의 제작",
      tone: C.orange,
      bg: C.orangeSoft,
      gradient: `radial-gradient(120% 90% at 60% 40%, ${C.orangeSoft} 0%, ${C.pinkSoft} 60%, ${C.canvas} 100%)`,
      caption: "3D 프린팅 · 3D 펜",
      items: [
        { name: "3D 프린팅", desc: "3D 모델링 · 설계 실습 · 제작 과정 이해" },
        { name: "3D 펜", desc: "입체 제작 · 창의 제작 · 디자인 표현" },
      ],
    },
  ];

  return (
    <section
      id="programs"
      className="relative py-24 md:py-36 overflow-hidden"
      style={{ background: C.canvas }}
    >
      {/* ghost watermark */}
      <div
        aria-hidden
        className="watermark absolute pointer-events-none select-none"
        style={{
          top: 60,
          left: -20,
          fontSize: "clamp(6rem, 18vw, 16rem)",
          whiteSpace: "nowrap",
        }}
      >
        programs.
      </div>

      <div className="relative mx-auto max-w-6xl px-5 md:px-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <div className="eyebrow">PROGRAMS</div>
            <h2
              className="h-display ko-tight mt-4"
              style={{ fontSize: "clamp(2rem, 4.4vw, 3.4rem)", color: C.ink }}
            >
              네 개의 카테고리,
              <br />
              <span style={{ color: C.pink }}>열네 개의 운영 프로그램.</span>
            </h2>
          </div>
          <p
            className="body-450 max-w-md ko-tight"
            style={{ color: C.inkSoft, fontSize: 15, lineHeight: 1.7 }}
          >
            모든 프로그램은 학교 현장에 맞게 차시 · 인원 · 교구 수량을 조정해
            운영합니다. 단발성 특강부터 정규 자유학기 운영까지 가능합니다.
          </p>
        </div>

        {/* program rows — alternating asymmetric */}
        <div className="mt-20 md:mt-24 space-y-24 md:space-y-32">
          {groups.map((g, i) => (
            <ProgramRow key={g.key} g={g} reverse={i % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProgramRow({ g, reverse }) {
  return (
    <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
      {/* circle portrait */}
      <div className={`lg:col-span-5 ${reverse ? "lg:order-2" : ""}`}>
        <div className="relative mx-auto" style={{ maxWidth: 380 }}>
          <div
            className="portrait"
            style={{
              aspectRatio: "1 / 1",
              background: g.gradient,
            }}
          >
            <span className="ph-tag">{g.caption}</span>
          </div>

          {/* satellite */}
          <button aria-label={g.title} className="satellite" style={{ bottom: 30, right: -6 }}>
            <ArrowRight size={22} style={{ color: C.ink }} strokeWidth={2.2} />
          </button>

          {/* orbit arc — light pink curve */}
          <svg
            aria-hidden
            className="absolute pointer-events-none"
            style={{
              [reverse ? "left" : "right"]: "-40%",
              top: "20%",
              width: "120%",
              height: "70%",
              transform: reverse ? "scaleX(-1)" : "none",
            }}
            viewBox="0 0 400 300"
          >
            <path
              d="M 20 280 Q 200 0 380 200"
              stroke={C.pink}
              strokeWidth="1.2"
              fill="none"
              strokeDasharray="2 6"
              opacity="0.6"
            />
          </svg>
        </div>
      </div>

      {/* content */}
      <div className={`lg:col-span-7 ${reverse ? "lg:order-1" : ""}`}>
        <div className="display text-[12px] font-bold tracking-[0.18em]" style={{ color: g.tone }}>
          {g.tag}
        </div>
        <h3
          className="h-display ko-tight mt-3"
          style={{ fontSize: "clamp(1.5rem, 2.8vw, 2.1rem)", color: C.ink }}
        >
          {g.title}
        </h3>

        <ul className="mt-7 grid sm:grid-cols-2 gap-3">
          {g.items.map((p) => (
            <li
              key={p.name}
              className="p-5 transition-transform hover:-translate-y-1"
              style={{
                background: C.white,
                borderRadius: 24,
                border: "1px solid rgba(20,20,19,0.05)",
              }}
            >
              <div className="flex items-start justify-between gap-3">
                <div
                  className="text-[15px] font-bold ko-tight"
                  style={{ color: C.ink }}
                >
                  {p.name}
                </div>
                <span
                  className="grid place-items-center"
                  style={{
                    width: 28, height: 28,
                    borderRadius: 999,
                    background: g.bg,
                    color: g.tone,
                    flexShrink: 0,
                  }}
                >
                  <ArrowRight size={14} strokeWidth={2.4} />
                </span>
              </div>
              <p
                className="body-450 mt-2 ko-tight"
                style={{ color: C.inkSoft, fontSize: 13.5, lineHeight: 1.6 }}
              >
                {p.desc}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* =========================================================
   CASE STUDIES — pill stadium photo cards
   ========================================================= */
function CaseSection() {
  const cases = [
    {
      tag: "AI 크리에이터",
      school: "○○고등학교",
      grade: "고1 · 자유학년제 · 4차시",
      gradient: `radial-gradient(120% 90% at 30% 20%, ${C.pinkSoft} 0%, ${C.orangeSoft} 60%, ${C.canvas} 100%)`,
      tone: C.pink, bg: C.pinkSoft,
    },
    {
      tag: "드론 미션 비행",
      school: "○○중학교",
      grade: "중2 · 동아리 · 6차시",
      gradient: `radial-gradient(120% 90% at 70% 40%, ${C.blueSoft} 0%, ${C.mintSoft} 60%, ${C.canvas} 100%)`,
      tone: C.blue, bg: C.blueSoft,
    },
    {
      tag: "빅데이터 분석",
      school: "○○여자고등학교",
      grade: "고2 · 진로수업 · 3차시",
      gradient: `radial-gradient(120% 90% at 40% 60%, ${C.mintSoft} 0%, ${C.blueSoft} 60%, ${C.canvas} 100%)`,
      tone: C.mint, bg: C.mintSoft,
    },
    {
      tag: "3D 프린팅 메이커",
      school: "○○중학교",
      grade: "중3 · 자유학기 · 8차시",
      gradient: `radial-gradient(120% 90% at 60% 30%, ${C.orangeSoft} 0%, ${C.pinkSoft} 60%, ${C.canvas} 100%)`,
      tone: C.orange, bg: C.orangeSoft,
    },
    {
      tag: "AI 시나리오 작가",
      school: "○○고등학교",
      grade: "고1 · 진로특강 · 2차시",
      gradient: `radial-gradient(120% 90% at 30% 50%, ${C.pinkSoft} 0%, ${C.mintSoft} 60%, ${C.canvas} 100%)`,
      tone: C.pink, bg: C.pinkSoft,
    },
    {
      tag: "스마트시티 워크숍",
      school: "○○중학교",
      grade: "중1 · 창체 · 4차시",
      gradient: `radial-gradient(120% 90% at 50% 40%, ${C.blueSoft} 0%, ${C.orangeSoft} 60%, ${C.canvas} 100%)`,
      tone: C.blue, bg: C.blueSoft,
    },
  ];

  return (
    <section id="cases" className="py-24 md:py-32" style={{ background: C.lifted }}>
      <div className="mx-auto max-w-6xl px-5 md:px-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <div className="eyebrow">OPERATION ARCHIVE</div>
            <h2
              className="h-display ko-tight mt-4"
              style={{ fontSize: "clamp(1.9rem, 4vw, 3rem)", color: C.ink }}
            >
              실제 학교 현장에서
              <br />
              <span style={{ color: C.pink }}>운영된 사례.</span>
            </h2>
          </div>
          <p
            className="body-450 max-w-md ko-tight"
            style={{ color: C.inkSoft, fontSize: 15, lineHeight: 1.7 }}
          >
            학교명·학년·운영 차시 등 실제 운영 정보를 아카이브 형태로 정리합니다.
            (학교명 비공개 표기는 ○○으로 처리)
          </p>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {cases.map((c, i) => (
            <CaseCard key={i} c={c} />
          ))}
        </div>
      </div>
    </section>
  );
}

function CaseCard({ c }) {
  return (
    <article
      className="stadium transition-transform hover:-translate-y-1"
      style={{ background: c.gradient, aspectRatio: "3 / 4" }}
    >
      {/* tag chip */}
      <div className="absolute top-5 left-5">
        <span
          className="pill px-3 py-1.5 text-[12px] font-bold"
          style={{ background: C.white, color: c.tone }}
        >
          {c.tag}
        </span>
      </div>

      {/* satellite */}
      <button aria-label={c.school} className="satellite" style={{ top: 16, right: 16, width: 44, height: 44 }}>
        <ArrowRight size={18} style={{ color: C.ink }} strokeWidth={2.2} />
      </button>

      {/* bottom info */}
      <div
        className="absolute left-5 right-5 bottom-5 p-5"
        style={{
          background: "rgba(255,255,255,0.92)",
          backdropFilter: "blur(10px)",
          borderRadius: 24,
        }}
      >
        <div
          className="text-[16px] font-bold ko-tight"
          style={{ color: C.ink }}
        >
          {c.school}
        </div>
        <div
          className="body-450 mt-1 ko-tight"
          style={{ color: C.inkSoft, fontSize: 13 }}
        >
          {c.grade}
        </div>
      </div>

      {/* dot pattern overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(rgba(20,20,19,0.06) 1px, transparent 1px)",
          backgroundSize: "18px 18px",
          mixBlendMode: "multiply",
        }}
      />
    </article>
  );
}

/* =========================================================
   TEACHER GUIDE — process + features
   ========================================================= */
function TeacherSection() {
  const features = [
    "학교 방문형 출강",
    "강사 + 교구 일체 포함",
    "학년별 난이도 조정",
    "교과 연계 수업 설계",
    "자유학기·창체·동아리 운영",
    "결과물·활동 정리 발송",
  ];

  const steps = [
    { n: "01", title: "문의 접수", desc: "전화·메일·카톡으로 간단한 운영 정보 전달", tone: C.pink, bg: C.pinkSoft },
    { n: "02", title: "일정 협의", desc: "운영 학년 · 인원 · 교과 · 차시 협의", tone: C.blue, bg: C.blueSoft },
    { n: "03", title: "운영안 전달", desc: "맞춤 운영 계획서 · 견적 제공", tone: C.mint, bg: C.mintSoft },
    { n: "04", title: "출강 진행", desc: "강사 · 교구 학교 방문, 결과 정리 발송", tone: C.orange, bg: C.orangeSoft },
  ];

  return (
    <section id="teachers" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-6">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          {/* LEFT */}
          <div className="lg:col-span-5">
            <div className="eyebrow">FOR TEACHERS</div>
            <h2
              className="h-display ko-tight mt-4"
              style={{ fontSize: "clamp(1.9rem, 4vw, 3rem)", color: C.ink }}
            >
              담당 선생님이
              <br />
              <span style={{ color: C.pink }}>가장 편한 방식</span>으로,
              <br />
              운영해 드립니다.
            </h2>
            <p
              className="body-450 mt-6 ko-tight"
              style={{ color: C.inkSoft, fontSize: 15.5, lineHeight: 1.75 }}
            >
              담당 선생님이 따로 준비하실 것이 거의 없습니다. 필요한 강사 ·
              교구 · 운영안까지 모두 포함해 학교로 직접 찾아갑니다.
            </p>

            <div className="mt-9 flex flex-wrap gap-2">
              {features.map((f) => (
                <span key={f} className="feature-pill ko-tight" style={{ color: C.ink }}>
                  <span style={{ width: 6, height: 6, borderRadius: 999, background: C.pink, display: "inline-block" }} />
                  {f}
                </span>
              ))}
            </div>
          </div>

          {/* RIGHT — process */}
          <div className="lg:col-span-7">
            <div
              className="p-7 md:p-9"
              style={{
                background: C.lifted,
                borderRadius: 32,
                border: "1px solid rgba(20,20,19,0.05)",
              }}
            >
              <div className="display text-[12px] font-bold tracking-[0.2em]" style={{ color: C.inkSoft }}>
                · OPERATION PROCESS
              </div>
              <h3
                className="h-display mt-3 ko-tight"
                style={{ fontSize: 24, color: C.ink, fontWeight: 500 }}
              >
                문의부터 출강까지, 4단계
              </h3>

              <ol className="mt-8 space-y-3">
                {steps.map((s) => (
                  <li
                    key={s.n}
                    className="grid grid-cols-[auto_1fr_auto] items-center gap-4 p-4 md:p-5 transition-transform hover:translate-x-1"
                    style={{
                      background: C.white,
                      borderRadius: 9999,
                      border: "1px solid rgba(20,20,19,0.05)",
                    }}
                  >
                    <div
                      className="display text-[12px] font-extrabold rounded-full grid place-items-center"
                      style={{
                        width: 44, height: 44,
                        background: s.bg,
                        color: s.tone,
                        letterSpacing: "0.05em",
                      }}
                    >
                      {s.n}
                    </div>
                    <div className="min-w-0">
                      <div
                        className="text-[15.5px] font-bold ko-tight"
                        style={{ color: C.ink }}
                      >
                        {s.title}
                      </div>
                      <div
                        className="body-450 ko-tight"
                        style={{ color: C.inkSoft, fontSize: 13, marginTop: 2 }}
                      >
                        {s.desc}
                      </div>
                    </div>
                    <ArrowRight size={16} style={{ color: C.inkSoft }} />
                  </li>
                ))}
              </ol>

              <a href="#contact" className="btn-ink mt-7">
                지금 운영 문의
                <ArrowRight size={15} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   ABOUT — dark ink section
   ========================================================= */
function AboutSection() {
  return (
    <section
      id="about"
      className="py-24 md:py-36 relative overflow-hidden"
      style={{ background: C.ink, color: C.canvas }}
    >
      {/* subtle background dots */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(rgba(255,255,255,0.04) 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        }}
      />

      <div className="relative mx-auto max-w-5xl px-5 md:px-6 text-center">
        <div className="inline-flex items-center gap-2">
          <span style={{ width: 8, height: 8, borderRadius: 999, background: C.pink, display: "inline-block" }} />
          <span
            className="display text-[13px] font-bold tracking-[0.2em]"
            style={{ color: "rgba(255,255,255,0.7)" }}
          >
            ABOUT FUTURE CANVAS
          </span>
        </div>

        <h2
          className="h-display mt-7 ko-tight"
          style={{ fontSize: "clamp(2.1rem, 5vw, 4rem)", color: C.canvas }}
        >
          기술을 배우는 교육이 아닌,
          <br />
          <span style={{ color: C.pink }}>미래 사회를 이해하는 교육</span>을
          <br />
          만듭니다.
        </h2>

        <p
          className="body-450 mt-8 max-w-2xl mx-auto ko-tight"
          style={{ color: "rgba(255,255,255,0.75)", fontSize: 16.5, lineHeight: 1.85 }}
        >
          퓨쳐캔버스는 학생이 자신의 미래를 그릴 수 있도록 돕는
          AI 기반 미래교육 전문기업입니다. 학교 현장에서 직접 운영하는
          실습 중심 진로교육을 통해, 학생이 기술을 사용해 자신의 가능성을
          표현하는 경험을 제공합니다.
        </p>

        <div className="mt-12 inline-flex items-center gap-3">
          <span
            className="pill px-5 py-2.5 text-[13px] font-bold"
            style={{
              background: "rgba(255,255,255,0.08)",
              border: "1px solid rgba(255,255,255,0.16)",
              color: C.canvas,
              letterSpacing: "0.05em",
            }}
          >
            DRAW YOUR DREAM
          </span>
          <a
            href="#contact"
            className="pill px-5 py-2.5 text-[13px] font-bold inline-flex items-center gap-2"
            style={{ background: C.canvas, color: C.ink, letterSpacing: "-0.01em" }}
          >
            함께 만들어가기 <ArrowRight size={14} />
          </a>
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   CONTACT
   ========================================================= */
function ContactSection() {
  const [form, setForm] = useState({
    school: "", name: "", phone: "", program: "", message: "",
  });
  const [sent, setSent] = useState(false);
  const submit = () => { setSent(true); setTimeout(() => setSent(false), 2500); };

  const channels = [
    { icon: <MessageCircle size={20} />, label: "카카오톡 채널", value: "@퓨쳐캔버스", tone: C.orange, bg: C.orangeSoft },
    { icon: <Phone size={20} />, label: "전화 문의", value: "02-000-0000", tone: C.pink, bg: C.pinkSoft },
    { icon: <Mail size={20} />, label: "이메일", value: "hello@futurecanvas.kr", tone: C.blue, bg: C.blueSoft },
  ];

  return (
    <section id="contact" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-6">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-14">
          {/* LEFT */}
          <div className="lg:col-span-5">
            <div className="eyebrow">CONTACT</div>
            <h2
              className="h-display ko-tight mt-4"
              style={{ fontSize: "clamp(1.9rem, 4vw, 3rem)", color: C.ink }}
            >
              가장 편한 채널로
              <br />
              <span style={{ color: C.pink }}>편하게 문의</span>해 주세요.
            </h2>
            <p
              className="body-450 mt-5 ko-tight"
              style={{ color: C.inkSoft, fontSize: 15.5, lineHeight: 1.75 }}
            >
              평일 09:00 ~ 18:00 운영. 카카오톡 · 전화 · 이메일 어느 채널이든
              가장 편하신 방법으로 연락 주시면 빠르게 회신드립니다.
            </p>

            <ul className="mt-9 space-y-3">
              {channels.map((ch) => (
                <li
                  key={ch.label}
                  className="flex items-center gap-4 p-4 md:p-5"
                  style={{
                    background: C.lifted,
                    borderRadius: 9999,
                    border: "1px solid rgba(20,20,19,0.05)",
                  }}
                >
                  <span
                    className="grid place-items-center flex-shrink-0"
                    style={{
                      width: 48, height: 48,
                      borderRadius: 9999,
                      background: ch.bg,
                      color: ch.tone,
                    }}
                  >
                    {ch.icon}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="display text-[11px] font-bold tracking-[0.18em]" style={{ color: C.slate }}>
                      {ch.label}
                    </div>
                    <div className="text-[16px] font-bold ko-tight mt-0.5" style={{ color: C.ink }}>
                      {ch.value}
                    </div>
                  </div>
                  <ArrowRight size={18} style={{ color: C.inkSoft }} />
                </li>
              ))}
            </ul>
          </div>

          {/* RIGHT — form */}
          <div className="lg:col-span-7">
            <div
              className="p-7 md:p-9"
              style={{
                background: C.lifted,
                borderRadius: 32,
                border: "1px solid rgba(20,20,19,0.05)",
              }}
            >
              <div className="display text-[12px] font-bold tracking-[0.2em]" style={{ color: C.inkSoft }}>
                · QUICK INQUIRY
              </div>
              <h3
                className="h-display mt-3 ko-tight"
                style={{ fontSize: 24, color: C.ink, fontWeight: 500 }}
              >
                30초 만에 운영 문의 보내기
              </h3>

              <div className="mt-7 grid sm:grid-cols-2 gap-4">
                <Field label="학교명" v={form.school} onV={(v) => setForm({ ...form, school: v })} ph="예) ○○고등학교" />
                <Field label="담당자 성함" v={form.name} onV={(v) => setForm({ ...form, name: v })} ph="예) 김선생" />
                <Field label="연락처" v={form.phone} onV={(v) => setForm({ ...form, phone: v })} ph="010-0000-0000" />
                <Field label="희망 프로그램" v={form.program} onV={(v) => setForm({ ...form, program: v })} ph="예) AI 크리에이터, 드론" />
              </div>

              <div className="mt-4">
                <label className="display text-[11px] font-bold tracking-[0.18em] block mb-2" style={{ color: C.slate }}>
                  운영 요청 내용
                </label>
                <textarea
                  rows={4}
                  className="pill-textarea ko-tight"
                  placeholder="학년 / 인원 / 희망 차시 / 운영 시기 등 간단히 적어주세요."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                />
              </div>

              <button onClick={submit} className="btn-ink mt-7" type="button">
                {sent ? "문의가 접수되었습니다 ✓" : "문의 보내기"}
                {!sent && <ArrowRight size={15} />}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({ label, v, onV, ph }) {
  return (
    <div>
      <label className="display text-[11px] font-bold tracking-[0.18em] block mb-2" style={{ color: C.slate }}>
        {label}
      </label>
      <input
        className="pill-input ko-tight"
        placeholder={ph}
        value={v}
        onChange={(e) => onV(e.target.value)}
      />
    </div>
  );
}

/* =========================================================
   FOOTER — ink black, conversational H2 + 4 columns
   ========================================================= */
function Footer() {
  return (
    <footer style={{ background: C.ink, color: C.canvas }}>
      <div className="mx-auto max-w-6xl px-5 md:px-6 pt-20 md:pt-28 pb-14">
        {/* large conversational headline */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 mb-16">
          <div className="lg:col-span-7">
            <div className="display text-[13px] font-bold tracking-[0.2em] inline-flex items-center gap-2" style={{ color: "rgba(255,255,255,0.7)" }}>
              <span style={{ width: 8, height: 8, borderRadius: 999, background: C.pink, display: "inline-block" }} />
              GET IN TOUCH
            </div>
            <h2
              className="h-display mt-5 ko-tight"
              style={{ fontSize: "clamp(1.9rem, 4vw, 3rem)" }}
            >
              학교에서 운영을 고민 중이라면,
              <br />
              <span style={{ color: C.pink }}>언제든 연락 주세요.</span>
            </h2>
          </div>
          <div className="lg:col-span-5 flex lg:justify-end items-end">
            <a
              href="#contact"
              className="pill px-6 py-3 inline-flex items-center gap-2 text-[14px] font-bold"
              style={{ background: C.canvas, color: C.ink }}
            >
              운영 문의 보내기
              <ArrowRight size={15} />
            </a>
          </div>
        </div>

        {/* 4-col link grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-10 pt-12" style={{ borderTop: "1px solid rgba(255,255,255,0.12)" }}>
          <FooterCol
            title="ABOUT"
            links={["회사 소개", "운영 원칙", "강사 소개", "보도/문의"]}
          />
          <FooterCol
            title="PROGRAMS"
            links={["AI Creative", "Future Tech", "Digital Literacy", "Maker"]}
          />
          <FooterCol
            title="SUPPORT"
            links={["교사용 안내", "운영 절차", "FAQ", "운영 사례"]}
          />
          <div>
            <div className="display text-[12px] font-bold tracking-[0.2em]" style={{ color: "rgba(255,255,255,0.55)" }}>
              CONTACT
            </div>
            <ul className="mt-4 space-y-2.5 text-[14px] body-450" style={{ color: "rgba(255,255,255,0.8)" }}>
              <li className="flex items-center gap-2"><Phone size={14} /> 02-000-0000</li>
              <li className="flex items-center gap-2"><Mail size={14} /> hello@futurecanvas.kr</li>
              <li className="flex items-center gap-2"><MessageCircle size={14} /> @퓨쳐캔버스</li>
            </ul>

            <div className="mt-5 flex items-center gap-2">
              {[Globe, Globe, Globe].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="grid place-items-center"
                  style={{
                    width: 36, height: 36,
                    borderRadius: 9999,
                    border: "1px solid rgba(255,255,255,0.2)",
                    color: C.canvas,
                  }}
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* bottom row */}
        <div className="mt-14 pt-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4" style={{ borderTop: "1px solid rgba(255,255,255,0.12)" }}>
          <div className="flex items-center gap-3">
            <LogoSymbol size={26} />
            <span className="display text-[13px] font-bold" style={{ color: C.canvas, letterSpacing: "-0.02em" }}>
              FUTURE CANVAS · 퓨쳐캔버스
            </span>
          </div>
          <div className="flex items-center gap-4 text-[12px] body-450" style={{ color: "rgba(255,255,255,0.55)" }}>
            <span>© {new Date().getFullYear()} Future Canvas</span>
            <span>·</span>
            <a href="#">개인정보처리방침</a>
            <a
              href="#"
              className="ml-2 inline-flex items-center gap-2 px-4 py-1.5 pill"
              style={{ border: "1px solid rgba(255,255,255,0.3)", color: C.canvas }}
            >
              KR / 한국어 <ChevronDown size={13} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }) {
  return (
    <div>
      <div className="display text-[12px] font-bold tracking-[0.2em]" style={{ color: "rgba(255,255,255,0.55)" }}>
        {title}
      </div>
      <ul className="mt-4 space-y-2.5 text-[14px] body-450" style={{ color: "rgba(255,255,255,0.8)" }}>
        {links.map((l) => (
          <li key={l}>
            <a href="#" className="inline-flex items-center gap-1.5 hover:text-white transition-colors">
              {l}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
