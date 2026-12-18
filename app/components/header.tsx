'use client'

import type { MediaContent } from '@/lib/content'

type NavbarProps = {
  logo: MediaContent | null
  email: string
  phone: string
}

function Navbar({ logo, email, phone }: NavbarProps) {
  return (

<header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200/70 bg-white/95 backdrop-blur">
  <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 sm:gap-8 sm:px-6 lg:px-8">
    <a className="block shrink-0" href="#">
      <span className="sr-only">Home</span>
         {/* eslint-disable-next-line @next/next/no-img-element */}
         <img
           src={logo?.url ?? `/file.svg`}
           width={50}
           height={50}
           alt={logo?.alt || 'Patrick logo'}
           className="h-10 w-10 object-contain"
           decoding="async"
           loading="eager"
         />
    </a>

    <div className="flex min-w-0 flex-1 items-center justify-end">
      <div className="flex min-w-0 items-center gap-2 sm:gap-4">
        <div className="flex min-w-0 items-center gap-2 sm:gap-4">
          {email ? (
            <a className="inline-flex max-w-full items-center rounded-md bg-patcolor px-3 py-2 text-sm font-medium text-white transition hover:bg-patcolor-dark sm:px-5 sm:py-2.5" href={`mailto:${email}`}>
              <div className='flex min-w-0 flex-row items-center gap-2 '>
              <span className="shrink-0">
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
  </svg>

              </span>
              <span className="hidden truncate sm:inline">
    {email}
              </span>
              <span className="sm:hidden">Email</span>
              </div>
            </a>
          ) : null}

          {phone ? (
            <a className="hidden rounded-md border border-slate-200 bg-slate-50 px-5 py-2.5 text-sm font-medium text-ink transition hover:border-slate-300 hover:bg-slate-100 sm:inline-flex" href={`tel:${phone}`}>
              <div className='flex flex-row items-center gap-2 '>
                  <span className="shrink-0 text-patcolor">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 1.5H8.25A2.25 2.25 0 0 0 6 3.75v16.5a2.25 2.25 0 0 0 2.25 2.25h7.5A2.25 2.25 0 0 0 18 20.25V3.75A2.25 2.25 0 0 0 15.75 1.5H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3" />
  </svg>

                  </span>
                  <span className="whitespace-nowrap">
    {phone}
                  </span>
              </div>
            </a>
          ) : null}
          {phone ? (
            <a className="inline-flex items-center rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-ink transition hover:border-slate-300 hover:bg-slate-100 sm:hidden" href={`tel:${phone}`} aria-label="Call">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-5 text-patcolor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" />
              </svg>
            </a>
          ) : null}
        </div>
      </div>
    </div>
  </div>
</header>
  )
}

export default Navbar
