import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="max-w-xl text-center">
        <h1 className="text-5xl heading-serif font-bold">404</h1>
        <p className="mt-3 text-lg text-gray-700">We couldn’t find that page.</p>
        <div className="mt-6 flex gap-3 justify-center">
          <Link href="/" className="btn-outline-dark">Back to home</Link>
          <Link href="/briefing" className="btn-gold">Request a briefing</Link>
        </div>
      </div>
    </div>
  )
}
