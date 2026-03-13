import Head from 'next/head'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'
import Layout from '../components/Layout'
import { getAuthToken, register } from '../lib/api'

export default function RegisterPage() {
  const router = useRouter()
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    country: '',
    password: '',
    confirmPassword: '',
  })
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

    if (!form.firstName.trim() || !form.lastName.trim() || !form.email.trim() || !form.country.trim()) {
      setError('All fields are required.')
      return
    }

    if (form.password.length < 8) {
      setError('Password must be at least 8 characters.')
      return
    }

    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    setLoading(true)

    try {
      await register({
        first_name: form.firstName.trim(),
        last_name: form.lastName.trim(),
        email: form.email.trim(),
        country: form.country.trim(),
        password: form.password,
        password_confirmation: form.confirmPassword,
      })
      router.push('/')
    } catch (submitError) {
      setError(submitError.message || 'Registration failed.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Layout>
      <Head>
        <title>Register | Leadership & Board Advisory</title>
      </Head>

      <section className="py-20 md:py-24 bg-white">
        <div className="container max-w-xl">
          <div className="rounded-2xl border border-gray-200 bg-white shadow-sm p-8">
            <h1 className="text-3xl font-bold text-primary-dark">Register</h1>
            <p className="mt-2 text-gray-600">Create your account to choose programs and continue.</p>

            {error && (
              <div className="mt-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                {error}
              </div>
            )}

            <form className="mt-6 space-y-4" onSubmit={onSubmit}>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="firstName" className="block text-sm font-medium text-primary-dark mb-1">First name</label>
                  <input
                    id="firstName"
                    type="text"
                    name="firstName"
                    value={form.firstName}
                    onChange={onChange}
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm text-primary-dark focus:outline-none focus:ring-2 focus:ring-gold-main"
                  />
                </div>
                <div>
                  <label htmlFor="lastName" className="block text-sm font-medium text-primary-dark mb-1">Last name</label>
                  <input
                    id="lastName"
                    type="text"
                    name="lastName"
                    value={form.lastName}
                    onChange={onChange}
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm text-primary-dark focus:outline-none focus:ring-2 focus:ring-gold-main"
                  />
                </div>
              </div>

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
                <label htmlFor="country" className="block text-sm font-medium text-primary-dark mb-1">Country</label>
                <input
                  id="country"
                  type="text"
                  name="country"
                  value={form.country}
                  onChange={onChange}
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm text-primary-dark focus:outline-none focus:ring-2 focus:ring-gold-main"
                  placeholder="United States"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="password" className="block text-sm font-medium text-primary-dark mb-1">Password</label>
                  <input
                    id="password"
                    type="password"
                    name="password"
                    value={form.password}
                    onChange={onChange}
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm text-primary-dark focus:outline-none focus:ring-2 focus:ring-gold-main"
                    placeholder="At least 8 characters"
                  />
                </div>
                <div>
                  <label htmlFor="confirmPassword" className="block text-sm font-medium text-primary-dark mb-1">Confirm password</label>
                  <input
                    id="confirmPassword"
                    type="password"
                    name="confirmPassword"
                    value={form.confirmPassword}
                    onChange={onChange}
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm text-primary-dark focus:outline-none focus:ring-2 focus:ring-gold-main"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-lg bg-gold-main px-5 py-3 text-sm font-semibold text-primary-darker shadow-md hover:shadow-lg hover:bg-gold-dark transition disabled:opacity-60"
              >
                {loading ? 'Creating account...' : 'Register'}
              </button>
            </form>

            <p className="mt-5 text-sm text-gray-600">
              Already have an account?{' '}
              <Link href="/login" className="font-semibold text-gold-main hover:text-gold-dark">
                Login
              </Link>
            </p>
          </div>
        </div>
      </section>
    </Layout>
  )
}
