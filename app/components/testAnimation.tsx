'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { TextPlugin } from 'gsap/TextPlugin'
import { useGSAP } from '@gsap/react'
import { Progress } from 'flowbite-react'

import type {
  GalleryItemContent,
  HeroAnimationStep,
  ProjectContent,
  SiteContent,
  SkillIcon,
} from '@/lib/content'
import Navbar from './header'

gsap.registerPlugin(useGSAP, ScrollTrigger, TextPlugin)

const skillIcons: Record<SkillIcon, React.ReactNode> = {
  code: (
    <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path></svg>
  ),
  api: (
    <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01"></path></svg>
  ),
  design: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-10">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.53 16.122a3 3 0 0 0-5.78 1.128 2.25 2.25 0 0 1-2.4 2.245 4.5 4.5 0 0 0 8.4-2.245c0-.399-.078-.78-.22-1.128Zm0 0a15.998 15.998 0 0 0 3.388-1.62m-5.043-.025a15.994 15.994 0 0 1 1.622-3.395m3.42 3.42a15.995 15.995 0 0 0 4.764-4.648l3.876-5.814a1.151 1.151 0 0 0-1.597-1.597L14.146 6.32a15.996 15.996 0 0 0-4.649 4.763m3.42 3.42a6.776 6.776 0 0 0-3.42-3.42" />
    </svg>
  ),
  android: (
    <svg className=' w-16' viewBox="0 0 6 4" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M4.05677 2.33758C3.92904 2.33758 3.82353 2.23484 3.82353 2.10711C3.82353 1.97938 3.92904 1.87942 4.05677 1.87942C4.1845 1.87942 4.29001 1.97938 4.29001 2.10711C4.29001 2.23484 4.1845 2.33758 4.05677 2.33758ZM1.5022 2.33758C1.37447 2.33758 1.26895 2.23484 1.26895 2.10711C1.26895 1.97938 1.37447 1.87942 1.5022 1.87942C1.62993 1.87942 1.73266 1.97938 1.73266 2.10711C1.73266 2.23484 1.62993 2.33758 1.5022 2.33758ZM4.14007 0.946447L4.60378 0.146756C4.62877 0.0995519 4.61211 0.041241 4.56768 0.0162506C4.52048 -0.0115164 4.46217 0.00514383 4.44273 0.0523478L3.96791 0.860369C3.59584 0.69099 3.19321 0.602136 2.77671 0.604912C2.35187 0.604912 1.94369 0.696544 1.59105 0.857593L1.12179 0.0495711C1.0968 0.00236706 1.03849 -0.0142931 0.991284 0.013474C0.94408 0.0384643 0.930197 0.0967751 0.955187 0.143979L1.41612 0.943671C0.624759 1.37684 0.0805245 2.17931 0 3.12894H5.55341C5.47567 2.18208 4.93421 1.37961 4.14007 0.946447Z" fill="#27AAE1"/>
    </svg>
  ),
}

