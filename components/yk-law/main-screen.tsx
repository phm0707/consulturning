"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import { cn } from "@/lib/utils"
import { CheckCircle2, Users, ClipboardList, Mail, Zap, Scale, ShieldCheck, FileText } from "lucide-react"

interface MainScreenProps {
  showToast: boolean
}

const SLIDE_DURATION = 5000

// ─── 슬라이드 데이터 ──────────────────────────────────────────────
type Accent = "green" | "amber" | "blue" | "slate"

interface Slide {
  id: string
  section: string
  accent: Accent
  content: React.ReactNode
}

// 각 섹션별 슬라이드 컴포넌트들
function IntroStatSlide() {
  const stats = [
    { num: "3,200+", label: "이혼 사건 수행" },
    { num: "15년+",  label: "분야 전문 경험" },
    { num: "150+",   label: "전문 변호사"    },
  ]
  return (
    <SlideLayout
      eyebrow="YK 법무법인 소개"
      accent="green"
      icon={<Users className="w-5 h-5 text-[var(--yk-green-2)]" />}
    >
      <p className="text-[15px] text-[var(--yk-text-2)] leading-[1.7] mb-6">
        담당 변호사 혼자가 아닌,<br />
        <span className="font-bold text-[var(--yk-text-1)] text-[17px]">전문 이혼 팀 전체</span>가 사건을 검토합니다.
      </p>
      <div className="grid grid-cols-3 gap-2">
        {stats.map((s, i) => (
          <div key={i} className="bg-[var(--yk-green-light-2)] rounded-xl py-4 px-1 text-center">
            <span className="block text-[28px] font-extrabold text-[var(--yk-green)] tracking-[-0.03em] leading-none">{s.num}</span>
            <span className="block text-[11px] text-[var(--yk-green-3)] mt-1.5 leading-[1.4]">{s.label}</span>
          </div>
        ))}
      </div>
    </SlideLayout>
  )
}

function IntroPointsSlide() {
  const points = [
    { icon: ClipboardList, text: "오늘 상담이 최선의 결과로 이어지도록", sub: "모든 상황을 다각도로 분석해 가장 유리한 방향을 제시합니다" },
    { icon: Mail,          text: "상담 후 절차 안내 자료를 정리해 전달", sub: "다음 단계를 명확히 안내해 드립니다" },
  ]
  return (
    <SlideLayout
      eyebrow="YK 법무법인 소개"
      accent="green"
      icon={<ClipboardList className="w-5 h-5 text-[var(--yk-green-2)]" />}
    >
      <p className="text-[15px] text-[var(--yk-text-2)] leading-[1.7] mb-5">
        단순한 법률 조언을 넘어<br />
        <span className="font-bold text-[var(--yk-text-1)] text-[17px]">의뢰인 맞춤 전략</span>을 수립합니다.
      </p>
      <div className="space-y-3">
        {points.map((p, i) => (
          <div key={i} className="flex items-start gap-3 bg-[var(--yk-bg-2)] rounded-xl px-4 py-4 border border-[var(--yk-border)]">
            <div className="w-8 h-8 rounded-lg bg-[var(--yk-green-light)] flex items-center justify-center flex-shrink-0 mt-0.5">
              <p.icon className="w-4 h-4 text-[var(--yk-green-2)]" />
            </div>
            <div>
              <p className="text-[13.5px] font-semibold text-[var(--yk-text-1)] leading-[1.5]">{p.text}</p>
              <p className="text-[12px] text-[var(--yk-text-2)] mt-0.5 leading-[1.5]">{p.sub}</p>
            </div>
          </div>
        ))}
      </div>
    </SlideLayout>
  )
}

