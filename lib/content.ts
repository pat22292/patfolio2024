import config from '@payload-config'
import { getPayload } from 'payload'

import type { Media, Project, SiteSetting, Skill } from '@/payload-types'

export type MediaContent = {
  url: string
  alt: string
  width: number | null
  height: number | null
}

export type SkillIcon = 'code' | 'api' | 'design' | 'android'

export type SkillContent = {
  id: string
  title: string
  icon: SkillIcon
  items: {
    id: string
    label: string
    value: number
  }[]
}

export type TechnologyContent = {
  name: string
  url: string
  alt: string
}

export type GalleryItemContent = {
  id: string
  url: string
  alt: string
  width: number
  height: number
  size: 'small' | 'large'
}

export type ProjectContent = {
  id: string
  title: string
  description: string
  layout: 'wide' | 'compact'
  technologies: TechnologyContent[]
  gallery: GalleryItemContent[]
  cta: {
    variant: 'pill' | 'logo'
    url: string
    label?: string | null
    note?: string | null
    logoUrl?: string | null
    logoAlt?: string | null
  }
}

export type HeroAnimationStep = {
  label: string
  image: MediaContent | null
  mobileImage: MediaContent | null
  textStart: string
  textEnd: string
  imageStart: string
  mobileTextStart: string
  mobileTextEnd: string
  mobileImageStart: string
}

export type HeroAnimationConfig = {
  fadeInStart: string
  fadeInEnd: string
  imageTransitionDuration: number
  steps: HeroAnimationStep[]
}

export type SiteContent = {
  brandName: string
  logo: MediaContent | null
  greeting: string
  introText: string
  roles: string[]
  heroImages: MediaContent[]
  heroImagesMobile: MediaContent[]
  heroAnimation: HeroAnimationConfig
  backgroundImage: MediaContent | null
  scrollAnimation: string
  skillsHeading: string
  skills: SkillContent[]
  projects: ProjectContent[]
  contact: {
    heading: string
    email: string
    phone: string
  }
}

const fallbackHeroImage = '/heroes/3d3.svg'

const fallbackTech = [
  ['laravelApp.png', 'Laravel'],
  ['logo-landscape.png', 'Laravel ecosystem'],
  ['pngwing.com.png', 'PHP'],
  ['Next.js.png', 'Next.js'],
  ['tailwind.png', 'Tailwind CSS'],
  ['cover_jepack_compose.png', 'Jetpack Compose'],
  ['kotlin-2-logo-png-transparent.png', 'Kotlin'],
] as const

const fallbackTechnologies: TechnologyContent[] = fallbackTech.map(([file, name]) => ({
  name,
  url: `/technologieslogo/${file}`,
  alt: name,
}))

// Timeline defaults for any number of hero slides. Each slide gets its own slot; the
// long textEnd spans are what make the typewriter readable instead of a quick swap.
function heroStepDefaults(index: number) {
  return {
    textStart: `+${1000 + index * 1800}%`,
    textEnd: '+=1200%',
    imageStart: `+${700 + index * 1800}%`,
    mobileTextStart: `+${1000 + index * 4000}%`,
    mobileTextEnd: '+=1200%',
    mobileImageStart: `+${600 + index * 4000}%`,
  }
}