function PillLogo() {
  return (
    <svg className=" mr-4 w-28 h-14 text-white  " version="1.2" baseProfile="tiny" id="Layer_1"
      x="0px" y="0px" viewBox="0 0 190 73">
      <path fill="none" strokeWidth="3" stroke="#fff" strokeMiterlimit="10" d="M155.7,23.5l-1.6-1.6l-2.8,2.8l-2.9-2.9l-2.8,2.9l-2.9-2.9l-2.5,2.6
	l-2.6-2.7l-2.8,2.8l-2.9-2.9l-2.7,2.7c0.9-7.5,6.5-13.3,13.3-13.3C149,11,154.5,16.4,155.7,23.5z"/>
      <polyline fill="#fff" points="30.9,2.3 30.9,55.6 40.4,55.6 40.4,2.3 35.6,2.3 " />
      <polyline fill="#fff" points="167.4,3.1 167.4,53.5 176.1,53.5 176.1,3.1 171.8,3.1 " />
      <path fill="#fff" d="M187.3,55.5l0.1-11.6h-3.5c-1.1,0-2,0.8-2,1.9l-0.1,9.7h2.8" />
      <polyline fill="#fff" points="160.7,32.9 188.5,32.9 188.5,23.2 160.7,23.2 160.7,28.1 " />
      <polyline fill="#fff" points="167.4,55.8 187.3,55.8 187.3,47.6 167.4,47.6 167.4,51.7 " />
      <polyline fill="#fff" points="45.6,28.7 45.6,47.8 52.6,47.8 52.6,28.7 49.1,28.7 " />
      <polyline fill="#fff" points="45.6,47 45.6,55.4 52.6,55.4 52.6,47 49.1,47 " />
      <polyline fill="#fff" points="46,32.9 84.7,32.9 84.7,27.1 46,27.1 46,30 " />
      <polyline fill="#fff" points="43,26 47,32.2 49.1,31.1 45.2,24.9 44.1,25.4 " />
      <polyline fill="#fff" points="45.6,47.2 77.7,47.2 77.7,41.2 45.6,41.2 45.6,44.2 " />
      <polyline fill="#fff" points="45.9,55.4 81.3,55.4 81.3,51.7 45.9,51.7 45.9,53.5 " />
      <polyline fill="#fff" points="63.7,44.6 63.7,30 62.8,30 62.8,44.6 63.2,44.6 " />
      <polyline fill="#fff" points="69,44.4 69,29.7 68.1,29.7 68.1,44.4 68.6,44.4 " />
      <polyline fill="#fff" points="58.1,44.6 58.1,30 57.1,30 57.1,44.6 57.7,44.6 " />
      <polyline fill="#fff" points="74,36.6 51.8,36.6 51.8,37.5 74,37.5 74,37 " />
      <ellipse fill="none" stroke="#fff" strokeWidth="8" strokeMiterlimit="10" cx="19.4" cy="37" rx="14" ry="15.4" />
      <path fill="#fff" d="M128.1,57.9L128.1,57.9z" />
      <polyline fill="#fff" points="95.7,71.7 95.7,21.6 86,21.6 86,71.7 90.8,71.7 " />
      <ellipse fill="none" stroke="#fff" strokeWidth="8" strokeMiterlimit="10" cx="106.9" cy="38.3" rx="14" ry="14" />
      <polygon fill="#fff" points="77.7,47.2 84.7,32.9 73.5,32.9 73.7,46.8 " />
      <ellipse fill="none" stroke="#fff" strokeWidth="3" strokeMiterlimit="10" cx="50.1" cy="59.2" rx="2.5" ry="2.3" />
      <ellipse fill="none" stroke="#fff" strokeWidth="3" strokeMiterlimit="10" cx="74.7" cy="59.2" rx="2.5" ry="2.3" />
      <ellipse fill="none" stroke="#fff" strokeMiterlimit="10" cx="43.4" cy="24.4" rx="1.2" ry="1.1" />
      <path fill="#004a9f" stroke="#fff" strokeWidth="2" strokeMiterlimit="10" d="M156.9,24.7l-1.2-1.2l-1.6-1.6l-2.8,2.8l-2.9-2.9l-2.8,2.9l-2.9-2.9
	l-2.5,2.6l-2.6-2.7l-2.8,2.8l-2.9-2.9l-3,3l-3.2-3v30.5c0,2.5,2.1,4.6,4.6,4.6h24.3c2.6,0,4.6-2,4.6-4.6V22L156.9,24.7z M142.5,51.8
	c-6.3,0-11.4-5.1-11.4-11.5c0-1.6,0.3-3.1,0.9-4.5c1.7-4.1,5.8-7,10.5-7s8.8,2.9,10.5,7c0.6,1.4,0.9,2.9,0.9,4.5
	C153.9,46.7,148.8,51.8,142.5,51.8z"/>
    </svg>
  )
}

// GSAP resolves `+=N%` offsets against the *trigger element's own height*. The hero
// steps are authored against a 6rem text line (~96px) on a 1080p viewport, while the
// pin is based on a 100vh section. Normalize every desktop offset to viewport height so
// the typewriter and image swaps keep identical proportions at 1080p/1440p/4K.
const HERO_DESIGN_TEXT_HEIGHT = 96
const HERO_DESIGN_VIEWPORT_HEIGHT = 1080
const heroOffsetScale = HERO_DESIGN_TEXT_HEIGHT / HERO_DESIGN_VIEWPORT_HEIGHT

function parseHeroOffset(value: string | null | undefined) {
  const raw = String(value ?? '').trim()
  const match = raw.match(/^([+-]?)=?\s*([0-9.]+)\s*(%|px|vh|vw)?$/i)
  if (!match) return null
  const number = parseFloat(match[2])
  if (!Number.isFinite(number)) return null
  return { sign: match[1], number, unit: match[3] }
}

function heroOffsetPx(value: string | null | undefined) {
  const parsed = parseHeroOffset(value)
  if (!parsed) return 0
  const { sign, number, unit } = parsed
  const px =
    unit === '%'
      ? number / 100 * heroOffsetScale * window.innerHeight
      : unit === 'vh'
        ? number * window.innerHeight / 100
        : unit === 'vw'
          ? number * window.innerWidth / 100
          : number
  return sign === '-' ? -px : px
}

function heroStepOffset(value: string | null | undefined) {
  const raw = String(value ?? '').trim()
  if (!parseHeroOffset(raw)) return raw || '+=0px'
  const px = heroOffsetPx(raw)
  return `${px < 0 ? '-=' : '+='}${Math.abs(px).toFixed(1)}px`
}

// Total scroll distance of a step's typewriter, from the shared text trigger.
function heroStepEndPx(step: HeroAnimationStep) {
  return heroOffsetPx(step.textStart) + heroOffsetPx(step.textEnd)
}

function galleryImageClass(layout: ProjectContent['layout'], size: GalleryItemContent['size']) {
  // Height-driven sizing: images fill the track height so they stay legible on
  // laptop screens (e.g. MacBook) regardless of how many gallery items exist.
  // "small" renders a bit shorter than "large" to preserve the CMS size option.
  if (layout === 'wide') {
    return size === 'small'
      ? 'max-h-[72%] sm:max-h-[76%]'
      : 'max-h-full'
  }

  return size === 'small'
    ? 'max-h-[70%] sm:max-h-[74%]'
    : 'max-h-full'
}

