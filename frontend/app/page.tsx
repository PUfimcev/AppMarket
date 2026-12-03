import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Home | AppMarket',
  description: 'AppMarket is the main page Home',
}

export default function HomePage() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-between py-32 sm:items-start">
      <h1>Home page</h1>
    </main>
  )
}