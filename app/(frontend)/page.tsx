import { getSiteContent } from '@/lib/content'

import HomePage from '../components/homePage'

export const dynamic = 'force-dynamic'

export default async function Home() {
  const content = await getSiteContent()

  return <HomePage content={content} />
}
