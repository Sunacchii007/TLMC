import Head from 'next/head'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'
import Layout from '../components/Layout'
import { getAuthToken, login } from '../lib/api'

export default function LoginPage() {
  const router = useRouter()
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (getAuthToken()) {
      router.replace('/')
    }
  }, [router])

  const onChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (error) setError('')
  }

  const onSubmit = async (event) => {
    event.preventDefault()
    setError('')

    if (!form.email.trim() || !form.password.trim()) {
      setError('Email and password are required.')
      return
    }

    setLoading(true)

    try {
      await login({
        email: form.email.trim(),
        password: form.password,
      })
      router.push('/')
    } catch (submitError) {
      setError(submitError.message || 'Login failed.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Layout>
      <Head>
        <title>Login | Leadership & Board Advisory</title>
      </Head>

      <section className="py-20 md:py-24 bg-white">
        <div className="container max-w-lg">
          <div className="rounded-2xl border border-gray-200 bg-white shadow-sm p-8">
            <h1 className="text-3xl font-bold text-primary-dark">Login</h1>
            <p className="mt-2 text-gray-600">Access your account to manage your profile and requests.</p>

            {error && (
              <div className="mt-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                {error}
              </div>
            )}

            <form className="mt-6 space-y-4" onSubmit={onSubmit}>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-primary-dark mb-1">Email</label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={onChange}
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm text-primary-dark focus:outline-none focus:ring-2 focus:ring-gold-main"
                  placeholder="email@company.com"
                />
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-primary-dark mb-1">Password</label>
                <input
                  id="password"
                  type="password"
                  name="password"
                  value={form.password}
                  onChange={onChange}
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm text-primary-dark focus:outline-none focus:ring-2 focus:ring-gold-main"
                  placeholder="••••••••"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-lg bg-gold-main px-5 py-3 text-sm font-semibold text-primary-darker shadow-md hover:shadow-lg hover:bg-gold-dark transition disabled:opacity-60"
              >
                {loading ? 'Logging in...' : 'Login'}
              </button>
            </form>

            <p className="mt-5 text-sm text-gray-600">
              Don&apos;t have an account?{' '}
              <Link href="/register" className="font-semibold text-gold-main hover:text-gold-dark">
                Register
              </Link>
            </p>
          </div>
        </div>
      </section>
    </Layout>
  )
}
