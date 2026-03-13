import Head from 'next/head'
import { useRouter } from 'next/router'
import { useEffect, useMemo, useState } from 'react'
import Layout from '../components/Layout'
import { fetchMyProfile, getAuthToken, getAuthUser, updateMyProfile } from '../lib/api'

function toProgramsArray(value) {
  return value
    .split(',')
    .map((entry) => entry.trim())
    .filter(Boolean)
}

export default function ProfilePage() {
  const router = useRouter()
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    country: '',
    programsChosen: '',
    password: '',
    confirmPassword: '',
  })
  const [ready, setReady] = useState(false)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const initialUser = useMemo(() => getAuthUser(), [])

  useEffect(() => {
    if (!getAuthToken()) {
      router.replace('/login')
      return
    }

    const hydrate = (user) => {
      setForm((prev) => ({
        ...prev,
        firstName: user?.first_name || '',
        lastName: user?.last_name || '',
        email: user?.email || '',
        country: user?.country || '',
        programsChosen: Array.isArray(user?.programs_chosen) ? user.programs_chosen.join(', ') : '',
      }))
      setReady(true)
    }

    if (initialUser) {
      hydrate(initialUser)
    }

    fetchMyProfile()
      .then(hydrate)
      .catch(() => {
        if (!initialUser) {
          setError('Unable to load profile. Please login again.')
        }
      })
  }, [router, initialUser])

  const onChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (error) setError('')
    if (message) setMessage('')
  }

  const onSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setMessage('')

    if (!form.firstName.trim() || !form.lastName.trim() || !form.email.trim() || !form.country.trim()) {
      setError('First name, last name, email, and country are required.')
      return
    }

    if (form.password && form.password.length < 8) {
      setError('Password must be at least 8 characters.')
      return
    }

    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    const payload = {
      first_name: form.firstName.trim(),
      last_name: form.lastName.trim(),
      email: form.email.trim(),
      country: form.country.trim(),
      programs_chosen: toProgramsArray(form.programsChosen),
    }

    if (form.password) {
      payload.password = form.password
      payload.password_confirmation = form.confirmPassword
    }

    setLoading(true)

    try {
      await updateMyProfile(payload)
      setForm((prev) => ({ ...prev, password: '', confirmPassword: '' }))
      setMessage('Profile updated successfully.')
    } catch (submitError) {
      setError(submitError.message || 'Failed to update profile.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Layout>
      <Head>
        <title>Profile | Leadership & Board Advisory</title>
      </Head>

      <section className="py-20 md:py-24 bg-white">
        <div className="container max-w-2xl">
          <div className="rounded-2xl border border-gray-200 bg-white shadow-sm p-8">
            <h1 className="text-3xl font-bold text-primary-dark">My Profile</h1>
            <p className="mt-2 text-gray-600">Update your account information and selected programs.</p>

            {!ready ? (
              <div className="mt-6 rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-600">
                Loading profile...
              </div>
            ) : (
              <>
                {error && (
                  <div className="mt-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                    {error}
                  </div>
                )}

                {message && (
                  <div className="mt-6 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
                    {message}
                  </div>
                )}

                <form className="mt-6 space-y-4" onSubmit={onSubmit}>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="firstName" className="block text-sm font-medium text-primary-dark mb-1">First name</label>
                      <input id="firstName" name="firstName" value={form.firstName} onChange={onChange} className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm text-primary-dark focus:outline-none focus:ring-2 focus:ring-gold-main" />
                    </div>
                    <div>
                      <label htmlFor="lastName" className="block text-sm font-medium text-primary-dark mb-1">Last name</label>
                      <input id="lastName" name="lastName" value={form.lastName} onChange={onChange} className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm text-primary-dark focus:outline-none focus:ring-2 focus:ring-gold-main" />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-primary-dark mb-1">Email</label>
                      <input id="email" type="email" name="email" value={form.email} onChange={onChange} className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm text-primary-dark focus:outline-none focus:ring-2 focus:ring-gold-main" />
                    </div>
                    <div>
                      <label htmlFor="country" className="block text-sm font-medium text-primary-dark mb-1">Country</label>
                      <input id="country" name="country" value={form.country} onChange={onChange} className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm text-primary-dark focus:outline-none focus:ring-2 focus:ring-gold-main" />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="programsChosen" className="block text-sm font-medium text-primary-dark mb-1">Programs chosen (comma separated)</label>
                    <textarea id="programsChosen" name="programsChosen" rows={3} value={form.programsChosen} onChange={onChange} className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm text-primary-dark focus:outline-none focus:ring-2 focus:ring-gold-main" />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="password" className="block text-sm font-medium text-primary-dark mb-1">New password</label>
                      <input id="password" type="password" name="password" value={form.password} onChange={onChange} className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm text-primary-dark focus:outline-none focus:ring-2 focus:ring-gold-main" />
                    </div>
                    <div>
                      <label htmlFor="confirmPassword" className="block text-sm font-medium text-primary-dark mb-1">Confirm new password</label>
                      <input id="confirmPassword" type="password" name="confirmPassword" value={form.confirmPassword} onChange={onChange} className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm text-primary-dark focus:outline-none focus:ring-2 focus:ring-gold-main" />
                    </div>
                  </div>

                  <button type="submit" disabled={loading} className="w-full rounded-lg bg-gold-main px-5 py-3 text-sm font-semibold text-primary-darker shadow-md hover:shadow-lg hover:bg-gold-dark transition disabled:opacity-60">
                    {loading ? 'Saving...' : 'Save Changes'}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </section>
    </Layout>
  )
}
