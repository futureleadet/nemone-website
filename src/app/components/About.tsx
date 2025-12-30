'use client'

import { Cpu } from 'lucide-react'

export default function About() {
  return (
    <section id="about" className="py-16 sm:py-20 md:py-32 px-4 sm:px-6 bg-slate-900">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8 sm:gap-12 md:gap-16 items-center">
          {/* Left: AI Visual */}
          <div className="relative order-2 md:order-1">
            <div className="aspect-square bg-gradient-to-br from-cyan-500/20 to-blue-600/20 rounded-3xl overflow-hidden border border-cyan-500/30">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative w-40 h-40 sm:w-48 sm:h-48 md:w-64 md:h-64">
                  {[...Array(3)].map((_, i) => (
                    <div
                      key={i}
                      className="absolute inset-0 border-2 border-cyan-400/30 rounded-full animate-ping"
                      style={{
                        animationDuration: `${3 + i}s`,
                        animationDelay: `${i * 0.5}s`
                      }}
                    />
                  ))}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Cpu className="w-20 h-20 sm:w-24 sm:h-24 md:w-32 md:h-32 text-cyan-400" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Content */}
          <div className="order-1 md:order-2">
            <div className="text-cyan-400 text-xs sm:text-sm font-semibold mb-4 tracking-wider">
              ABOUT NEMONE
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 leading-tight">
              기술로 시간을 만들고,<br />
              제주에서 본질을 탐구합니다
            </h2>
            <div className="space-y-4 sm:space-y-6 text-slate-300 leading-relaxed text-sm sm:text-base">
              <p>
                네모네는 LLM RAG와 AI Agent 기술로 새로운 가치를 창조하는 AI 혁신 기업입니다.
              </p>
              <p>
                하지만 우리의 목적은 단순한 자동화가 아닙니다. AI가 만들어낸 시간을 통해 인간이 본연의 삶을 회복하고, 진정한 가치를 탐구하도록 돕습니다.
              </p>
              <p>
                제주 중산간 와랑스튜디오를 거점으로, 우리는 디지털과 자연, 기술과 인간성의 조화를 실험합니다.
              </p>
            </div>

            {/* Company Info */}
            <div className="mt-8 sm:mt-12 grid grid-cols-2 gap-4 sm:gap-6">
              <div className="bg-slate-800/50 p-4 sm:p-6 rounded-xl border border-slate-700">
                <div className="text-cyan-400 text-xs sm:text-sm mb-2">Founded</div>
                <div className="text-lg sm:text-xl md:text-2xl font-bold">2024. 02. 14</div>
              </div>
              <div className="bg-slate-800/50 p-4 sm:p-6 rounded-xl border border-slate-700">
                <div className="text-cyan-400 text-xs sm:text-sm mb-2">Location</div>
                <div className="text-lg sm:text-xl md:text-2xl font-bold">Jeju, Korea</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}