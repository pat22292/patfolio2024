'use client'

import { useEffect, useState } from 'react'

type PreloaderProps = {
  /** Max time to block (ms) so slow connections don't get stuck. */
  maxWaitMs?: number
  /** Minimum visible time to avoid a flash. */
  minWaitMs?: number
  backgroundUrl?: string | null
  onDone?: () => void
}

function waitForImage(img: HTMLImageElement) {
  if (img.complete && img.naturalWidth > 0) return Promise.resolve()
  if (img.complete && img.naturalWidth === 0) return Promise.resolve() // broken image: don't block forever
  return new Promise<void>((resolve) => {
    const done = () => {
      img.removeEventListener('load', done)
      img.removeEventListener('error', done)
      resolve()
    }
    img.addEventListener('load', done, { once: true })
    img.addEventListener('error', done, { once: true })
  })
}

async function waitForFonts() {
  try {
    const fonts = (document as Document & { fonts?: FontFaceSet }).fonts
    if (fonts?.ready) await fonts.ready
  } catch {
    // ignore
  }
}

async function waitForWindowLoad() {
  if (document.readyState === 'complete') return
  await new Promise<void>((resolve) => window.addEventListener('load', () => resolve(), { once: true }))
}

async function waitForCriticalImages() {
  // Only block on eager/above-the-fold images. Lazy gallery images load in background
  // and use skeleton placeholders; their layout space is reserved so ScrollTrigger math stays stable.
  const imgs = Array.from(document.images).filter((img) => img.getAttribute('loading') !== 'lazy')
  await Promise.all(
    imgs.map(async (img) => {
      try {
        if ('decode' in img && typeof img.decode === 'function') {
          await img.decode()
        } else {
          await waitForImage(img)
        }
      } catch {
        await waitForImage(img)
      }
    }),
  )
}

export default function Preloader({ maxWaitMs = 8000, minWaitMs = 500, backgroundUrl, onDone }: PreloaderProps) {
  const [visible, setVisible] = useState(true)
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    const prevOverflow = document.body.style.overflow
    const prevHtmlOverflow = document.documentElement.style.overflow
    document.body.style.overflow = 'hidden'
    document.documentElement.style.overflow = 'hidden'

    let cancelled = false

    const unlock = () => {
      document.body.style.overflow = prevOverflow
      document.documentElement.style.overflow = prevHtmlOverflow
    }

    const finish = () => {
      if (cancelled) return
      setLeaving(true)
      window.setTimeout(() => {
        if (cancelled) return
        unlock()
        setVisible(false)
        onDone?.()
      }, 350)
    }

    const minWait = new Promise<void>((r) => window.setTimeout(r, minWaitMs))
    const maxWait = new Promise<void>((r) => window.setTimeout(r, maxWaitMs))

    const loadAll = (async () => {
      await waitForWindowLoad()
      await waitForFonts()
      // wait two frames so layout has settled
      await new Promise<void>((r) => requestAnimationFrame(() => requestAnimationFrame(() => r())))
      await waitForCriticalImages()
      await new Promise<void>((r) => requestAnimationFrame(() => r()))
    })()

    Promise.race([Promise.all([loadAll, minWait]), maxWait]).then(finish)

    return () => {
      cancelled = true
      unlock()
    }
  }, [maxWaitMs, minWaitMs, onDone])

  if (!visible) return null

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-slate-50 transition-opacity duration-300 ${leaving ? 'opacity-0' : 'opacity-100'}`}
    >
      {backgroundUrl ? (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={backgroundUrl}
            alt=""
            className="absolute inset-0 h-full w-full object-cover opacity-[0.18] saturate-0"
            decoding="async"
            loading="eager"
          />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_12%_18%,rgba(39,170,225,0.18),transparent_34%),radial-gradient(circle_at_82%_16%,rgba(15,23,42,0.08),transparent_28%),linear-gradient(180deg,rgba(248,250,252,0.92)_0%,rgba(255,255,255,0.9)_45%,rgba(248,250,252,0.94)_100%)]" />
        </>
      ) : null}

      <div className="relative flex flex-col items-center gap-5 px-6 text-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/file.svg"
          alt=""
          width={72}
          height={72}
          className="h-16 w-16 object-contain sm:h-20 sm:w-20"
          decoding="async"
          loading="eager"
        />

        <div className="relative h-14 w-14 sm:h-16 sm:w-16" role="status" aria-label="Loading">
          <div className="absolute inset-0 rounded-full border-4 border-slate-200/80" />
          <div className="absolute inset-0 animate-spin rounded-full border-4 border-transparent border-t-patcolor border-r-patcolor/40" />
        </div>

        <p className="text-xs font-medium tracking-[0.24em] text-slate-500 uppercase">Loading</p>
      </div>
    </div>
  )
}
