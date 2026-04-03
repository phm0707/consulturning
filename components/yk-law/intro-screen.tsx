"use client"

import { ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { IntroContent } from "@/components/yk-law/intro-content"

interface IntroScreenProps {
  currentStep: number
  onNextClick: () => void
}

export function IntroScreen({ currentStep, onNextClick }: IntroScreenProps) {
  return (
    <div className="flex flex-col h-[678px] md:h-auto md:min-h-[560px] bg-white">
      {/* Header */}
      <div className="bg-[var(--yk-green)] px-6 py-7 md:px-10 md:py-10 lg:px-16 lg:py-12 relative overflow-hidden flex-shrink-0">
        {/* Decorative circles */}
        <div className="absolute w-[200px] h-[200px] rounded-full bg-white/[0.04] -right-12 -top-15" />
        <div className="absolute w-[120px] h-[120px] rounded-full bg-white/[0.04] right-8 top-10" />

        <div className="relative z-10">
          <div className="text-[10px] md:text-xs tracking-[0.16em] text-white/50 mb-2.5">
            YK 법무법인
          </div>
          <div className="text-sm md:text-base text-white/75 mb-1.5">
            김철수님
          </div>
          <div className="text-[22px] md:text-2xl lg:text-3xl font-semibold text-white leading-[1.4] tracking-[-0.02em]">
            이혼,<br className="md:hidden" />
            <span className="hidden md:inline"> </span>저희가 끝까지<br className="md:hidden" />
            <span className="hidden md:inline"> </span>함께하겠습니다
          </div>
        </div>
      </div>

      {/* Step Bar */}
      <div className="flex items-center gap-1.5 px-6 py-3.5 bg-white border-b border-[var(--yk-border-2)] flex-shrink-0">
        {[0, 1, 2].map((step) => (
          <div
            key={step}
            className={cn(
              "h-1.5 rounded-full transition-all duration-300",
              step < currentStep && "w-1.5 bg-[var(--yk-green-2)] opacity-40",
              step === currentStep && "w-5 bg-[var(--yk-green)]",
              step > currentStep && "w-1.5 bg-[var(--yk-border)]"
            )}
          />
        ))}
        <span className="text-[11px] text-[var(--yk-text-3)] ml-1">
          {currentStep + 1} / 3 · 법인 소개
        </span>
      </div>

      {/* Body - Scrollable */}
      <div className="flex-1 overflow-y-auto px-5 pt-4 pb-4 md:px-10 lg:px-16">
        <IntroContent />
      </div>

      {/* Bottom Button */}
      <div className="px-5 py-3.5 pb-6 bg-white border-t border-[var(--yk-border-2)] flex-shrink-0 md:px-10 lg:px-16">
        <button
          onClick={onNextClick}
          className="w-full bg-[var(--yk-green)] text-white rounded-[14px] py-4 text-[15px] font-semibold tracking-[-0.01em] flex items-center justify-center gap-2 transition-all active:opacity-90 active:scale-[0.99] hover:bg-[var(--yk-green-2)]"
        >
          다음
        </button>
      </div>
    </div>
  )
}
