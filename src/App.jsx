import './index.css'
import bg from './assets/GoGreenv2.webp'
import logo from './assets/logoGogreen.jpeg'
import { useEffect, useRef } from 'react'
import Lenis from 'lenis'
import Reveal from './Reveal'

const developers = [
  { name: 'Mark Justin Canuel', role: 'Lead Developer', initials: 'MJ' },
  { name: 'John Denrick Alday', role: 'Developer', initials: 'JD' },
  { name: 'Carl Justin Familara', role: 'Developer', initials: 'CJ' },
]

function App() {
  const containerRef = useRef(null)
  const isMobile = window.innerWidth < 768

  useEffect(() => {
    if (isMobile) return
    const lenis = new Lenis({
      wrapper: containerRef.current,
      content: containerRef.current,
      orientation: 'horizontal',
      gestureOrientation: 'both',
      smoothWheel: true,
      lerp: 0.08,
    })
    function raf(time) { lenis.raf(time); requestAnimationFrame(raf) }
    requestAnimationFrame(raf)
    return () => lenis.destroy()
  }, [])

  return (
    <>
      {/* ── DESKTOP ── */}
      <div ref={containerRef} className="hidden md:flex flex-row no-scrollbar overflow-x-scroll overflow-y-hidden h-screen fresh-bg">

        {/* Section 1 — Hero */}
        <div className="flex-none w-screen h-screen flex flex-col items-center justify-center relative overflow-hidden">
          <div className="dot-pattern absolute inset-0 opacity-40" />
          <div className="absolute top-[-80px] right-[-80px] w-96 h-96 bg-green-200 opacity-60 rounded-full blur-3xl" />
          <div className="absolute bottom-[-60px] left-[-60px] w-80 h-80 bg-emerald-200 opacity-50 rounded-full blur-3xl" />

          {/* nav badge */}
          <div className="absolute top-8 left-1/2 -translate-x-1/2">
            <div className="glass rounded-full px-5 py-2 flex items-center gap-2 shadow-sm">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span className="text-green-800 text-sm font-semibold tracking-wide">GoGreen App</span>
            </div>
          </div>

          <Reveal delay={0}>
            <div className="card-shadow rounded-4xl overflow-hidden mt-10 border-3 border-white/10">
              <img src={bg} alt="GoGreen App" className="w-[900px] h-[520px] object-cover" />
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="mt-6 text-green-500 text-xs tracking-widest uppercase font-semibold">
              Scroll to explore
            </p>
          </Reveal>
        </div>

        {/* Section 2 — Download */}
        <div className="flex-none w-screen h-screen flex items-center justify-center relative overflow-hidden">
          <div className="dot-pattern absolute inset-0 opacity-40" />
          <div className="absolute top-[-100px] left-[-80px] w-96 h-96 bg-green-200 opacity-50 rounded-full blur-3xl" />
          <div className="absolute bottom-[-80px] right-[-80px] w-80 h-80 bg-emerald-100 opacity-60 rounded-full blur-3xl" />

          <div className="glass card-shadow rounded-3xl p-14 flex flex-col items-center gap-6 text-center max-w-md w-full mx-4 relative">
            <Reveal delay={0}>
              <img src={logo} alt="GoGreen Logo" className="w-20 h-20 rounded-2xl object-cover shadow-md" />
            </Reveal>
            <Reveal delay={0.1}>
              <h1 className="text-5xl font-extrabold text-green-900 tracking-tight">GoGreen</h1>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="text-green-700 text-base leading-relaxed">
                A smarter way to go green.<br />Download the Android app and start today.
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <a
                href="https://drive.google.com/uc?export=download&id=11Tttxh7uI8UR1o_uNUyTOmeQYf9UVDnC"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-glow mt-2 inline-flex items-center gap-3 bg-green-500 hover:bg-green-600 text-white font-semibold text-base px-8 py-4 rounded-2xl transition-all duration-300"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M12 12v6m0 0l-3-3m3 3l3-3M12 4v8" />
                </svg>
                Download APK
              </a>
            </Reveal>
            <Reveal delay={0.4}>
              <p className="text-green-400 text-xs font-medium">Free · Android </p>
            </Reveal>
          </div>
        </div>

        {/* Section 3 — Developers */}
        <div className="flex-none w-screen h-screen flex items-center justify-center relative overflow-hidden">
          <div className="dot-pattern absolute inset-0 opacity-40" />
          <div className="absolute top-[-80px] left-1/2 w-96 h-96 bg-green-200 opacity-50 rounded-full blur-3xl" />

          <div className="flex flex-col items-center gap-8 text-center px-4 relative">
            <Reveal delay={0}>
              <p className="text-green-500 text-xs tracking-widest uppercase font-semibold">Meet the team</p>
              <h2 className="text-4xl font-extrabold text-green-900 mt-1">Developers</h2>
            </Reveal>

            <div className="flex flex-col gap-3 w-full max-w-sm">
              {developers.map((dev, i) => (
                <Reveal key={dev.name} delay={0.1 + i * 0.15}>
                  <div className="glass card-shadow rounded-2xl px-6 py-4 flex items-center gap-4 text-left">
                    <div className="avatar-ring flex-none">
                      <div className="w-11 h-11 bg-white rounded-full flex items-center justify-center">
                        <span className="text-green-700 font-bold text-sm">{dev.initials}</span>
                      </div>
                    </div>
                    <div>
                      <p className="text-green-900 font-semibold text-sm">{dev.name}</p>
                      <p className="text-green-500 text-xs">{dev.role}</p>
                    </div>
                    {i === 0 && (
                      <span className="ml-auto text-xs bg-green-500 text-white px-3 py-1 rounded-full font-semibold">Lead</span>
                    )}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

      </div>

      {/* ── MOBILE ── */}
      <div className="flex md:hidden flex-col min-h-screen">

        {/* Section 1 — Hero */}
        <div className="fresh-bg flex flex-col items-center justify-center min-h-screen px-6 py-16 relative overflow-hidden">
          <div className="dot-pattern absolute inset-0 opacity-40" />
          <div className="absolute top-[-60px] right-[-60px] w-64 h-64 bg-green-200 opacity-60 rounded-full blur-3xl" />
          <div className="absolute bottom-[-40px] left-[-40px] w-64 h-64 bg-emerald-200 opacity-50 rounded-full blur-3xl" />

          <div className="glass rounded-full px-5 py-2 flex items-center gap-2 shadow-sm mb-8 relative">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="text-green-800 text-sm font-semibold">GoGreen App</span>
          </div>

          <Reveal delay={0}>
            <div className="card-shadow rounded-3xl overflow-hidden relative">
              <img src={bg} alt="GoGreen App" className="w-full max-w-xs h-52 object-cover" />
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="mt-6 text-green-500 text-xs tracking-widest uppercase font-semibold">Scroll down</p>
          </Reveal>
        </div>

        {/* Section 2 — Download */}
        <div className="fresh-bg flex flex-col items-center justify-center min-h-screen px-6 py-16 relative overflow-hidden">
          <div className="dot-pattern absolute inset-0 opacity-40" />
          <div className="absolute top-[-60px] left-[-60px] w-64 h-64 bg-green-200 opacity-50 rounded-full blur-3xl" />

          <div className="glass card-shadow rounded-3xl p-8 flex flex-col items-center gap-5 text-center w-full max-w-sm relative">
            <Reveal delay={0}>
              <img src={logo} alt="GoGreen Logo" className="w-16 h-16 rounded-2xl object-cover shadow-md" />
            </Reveal>
            <Reveal delay={0.1}>
              <h1 className="text-4xl font-extrabold text-green-900 tracking-tight">GoGreen</h1>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="text-green-700 text-sm leading-relaxed">
                A smarter way to go green.<br />Download the Android app and start today.
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <a
                href="https://drive.google.com/uc?export=download&id=11Tttxh7uI8UR1o_uNUyTOmeQYf9UVDnC"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-glow inline-flex items-center gap-3 bg-green-500 hover:bg-green-600 text-white font-semibold px-8 py-4 rounded-2xl transition-all duration-300 w-full justify-center"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M12 12v6m0 0l-3-3m3 3l3-3M12 4v8" />
                </svg>
                Download APK
              </a>
            </Reveal>
            <Reveal delay={0.4}>
              <p className="text-green-400 text-xs font-medium">Free · Android · No account needed</p>
            </Reveal>
          </div>
        </div>

        {/* Section 3 — Developers */}
        <div className="fresh-bg flex flex-col items-center justify-center min-h-screen px-6 py-16 relative overflow-hidden">
          <div className="dot-pattern absolute inset-0 opacity-40" />
          <div className="absolute top-[-60px] left-1/2 w-64 h-64 bg-green-200 opacity-50 rounded-full blur-3xl" />

          <div className="flex flex-col items-center gap-6 text-center w-full max-w-sm relative">
            <Reveal delay={0}>
              <p className="text-green-500 text-xs tracking-widest uppercase font-semibold">Meet the team</p>
              <h2 className="text-3xl font-extrabold text-green-900 mt-1">Developers</h2>
            </Reveal>

            <div className="flex flex-col gap-3 w-full">
              {developers.map((dev, i) => (
                <Reveal key={dev.name} delay={0.1 + i * 0.15}>
                  <div className="glass card-shadow rounded-2xl px-5 py-4 flex items-center gap-4 text-left">
                    <div className="avatar-ring flex-none">
                      <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                        <span className="text-green-700 font-bold text-xs">{dev.initials}</span>
                      </div>
                    </div>
                    <div>
                      <p className="text-green-900 font-semibold text-sm">{dev.name}</p>
                      <p className="text-green-500 text-xs">{dev.role}</p>
                    </div>
                    {i === 0 && (
                      <span className="ml-auto text-xs bg-green-500 text-white px-3 py-1 rounded-full font-semibold">Lead</span>
                    )}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

      </div>
    </>
  )
}

export default App
