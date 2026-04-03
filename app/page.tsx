"use client"

import { useState } from "react"
import { IntroScreen } from "@/components/yk-law/intro-screen"
import { MainScreen } from "@/components/yk-law/main-screen"
import { ConsentSheet } from "@/components/yk-law/consent-sheet"

export default function YKLawPage() {
  const [currentScreen, setCurrentScreen] = useState<"intro" | "main">("intro")
  const [showConsent, setShowConsent] = useState(false)
  const [currentStep, setCurrentStep] = useState(0)
  const [showToast, setShowToast] = useState(false)

  const handleNextClick = () => {
    setCurrentStep(1)
    setShowConsent(true)
  }

  const handleAgree = () => {
    setShowConsent(false)
    setCurrentScreen("main")
    setTimeout(() => {
      setShowToast(true)
      setTimeout(() => setShowToast(false), 1500)
    }, 300)
  }

  const handleRefuse = () => {
    setShowConsent(false)
    setCurrentScreen("main")
  }

  return (
    <div className="min-h-screen bg-[#dde3db] flex items-start justify-center p-4 md:p-8 lg:p-12">
      <div className="w-full max-w-[340px] md:max-w-[600px] lg:max-w-[800px] xl:max-w-[1000px]">
        {/* Phone Frame for Mobile, Card for larger screens */}
        <div className="relative bg-white rounded-[42px] md:rounded-3xl overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.18),0_4px_12px_rgba(0,0,0,0.08)] border border-black/[0.08] min-h-[710px] md:min-h-[600px]">
          {/* Status Bar - Mobile only */}
          <div className="md:hidden bg-[var(--yk-green)] text-white/85 text-[11px] px-6 py-2.5 flex justify-between items-center">
            <span>9:41</span>
            <span className="text-[10px] tracking-[0.12em] opacity-70">YK LAW</span>
            <span>●●●</span>
          </div>

          {/* Screens */}
          <div className="relative">
            {currentScreen === "intro" && (
              <IntroScreen 
                currentStep={currentStep} 
                onNextClick={handleNextClick} 
              />
            )}
            {currentScreen === "main" && (
              <MainScreen showToast={showToast} />
            )}
          </div>

          {/* Consent Sheet */}
          <ConsentSheet
            isOpen={showConsent}
            onClose={() => setShowConsent(false)}
            onAgree={handleAgree}
            onRefuse={handleRefuse}
          />
        </div>
      </div>
    </div>
  )
}