export const fallbackContent: SiteContent = {
  brandName: 'Patrick',
  logo: { url: '/file.svg', alt: 'Patrick logo', width: 50, height: 50 },
  greeting: "Hi, I'm Patrick.",
  introText: 'I can be your',
  roles: ['Designer.', 'Web/API Developer.', 'Mobile Developer.'],
  heroImages: [
    { url: fallbackHeroImage, alt: '3D character illustration', width: 1000, height: 1000 },
    { url: '/dev.svg', alt: 'Web development illustration', width: 1000, height: 1000 },
    { url: '/van-shadowed.svg', alt: 'Mobile development illustration', width: 1000, height: 1000 },
  ],
  heroImagesMobile: [],
  heroAnimation: {
    fadeInStart: '+100%',
    fadeInEnd: '+=250%',
    imageTransitionDuration: 0.35,
    steps: [
      {
        label: 'Designer.',
        image: { url: fallbackHeroImage, alt: '3D character', width: 1000, height: 1000 },
        mobileImage: null,
        ...heroStepDefaults(0),
      },
      {
        label: 'Web/API Developer.',
        image: { url: '/dev.svg', alt: 'Web development illustration', width: 1000, height: 1000 },
        mobileImage: null,
        ...heroStepDefaults(1),
      },
      {
        label: 'Mobile Developer.',
        image: { url: '/van-shadowed.svg', alt: 'Mobile development illustration', width: 1000, height: 1000 },
        mobileImage: null,
        // Show van-shadowed before the "Mobile Developer." text starts changing.
        // (desktop imageStart is relative to the .textKo trigger, same timeline as text)
        ...heroStepDefaults(2),
      },
    ],
  },
  backgroundImage: null,
  scrollAnimation: 'Mouse Scroll Down.json',
  skillsHeading: 'Professional Skills',
  skills: [
    {
      id: 'fallback-web',
      title: 'Web Development',
      icon: 'code',
      items: [
        { id: 'fallback-web-wordpress', label: 'WordPress', value: 80 },
        { id: 'fallback-web-nextjs', label: 'NextJS', value: 60 },
        { id: 'fallback-web-gsap', label: 'GSAP', value: 40 },
      ],
    },
    {
      id: 'fallback-api',
      title: 'Backend API',
      icon: 'api',
      items: [
        { id: 'fallback-api-laravel', label: 'Laravel', value: 70 },
        { id: 'fallback-api-aspnet', label: 'ASP.NET', value: 40 },
        { id: 'fallback-api-nextjs', label: 'NextJS', value: 30 },
      ],
    },
    {
      id: 'fallback-design',
      title: 'Design',
      icon: 'design',
      items: [
        { id: 'fallback-design-photoshop', label: 'Photoshop', value: 85 },
        { id: 'fallback-design-illustrator', label: 'Illustrator', value: 65 },
        { id: 'fallback-design-figma', label: 'Figma', value: 30 },
      ],
    },
    {
      id: 'fallback-android',
      title: 'Android Development',
      icon: 'android',
      items: [
        { id: 'fallback-android-compose', label: 'Jetpack Compose', value: 85 },
        { id: 'fallback-android-nativescript', label: 'NativeScript', value: 40 },
        { id: 'fallback-android-reactnative', label: 'React Native', value: 10 },
      ],
    },
  ],
  projects: [
    {
      id: 'fallback-depot',
      title: 'Personal E-Commerce Project',
      description:
        'A fully functional e-commerce application that is still under active development.',
      layout: 'wide',
      technologies: fallbackTechnologies,
      gallery: [
        {
          id: 'fallback-depot-1',
          url: '/mobileAppDepot2.png',
          alt: 'Depot mobile app home screen',
          width: 800,
          height: 500,
          size: 'large',
        },
        {
          id: 'fallback-depot-2',
          url: '/productpage.png',
          alt: 'Depot product page',
          width: 500,
          height: 500,
          size: 'small',
        },
        {
          id: 'fallback-depot-3',
          url: '/DepotCart.png',
          alt: 'Depot cart',
          width: 800,
          height: 500,
          size: 'large',
        },
        {
          id: 'fallback-depot-4',
          url: '/depotCartside.png',
          alt: 'Depot side cart',
          width: 800,
          height: 500,
          size: 'large',
        },
        {
          id: 'fallback-depot-5',
          url: '/depotMainPage.png',
          alt: 'Depot main page',
          width: 800,
          height: 500,
          size: 'large',
        },
      ],
      cta: {
        variant: 'pill',
        url: 'https://next-js-v13-template-2023.vercel.app/',
        label: 'Visit Website',
      },
    },
    {
      id: 'fallback-pjcc',
      title: 'Business Management Application',
      description:
        'A business application that supports transaction management, reporting, mobile data entry, and automated calculations to reduce spreadsheet-related discrepancies.',
      layout: 'compact',
      technologies: fallbackTechnologies,
      gallery: [
        {
          id: 'fallback-pjcc-1',
          url: '/pjcc/1.png',
          alt: 'PJCC dashboard',
          width: 300,
          height: 200,
          size: 'small',
        },
        {
          id: 'fallback-pjcc-2',
          url: '/pjcc/2.png',
          alt: 'PJCC reports',
          width: 300,
          height: 200,
          size: 'small',
        },
        {
          id: 'fallback-pjcc-3',
          url: '/pjcc/3.png',
          alt: 'PJCC transaction entry',
          width: 1000,
          height: 1000,
          size: 'large',
        },
      ],
      cta: {
        variant: 'logo',
        url: 'https://pjccwebnextjs.vercel.app/signin',
        note: 'Visit the website. Core application features are restricted.',
        logoUrl: '/pjcc_byanzl.png',
        logoAlt: 'PJCC',
      },
    },
  ],
  contact: {
    heading: "Let's talk about your project.",
    email: 'madlangawapat22@gmail.com',
    phone: '+639288381555',
  },
}