function ProjectSection({ project }: { project: ProjectContent }) {
  const isWide = project.layout === 'wide'

  return (
    <section className="w-full overflow-x-clip px-4 py-10 text-center sm:py-14">
      <div className="mx-auto flex w-full max-w-4xl flex-col items-center">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-patcolor">Featured Work</p>
        <h2 className='mx-auto w-full max-w-4xl text-balance font-akshar text-3xl font-extrabold leading-tight text-ink sm:text-6xl'>{project.title}</h2>
        <p className='mx-auto w-full max-w-3xl pt-6 text-center font-akshar text-base leading-relaxed text-slate-600 sm:pt-10 sm:text-2xl'>{project.description}</p>
      </div>

      {project.technologies.length > 0 ? (
        <div className='mt-6 flex w-full flex-nowrap items-center justify-start gap-1 overflow-x-auto px-4 opacity-90 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-auto sm:w-auto sm:max-w-full sm:justify-center sm:gap-2 sm:overflow-visible sm:px-6 lg:px-8'>
          {project.technologies.map((technology) => {
            const name = (technology.name || '').toLowerCase()
            const isTailwind = name.includes('tailwind')
            return (
              <div
                key={`${project.id}-${technology.name}`}
                className="relative flex h-14 w-[92px] shrink-0 items-center justify-center sm:h-16 sm:w-[128px]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={technology.url}
                  width={200}
                  height={200}
                  alt={technology.alt || technology.name}
                  loading="lazy"
                  decoding="async"
                  className={`relative z-[1] mx-auto h-auto w-auto max-w-full object-contain opacity-70 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0 ${isTailwind ? 'max-h-12 sm:max-h-14' : 'max-h-10 sm:max-h-12'}`}
                  onLoad={(e) => {
                    const skeleton = e.currentTarget.parentElement?.querySelector('[data-tech-skeleton]')
                    if (skeleton) skeleton.classList.add('opacity-0')
                  }}
                  onError={(e) => {
                    // Hide broken tech logo instead of showing a broken-image icon.
                    const wrap = e.currentTarget.parentElement as HTMLElement | null
                    if (wrap) wrap.style.display = 'none'
                  }}
                />
                <div
                  data-tech-skeleton
                  className="pointer-events-none absolute inset-x-1 inset-y-2 animate-pulse rounded-md bg-slate-200/50 transition-opacity duration-300"
                  aria-hidden="true"
                />
              </div>
            )
          })}
        </div>
      ) : null}

      <div className="project-gallery mt-6 overflow-hidden rounded-2xl">
        <div className={`${isWide ? 'carousel' : 'carousel2'} flex h-[58svh] min-h-[360px] w-max flex-nowrap items-center gap-4 px-4 will-change-transform sm:h-[78vh] sm:min-h-[560px] sm:gap-8 sm:px-8`}>
          {project.gallery.map((item) => (
            <div
              key={item.id}
              className={`panelo ${item.size === 'large' ? 'w-[min(84vw,960px)] sm:w-[min(72vw,960px)]' : 'w-[min(72vw,560px)] sm:w-[min(40vw,560px)]'} flex h-full shrink-0 items-center justify-center`}
            >
              <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-sm">
                <Image
                  src={item.url}
                  width={item.width}
                  height={item.height}
                  sizes={item.size === 'large' ? '(max-width: 640px) 84vw, (max-width: 1280px) 72vw, 960px' : '(max-width: 640px) 72vw, (max-width: 1280px) 40vw, 560px'}
                  alt={item.alt}
                  className={`${galleryImageClass(project.layout, item.size)} relative z-[1] block h-auto w-auto max-h-full max-w-full object-contain`}
                  loading="lazy"
                  onLoad={(e) => {
                    const skeleton = e.currentTarget.parentElement?.querySelector('[data-skeleton]')
                    if (skeleton) skeleton.classList.add('opacity-0')
                  }}
                />
                <div data-skeleton className="pointer-events-none absolute inset-0 animate-pulse bg-gradient-to-r from-slate-100/60 via-slate-200/50 to-slate-100/60 transition-opacity duration-300" aria-hidden="true" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {project.cta.url ? (
        <div className={project.cta.variant === 'pill' ? 'relative z-30 mt-8 flex items-center justify-center pb-24 sm:mt-10 sm:pb-64' : 'relative z-30 mt-8 flex items-center justify-center px-2 sm:mt-10'}>
          <a href={project.cta.url}
            target="_blank" rel="noopener noreferrer">
            {project.cta.variant === 'logo' ? (
              <>
                <div className='flex items-center justify-center px-5'>
                  {project.cta.logoUrl ? (
                    <Image
                      src={project.cta.logoUrl}
                      width={200}
                      height={200}
                      sizes="(max-width: 640px) 60vw, 200px"
                      alt={project.cta.logoAlt || project.title}
                      className="z-20 h-auto w-full max-w-[180px] sm:max-w-[200px]"
                    />
                  ) : null}
                </div>
                {project.cta.note ? (
                  <p className='mx-auto max-w-sm p-6 font-akshar text-sm leading-relaxed text-slate-600 sm:max-w-none sm:p-10 sm:text-lg'>{project.cta.note}</p>
                ) : null}
              </>
            ) : (
              <div className='flex items-center justify-center rounded-full bg-slate-900 px-5 py-3 shadow-sm transition hover:bg-slate-800'>
                {project.cta.logoUrl ? (
                  <Image
                    src={project.cta.logoUrl}
                    width={112}
                    height={56}
                    sizes="112px"
                    alt={project.cta.logoAlt || project.title}
                    className="mr-3 h-10 w-20 object-contain text-white sm:mr-4 sm:h-14 sm:w-28"
                  />
                ) : (
                  <PillLogo />
                )}
                {project.cta.label ? (
                  <p className='font-akshar text-sm font-medium tracking-wide text-white'>{project.cta.label}</p>
                ) : null}
              </div>
            )}
          </a>
        </div>
      ) : null}
    </section>
  )
}

const TestAnimation = ({ content }: { content: SiteContent }) => {
  const ref = useRef<HTMLDivElement>(null)
  const heroDesktopRef = useRef<HTMLImageElement>(null)
  const heroMobileRef = useRef<HTMLImageElement>(null)

  const roles = content.roles.length > 0 ? content.roles : ['Designer.', 'Web/API Dev.', 'Mobile Dev.']
  const [heroOne] = content.heroImages
  const [heroOneMobile] = content.heroImagesMobile
  // One step per hero slide (or role). Additional slides added in the CMS get their
  // own place in the timeline automatically instead of reusing the third step's values.
  const stepCount = Math.max(roles.length, content.heroImages.length, content.heroImagesMobile.length, 1)
  const heroSteps = content.heroAnimation.steps.length > 0
    ? content.heroAnimation.steps
    : Array.from({ length: stepCount }, (_, index) => ({
        label: roles[index] ?? `Role ${index + 1}`,
        image: content.heroImages[index] ?? null,
        mobileImage: content.heroImagesMobile[index] ?? null,
        textStart: `+${1000 + index * 1800}%`,
        // Longer spans = slower, more visible typewriter at every resolution.
        textEnd: '+=1200%',
        imageStart: `+${700 + index * 1800}%`,
        mobileTextStart: `+${1000 + index * 4000}%`,
        mobileTextEnd: '+=1200%',
        mobileImageStart: `+${600 + index * 4000}%`,
      }))

  const [skillProgress, setSkillProgress] = useState<Record<string, number>>({})

  const handleHeroImgError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const img = e.currentTarget
    img.onerror = null
    const file = img.currentSrc.split('/').pop()?.split('?')[0] || ''
    if (file === '3d3.svg' || file === '3d3.png') img.src = '/heroes/3d3.svg'
    else if (file === 'dev.svg') img.src = '/dev.svg'
    else if (file === 'van-shadowed.svg') img.src = '/van-shadowed.svg'
    else if (file) img.src = `/${file}`
    else img.src = '/heroes/3d3.svg'
  }

  // GSAP swaps hero image src during scroll. Preload only the variants relevant to the current viewport.
  useEffect(() => {
    const isMobile = window.matchMedia('(max-width: 767px)').matches
    const urls = new Set<string>()
    const steps = content.heroAnimation.steps ?? []
    if (isMobile) {
      for (const image of content.heroImagesMobile) if (image?.url) urls.add(image.url)
      for (const step of steps) if (step.mobileImage?.url) urls.add(step.mobileImage.url)
      // Fallback to desktop hero images when no mobile-specific image exists.
      if (urls.size === 0) {
        for (const image of content.heroImages) if (image?.url) urls.add(image.url)
        for (const step of steps) if (step.image?.url) urls.add(step.image.url)
      }
    } else {
      for (const image of content.heroImages) if (image?.url) urls.add(image.url)
      for (const step of steps) if (step.image?.url) urls.add(step.image.url)
    }
    for (const url of urls) {
      const img = new window.Image()
      img.decoding = 'async'
      img.src = url
    }
  }, [content])

  useEffect(() => {
    const desktopUrl = heroOne?.url
    if (desktopUrl && heroDesktopRef.current) heroDesktopRef.current.setAttribute('src', desktopUrl)
    const mobileUrl = heroOneMobile?.url ?? heroOne?.url
    if (mobileUrl && heroMobileRef.current) heroMobileRef.current.setAttribute('src', mobileUrl)
  }, [heroOne?.url, heroOneMobile?.url])

  // Layout/asset changes can shift scroll distances; refresh once assets settle.
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh()
    const raf = window.requestAnimationFrame(refresh)
    const t1 = window.setTimeout(refresh, 250)
    const t2 = window.setTimeout(refresh, 1000)
    window.addEventListener('load', refresh)
    return () => {
      window.cancelAnimationFrame(raf)
      window.clearTimeout(t1)
      window.clearTimeout(t2)
      window.removeEventListener('load', refresh)
    }
  }, [])

  useGSAP(
    (_context, contextSafe) => {
      if (typeof window !== 'undefined') {
        window.history.scrollRestoration = 'manual'
        window.scrollTo(0, 0)
        ScrollTrigger.clearScrollMemory()
      }

      const mm = gsap.matchMedia()

      // Desktop hero (md and up). Guard by viewport so hidden mobile DOM doesn't get pinned.
      mm.add('(min-width: 768px)', () => {
        // Unpin shortly after the last slide finishes typing, so there is no long
        // empty scroll gap before the Professional Skills section.
        const heroPinEnd = () => {
          const last = heroSteps[heroSteps.length - 1]
          // .textKo sits at ~41% of the viewport (centered hero heading). Avoid measuring
          // it live: while the pin is active its rect includes pin compensation.
          const triggerTop = window.innerHeight * 0.41
          return Math.max(heroStepEndPx(last) + triggerTop + heroOffsetPx('+=350%'), window.innerHeight * 2)
        }

        gsap.from('.line-2', {
          scrollTrigger: {
            trigger: '.orange',
            scrub: true,
            pin: true,
            start: 'top top',
            end: () => `+=${Math.round(heroPinEnd())}px`,
          },
          scaleX: 0,
          transformOrigin: 'left center',
          ease: 'none',
          stagger: 1,
        })

        gsap.to('.greetext', {
          scrollTrigger: {
            trigger: '.greetext',
            scrub: true,
            start: 'top top',
            // Give the intro typewriter real scroll distance so it reads as typing.
            end: () => heroStepOffset('+=900%'),
          },
          duration: 1,
          ease: 'none',
          text: content.introText,
          stagger: 1,
        })

        gsap.to('#typeWriterText', {
          scrollTrigger: {
            trigger: '#typeWriterText',
            toggleClass: '-translate-x-1/2',
            scrub: true,
          },
          duration: 0.05,
          ease: 'slow',
          stagger: 1,
        })

        let heroSwapToken = 0
        let heroIsVisible = false
        const setHeroSrc = (img: HTMLImageElement | null, url?: string | null) => {
          if (!img || !url) return
          const token = ++heroSwapToken
          const reveal = () => {
            if (token !== heroSwapToken || !img) return
            if (!heroIsVisible) {
              gsap.set(img, { autoAlpha: 0 })
              return
            }
            // Smooth transition: slowly gain opacity when the new image is ready.
            gsap.fromTo(
              img,
              { autoAlpha: 0.05 },
              {
                autoAlpha: 1,
                duration: Math.max(0.45, content.heroAnimation.imageTransitionDuration),
                overwrite: 'auto',
                ease: 'power2.out',
              },
            )
          }
          if (img.getAttribute('src') === url) {
            gsap.to(img, { autoAlpha: heroIsVisible ? 1 : 0, duration: 0.25, overwrite: 'auto', ease: 'power2.out' })
            return
          }
          const fallbackFor = (src: string) => {
            const file = src.split('/').pop()?.split('?')[0] || ''
            if (file === '3d3.svg' || file === '3d3.png') return '/heroes/3d3.svg'
            if (file === 'dev.svg') return '/dev.svg'
            if (file === 'van-shadowed.svg' || file === 'van-shadowed_min.svg') return '/van-shadowed.svg'
            if (file) return `/${file}`
            return '/heroes/3d3.svg'
          }
          const applySrc = (src: string, allowFallback: boolean) => {
            if (token !== heroSwapToken || !img) return
            img.onload = () => {
              img.onload = null
              img.onerror = null
              reveal()
            }
            img.onerror = () => {
              img.onload = null
              img.onerror = null
              const fallback = fallbackFor(src)
              if (allowFallback && fallback && fallback !== src) {
                applySrc(fallback, false)
                return
              }
              if (token === heroSwapToken) gsap.set(img, { autoAlpha: heroIsVisible ? 1 : 0 })
            }
            if (img.getAttribute('src') !== src) img.src = src
            if (img.complete && img.naturalWidth > 0) {
              img.onload = null
              img.onerror = null
              reveal()
            } else {
              // Safety: never leave the hero hidden if load events behave unexpectedly.
              window.setTimeout(() => {
                if (token === heroSwapToken) gsap.set(img, { autoAlpha: heroIsVisible ? 1 : 0 })
              }, 1200)
            }
          }

          // Preload before swapping so the fade-in reveals the new image (not a loading gap).
          const pre = new window.Image()
          pre.decoding = 'async'
          pre.onload = () => applySrc(url, true)
          pre.onerror = () => applySrc(url, true)
          pre.src = url
          if (pre.complete) applySrc(url, true)
        }

        // Fade the hero image in/out based on scroll position (reversible when scrolling back to top).
        gsap.set('.my-image', { autoAlpha: 0 })
        ScrollTrigger.create({
          trigger: '.my-image',
          start: content.heroAnimation.fadeInStart,
          onEnter: () => {
            heroIsVisible = true
            gsap.to('.my-image', { autoAlpha: 1, duration: 0.8, overwrite: 'auto', ease: 'power2.out' })
          },
          onEnterBack: () => {
            heroIsVisible = true
            gsap.to('.my-image', { autoAlpha: 1, duration: 0.8, overwrite: 'auto', ease: 'power2.out' })
          },
          onLeaveBack: () => {
            heroIsVisible = false
            heroSwapToken++ // cancel in-flight swaps so they can't fade the image back in at top
            gsap.to('.my-image', { autoAlpha: 0, duration: 0.35, overwrite: 'auto', ease: 'power2.out' })
          },
          onRefresh: (self) => {
            // Visible once we've scrolled past the fade-in start; hidden back at the very top.
            const scrolledPastStart = self.scroll() >= self.start - 2
            const atTop = window.scrollY <= 2
            heroIsVisible = scrolledPastStart && !atTop
            gsap.set('.my-image', { autoAlpha: heroIsVisible ? 1 : 0 })
          },
        })
        // Hard guarantee: when user is at absolute top, keep hero hidden.
        ScrollTrigger.create({
          start: 0,
          end: 2,
          onLeave: () => { /* scrolling down handled by main trigger */ },
          onEnterBack: () => {
            heroIsVisible = false
            heroSwapToken++
            gsap.to('.my-image', { autoAlpha: 0, duration: 0.25, overwrite: 'auto', ease: 'power2.out' })
          },
        })

        heroSteps.forEach((step, index) => {
          const prev = heroSteps[index - 1]
          const prevImageUrl = prev?.image?.url ?? heroOne?.url ?? null
          const imageUrl = step.image?.url ?? null

          // Step 1 text appears as the first role (replaces the initial empty text).
          if (index === 0) {
            gsap.to('.textKo', {
              scrollTrigger: {
                trigger: '.textKo',
                scrub: true,
                start: () => heroStepOffset(step.textStart),
                end: () => heroStepOffset(step.textEnd),
              },
              duration: 1,
              text: ` ${step.label ?? ''}`,
              ease: 'none',
              stagger: 1,
            })

            // Ensure initial image matches step 1 (useful when CMS provides step-specific images).
            if (imageUrl) {
              ScrollTrigger.create({
                trigger: '.textKo',
                start: () => heroStepOffset(step.imageStart),
                onEnter: () => setHeroSrc(heroDesktopRef.current, imageUrl),
                onLeaveBack: () => {
                  // Don't force-show when user scrolled back to the very top (hero hidden zone).
                  if (heroIsVisible) setHeroSrc(heroDesktopRef.current, imageUrl)
                  else if (heroDesktopRef.current?.getAttribute('src') !== imageUrl) {
                    // keep src in sync silently; opacity is controlled by the fade trigger
                    if (heroDesktopRef.current) heroDesktopRef.current.src = imageUrl
                  }
                },
              })
            }
            return
          }

          // Text swap for this role.
          gsap.to('.textKo', {
            scrollTrigger: {
              trigger: '.textKo',
              scrub: true,
              start: () => heroStepOffset(step.textStart),
              end: () => heroStepOffset(step.textEnd),
            },
            duration: 1,
            text: ` ${step.label ?? ''}`,
            ease: 'none',
            stagger: 1,
          })

          // Image swap uses the same trigger/timeline as text so "before text" timing is intuitive.
          if (imageUrl || prevImageUrl) {
            ScrollTrigger.create({
              trigger: '.textKo',
              start: () => heroStepOffset(step.imageStart),
              onEnter: () => setHeroSrc(heroDesktopRef.current, imageUrl ?? prevImageUrl),
              onLeaveBack: () => {
                if (heroIsVisible) setHeroSrc(heroDesktopRef.current, prevImageUrl)
                else if (heroDesktopRef.current && prevImageUrl && heroDesktopRef.current.getAttribute('src') !== prevImageUrl) {
                  heroDesktopRef.current.src = prevImageUrl
                }
              },
            })
          }
        })

      })

      // Animate skill progress bars when the skills section enters/leaves viewport (all viewports).
      const progressItems = content.skills.flatMap((skill) =>
        skill.items.map((item) => ({
          id: item.id,
          value: Math.max(0, Math.min(100, item.value)),
        })),
      )

      // Reset bars before (re)building the animation so it always visibly fills.
      setSkillProgress(Object.fromEntries(progressItems.map((item) => [item.id, 0])))

      if (progressItems.length > 0) {
        const progressTl = gsap.timeline({
          scrollTrigger: {
            trigger: '.professionalSec',
            start: 'top 85%',
            end: 'bottom 10%',
            toggleActions: 'play reverse play reverse',
            invalidateOnRefresh: true,
            refreshPriority: -1,
          },
        })

        progressItems.forEach((item, index) => {
          const proxy = { val: 0 }
          progressTl.fromTo(
            proxy,
            { val: 0 },
            {
              val: item.value,
              duration: 0.8,
              ease: 'power2.out',
              onUpdate: () => {
                const rounded = Math.round(proxy.val)
                setSkillProgress((prev) => (prev[item.id] === rounded ? prev : { ...prev, [item.id]: rounded }))
              },
              onComplete: () => {
                setSkillProgress((prev) => ({ ...prev, [item.id]: item.value }))
              },
              onReverseComplete: () => {
                setSkillProgress((prev) => ({ ...prev, [item.id]: 0 }))
              },
            },
            index * 0.06, // stagger
          )
        })
      }

      // Mobile hero (below md). Runs only on small viewports to avoid pinning hidden desktop DOM.
      mm.add('(max-width: 767px)', () => {
        // Hold the hero pinned long enough for every role slide to play.
        const mobilePinDistance = () =>
          Math.max(
            Math.round(window.innerHeight * (1.2 + heroSteps.length * 0.9)),
            Math.round(window.innerHeight * (0.6 + heroSteps.length * 0.9)),
          )

        const mobileTl = gsap.timeline({
          scrollTrigger: {
            trigger: '.orangeSM',
            pin: true,
            pinSpacing: true,
            start: 'top top',
            end: () => `+=${mobilePinDistance()}`,
            scrub: 0.5,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        })

        // Keep a subtle progress cue during the pinned sequence.
        mobileTl.fromTo('.line-2SM', { scaleX: 0 }, { scaleX: 1, transformOrigin: 'left center', ease: 'none', duration: Math.max(1, heroSteps.length) }, 0)

        const setMobileHeroSrc = (url?: string | null) => {
          if (!url || !heroMobileRef.current) return
          if (heroMobileRef.current.getAttribute('src') === url) return
          const img = heroMobileRef.current
          const pre = new window.Image()
          pre.decoding = 'async'
          pre.src = url
          const apply = () => {
            if (!heroMobileRef.current) return
            gsap.killTweensOf(img)
            gsap.to(img, {
              autoAlpha: 0.25,
              duration: 0.1,
              overwrite: 'auto',
              onComplete: () => {
                img.src = url
                gsap.to(img, { autoAlpha: 1, duration: 0.25, overwrite: 'auto' })
              },
            })
          }
          if (typeof pre.decode === 'function') pre.decode().then(apply).catch(apply)
          else apply()
        }

        heroSteps.forEach((step, index) => {
          const prev = heroSteps[index - 1]
          const prevImageUrl = prev?.mobileImage?.url ?? prev?.image?.url ?? heroOneMobile?.url ?? heroOne?.url ?? null
          const imageUrl = step.mobileImage?.url ?? step.image?.url ?? null
          const segmentStart = index
          const textEnd = index + 0.72

          // Change image at the start of each segment (including first), reversible on scroll up.
          mobileTl.call(
            () => { if (imageUrl || prevImageUrl) setMobileHeroSrc((imageUrl ?? prevImageUrl) || undefined) },
            [],
            segmentStart,
          )
          if (index > 0) {
            mobileTl.call(
              () => { if (prevImageUrl || imageUrl) setMobileHeroSrc((prevImageUrl ?? imageUrl) || undefined) },
              [],
              segmentStart - 0.001,
            )
          }

          // Type/replace the role text during this segment.
          mobileTl.to(
            '.textKoSM',
            {
              duration: 0.72,
              text: ` ${step.label ?? ''}`,
              ease: 'none',
              overwrite: 'auto',
            },
            segmentStart + 0.05,
          )

          // Hold the completed text briefly so the user can read it before next slide/unpin.
          mobileTl.to({}, { duration: Math.max(0.2, textEnd - (segmentStart + 0.05)) }, segmentStart + 0.05)
        })

        // Extra hold after the last slide before the section unpins.
        mobileTl.to({}, { duration: 0.6 })
      })

      const galleries = gsap.utils.toArray<HTMLElement>('.project-gallery')
      const cleanups: Array<() => void> = []

      galleries.forEach((gallery) => {
        const track = gallery.querySelector<HTMLElement>('.carousel, .carousel2')
        if (!track) return

        const getDistance = () => Math.max(0, track.scrollWidth - gallery.clientWidth)
        let tween: gsap.core.Tween | undefined

        const build = () => {
          if (tween) return
          const distance = getDistance()
          if (distance <= 8) {
            gsap.set(track, { x: 0, clearProps: 'transform' })
            return
          }

          gsap.set(track, { x: 0 })
          tween = gsap.to(track, {
            x: () => -getDistance(),
            ease: 'none',
            immediateRender: false,
            scrollTrigger: {
              trigger: gallery,
              pin: true,
              pinSpacing: true,
              scrub: 1,
              start: 'top top+=8%',
              end: () => `+=${Math.max(window.innerHeight * 0.9, Math.round(getDistance() * 1.1))}`,
              invalidateOnRefresh: true,
              anticipatePin: 1,
              onRefreshInit: () => {
                // Recalculate from the natural left edge.
                gsap.set(track, { x: 0 })
              },
            },
          })
        }

        build()

        // If images weren't laid out yet on first pass, retry after they load.
        // Refresh only when safe (near top) to avoid corrupting hero pins mid-scroll.
        if (!tween) {
          const retry = () => {
            if (tween) return
            build()
            if (tween && window.scrollY < 10) ScrollTrigger.refresh()
          }

          const imgs = Array.from(track.querySelectorAll('img'))
          imgs.forEach((img) => {
            if (!img.complete) img.addEventListener('load', retry, { once: true })
          })
          window.addEventListener('load', retry, { once: true })
          const t1 = window.setTimeout(retry, 300)
          const t2 = window.setTimeout(retry, 1200)
          cleanups.push(() => {
            window.removeEventListener('load', retry)
            window.clearTimeout(t1)
            window.clearTimeout(t2)
            imgs.forEach((img) => img.removeEventListener('load', retry))
          })
        }
      })

      return () => {
        cleanups.forEach((fn) => fn())
        mm.revert()
      }
    },
    { scope: ref }
  );

  return (
    <>
      <div ref={ref}>
        <Navbar logo={content.logo} email={content.contact.email} phone={content.contact.phone} />

        <section className="panel orange hidden h-screen items-center justify-center text-ink md:grid md:grid-cols-2">

          <div className='text-center  md:col-span-1 col-span-1   flex items-center justify-center'>
            {heroOne ? (
              // Use a plain img here because GSAP ScrollTrigger mutates `src` during scroll.
              // eslint-disable-next-line @next/next/no-img-element
              <img
                ref={heroDesktopRef}
                src={heroOne.url}
                width={heroOne.width ?? 1000}
                height={heroOne.height ?? 1000}
                alt={heroOne.alt || 'Hero image'}
                className=" p-12 w-full my-image opacity-0"
                decoding="async"
                loading="eager"
                onError={handleHeroImgError}
              />
            ) : null}
          </div>
          <div id='typeWriterText' className='text-center transition-transform duration-300 ease-in-out  -translate-x-1/2  md:col-span-1 col-span-1   content-center place-items-center h-screen justify-center items-center  '>

            <div className='whole-text  h-screen flex items-center justify-center  '>

              <h1 className='text-8xl font-akshar     font-black  drop-shadow-xl md:inline-block hidden'>
                <span className="greetext font-akshar text-8xl   font-black ">{content.greeting}</span>
                <span className="textKo font-akshar text-8xl   font-black ">  </span>
                <span className="blinking-cursor">|</span>
              </h1>

            </div>
            <span className="line line-2  "></span>
            <div className='md:flex col-span-1 hidden flex-col h-screen justify-center items-center  mx-32'>
            </div>
          </div>
        </section>

        <section className="panel row orangeSM min-h-[100svh] overflow-x-hidden px-4 pt-20 text-ink md:hidden">

          <div className='mx-auto flex min-h-[calc(100svh-5rem)] w-full max-w-md flex-col items-center justify-center pb-8 text-center'>
            {(heroOneMobile ?? heroOne) ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                ref={heroMobileRef}
                src={(heroOneMobile ?? heroOne)!.url}
                width={(heroOneMobile ?? heroOne)!.width ?? 1000}
                height={(heroOneMobile ?? heroOne)!.height ?? 1000}
                alt={(heroOneMobile ?? heroOne)!.alt || 'Hero image'}
                className="my-image-mobile h-auto max-h-[46svh] w-full max-w-[19rem] object-contain opacity-100"
                decoding="async"
                loading="eager"
                fetchPriority="high"
                onError={handleHeroImgError}
              />
            ) : null}
            <span className="line line-2SM col-span-1 h-0" aria-hidden="true"></span>
            <div className='mt-5 w-full px-1 text-ink'>

              <div className='col-span-1 flex items-center justify-center text-center md:col-span-1'>
              </div>

              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.24em] text-patcolor">{content.greeting}</p>
              <h1 className='inline-block min-h-[3.2em] max-w-full text-balance text-[2rem] font-extrabold leading-[1.1] text-ink drop-shadow-sm sm:text-5xl'>
                <span className="textKoSMFirst font-extrabold">{content.introText} </span>
                <span className="textKoSM font-extrabold text-patcolor"></span>
                <span className="blinking-cursor-sm align-middle">|</span>
              </h1>

            </div>

          </div>
        </section>

        <section className="description panel professionalSec z-40 flex items-center justify-center bg-white/70 py-16 text-center backdrop-blur-[2px] sm:min-h-screen">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="mb-2 text-center text-sm font-semibold uppercase tracking-[0.2em] text-patcolor">What I Do</p>
            <h2 className="mb-10 text-center font-akshar text-4xl font-extrabold text-ink ">{content.skillsHeading}</h2>

            <div className="grid   grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {content.skills.map((skill) => (
                <div key={skill.id} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow duration-300 hover:shadow-md">
                  <div className="text-patcolor mb-4">
                    {skillIcons[skill.icon] ?? skillIcons.code}
                  </div>
                  <h3 className="z-50 text-xl font-semibold text-ink">{skill.title}</h3>

                  {skill.items.map((item) => (
                    <Progress
                      key={item.id}
                      className='progressB '
                      progress={skillProgress[item.id] ?? 0}
                      progressLabelPosition="outside"
                      textLabel={item.label}
                      textLabelPosition="outside"
                      color='dark'
                      size="lg"
                      labelProgress
                      labelText
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>

        {content.projects.map((project) => (
          <ProjectSection key={project.id} project={project} />
        ))}

        <section className="panel gray flex h-screen flex-col items-center justify-center bg-slate-50/80 px-6 text-center backdrop-blur-[2px]">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-patcolor">Get In Touch</p>
          <span className="font-akshar text-4xl font-extrabold text-ink sm:text-7xl" >
            {content.contact.heading}
          </span>
        </section>
      </div>
    </>
  )
}

export default TestAnimation
