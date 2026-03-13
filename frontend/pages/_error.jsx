import Link from 'next/link'

export default function ErrorPage({ statusCode }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="max-w-xl text-center p-8">
        <h1 className="text-4xl font-bold heading-serif">Something went wrong</h1>
        <p className="mt-4 text-gray-600">An unexpected error has occurred. Please try refreshing this page or return to the home page.</p>
        <div className="mt-6 flex justify-center gap-3">
          <Link href="/" className="btn-outline-dark">Go home</Link>
          <a className="btn-gold" href="#contact">Contact</a>
        </div>
        {statusCode && (
          <p className="mt-4 text-sm text-gray-500">Error code: {statusCode}</p>
        )}
      </div>
    </div>
  )
}

ErrorPage.getInitialProps = ({ res, err }) => {
  const statusCode = res ? res.statusCode : err ? err.statusCode : 404
  return { statusCode }
}