function ProcessSpeedSlide() {
  return (
    <SlideLayout
      eyebrow="진행 절차"
      accent="amber"
      icon={<Zap className="w-5 h-5 text-[#c87800]" />}
    >
      <div className="relative overflow-hidden bg-gradient-to-br from-[var(--yk-green)] to-[#2a5a3a] rounded-2xl p-5">
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">
              <Zap className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="text-[11px] text-white/70 font-medium tracking-wide">YK만의 프로세스</span>
          </div>
          <div className="flex items-end gap-3 mb-3">
            <div>
              <div className="text-white/60 text-xs mb-0.5">일반적인 소요 시간</div>
              <div className="text-white/80 text-2xl font-bold line-through decoration-white/40 tracking-tight">평균 45주</div>
            </div>
            <svg className="w-5 h-5 text-white/50 mb-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
            <div>
              <div className="text-[#90EE90] text-xs mb-0.5 font-medium">YK 법무법인</div>
              <div className="text-white text-3xl font-bold tracking-tight">20주 이내</div>
            </div>
          </div>
          <p className="text-white/70 text-xs leading-relaxed">
            고객님이 빠르게 안심할 수 있도록,<br/>
            체계적인 프로세스로 신속하게 진행합니다.
          </p>
        </div>
        <div className="absolute -right-6 -top-6 w-32 h-32 bg-white/5 rounded-full" />
        <div className="absolute -right-2 -bottom-8 w-24 h-24 bg-white/5 rounded-full" />
      </div>
    </SlideLayout>
  )
}

function ProcessStepsSlide() {
  const steps = [
    { num: "01", title: "심층상담",       desc: "고객과의 심층 상담 후\n목표를 수립합니다.",            dur: "1일"    },
    { num: "02", title: "사건팀 구성",    desc: "즉각적인 사건회의를 통해\n전략을 수립합니다.",          dur: "3~5일"  },
    { num: "03", title: "서면 작성·기일", desc: "심도있는 서면 작성 후\n변론·조정기일에 출석합니다.",    dur: "3~7일"  },
    { num: "04", title: "종결 및 지원",   desc: "사건 종결 이후에도\n원스톱 서비스를 지원합니다.",       dur: "5~10일" },
  ]
  return (
    <SlideLayout
      eyebrow="진행 절차"
      accent="amber"
      icon={<ClipboardList className="w-5 h-5 text-[#c87800]" />}
    >
      <p className="text-[15px] text-[var(--yk-text-2)] leading-[1.7] mb-4">
        4단계의 명확한 프로세스로<br />
        <span className="font-bold text-[var(--yk-text-1)] text-[17px]">투명하게 진행</span>됩니다.
      </p>
      <div className="grid grid-cols-2 gap-2">
        {steps.map((s, i) => (
          <div key={i} className={cn(
            "rounded-xl px-3.5 py-3.5 border",
            i === 0
              ? "bg-[var(--yk-green)] border-[var(--yk-green)]"
              : "bg-[var(--yk-bg-2)] border-[var(--yk-border)]"
          )}>
            <p className={cn("text-[10px] font-bold mb-1", i === 0 ? "text-white/60" : "text-[var(--yk-text-3)]")}>{s.num}</p>
            <p className={cn("text-[13.5px] font-bold leading-tight mb-1", i === 0 ? "text-white" : "text-[var(--yk-text-1)]")}>{s.title}</p>
            <p className={cn("text-[10px] mt-1.5 font-semibold", i === 0 ? "text-white/60" : "text-[var(--yk-green-3)]")}>{s.dur}</p>
          </div>
        ))}
      </div>
    </SlideLayout>
  )
}

function CasesSlide() {
  const cases = [
    { category: "협의이혼", title: "원만한 협의이혼 성공",  result: "전부 승소", dur: "45일" },
    { category: "재판이혼", title: "양육권 전면 확보",       result: "전부 승소", dur: "4개월" },
    { category: "재산분할", title: "복잡한 재산관계 정리",   result: "일부 승소", dur: "3개월" },
  ]
  return (
    <SlideLayout
      eyebrow="관련 사례 125건"
      accent="slate"
      icon={<Scale className="w-5 h-5 text-[var(--yk-text-2)]" />}
    >
      <p className="text-[15px] text-[var(--yk-text-2)] leading-[1.65] mb-3">
        실제 승소 사례로 증명된<br />
        <span className="font-bold text-[var(--yk-text-1)] text-[17px]">YK의 실력</span>을 확인하세요.
      </p>
      <div className="space-y-2">
        {cases.map((c, i) => (
          <div key={i} className="flex items-center gap-3 bg-[var(--yk-bg-2)] rounded-xl px-3.5 py-3 border border-[var(--yk-border)]">
            <div className="flex-1">
              <div className="flex items-center gap-1.5 mb-0.5">
                <span className="text-[10px] text-[var(--yk-green-2)] bg-[var(--yk-green-light)] px-2 py-0.5 rounded-full font-semibold">{c.category}</span>
                <span className="text-[10px] text-[var(--yk-text-3)]">{c.dur}</span>
              </div>
              <p className="text-[13.5px] font-bold text-[var(--yk-text-1)]">{c.title}</p>
            </div>
            <div className="text-right flex-shrink-0">
              <Scale className="w-3.5 h-3.5 text-[var(--yk-green-3)] mb-0.5 ml-auto" />
              <p className="text-[11px] font-bold text-[var(--yk-green-2)]">{c.result}</p>
            </div>
          </div>
        ))}
      </div>
    </SlideLayout>
  )
}

