import fs from 'node:fs'
import path from 'node:path'
import { getPayload } from 'payload'

import config from '../payload.config'

const publicDir = path.resolve(process.cwd(), 'public')
const payload = await getPayload({ config })

const mediaCache = new Map<string, string>()

const mimeByExt: Record<string, string> = {
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.avif': 'image/avif',
}

function decodeTextBuffer(buffer: Buffer): string {
  // Handle UTF-16LE/BE BOMs (some exported SVGs use UTF-16).
  if (buffer.length >= 2 && buffer[0] === 0xff && buffer[1] === 0xfe) {
    return buffer.slice(2).toString('utf16le')
  }
  if (buffer.length >= 2 && buffer[0] === 0xfe && buffer[1] === 0xff) {
    const swapped = Buffer.allocUnsafe(buffer.length - 2)
    for (let i = 2; i + 1 < buffer.length; i += 2) {
      swapped[i - 2] = buffer[i + 1]
      swapped[i - 1] = buffer[i]
    }
    return swapped.toString('utf16le')
  }
  return buffer.toString('utf8')
}

function sanitizeSvgText(text: string): string {
  // Payload upload validation can mis-detect Illustrator SVGs (XML prolog/DOCTYPE/
  // namespaced metadata) as application/xml or flag them as harmful. Strip the
  // problematic metadata while keeping the actual SVG drawing content.
  let s = text.replace(/^\uFEFF?\s*<\?xml[^>]*\?>\s*/i, '')
  s = s.replace(/<!DOCTYPE[\s\S]*?>\s*/i, '')
  s = s.replace(/<!-- Generator:[\s\S]*?-->\s*/i, '')
  s = s.replace(/<metadata[\s\S]*?<\/metadata>\s*/gi, '')
  s = s.replace(/<([ix]|graph):[A-Za-z0-9_\-]+[^>]*\/>\s*/g, '')
  s = s.replace(/<([ix]|graph):[A-Za-z0-9_\-]+[^>]*>[\s\S]*?<\/\1:[A-Za-z0-9_\-]+>\s*/g, '')
  s = s.replace(/\s+xmlns:(x|i|graph)="[^"]*"/g, '')
  s = s.replace(/\s+([ix]|graph):[A-Za-z0-9_\-]+="[^"]*"/g, '')
  return s
}

async function rasterizeSvgToPng(svgBuffer: Buffer): Promise<Buffer> {
  // sharp is already a project dependency (used by Payload image processing).
  const sharpMod = await import('sharp')
  const sharp = sharpMod.default
  const sanitized = Buffer.from(sanitizeSvgText(decodeTextBuffer(svgBuffer)), 'utf8')
  return sharp(sanitized, { density: 144 }).png().toBuffer()
}

async function upload(relativePath: string, alt: string): Promise<string | null> {
  if (mediaCache.has(relativePath)) {
    return mediaCache.get(relativePath) ?? null
  }

  const filePath = path.join(publicDir, relativePath)
  if (!fs.existsSync(filePath)) {
    console.warn(`Skipping missing file: ${relativePath}`)
    return null
  }

  const filename = path.basename(relativePath)
  const existing = await payload.find({
    collection: 'media',
    where: { filename: { equals: filename } },
    limit: 1,
  })

  if (existing.docs[0]) {
    mediaCache.set(relativePath, existing.docs[0].id)
    return existing.docs[0].id
  }

  const ext = path.extname(filename).toLowerCase()
  const raw = fs.readFileSync(filePath)

  const candidates: Array<{ data: Buffer; mimetype: string; name: string }> = []

  if (ext === '.svg') {
    const sanitized = Buffer.from(sanitizeSvgText(decodeTextBuffer(raw)), 'utf8')
    candidates.push({ data: sanitized, mimetype: 'image/svg+xml', name: filename })

    // Fallback for Illustrator-exported SVGs that Payload rejects or cannot probe.
    try {
      const png = await rasterizeSvgToPng(raw)
      const pngName = filename.replace(/\.svg$/i, '.png')
      // Reuse an existing PNG upload if we already created one in a prior run.
      const existingPng = await payload.find({
        collection: 'media',
        where: { filename: { equals: pngName } },
        limit: 1,
      })
      if (existingPng.docs[0]) {
        mediaCache.set(relativePath, existingPng.docs[0].id)
        return existingPng.docs[0].id
      }
      candidates.push({ data: png, mimetype: 'image/png', name: pngName })
    } catch (error) {
      console.warn(`Could not rasterize SVG ${filename}; will try SVG upload only.`, error)
    }
  } else {
    candidates.push({
      data: raw,
      mimetype: mimeByExt[ext] || 'application/octet-stream',
      name: filename,
    })
  }

  let lastError: unknown
  for (const candidate of candidates) {
    try {
      const created = await payload.create({
        collection: 'media',
        data: { alt },
        file: {
          data: candidate.data,
          mimetype: candidate.mimetype,
          name: candidate.name,
          size: candidate.data.length,
        },
      })

      mediaCache.set(relativePath, created.id)
      return created.id
    } catch (error) {
      lastError = error
      console.warn(`Upload attempt failed for ${candidate.name}; trying next fallback if available.`)
    }
  }

  throw lastError instanceof Error ? lastError : new Error(`Failed to upload ${relativePath}`)
}

