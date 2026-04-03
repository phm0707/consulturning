"use client"

import { Users, ClipboardList, Mail } from "lucide-react"
import { cn } from "@/lib/utils"

interface IntroContentProps {
  variant?: "full" | "compact"
}

export function IntroContent({ variant = "full" }: IntroContentProps) {
  const stats = [
    { num: "3,200+", label: "이혼\n사건 수행" },
    { num: "15년+", label: "분야\n전문 경험" },
    { num: "150+", label: "전문\n변호사" },
  ]

  const points = [
    {
      icon: Users,
      title: "담당 변호사 혼자가 아닌 전문 이혼 팀 전체가 검토합니다",
      sub: "사건마다 전문 팀이 함께 전략을 수립합니다",
    },
    {
      icon: ClipboardList,
      title: "오늘 상담이 최선의 결과로 이어지도록 돕겠습니다",
      sub: "모든 상황을 다각도로 분석하여 의뢰인에게 가장 유리한 방향을 제시합니다",
    },
    {
      icon: Mail,
      title: "상담 후 절차 안내 자료를 정리해 전달드립니다",
      sub: "다음 단계를 명확히 안내해 드립니다",
    },
  ]

  return (
    <div className={cn(variant === "full" ? "" : "")}>
      {/* Stats Row */}
      <div className="grid grid-cols-3 gap-2 mb-4">
        {stats.map((stat, i) => (
          <div
            key={i}
            className="bg-[var(--yk-green-light-2)] rounded-xl py-3.5 px-1.5 text-center"
          >
            <span className="block text-lg md:text-xl font-bold text-[var(--yk-green)] tracking-[-0.02em]">
              {stat.num}
            </span>
            <span className="block text-[10px] md:text-xs text-[var(--yk-green-3)] mt-0.5 whitespace-pre-line leading-[1.4]">
              {stat.label}
            </span>
          </div>
        ))}
      </div>

      {/* Points List */}
      <div className="border border-[var(--yk-border)] rounded-[14px] overflow-hidden">
        {points.map((point, i) => (
          <div
            key={i}
            className={cn(
              "flex items-start gap-3 px-4 py-3.5 bg-white",
              i < points.length - 1 && "border-b border-[var(--yk-border-2)]"
            )}
          >
            <div className="w-7 h-7 rounded-lg bg-[var(--yk-green-light)] flex items-center justify-center flex-shrink-0">
              <point.icon className="w-4 h-4 text-[var(--yk-green-2)]" />
            </div>
            <div className="text-[12.5px] md:text-sm text-[var(--yk-text-1)] leading-[1.55] pt-1">
              {point.title}
              <span className="text-[var(--yk-text-2)] text-[11px] md:text-xs block mt-0.5">
                {point.sub}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