function TrustSlide() {
  const points = [
    { icon: ShieldCheck, title: "100% 비밀 보장",       sub: "가족·지인에게도 방문 사실이 알려지지 않습니다" },
    { icon: FileText,    title: "당일 선임 가능",        sub: "시급한 사안은 계약 즉시 전담팀이 투입됩니다"   },
  ]
  return (
    <SlideLayout
      eyebrow="FAQ · 자주 묻는 질문"
      accent="blue"
      icon={<ShieldCheck className="w-5 h-5 text-[#2a4aaa]" />}
    >
      <p className="text-[15px] text-[var(--yk-text-2)] leading-[1.65] mb-3">
        상담 전 가장 많이 궁금해하시는<br />
        <span className="font-bold text-[var(--yk-text-1)] text-[17px]">두 가지</span>를 먼저 답해드립니다.
      </p>
      <div className="space-y-2.5">
        {points.map((p, i) => (
          <div key={i} className="flex items-start gap-3 bg-[#eef2ff] rounded-xl px-4 py-3.5 border border-[#c7d2f8]">
            <div className="w-8 h-8 rounded-lg bg-[#dde5ff] flex items-center justify-center flex-shrink-0 mt-0.5">
              <p.icon className="w-4 h-4 text-[#2a4aaa]" />
            </div>
            <div>
              <p className="text-[15px] font-bold text-[#1a2e6e] leading-[1.4]">{p.title}</p>
              <p className="text-[12px] text-[#4a5a9e] mt-0.5 leading-[1.5]">{p.sub}</p>
            </div>
          </div>
        ))}
      </div>
    </SlideLayout>
  )
}

function FeeSlide() {
  return (
    <SlideLayout
      eyebrow="FAQ · 비용 안내"
      accent="blue"
      icon={<FileText className="w-5 h-5 text-[#2a4aaa]" />}
    >
      <p className="text-[15px] text-[var(--yk-text-2)] leading-[1.65] mb-3">
        선임 비용은 사건 유형과 복잡도에 따라<br />
        <span className="font-bold text-[var(--yk-text-1)] text-[17px]">개별적으로 산정</span>됩니다.
      </p>
      <div className="space-y-2">
        {[
          { label: "착수금",      desc: "상담 후 사안 파악 기반 산정" },
          { label: "성공보수",    desc: "결과에 따른 투명한 구조"     },
          { label: "숨겨진 비용", desc: "없음 — 사전에 모두 안내"     },
        ].map((item, i) => (
          <div key={i} className="flex items-center justify-between bg-[#eef2ff] rounded-xl px-4 py-3 border border-[#c7d2f8]">
            <span className="text-[14px] font-bold text-[#1a2e6e]">{item.label}</span>
            <span className="text-[12px] text-[#4a5a9e]">{item.desc}</span>
          </div>
        ))}
      </div>
    </SlideLayout>
  )
}

