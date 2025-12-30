'use client'

import { Home, ArrowRight } from 'lucide-react'

export default function Warang() {
  return (
    <section id="warang" className="py-16 sm:py-20 md:py-32 px-4 sm:px-6 bg-gradient-to-b from-slate-900 to-amber-950">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8 sm:gap-12 md:gap-16 items-center">
          <div className="order-2 md:order-1">
            <div className="text-amber-400 text-xs sm:text-sm font-semibold mb-4 tracking-wider">
              WARANG STUDIO
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 leading-tight">
              바람이 머무는 곳,<br />
              <span className="text-amber-400">와랑스튜디오</span>
            </h2>
            <p className="text-slate-300 leading-relaxed mb-6 text-sm sm:text-base">
              제주 서쪽 중산간, 창작과 휴식을 위한 워케이션 스튜디오. 감각적인 건축과 인테리어 속에서 집중하여 창작과 업무를 할 수 있고, 고즈넉한 휴식과 힐링을 함께 할 수 있는 곳입니다.
            </p>
            <div className="space-y-3 sm:space-y-4 mb-8">
              {['자쿠지형 독채', '제주공항 1시간 이내', '주변 맛집 & 예술가 마을', '무료 주차 가능'].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-amber-400 rounded-full flex-shrink-0"></div>
                  <span className="text-slate-300 text-sm sm:text-base">{item}</span>
                </div>
              ))}
            </div>
            <a 
              href="https://naver.me/FDGH15XY" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-amber-500 text-slate-950 px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold hover:bg-amber-400 transition text-sm sm:text-base"
            >
              예약하기
              <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
            </a>
          </div>

          <div className="relative order-1 md:order-2">
            <div className="aspect-[4/3] bg-slate-800 rounded-3xl overflow-hidden border border-amber-500/30">
              <div className="absolute inset-0 flex items-center justify-center">
                <Home className="w-24 h-24 sm:w-32 sm:h-32 text-amber-400/30" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-slate-950 to-transparent p-4 sm:p-6">
                <p className="text-xs sm:text-sm text-slate-300">제주시 한경면 낙천리 1235번지</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}