'use client'

import Image from 'next/image'
import { useCallback, useEffect, useState } from 'react'
import { DotLottieReact } from '@lottiefiles/dotlottie-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import type { SiteContent } from '@/lib/content'
import Preloader from './Preloader'
import TestAnimation from './testAnimation'

gsap.registerPlugin(ScrollTrigger)

export default function HomePage({ content }: { content: SiteContent }) {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual'
    }
    window.scrollTo(0, 0)
  }, [])

  const handlePreloaderDone = useCallback(() => {
    // Critical images/fonts are loaded and scroll is unlocked; refresh measurements now.
    // Do a couple of passes to catch late layout shifts, but only while near top.
    window.scrollTo(0, 0)
    ScrollTrigger.refresh(true)
    requestAnimationFrame(() => {
      ScrollTrigger.refresh(true)
      window.scrollTo(0, 0)
      setReady(true)
    })
    window.setTimeout(() => { if (window.scrollY < 10) ScrollTrigger.refresh(true) }, 300)
    window.setTimeout(() => { if (window.scrollY < 10) ScrollTrigger.refresh(true) }, 1200)
  }, [])

  const background = content.backgroundImage

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-slate-50 text-ink">
      <Preloader maxWaitMs={8000} minWaitMs={500} backgroundUrl={background?.url ?? null} onDone={handlePreloaderDone} />
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-slate-50">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_12%_18%,rgba(39,170,225,0.16),transparent_34%),radial-gradient(circle_at_82%_16%,rgba(15,23,42,0.08),transparent_28%),radial-gradient(circle_at_78%_78%,rgba(39,170,225,0.12),transparent_30%),linear-gradient(180deg,#f8fafc_0%,#ffffff_45%,#f8fafc_100%)]" />
        <div className="absolute inset-0 opacity-[0.2] [background-image:linear-gradient(to_right,rgba(148,163,184,0.16)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.16)_1px,transparent_1px)] [background-size:32px_32px] sm:opacity-[0.28] sm:[background-size:44px_44px]" />
        <div className="absolute -left-16 top-20 h-44 w-44 rounded-full bg-patcolor/10 blur-3xl sm:-left-20 sm:top-24 sm:h-72 sm:w-72" />
        <div className="absolute right-[-4rem] top-32 h-52 w-52 rounded-full bg-slate-300/20 blur-3xl sm:right-[-5rem] sm:top-40 sm:h-80 sm:w-80 sm:bg-slate-300/25" />
        <div className="absolute bottom-[-3rem] left-1/4 h-44 w-44 rounded-full bg-patcolor/10 blur-3xl sm:bottom-[-4rem] sm:left-1/3 sm:h-72 sm:w-72" />
        {background ? (
          <Image
            src={background.url}
            alt={background.alt || 'Portfolio background'}
            fill
            sizes="100vw"
            className="hidden object-cover opacity-[0.05] saturate-0 sm:block sm:opacity-[0.06]"
          />
        ) : null}
        <div className="absolute inset-x-0 bottom-0 hidden justify-center sm:flex">
          <DotLottieReact
            src={content.scrollAnimation}
            loop
            autoplay
            className="mb-10 w-64 opacity-25"
          />
        </div>
      </div>
      <div className={`relative z-10 transition-opacity duration-500 ${ready ? 'opacity-100' : 'opacity-0'}`}>
        <TestAnimation content={content} />
      </div>
    </div>
  )
}