// ─── 공통 슬라이드 레이아웃 ──────────────────────────────────────
const pillColors: Record<Accent, { bg: string; text: string; dot: string; iconBg: string }> = {
  green: { bg: "bg-[var(--yk-green-light)]",  text: "text-[var(--yk-green-2)]", dot: "bg-[var(--yk-green-2)]",  iconBg: "bg-[var(--yk-green-light)]"  },
  amber: { bg: "bg-[#fff3d6]",                 text: "text-[#7a4f00]",           dot: "bg-[#d48800]",            iconBg: "bg-[#fff3d6]"                 },
  blue:  { bg: "bg-[#dde5ff]",                 text: "text-[#1a2e6e]",           dot: "bg-[#2a4aaa]",            iconBg: "bg-[#dde5ff]"                 },
  slate: { bg: "bg-[var(--yk-bg-2)]",          text: "text-[var(--yk-text-2)]",  dot: "bg-[var(--yk-text-3)]",   iconBg: "bg-[var(--yk-bg-2)]"          },
}

function SlideLayout({
  eyebrow, accent, icon, children,
}: {
  eyebrow: string
  accent: Accent
  icon: React.ReactNode
  children: React.ReactNode
}) {
  const p = pillColors[accent]
  return (
    <div className="flex flex-col h-full min-h-full px-5 pb-2 md:px-10 lg:px-16 justify-center py-4">
      {/* Eyebrow pill */}
      <div className={cn("inline-flex items-center gap-2 self-start rounded-full pl-2 pr-3.5 py-1 mb-4", p.bg)}>
        <div className={cn("w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0", p.iconBg)}>
          {icon}
        </div>
        <span className={cn("text-[11px] font-semibold tracking-wide", p.text)}>{eyebrow}</span>
      </div>
      {children}
    </div>
  )
}

// ─── 슬라이드 목록 ────────────────────────────────────────────────
const SLIDES = [
  { id: "intro-stat",     accent: "green" as Accent, el: <IntroStatSlide />    },
  { id: "intro-points",   accent: "green" as Accent, el: <IntroPointsSlide />  },
  { id: "process-speed",  accent: "amber" as Accent, el: <ProcessSpeedSlide /> },
  { id: "process-steps",  accent: "amber" as Accent, el: <ProcessStepsSlide /> },
  { id: "cases",          accent: "slate" as Accent, el: <CasesSlide />        },
  { id: "trust",          accent: "blue"  as Accent, el: <TrustSlide />        },
  { id: "fee",            accent: "blue"  as Accent, el: <FeeSlide />          },
]

const progressColors: Record<Accent, string> = {
  green: "bg-[var(--yk-green)]",
  amber: "bg-[#d48800]",
  blue:  "bg-[#2a4aaa]",
  slate: "bg-[var(--yk-text-2)]",
}

