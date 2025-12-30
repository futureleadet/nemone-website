'use client'

import { Cpu, ChevronDown, ArrowRight } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-cyan-950">
        <div className="absolute inset-0 opacity-20">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute bg-cyan-400 rounded-full"
              style={{
                width: Math.random() * 4 + 1 + 'px',
                height: Math.random() * 4 + 1 + 'px',
                top: Math.random() * 100 + '%',
                left: Math.random() * 100 + '%',
                animation: `float ${Math.random() * 10 + 10}s infinite ease-in-out`,
                animationDelay: Math.random() * 5 + 's'
              }}
            />
          ))}
        </div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 max-w-5xl py-20">
        <div className="mb-6 inline-block">
          <Cpu className="w-12 h-12 sm:w-16 sm:h-16 text-cyan-400 animate-pulse" />
        </div>
        <h1 className="text-4xl sm:text-6xl md:text-8xl font-bold mb-6 tracking-tight leading-tight">
          AI가 만든 시간,<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
            제주가 채우는 삶
          </span>
        </h1>
        <p className="text-lg sm:text-xl md:text-2xl text-slate-300 mb-4 tracking-wide">
          Technology Meets Humanity
        </p>
        <p className="text-sm sm:text-base md:text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed mb-12">
          LLM RAG와 AI Agent로 새로운 가치를 창조하고,<br className="hidden sm:block" />
          제주에서 인간 본연의 의미를 탐구합니다
        </p>
        <a 
          href="#about" 
          className="inline-flex items-center gap-2 bg-cyan-500 text-slate-950 px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold hover:bg-cyan-400 transition text-sm sm:text-base"
        >
          Explore More
          <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
        </a>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce hidden md:block">
        <ChevronDown className="w-8 h-8 text-cyan-400" />
      </div>
    </section>
  )
}