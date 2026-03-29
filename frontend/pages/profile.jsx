import Head from 'next/head'
import { useRouter } from 'next/router'
import { useEffect, useMemo, useState } from 'react'
import Layout from '../components/Layout'
import { fetchMyProfile, getAuthToken, getAuthUser, updateMyProfile } from '../lib/api'

function toProgramsArray(value) {
  return String(value || '')
    .split(/[\n,]+/)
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

  const programs = useMemo(() => toProgramsArray(form.programsChosen), [form.programsChosen])

  const initials = useMemo(() => {
    const first = (form.firstName || '').trim().slice(0, 1)
    const last = (form.lastName || '').trim().slice(0, 1)
    const value = `${first}${last}`.toUpperCase()
    return value || 'U'
  }, [form.firstName, form.lastName])

  const inputClassName =
    'mt-1 w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-primary-dark placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-gold-main'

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

      <section className="bg-gray-50 pt-28 pb-16 md:pt-32 md:pb-20">
        <div className="container max-w-6xl">
          <div className="mb-8">
            <h1 className="text-3xl font-bold tracking-tight text-primary-dark sm:text-4xl">
              My Profile
            </h1>
            <p className="mt-2 text-gray-600">
              Update your account information, selected programs, and password.
            </p>
          </div>

          {!ready ? (
            <div className="rounded-2xl border border-gray-200 bg-white shadow-sm p-6 md:p-8">
              <div className="h-6 w-40 rounded bg-gray-100" />
              <div className="mt-3 h-4 w-64 rounded bg-gray-100" />
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="h-12 rounded bg-gray-100" />
                <div className="h-12 rounded bg-gray-100" />
                <div className="h-12 rounded bg-gray-100" />
                <div className="h-12 rounded bg-gray-100" />
              </div>
              <div className="mt-4 h-28 rounded bg-gray-100" />
              <div className="mt-4 h-12 rounded bg-gray-100" />
            </div>
          ) : (
            <div className="grid gap-6 lg:grid-cols-12">
              <aside className="lg:col-span-4">
                <div className="rounded-2xl border border-gray-200 bg-white shadow-sm p-6 md:p-8">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-darker text-sm font-semibold text-text-light">
                      {initials}
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-primary-dark">
                        {form.firstName} {form.lastName}
                      </p>
                      <p className="truncate text-sm text-gray-600">{form.email}</p>
                    </div>
                  </div>

                  <div className="mt-6 space-y-3">
                    <div className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-3">
                      <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                        Country
                      </p>
                      <p className="mt-1 text-sm font-medium text-primary-dark">
                        {form.country || '—'}
                      </p>
                    </div>

                    <div className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-3">
                      <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                        Programs
                      </p>
                      {programs.length === 0 ? (
                        <p className="mt-1 text-sm font-medium text-primary-dark">—</p>
                      ) : (
                        <div className="mt-2 flex flex-wrap gap-2">
                          {programs.slice(0, 8).map((p) => (
                            <span
                              key={p}
                              className="inline-flex items-center rounded-full border border-gray-200 bg-white px-3 py-1 text-xs font-semibold text-primary-dark"
                            >
                              {p}
                            </span>
                          ))}
                          {programs.length > 8 ? (
                            <span className="text-xs font-semibold text-gray-500">
                              +{programs.length - 8} more
                            </span>
                          ) : null}
                        </div>
                      )}
                    </div>
                  </div>

                  <p className="mt-6 text-xs text-gray-500">
                    Tip: add programs one-per-line or comma-separated.
                  </p>
                </div>
              </aside>

              <div className="lg:col-span-8">
                <div className="rounded-2xl border border-gray-200 bg-white shadow-sm">
                  <div className="p-6 md:p-8">
                    {error && (
                      <div className="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                        {error}
                      </div>
                    )}

                    {message && (
                      <div className="mb-5 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
                        {message}
                      </div>
                    )}

                    <form className="space-y-8" onSubmit={onSubmit}>
                      <div>
                        <h2 className="text-base font-semibold text-primary-dark">
                          Profile details
                        </h2>
                        <p className="mt-1 text-sm text-gray-600">
                          Keep your information up to date.
                        </p>

                        <div className="mt-5 grid gap-4 sm:grid-cols-2">
                          <div>
                            <label htmlFor="firstName" className="block text-sm font-medium text-primary-dark">
                              First name
                            </label>
                            <input
                              id="firstName"
                              name="firstName"
                              value={form.firstName}
                              onChange={onChange}
                              autoComplete="given-name"
                              className={inputClassName}
                            />
                          </div>
                          <div>
                            <label htmlFor="lastName" className="block text-sm font-medium text-primary-dark">
                              Last name
                            </label>
                            <input
                              id="lastName"
                              name="lastName"
                              value={form.lastName}
                              onChange={onChange}
                              autoComplete="family-name"
                              className={inputClassName}
                            />
                          </div>
                        </div>

                        <div className="mt-4 grid gap-4 sm:grid-cols-2">
                          <div>
                            <label htmlFor="email" className="block text-sm font-medium text-primary-dark">
                              Email
                            </label>
                            <input
                              id="email"
                              type="email"
                              name="email"
                              value={form.email}
                              onChange={onChange}
                              autoComplete="email"
                              className={inputClassName}
                            />
                          </div>
                          <div>
                            <label htmlFor="country" className="block text-sm font-medium text-primary-dark">
                              Country
                            </label>
                            <input
                              id="country"
                              name="country"
                              value={form.country}
                              onChange={onChange}
                              autoComplete="country-name"
                              className={inputClassName}
                            />
                          </div>
                        </div>
                      </div>

                      <div className="border-t border-gray-200 pt-8">
                        <h2 className="text-base font-semibold text-primary-dark">
                          Programs
                        </h2>
                        <p className="mt-1 text-sm text-gray-600">
                          Add the programs you’re interested in.
                        </p>

                        <div className="mt-5">
                          <label htmlFor="programsChosen" className="block text-sm font-medium text-primary-dark">
                            Programs chosen
                          </label>
                          <textarea
                            id="programsChosen"
                            name="programsChosen"
                            rows={4}
                            value={form.programsChosen}
                            onChange={onChange}
                            className={inputClassName}
                            placeholder={'One per line or comma-separated\n\nExample:\nExecutive Teams\nBoard & C-suite'}
                          />

                          <div className="mt-4 rounded-xl border border-gray-200 bg-gray-50 px-4 py-3">
                            <div className="flex items-center justify-between gap-3">
                              <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                                Preview ({programs.length})
                              </p>
                              {programs.length > 0 ? (
                                <button
                                  type="button"
                                  onClick={() => {
                                    setForm((prev) => ({ ...prev, programsChosen: '' }))
                                    if (error) setError('')
                                    if (message) setMessage('')
                                  }}
                                  className="text-xs font-semibold text-gold-main hover:text-gold-dark"
                                >
                                  Clear
                                </button>
                              ) : null}
                            </div>

                            {programs.length === 0 ? (
                              <p className="mt-2 text-sm text-gray-600">
                                No programs added yet.
                              </p>
                            ) : (
                              <div className="mt-3 flex flex-wrap gap-2">
                                {programs.map((p) => (
                                  <span
                                    key={p}
                                    className="inline-flex items-center rounded-full border border-gray-200 bg-white px-3 py-1 text-xs font-semibold text-primary-dark"
                                  >
                                    {p}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="border-t border-gray-200 pt-8">
                        <h2 className="text-base font-semibold text-primary-dark">
                          Security
                        </h2>
                        <p className="mt-1 text-sm text-gray-600">
                          Leave password fields blank to keep your current password.
                        </p>

                        <div className="mt-5 grid gap-4 sm:grid-cols-2">
                          <div>
                            <label htmlFor="password" className="block text-sm font-medium text-primary-dark">
                              New password
                            </label>
                            <input
                              id="password"
                              type="password"
                              name="password"
                              value={form.password}
                              onChange={onChange}
                              autoComplete="new-password"
                              className={inputClassName}
                              placeholder="At least 8 characters"
                            />
                          </div>
                          <div>
                            <label htmlFor="confirmPassword" className="block text-sm font-medium text-primary-dark">
                              Confirm new password
                            </label>
                            <input
                              id="confirmPassword"
                              type="password"
                              name="confirmPassword"
                              value={form.confirmPassword}
                              onChange={onChange}
                              autoComplete="new-password"
                              className={inputClassName}
                            />
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-end">
                        <button
                          type="submit"
                          disabled={loading}
                          className="inline-flex w-full items-center justify-center rounded-lg bg-gold-main px-5 py-3 text-sm font-semibold text-primary-darker shadow-md transition hover:bg-gold-dark hover:shadow-lg disabled:opacity-60 sm:w-auto"
                        >
                          {loading ? 'Saving...' : 'Save changes'}
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </Layout>
  )
}
