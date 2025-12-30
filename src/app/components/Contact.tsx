export default function Contact() {
  return (
    <section id="contact" className="py-16 sm:py-20 md:py-32 px-4 sm:px-6 bg-slate-900">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl font-bold mb-8 sm:mb-12">Contact Us</h2>
        <div className="grid sm:grid-cols-2 gap-6 sm:gap-8 text-left">
          <div className="bg-slate-800/50 p-6 sm:p-8 rounded-2xl border border-slate-700">
            <h3 className="text-lg sm:text-xl font-bold mb-4 text-cyan-400">본사</h3>
            <p className="text-slate-300 mb-2 text-sm sm:text-base">제주시 한경면 낙천리 1235번지</p>
            <p className="text-slate-400 text-xs sm:text-sm">Jeju, South Korea</p>
          </div>
          <div className="bg-slate-800/50 p-6 sm:p-8 rounded-2xl border border-slate-700">
            <h3 className="text-lg sm:text-xl font-bold mb-4 text-cyan-400">대표</h3>
            <p className="text-slate-300 mb-2 text-sm sm:text-base">정환석</p>
            <p className="text-slate-400 text-xs sm:text-sm">IT 대기업 30년 경력</p>
          </div>
        </div>
      </div>
    </section>
  )
}