'use client'

import { Globe, Utensils, Plane, Home, Code } from 'lucide-react'

export default function Business() {
  const businesses = [
    {
      icon: Globe,
      title: "채널 사업부",
      subtitle: "Channel Division",
      desc: "AI 자동화와 공공 빅데이터 기반 정보성 콘텐츠 제작·유통"
    },
    {
      icon: Utensils,
      title: "F&B 사업부",
      subtitle: "Food & Beverage",
      desc: "글로벌 미식 탐험대 - 음식과 요리 중심의 미디어 생태계"
    },
    {
      icon: Plane,
      title: "여행 사업부",
      subtitle: "Travel Division",
      desc: "LLM RAG 기반 초개인화 여행 AI 큐레이션 서비스"
    },
    {
      icon: Home,
      title: "제주 사업부",
      subtitle: "Jeju Division",
      desc: "와랑스튜디오 중심의 워케이션·힐링 공간 및 콘텐츠"
    },
    {
      icon: Code,
      title: "기술 사업부",
      subtitle: "Technology Division",
      desc: "AI 기술 R&D, 외주 개발 및 솔루션 컨설팅"
    }
  ]

  return (
    <section id="business" className="py-16 sm:py-20 md:py-32 px-4 sm:px-6 bg-slate-950">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 sm:mb-16 md:mb-20">
          <div className="text-cyan-400 text-xs sm:text-sm font-semibold mb-4 tracking-wider">
            BUSINESS DIVISIONS
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 leading-tight">
            5개 사업부가 만드는<br />새로운 가치 생태계
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {businesses.map((business, index) => {
            const Icon = business.icon
            return (
              <div
                key={index}
                className="group bg-slate-900/50 backdrop-blur border border-slate-800 rounded-2xl p-6 sm:p-8 hover:bg-slate-800/50 hover:border-cyan-500/50 transition-all duration-300 hover:scale-105"
              >
                <div className="text-cyan-400 mb-4 group-hover:scale-110 transition-transform">
                  <Icon className="w-6 h-6 sm:w-8 sm:h-8" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold mb-2">{business.title}</h3>
                <div className="text-slate-400 text-xs sm:text-sm mb-4">{business.subtitle}</div>
                <p className="text-slate-300 leading-relaxed text-sm sm:text-base">{business.desc}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}