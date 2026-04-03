"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import { CheckCircle2, ChevronRight, Scale } from "lucide-react"
import { IntroContent } from "./intro-content"

interface MainScreenProps {
  showToast: boolean
}

const tabs = ["소개", "절차", "관련 사례", "FAQ"]

export function MainScreen({ showToast }: MainScreenProps) {
  const [activeTab, setActiveTab] = useState(0)

  return (
    <div className="flex flex-col h-[678px] md:h-auto md:min-h-[560px]">
      {/* Header */}
      <div className="bg-[var(--yk-green)] text-white px-5 py-5 md:px-10 md:py-8 lg:px-16 flex-shrink-0">
        <div className="text-[10px] md:text-xs tracking-[0.16em] text-white/50 mb-1.5">
          YK 법무법인
        </div>
        <div className="text-[13px] md:text-base text-white/75">김철수님</div>
        <div className="text-[19px] md:text-xl lg:text-2xl font-semibold leading-[1.4] mt-1 tracking-[-0.02em]">
          이혼, 저희가<br className="md:hidden" />
          <span className="hidden md:inline"> </span>끝까지 함께하겠습니다
        </div>
      </div>

      {/* Toast - Bottom */}
      <div
        className={cn(
          "absolute bottom-4 left-3.5 right-3.5 md:left-8 md:right-8 bg-[rgba(20,48,32,0.95)] text-white rounded-2xl px-4 py-3.5 z-50 backdrop-blur-md flex items-center gap-3 transition-all duration-300 shadow-lg",
          showToast
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-4 pointer-events-none"
        )}
      >
        <div className="w-8 h-8 rounded-full bg-[#4ade80]/20 flex items-center justify-center flex-shrink-0">
          <CheckCircle2 className="w-4.5 h-4.5 text-[#4ade80]" />
        </div>
        <div className="flex-1">
          <strong className="font-semibold block text-[13px]">동의가 완료되었습니다</strong>
        </div>
      </div>

      {/* Tab Bar */}
      <div className="flex border-b border-[var(--yk-border-2)] bg-white flex-shrink-0 px-4 md:px-10 lg:px-16">
        {tabs.map((tab, i) => (
          <button
            key={tab}
            onClick={() => setActiveTab(i)}
            className={cn(
              "flex-1 text-center py-3 text-xs md:text-sm cursor-pointer border-b-2 -mb-px transition-colors",
              activeTab === i
                ? "text-[var(--yk-green)] border-[var(--yk-green)] font-semibold"
                : "text-[var(--yk-text-3)] border-transparent"
            )}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab Content - Scrollable */}
      <div className="flex-1 overflow-y-auto bg-white pb-6">
        {activeTab === 0 && <IntroTab />}
        {activeTab === 1 && <ProcessTab />}
        {activeTab === 2 && <CasesTab />}
        {activeTab === 3 && <FaqTab />}
      </div>
    </div>
  )
}

function IntroTab() {
  return (
    <div className="p-4 md:p-8 lg:px-16">
      <IntroContent />
    </div>
  )
}

function ProcessTab() {
  const steps = [
    {
      num: "01",
      title: "심층상담",
      desc: "고객과의 심층 상담을 진행합니다.\n상담 후 목표를 수립합니다.",
      duration: "1일",
    },
    {
      num: "02",
      title: "사건팀 구성",
      desc: "이혼·가사 사건팀을 구성합니다.\n즉각적인 사건회의를 통해 전략을 수립합니다.",
      duration: "3~5일",
    },
    {
      num: "03",
      title: "서면 작성 및 기일 출석",
      desc: "준비된 전략에 따라 심도있는 서면을 작성합니다.\n변론기일, 조정기일에 출석합니다.",
      duration: "3~7일",
    },
    {
      num: "04",
      title: "종결 및 지원",
      desc: "고객과 지속적인 소통으로 고객 만족 서비스를 제공합니다.\n사건 종결 이후에도 원스톱 서비스를 지원합니다.",
      duration: "5~10일",
    },
  ]

  return (
    <div className="p-4 md:p-8 lg:px-16">
      {/* Speed Highlight Banner */}
      <div className="relative overflow-hidden bg-gradient-to-br from-[var(--yk-green)] to-[#2a5a3a] rounded-2xl p-5 mb-5">
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">
              <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <span className="text-[11px] text-white/70 font-medium tracking-wide">YK만의 프로세스</span>
          </div>
          <div className="flex items-end gap-3">
            <div>
              <div className="text-white/60 text-xs mb-0.5">일반적인 소요 시간</div>
              <div className="text-white/80 text-xl font-medium line-through decoration-white/40">평균 45주</div>
            </div>
            <svg className="w-5 h-5 text-white/50 mb-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
            <div>
              <div className="text-[#90EE90] text-xs mb-0.5 font-medium">YK 법무법인</div>
              <div className="text-white text-3xl font-bold tracking-tight">20주 이내</div>
            </div>
          </div>
          <p className="text-white/70 text-xs mt-3 leading-relaxed">
            고객님이 빠르게 안심할 수 있도록,<br/>
            체계적인 프로세스로 신속하게 진행합니다.
          </p>
        </div>
        {/* Background decoration */}
        <div className="absolute -right-6 -top-6 w-32 h-32 bg-white/5 rounded-full" />
        <div className="absolute -right-2 -bottom-8 w-24 h-24 bg-white/5 rounded-full" />
      </div>

      {/* Process Steps */}
      <div className="space-y-0">
        {steps.map((step, i) => (
          <div key={i} className="relative flex gap-4">
            {/* Timeline */}
            <div className="flex flex-col items-center">
              <div className={cn(
                "w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold z-10",
                i === 0 
                  ? "bg-[var(--yk-green)] text-white" 
                  : "bg-[var(--yk-green-light)] text-[var(--yk-green)]"
              )}>
                {step.num}
              </div>
              {i < steps.length - 1 && (
                <div className="w-[2px] h-full bg-[var(--yk-border)] flex-1 my-1" />
              )}
            </div>

            {/* Content */}
            <div className={cn(
              "flex-1 pb-5",
              i === steps.length - 1 && "pb-0"
            )}>
              <div className="flex items-center justify-between mb-1.5">
                <h3 className="text-[15px] font-semibold text-[var(--yk-text-1)]">{step.title}</h3>
                <span className="text-[11px] text-[var(--yk-green)] bg-[var(--yk-green-light)] px-2 py-0.5 rounded-full font-medium">
                  {step.duration}
                </span>
              </div>
              <p className="text-xs text-[var(--yk-text-2)] leading-[1.7] whitespace-pre-line">
                {step.desc}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Note */}
      <div className="mt-5 p-4 bg-[var(--yk-bg-2)] rounded-xl border border-[var(--yk-border)]">
        <div className="flex items-start gap-2.5">
          <div className="w-5 h-5 rounded-full bg-[var(--yk-green-light)] flex items-center justify-center flex-shrink-0 mt-0.5">
            <CheckCircle2 className="w-3 h-3 text-[var(--yk-green)]" />
          </div>
          <p className="text-xs text-[var(--yk-text-2)] leading-relaxed">
            <span className="text-[var(--yk-text-1)] font-medium">모든 과정은 의뢰인 맞춤으로 설계됩니다.</span><br />
            복잡한 사안의 경우 일정이 조정될 수 있으며, 담당 변호사가 사전에 안내해 드립니다.
          </p>
        </div>
      </div>
    </div>
  )
}

function CasesTab() {
  const cases = [
    {
      category: "협의이혼",
      title: "원만한 협의이혼 성공",
      result: "전부 승소",
      desc: "감정적 대립이 심했던 상황에서 전략적 협상을 통해 의뢰인이 원하는 조건으로 합의를 이끌어냈습니다.",
      duration: "45일 소요",
    },
    {
      category: "재판이혼",
      title: "양육권 전면 확보",
      result: "전부 승소",
      desc: "상대측의 강력한 양육권 주장에 철저한 증거 준비와 논리적 변론으로 대응하여 완전 승소했습니다.",
      duration: "4개월 소요",
    },
    {
      category: "재산분할",
      title: "복잡한 재산관계 정리",
      result: "일부 승소",
      desc: "숨겨진 재산을 추적하고 정확한 기여도를 입증하여 의뢰인에게 유리한 재산분할을 확보했습니다.",
      duration: "3개월 소요",
    },
  ]

  return (
    <div className="p-4 md:p-8 lg:px-16">
      {/* Summary Banner */}
      <div className="flex items-center gap-3 p-3.5 bg-[var(--yk-bg-2)] rounded-xl mb-4">
        <div className="w-9 h-9 rounded-full bg-[var(--yk-green-light)] flex items-center justify-center flex-shrink-0">
          <Scale className="w-4 h-4 text-[var(--yk-green)]" />
        </div>
        <div>
          <div className="text-[13px] font-semibold text-[var(--yk-text-1)]">
            관련 사례 <span className="text-[var(--yk-green)]">125건</span>
          </div>
          <div className="text-[11px] text-[var(--yk-text-2)]">
            이혼·가사 분야 주요 사례
          </div>
        </div>
      </div>

      {/* Cases */}
      <div className="space-y-3">
        {cases.map((item, i) => (
          <div 
            key={i} 
            className="bg-white border border-[var(--yk-border)] rounded-2xl overflow-hidden flex"
          >
            {/* Content */}
            <div className="flex-1 p-4">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[10px] font-medium text-[var(--yk-green)] bg-[var(--yk-green-light)] px-2 py-0.5 rounded-full">
                  {item.category}
                </span>
                <span className="text-[10px] text-[var(--yk-text-3)]">{item.duration}</span>
              </div>
              <h3 className="text-[14px] font-semibold text-[var(--yk-text-1)] mb-1.5">
                {item.title}
              </h3>
              <p className="text-[12px] text-[var(--yk-text-2)] leading-[1.6]">
                {item.desc}
              </p>
            </div>

            {/* Right result sidebar */}
            <div className="w-[72px] bg-gradient-to-b from-[var(--yk-green)] to-[#2a5a3a] flex flex-col items-center justify-center py-4 flex-shrink-0">
              <Scale className="w-4 h-4 text-white/70 mb-2" />
              <div className="text-[11px] font-semibold text-white text-center leading-tight">
                {item.result.split(' ')[0]}<br/>{item.result.split(' ')[1]}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom note */}
      <p className="text-[11px] text-[var(--yk-text-3)] text-center mt-4 leading-relaxed">
        실제 사례를 바탕으로 재구성되었으며,<br/>
        개인정보 보호를 위해 일부 내용이 익명화 되었습니다.
      </p>
    </div>
  )
}

function FaqTab() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const faqs = [
    {
      q: "변호사 선임 비용은 얼마인가요?",
      a: "선임 비용은 사건 유형과 복잡도에 따라 개별적으로 산정됩니다. 상담을 통해 사안을 파악한 후 착수금과 성공보수 구조를 명확히 안내해 드리며, 숨겨진 비용 없이 투명하게 진행됩니다.",
    },
    {
      q: "오늘 상담 후 바로 사건을 맡길 수 있나요?",
      a: "네, 가능합니다. 상담을 통해 충분한 신뢰가 생기셨다면 당일 바로 선임 계약을 진행하실 수 있습니다. 특히 가압류나 증거 보전 등 시급한 대처가 필요한 사안의 경우, 계약 즉시 전담팀이 투입되어 신속하게 법적 보호 조치를 시작합니다.",
    },
    {
      q: "상담 내용은 비밀이 보장되나요?",
      a: "이혼 및 가사 사건은 매우 내밀한 영역인 만큼, 철저한 비밀 보장을 최우선으로 하고 있습니다. 변호사법상 비밀유지 의무를 엄격히 준수하며, 가족이나 지인이라 할지라도 본인의 동의 없이는 방문 사실조차 절대 알 수 없으니 안심하고 모든 상황을 편하게 말씀해 주셔도 됩니다.",
    },
    {
      q: "상담 시간은 얼마나 되나요?",
      a: "의뢰인의 이야기를 충분히 듣고 정확한 맞춤 전략을 세우기 위해, 기본 상담은 보통 1시간 내외로 심도 있게 진행됩니다. 단순한 사실 확인을 넘어 겪고 계신 어려움까지 깊이 경청하는 시간이며, 얽힌 사안이 많아 추가 시간이 필요할 경우 부담을 느끼시지 않도록 사전에 미리 안내해 드리고 있습니다.",
    },
  ]

  return (
    <div className="p-4 md:p-8 lg:px-16">
      {faqs.map((faq, i) => (
        <div
          key={i}
          className={cn(
            "py-3.5 cursor-pointer",
            i < faqs.length - 1 && "border-b border-[var(--yk-border-2)]"
          )}
          onClick={() => setOpenIndex(openIndex === i ? null : i)}
        >
          <div className="flex justify-between items-center gap-2">
            <span className="text-[13px] md:text-sm text-[var(--yk-text-1)] leading-[1.45] flex-1">
              {faq.q}
            </span>
            <ChevronRight
              className={cn(
                "w-4 h-4 text-[var(--yk-text-3)] flex-shrink-0 transition-transform duration-200",
                openIndex === i && "rotate-90"
              )}
            />
          </div>
          <div
            className={cn(
              "text-xs md:text-sm text-[var(--yk-text-2)] leading-[1.7] mt-2.5 transition-all duration-200",
              openIndex === i ? "block" : "hidden"
            )}
          >
            {faq.a}
          </div>
        </div>
      ))}
    </div>
  )
}