async function seedAdmin() {
  const email = process.env.SEED_ADMIN_EMAIL
  const password = process.env.SEED_ADMIN_PASSWORD

  if (!email || !password) {
    console.log('SEED_ADMIN_EMAIL / SEED_ADMIN_PASSWORD not set; skipping admin user.')
    return
  }

  const existing = await payload.find({
    collection: 'users',
    where: { email: { equals: email } },
    limit: 1,
  })

  if (existing.totalDocs > 0) {
    console.log(`Admin user already exists: ${email}`)
    return
  }

  await payload.create({
    collection: 'users',
    data: { email, password },
  })
  console.log(`Created admin user: ${email}`)
}

async function seedSkills() {
  const { totalDocs } = await payload.count({ collection: 'skills' })
  if (totalDocs > 0) {
    console.log('Skills already exist; skipping.')
    return
  }

  const skills = [
    {
      title: 'Web Development',
      icon: 'code',
      order: 1,
      items: [
        { label: 'Wordpress', value: 80 },
        { label: 'NextJS', value: 60 },
        { label: 'GSAP', value: 40 },
      ],
    },
    {
      title: 'Backend API',
      icon: 'api',
      order: 2,
      items: [
        { label: 'Laravel', value: 70 },
        { label: 'Asp.net', value: 40 },
        { label: 'NextJS', value: 30 },
      ],
    },
    {
      title: 'Design',
      icon: 'design',
      order: 3,
      items: [
        { label: 'Photoshop', value: 85 },
        { label: 'Illustrator', value: 65 },
        { label: 'Figma', value: 30 },
      ],
    },
    {
      title: 'Android Dev.',
      icon: 'android',
      order: 4,
      items: [
        { label: 'JetpackCompose', value: 85 },
        { label: 'NativeScript', value: 40 },
        { label: 'React Native', value: 10 },
      ],
    },
  ] as const

  for (const skill of skills) {
    await payload.create({
      collection: 'skills',
      data: {
        title: skill.title,
        icon: skill.icon,
        order: skill.order,
        items: skill.items.map((item) => ({ ...item })),
      },
    })
  }

  console.log(`Created ${skills.length} skill groups.`)
}