function normalizeMediaUrl(url: string): string {
  // Payload can return absolute URLs for local media (e.g. http://localhost:3000/api/media/file/...).
  // Next/Image remotePatterns reject localhost by default, so convert same-host/local media URLs
  // to relative paths for same-origin serving.
  if (url.startsWith('/')) return url

  try {
    const parsed = new URL(url)
    const isLocalHost = ['localhost', '127.0.0.1', '[::1]'].includes(parsed.hostname)
    const isPayloadMediaPath =
      parsed.pathname.startsWith('/api/media/file/') || parsed.pathname.startsWith('/media/')

    if (isLocalHost || isPayloadMediaPath) {
      return `${parsed.pathname}${parsed.search}${parsed.hash}`
    }
  } catch {
    // Keep the original URL if it can't be parsed.
  }

  return url
}

function toMedia(value: string | Media | null | undefined): MediaContent | null {
  if (!value || typeof value === 'string' || !value.url) {
    return null
  }

  return {
    url: normalizeMediaUrl(value.url),
    alt: value.alt ?? '',
    width: value.width ?? null,
    height: value.height ?? null,
  }
}

function mapSkill(skill: Skill, index: number): SkillContent {
  return {
    id: skill.id ?? `skill-${index}`,
    title: skill.title,
    icon: skill.icon,
    items: (skill.items ?? []).map((item, itemIndex) => ({
      id: item.id ?? `${skill.id}-item-${itemIndex}`,
      label: item.label,
      value: item.value,
    })),
  }
}

function mapProject(project: Project, index: number): ProjectContent | null {
  const gallery = (project.gallery ?? [])
    .map((item, itemIndex) => {
      const media = toMedia(item.image)
      if (!media) return null

      return {
        id: item.id ?? `${project.id}-gallery-${itemIndex}`,
        url: media.url,
        alt: item.alt || media.alt,
        width: media.width ?? 800,
        height: media.height ?? 500,
        size: item.size === 'small' ? ('small' as const) : ('large' as const),
      }
    })
    .filter((item): item is GalleryItemContent => item !== null)

  if (gallery.length === 0) {
    return null
  }

  const technologies = (project.technologies ?? [])
    .map((technology) => {
      const media = toMedia(technology.logo)
      if (!media) return null

      return {
        name: technology.name,
        url: media.url,
        alt: media.alt || technology.name,
      }
    })
    .filter((technology): technology is TechnologyContent => technology !== null)

  const ctaLogo = toMedia(project.cta?.logo)

  return {
    id: project.id ?? `project-${index}`,
    title: project.title,
    description: project.description,
    layout: project.layout === 'compact' ? 'compact' : 'wide',
    technologies,
    gallery,
    cta: {
      variant: project.cta?.variant === 'logo' ? 'logo' : 'pill',
      url: project.cta?.url ?? '',
      label: project.cta?.label,
      note: project.cta?.note,
      logoUrl: ctaLogo?.url ?? null,
      logoAlt: ctaLogo?.alt ?? null,
    },
  }
}

function mapHeroAnimation(settings: SiteSetting): HeroAnimationConfig {
  const fallback = fallbackContent.heroAnimation
  const raw = settings.heroAnimation
  const rawSteps = raw?.steps ?? []

  // Old CMS fields (backward compat): used when new steps are empty or a step image is missing.
  const legacyImages = (settings.heroImages ?? [])
    .map((heroImage) => toMedia(heroImage.image))
    .filter((image): image is MediaContent => image !== null)
  const legacyImagesMobile = ((settings as { heroImagesMobile?: { image?: string | Media | null }[] | null }).heroImagesMobile ?? [])
    .map((heroImage) => toMedia(heroImage.image))
    .filter((image): image is MediaContent => image !== null)
  const legacyRoles = (settings.roles ?? []).map((r) => r.label).filter(Boolean)

  const mappedSteps = rawSteps
    .map((step, index): HeroAnimationStep | null => {
      if (!step?.label) return null
      const stepAny = step as { image?: string | Media | null; mobileImage?: string | Media | null; mobileImageStart?: string | null }
      const image = toMedia(stepAny.image)
      const mobileImage = toMedia(stepAny.mobileImage)
      const defaults = heroStepDefaults(index)
      return {
        label: step.label,
        image,
        mobileImage,
        textStart: step.textStart || defaults.textStart,
        textEnd: step.textEnd || defaults.textEnd,
        imageStart: step.imageStart || defaults.imageStart,
        mobileTextStart: step.mobileTextStart || defaults.mobileTextStart,
        mobileTextEnd: step.mobileTextEnd || defaults.mobileTextEnd,
        mobileImageStart: stepAny.mobileImageStart || defaults.mobileImageStart,
      }
    })
    .filter((step): step is HeroAnimationStep => step !== null)

  // If no CMS animation steps exist, build steps from legacy roles/images so older admin content still works.
  const legacyCount = Math.max(legacyRoles.length, legacyImages.length, legacyImagesMobile.length)
  const baseSteps: HeroAnimationStep[] =
    mappedSteps.length > 0
      ? mappedSteps
      : legacyCount > 0
        ? Array.from({ length: legacyCount }, (_, index) => ({
            label: legacyRoles[index] ?? `Role ${index + 1}`,
            image: legacyImages[index] ?? fallbackContent.heroImages[index] ?? null,
            mobileImage: legacyImagesMobile[index] ?? null,
            ...heroStepDefaults(index),
          }))
        : fallback.steps

  const normalizedSteps = baseSteps.map((step, index) => {
    const fallbackImage = legacyImages[index] ?? fallbackContent.heroImages[index] ?? null
    const fallbackMobileImage = legacyImagesMobile[index] ?? null
    return {
      ...step,
      image: step.image ?? fallbackImage,
      mobileImage: step.mobileImage ?? fallbackMobileImage,
      imageStart: step.imageStart || heroStepDefaults(index).imageStart,
    }
  })

  return {
    fadeInStart: raw?.fadeInStart || fallback.fadeInStart,
    fadeInEnd: raw?.fadeInEnd || fallback.fadeInEnd,
    imageTransitionDuration: fallback.imageTransitionDuration,
    steps: normalizedSteps,
  }
}

