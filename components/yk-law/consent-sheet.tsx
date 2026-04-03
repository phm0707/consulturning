"use client"

import { useState, useEffect, useRef } from "react"
import { cn } from "@/lib/utils"
import { ChevronRight } from "lucide-react"

interface ConsentSheetProps {
  isOpen: boolean
  onClose: () => void
  onAgree: () => void
  onRefuse: () => void
}

export function ConsentSheet({ isOpen, onClose, onAgree, onRefuse }: ConsentSheetProps) {
  const [showRefusePanel, setShowRefusePanel] = useState(false)
  const agreePanelRef = useRef<HTMLDivElement>(null)
  const refusePanelRef = useRef<HTMLDivElement>(null)
  const [panelHeight, setPanelHeight] = useState<number>(0)

  useEffect(() => {
    if (isOpen) {
      setShowRefusePanel(false)
      // Calculate initial height
      requestAnimationFrame(() => {
        if (agreePanelRef.current) {
          setPanelHeight(agreePanelRef.current.offsetHeight)
        }
      })
    }
  }, [isOpen])

  useEffect(() => {
    if (showRefusePanel && refusePanelRef.current) {
      setPanelHeight(refusePanelRef.current.offsetHeight)
    } else if (!showRefusePanel && agreePanelRef.current) {
      setPanelHeight(agreePanelRef.current.offsetHeight)
    }
  }, [showRefusePanel])

  if (!isOpen) return null

  return (
    <div
      className="absolute inset-0 bg-black/40 rounded-[42px] md:rounded-3xl flex items-end z-50 animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-t-[22px] w-full px-5 pt-4 pb-8 md:px-10 md:pb-10 animate-in slide-in-from-bottom duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Handle */}
        <div className="w-8 h-1 bg-[var(--yk-border)] rounded-full mx-auto mb-5" />

        {/* Badge */}
        <div className="inline-flex items-center gap-1.5 bg-[var(--yk-green-light)] rounded-full px-3 py-1.5 mb-3.5">
          <div className="w-1.5 h-1.5 rounded-full bg-[var(--yk-green-2)]" />
          <span className="text-[11px] text-[var(--yk-green-2)] font-medium">
            꼭 필요한 동의만 요청드려요
          </span>
        </div>

        {/* Panels Container */}
        <div
          className="relative overflow-hidden transition-[height] duration-350 ease-[cubic-bezier(0.32,0.72,0,1)]"
          style={{ height: panelHeight || "auto" }}
        >
          {/* Agree Panel */}
          <div
            ref={agreePanelRef}
            className={cn(
              "w-full transition-all duration-350 ease-[cubic-bezier(0.32,0.72,0,1)]",
              showRefusePanel
                ? "absolute top-0 left-0 -translate-x-full opacity-0 pointer-events-none"
                : "relative translate-x-0 opacity-100"
            )}
          >
            <div className="text-[17px] font-bold text-[var(--yk-text-1)] mb-1.5 tracking-[-0.02em]">
              안전하고 정확한 상담을 위해 필수 항목만 모았어요
            </div>
            <div className="text-xs text-[var(--yk-text-2)] leading-[1.6] mb-4">
              더 정확한 상담을 위해 아래 두 가지 동의가 필요합니다.
            </div>

            {/* Consent Items */}
            <div className="border border-[var(--yk-border)] rounded-[10px] overflow-hidden mb-3.5">
              {[ 
                "개인정보 수집·이용 동의",
                "상담 내용 녹음 및 활용 동의",
              ].map((item, i) => (
                <div
                  key={i}
                  className={cn(
                    "flex items-center justify-between px-3.5 py-3.5 bg-white",
                    i === 0 && "border-b border-[var(--yk-border-2)]"
                  )}
                >
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] text-[var(--yk-green-2)] bg-[var(--yk-green-light)] rounded px-2 py-0.5 font-semibold whitespace-nowrap">
                      필수
                    </span>
                    <span className="text-[12.5px] text-[var(--yk-text-1)]">{item}</span>
                  </div>
                  <ChevronRight className="w-3.5 h-3.5 text-[var(--yk-text-3)]" />
                </div>
              ))}
            </div>

            <button
              onClick={onAgree}
              className="w-full bg-[var(--yk-green)] text-white rounded-[14px] py-4 text-[15px] font-bold tracking-[-0.01em] transition-all active:opacity-90 active:scale-[0.99] hover:bg-[var(--yk-green-2)]"
            >
              동의하고 둘러보기
            </button>
            <button
              onClick={() => setShowRefusePanel(true)}
              className="block w-full text-center text-[11px] text-[var(--yk-text-3)] mt-3 underline underline-offset-[3px] cursor-pointer hover:text-[var(--yk-text-2)]"
            >
              동의하지 않으시려면 여기를 눌러주세요
            </button>
          </div>

          {/* Refuse Panel */}
          <div
            ref={refusePanelRef}
            className={cn(
              "w-full transition-all duration-350 ease-[cubic-bezier(0.32,0.72,0,1)]",
              showRefusePanel
                ? "relative translate-x-0 opacity-100"
                : "absolute top-0 left-0 translate-x-full opacity-0 pointer-events-none"
            )}
          >
            <div className="text-[17px] font-bold text-[var(--yk-text-1)] mb-1.5 tracking-[-0.02em]">
              동의하지 않으셔도 괜찮습니다
            </div>
            <div className="text-xs text-[var(--yk-text-2)] leading-[1.6] mb-6">
              녹음 없이도 상담은 진행됩니다. 다만 팀 전체 검토가 어려울 수 있습니다.
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setShowRefusePanel(false)}
                className="flex-1 py-3.5 rounded-xl text-[13px] font-semibold bg-[var(--yk-bg-2)] text-[var(--yk-text-2)] border border-[var(--yk-border)] transition-opacity active:opacity-85 hover:bg-[var(--yk-border-2)]"
              >
                다시 생각하기
              </button>
              <button
                onClick={onRefuse}
                className="flex-[1.5] py-3.5 rounded-xl text-[13px] font-semibold bg-[var(--yk-green)] text-white transition-opacity active:opacity-85 hover:bg-[var(--yk-green-2)]"
              >
                동의없이 진행
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