// ─── MainScreen ──────────────────────────────────────────────────
export function MainScreen({ showToast }: MainScreenProps) {
  const [current, setCurrent]   = useState(0)
  const [animKey, setAnimKey]   = useState(0)
  const [direction, setDirection] = useState<"left" | "right">("left")
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const touchStartX = useRef<number | null>(null)
  const total = SLIDES.length

  const advance = useCallback((idx: number, dir: "left" | "right") => {
    setDirection(dir)
    setAnimKey(k => k + 1)
    setCurrent(idx)
  }, [])

  const next = useCallback(() => {
    setCurrent(c => { const n = (c + 1) % total; advance(n, "left"); return c })
  }, [advance, total])

  // next를 직접 setInterval에 연결하면 stale closure 문제 → ref 패턴
  const currentRef = useRef(current)
  currentRef.current = current

  const startTimer = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current)
    intervalRef.current = setInterval(() => {
      const n = (currentRef.current + 1) % total
      advance(n, "left")
      setCurrent(n)
    }, SLIDE_DURATION)
  }, [advance, total])

  useEffect(() => {
    startTimer()
    return () => { if (intervalRef.current) clearInterval(intervalRef.current) }
  }, [startTimer])

  const goTo = (i: number) => {
    advance(i, i > currentRef.current ? "left" : "right")
    setCurrent(i)
    startTimer()
  }

  const handlePrev = () => {
    const n = (currentRef.current - 1 + total) % total
    advance(n, "right")
    setCurrent(n)
    startTimer()
  }
  const handleNext = () => {
    const n = (currentRef.current + 1) % total
    advance(n, "left")
    setCurrent(n)
    startTimer()
  }

  const handleTouchStart = (e: React.TouchEvent) => { touchStartX.current = e.touches[0].clientX }
  const handleTouchEnd   = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return
    const diff = touchStartX.current - e.changedTouches[0].clientX
    if (Math.abs(diff) > 40) { diff > 0 ? handleNext() : handlePrev() }
    touchStartX.current = null
  }

  const slide = SLIDES[current]
  const progColor = progressColors[slide.accent]

  return (
    <div className="flex flex-col h-[678px] md:h-auto md:min-h-[560px]">
      {/* Header */}
      <div className="bg-[var(--yk-green)] text-white px-5 py-5 md:px-10 md:py-7 lg:px-16 flex-shrink-0">
        <div className="text-[10px] tracking-[0.16em] text-white/50 mb-1">YK 법무법인</div>
        <div className="text-[13px] text-white/75">김철수님</div>
        <div className="text-[18px] md:text-xl font-semibold leading-[1.4] mt-0.5 tracking-[-0.02em]">
          이혼, 저희가 끝까지 함께하겠습니다
        </div>
      </div>

      {/* Toast */}
      <div className={cn(
        "absolute bottom-4 left-3.5 right-3.5 bg-[rgba(20,48,32,0.95)] text-white rounded-2xl px-4 py-3.5 z-50 flex items-center gap-3 transition-all duration-300 shadow-lg",
        showToast ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
      )}>
        <div className="w-8 h-8 rounded-full bg-[#4ade80]/20 flex items-center justify-center flex-shrink-0">
          <CheckCircle2 className="w-4 h-4 text-[#4ade80]" />
        </div>
        <strong className="font-semibold text-[13px]">동의가 완료되었습니다</strong>
      </div>

      {/* Slide */}
      <div
        className="flex-1 relative overflow-hidden bg-white"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div
          key={animKey}
          className="absolute inset-0 overflow-y-auto"
          style={{
            animation: `${direction === "left" ? "ykFromRight" : "ykFromLeft"} 300ms cubic-bezier(0.32,0.72,0,1) forwards`,
          }}
        >
          {slide.el}
        </div>
      </div>

      {/* Bottom controls */}
      <div className="flex-shrink-0 bg-white border-t border-[var(--yk-border-2)] px-5 pt-3 pb-5 md:px-10 lg:px-16">
        {/* Progress bars */}
        <div className="flex gap-[3px] mb-3">
          {SLIDES.map((s, i) => (
            <button
              key={s.id}
              onClick={() => goTo(i)}
              className="flex-1 h-[3px] rounded-full overflow-hidden bg-[var(--yk-border)] relative"
            >
              {i === current && (
                <div
                  key={`prog-${animKey}`}
                  className={cn("absolute inset-y-0 left-0 rounded-full", progColor)}
                  style={{ animation: `ykProgress ${SLIDE_DURATION}ms linear forwards` }}
                />
              )}
              {i < current && (
                <div className={cn("absolute inset-0 rounded-full opacity-30", progColor)} />
              )}
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between">
          <button
            onClick={handlePrev}
            className="text-[12px] text-[var(--yk-text-3)] px-2 py-1.5 rounded-lg hover:bg-[var(--yk-bg-2)] transition-colors active:opacity-60 select-none"
          >
            ← 이전
          </button>
          <span className="text-[11px] text-[var(--yk-text-3)] tabular-nums">
            {current + 1} / {total}
          </span>
          <button
            onClick={handleNext}
            className="text-[12px] text-[var(--yk-green)] font-semibold px-2 py-1.5 rounded-lg hover:bg-[var(--yk-green-light)] transition-colors active:opacity-60 select-none"
          >
            다음 →
          </button>
        </div>
      </div>

      <style>{`
        @keyframes ykFromRight {
          from { transform: translateX(48px); opacity: 0; }
          to   { transform: translateX(0);    opacity: 1; }
        }
        @keyframes ykFromLeft {
          from { transform: translateX(-48px); opacity: 0; }
          to   { transform: translateX(0);     opacity: 1; }
        }
        @keyframes ykProgress {
          from { width: 0%; }
          to   { width: 100%; }
        }
      `}</style>
    </div>
  )
}