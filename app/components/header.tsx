'use client'

import type { MediaContent } from '@/lib/content'

type NavbarProps = {
  logo: MediaContent | null
  email: string
  phone: string
}

function Navbar({ logo, email, phone }: NavbarProps) {
  return (

<header className="fixed z-50 w-screen border-b border-slate-200/70 bg-white/95 backdrop-blur">
  <div className="mx-auto flex h-16 max-w-7xl items-center gap-8 px-4 sm:px-6 lg:px-8">
    <a className="block " href="#">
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

    <div className="flex flex-1 items-center justify-end md:justify-between">
      <nav aria-label="Global" className="hidden md:block">
      </nav>

      <div className="flex items-center gap-4">
        <div className="sm:flex sm:gap-4">
          {email ? (
            <a className="block rounded-md bg-patcolor px-5 py-2.5 text-sm font-medium text-white transition hover:bg-patcolor-dark" href={`mailto:${email}`}>
              <div className='flex flex-row items-center gap-2 '>
              <span>
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
  </svg>

              </span>
              <span >
    {email}
              </span>
              </div>


            </a>
          ) : null}

          {phone ? (
            <a className="hidden rounded-md border border-slate-200 bg-slate-50 px-5 py-2.5 text-sm font-medium text-ink transition hover:border-slate-300 hover:bg-slate-100 sm:block" href={`tel:${phone}`}>
              <div className='flex flex-row items-center gap-2 '>
                  <span className="text-patcolor">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 1.5H8.25A2.25 2.25 0 0 0 6 3.75v16.5a2.25 2.25 0 0 0 2.25 2.25h7.5A2.25 2.25 0 0 0 18 20.25V3.75A2.25 2.25 0 0 0 15.75 1.5H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3" />
  </svg>

                  </span>
                  <span>
    {phone}
                  </span>
              </div>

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
