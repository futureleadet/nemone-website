import './globals.css'

export const metadata = {
  title: 'NEMONE | AI가 만든 시간, 제주가 채우는 삶',
  description: 'LLM RAG와 AI Agent로 새로운 가치를 창조하는 AI 혁신 기업',
}

export default function RootLayout({ children }) {
  return (
    <html lang="ko" className="scroll-smooth">
      <body className="antialiased">{children}</body>
    </html>
  )
}