async function seedProjects() {
  const { totalDocs } = await payload.count({ collection: 'projects' })
  if (totalDocs > 0) {
    console.log('Projects already exist; skipping.')
    return
  }

  const techSources = [
    ['laravelApp.png', 'Laravel'],
    ['logo-landscape.png', 'Laravel ecosystem'],
    ['pngwing.com.png', 'PHP'],
    ['Next.js.png', 'Next.js'],
    ['tailwind.png', 'Tailwind CSS'],
    ['cover_jepack_compose.png', 'Jetpack Compose'],
    ['kotlin-2-logo-png-transparent.png', 'Kotlin'],
  ] as const

  const technologies: { name: string; logo: string }[] = []
  for (const [file, name] of techSources) {
    const logo = await upload(`technologieslogo/${file}`, name)
    if (logo) technologies.push({ name, logo })
  }

  const firstGallery = [
    ['mobileAppDepot2.png', 'Depot mobile app home screen', 'large'],
    ['productpage.png', 'Depot product page', 'small'],
    ['DepotCart.png', 'Depot cart', 'large'],
    ['depotCartside.png', 'Depot side cart', 'large'],
    ['depotMainPage.png', 'Depot main page', 'large'],
  ] as const

  const firstGalleryData: { image: string; alt: string; size: 'small' | 'large' }[] = []
  for (const [file, alt, size] of firstGallery) {
    const image = await upload(file, alt)
    if (image) firstGalleryData.push({ image, alt, size })
  }

  const secondGallery = [
    ['pjcc/1.png', 'PJCC dashboard', 'small'],
    ['pjcc/2.png', 'PJCC reports', 'small'],
    ['pjcc/3.png', 'PJCC transaction entry', 'large'],
  ] as const

  const secondGalleryData: { image: string; alt: string; size: 'small' | 'large' }[] = []
  for (const [file, alt, size] of secondGallery) {
    const image = await upload(file, alt)
    if (image) secondGalleryData.push({ image, alt, size })
  }

  const pjccLogo = await upload('pjcc_byanzl.png', 'PJCC')

  const projects = [
    {
      title: 'My Personal project.',
      description:
        'A working eCommerce app that still requires significant development.',
      order: 1,
      layout: 'wide',
      technologies,
      gallery: firstGalleryData,
      cta: {
        variant: 'pill',
        url: 'https://next-js-v13-template-2023.vercel.app/',
        label: 'Visit the website.',
      },
    },
    {
      title: "Here's an application for a small firm.",
      description:
        'The application provides transaction management, reporting, mobile application for data entry, and automated calculations to help prevent discrepancies when using spreadsheets.',
      order: 2,
      layout: 'compact',
      technologies,
      gallery: secondGalleryData,
      cta: {
        variant: 'logo',
        url: 'https://pjccwebnextjs.vercel.app/signin',
        note: 'Visit the website, However main function of the application is prohibited.',
        ...(pjccLogo ? { logo: pjccLogo } : {}),
      },
    },
  ] as const

  for (const project of projects) {
    await payload.create({
      collection: 'projects',
      // The generated types are regenerated after this script is written.
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      data: project as any,
    })
  }

  console.log(`Created ${projects.length} projects.`)
}

async function seedSiteSettings() {
  const heroImages: { image: string; alt: string }[] = []
  const heroSources = [
    ['heroes/3d3.svg', '3D character'],
    ['dev.svg', 'Developer illustration'],
    ['van-shadowed.svg', 'Van illustration'],
  ] as const

  for (const [file, alt] of heroSources) {
    const image = await upload(file, alt)
    if (image) heroImages.push({ image, alt })
  }

  const backgroundImage = await upload('New Project.png', 'Portfolio background')
  const logo = await upload('file.svg', 'Patrick logo')

  await payload.updateGlobal({
    slug: 'site-settings',
    data: {
      brandName: 'Patrick',
      greeting: "Hi! I'm Patrick.",
      introText: 'I can be your',
      roles: [
        { label: 'Designer.' },
        { label: 'Web/API Dev.' },
        { label: 'Mobile Dev.' },
      ],
      heroImages,
      ...(backgroundImage ? { backgroundImage } : {}),
      scrollAnimation: 'Mouse Scroll Down.json',
      skillsHeading: 'Professional Skills',
      contactHeading: "Let's talk about your plan!",
      ...(logo ? { logo } : {}),
      email: 'madlangawapat22@gmail.com',
      phone: '+639288381555',
    },
  })

  console.log('Updated site settings.')
}

await seedAdmin()
await seedSkills()
await seedProjects()
await seedSiteSettings()

console.log('Seed complete.')
process.exit(0)