function mapSiteContent(
  settings: SiteSetting,
  skills: Skill[],
  projects: Project[],
): SiteContent {
  const heroImages = (settings.heroImages ?? [])
    .map((heroImage) => toMedia(heroImage.image))
    .filter((image): image is MediaContent => image !== null)
  const heroImagesMobile = ((settings as { heroImagesMobile?: { image?: string | Media | null }[] | null }).heroImagesMobile ?? [])
    .map((heroImage) => toMedia(heroImage.image))
    .filter((image): image is MediaContent => image !== null)

  const mappedSkills = skills.map(mapSkill)
  const mappedProjects = projects
    .map(mapProject)
    .filter((project): project is ProjectContent => project !== null)

  const heroAnimation = mapHeroAnimation(settings)
  const rolesFromSteps = heroAnimation.steps.map((s) => s.label).filter(Boolean)
  const heroImagesFromSteps = heroAnimation.steps
    .map((s) => s.image)
    .filter((img): img is MediaContent => img !== null)
  const heroImagesMobileFromSteps = heroAnimation.steps
    .map((s) => s.mobileImage)
    .filter((img): img is MediaContent => img !== null)

  return {
    brandName: settings.brandName || fallbackContent.brandName,
    logo: toMedia(settings.logo) ?? fallbackContent.logo,
    greeting: settings.greeting || fallbackContent.greeting,
    introText: settings.introText || fallbackContent.introText,
    roles:
      rolesFromSteps.length > 0
        ? rolesFromSteps
        : settings.roles && settings.roles.length > 0
          ? settings.roles.map((role) => role.label).filter(Boolean)
          : fallbackContent.roles,
    heroImages:
      heroImagesFromSteps.length > 0
        ? heroImagesFromSteps
        : heroImages.length > 0
          ? heroImages
          : fallbackContent.heroImages,
    heroImagesMobile:
      heroImagesMobileFromSteps.length > 0
        ? heroImagesMobileFromSteps
        : heroImagesMobile.length > 0
          ? heroImagesMobile
          : fallbackContent.heroImagesMobile,
    heroAnimation,
    backgroundImage: toMedia(settings.backgroundImage) ?? fallbackContent.backgroundImage,
    scrollAnimation: settings.scrollAnimation || fallbackContent.scrollAnimation,
    skillsHeading: settings.skillsHeading || fallbackContent.skillsHeading,
    skills: mappedSkills.length > 0 ? mappedSkills : fallbackContent.skills,
    projects: mappedProjects.length > 0 ? mappedProjects : fallbackContent.projects,
    contact: {
      heading: settings.contactHeading || fallbackContent.contact.heading,
      email: settings.email || fallbackContent.contact.email,
      phone: settings.phone || fallbackContent.contact.phone,
    },
  }
}

export async function getSiteContent(): Promise<SiteContent> {
  if (!process.env.DATABASE_URL) {
    return fallbackContent
  }

  try {
    const payload = await getPayload({ config })

    const [settings, skills, projects] = await Promise.all([
      payload.findGlobal({ slug: 'site-settings', depth: 2 }),
      payload.find({ collection: 'skills', depth: 2, limit: 100, sort: 'order' }),
      payload.find({ collection: 'projects', depth: 2, limit: 100, sort: 'order' }),
    ])

    return mapSiteContent(settings, skills.docs, projects.docs)
  } catch (error) {
    console.error('[payload] Could not load CMS content. Using fallback content.', error)
    return fallbackContent
  }
}
