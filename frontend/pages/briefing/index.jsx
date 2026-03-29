import Head from 'next/head'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { useEffect, useMemo, useState } from 'react'
import Layout from '../../components/Layout'
import { createBriefingRegistration, fetchProgramBySlug } from '../../lib/api'

const INPUT_BASE =
  'w-full rounded-lg border px-4 py-3 text-sm text-primary-dark placeholder-gray-500 focus:outline-none focus:ring-2'

function classNames(...values) {
  return values.filter(Boolean).join(' ')
}

export default function BriefingRegistrationStartPage() {
  const router = useRouter()
  const programSlug = useMemo(() => {
    const value = router.query?.program
    return typeof value === 'string' ? value : ''
  }, [router.query?.program])

  const prefill = useMemo(() => {
    const q = router.query || {}
    const get = (key) => (typeof q[key] === 'string' ? q[key] : '')

    return {
      seminarTitle: get('seminarTitle'),
      city: get('city'),
      startsOn: get('startsOn'),
      endsOn: get('endsOn'),
      feeText: get('feeText'),
      attendeesCount: get('attendeesCount'),
    }
  }, [router.query])

  const [form, setForm] = useState({
    programSlug: '',
    seminarTitle: '',
    city: '',
    startsOn: '',
    endsOn: '',
    feeText: '3750 GBP Per Attendee',
    attendeesCount: 1,
  })

  const [loading, setLoading] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [created, setCreated] = useState(null)

  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      programSlug,
    }))
  }, [programSlug])

  useEffect(() => {
    if (!router.isReady) return

    setForm((prev) => ({
      ...prev,
      seminarTitle: prev.seminarTitle || prefill.seminarTitle || '',
      city: prev.city || prefill.city || '',
      startsOn: prev.startsOn || prefill.startsOn || '',
      endsOn: prev.endsOn || prefill.endsOn || '',
      feeText: prev.feeText || prefill.feeText || prev.feeText,
      attendeesCount:
        prev.attendeesCount ||
        (prefill.attendeesCount ? Number(prefill.attendeesCount) : prev.attendeesCount),
    }))
  }, [prefill, router.isReady])

  useEffect(() => {
    let active = true

    if (!programSlug) return

    fetchProgramBySlug(programSlug)
      .then((p) => {
        if (!active) return
        setForm((prev) => ({
          ...prev,
          seminarTitle: prev.seminarTitle || p?.title || '',
          city: prev.city || p?.upcoming_city || '',
          startsOn: prev.startsOn || (p?.upcoming_starts_on ? String(p.upcoming_starts_on).slice(0, 10) : ''),
          endsOn: prev.endsOn || (p?.upcoming_ends_on ? String(p.upcoming_ends_on).slice(0, 10) : ''),
          feeText: prev.feeText || p?.upcoming_fee_text || prev.feeText,
        }))
      })
      .catch(() => {})

    return () => {
      active = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [programSlug])

  const onChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({
      ...prev,
      [name]: name === 'attendeesCount' ? Number(value || 1) : value,
    }))
  }

  const onSubmit = async (e) => {
    e.preventDefault()

    setLoading(true)
    setSubmitError('')
    setCreated(null)

    try {
      const data = await createBriefingRegistration({
        program_slug: form.programSlug || null,
        seminar_title: form.seminarTitle.trim(),
        city: form.city.trim(),
        starts_on: form.startsOn,
        ends_on: form.endsOn,
        fee_text: form.feeText.trim(),
        attendees_count: Number(form.attendeesCount || 1),
      })

      setCreated({
        registrationId: data?.registration_id,
        referenceCode: data?.reference_code,
      })
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Failed to create registration')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Layout>
      <Head>
        <title>Schedule a Briefing | Registration</title>
        <meta name="description" content="Start your seminar registration." />
      </Head>

      <section className="bg-white">
        <div className="container px-4 py-14 md:py-20">
          <div className="mx-auto max-w-3xl">
            <h1 className="text-4xl font-bold tracking-tight text-primary-dark">Schedule a briefing</h1>
            <p className="mt-3 text-gray-600">
              Complete the first step to receive your Registration ID and Reference Code.
            </p>

            <div className="mt-8 rounded-2xl border border-gray-200 bg-white p-6 md:p-8 shadow-sm">
              <form onSubmit={onSubmit} className="space-y-6">
                <div>
                  <h2 className="text-lg font-semibold text-primary-dark">Program Information</h2>
                  <p className="mt-1 text-sm text-gray-600">All fields are required.</p>

                  <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2">
                      <label className="block text-sm font-semibold text-primary-dark" htmlFor="seminarTitle">
                        Seminar Title
                      </label>
                      <input
                        id="seminarTitle"
                        name="seminarTitle"
                        type="text"
                        value={form.seminarTitle}
                        onChange={onChange}
                        required
                        className={classNames(INPUT_BASE, 'border-gray-300 focus:border-gold-main focus:ring-gold-main/40')}
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-primary-dark" htmlFor="city">
                        City
                      </label>
                      <input
                        id="city"
                        name="city"
                        type="text"
                        value={form.city}
                        onChange={onChange}
                        required
                        className={classNames(INPUT_BASE, 'border-gray-300 focus:border-gold-main focus:ring-gold-main/40')}
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-primary-dark" htmlFor="feeText">
                        Fee
                      </label>
                      <input
                        id="feeText"
                        name="feeText"
                        type="text"
                        value={form.feeText}
                        onChange={onChange}
                        required
                        className={classNames(INPUT_BASE, 'border-gray-300 focus:border-gold-main focus:ring-gold-main/40')}
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-primary-dark" htmlFor="startsOn">
                        Starts
                      </label>
                      <input
                        id="startsOn"
                        name="startsOn"
                        type="date"
                        value={form.startsOn}
                        onChange={onChange}
                        required
                        className={classNames(INPUT_BASE, 'border-gray-300 focus:border-gold-main focus:ring-gold-main/40')}
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-primary-dark" htmlFor="endsOn">
                        Ends
                      </label>
                      <input
                        id="endsOn"
                        name="endsOn"
                        type="date"
                        value={form.endsOn}
                        onChange={onChange}
                        required
                        className={classNames(INPUT_BASE, 'border-gray-300 focus:border-gold-main focus:ring-gold-main/40')}
                      />
                    </div>
                  </div>
                </div>

                <div className="border-t border-gray-200 pt-6">
                  <h2 className="text-lg font-semibold text-primary-dark">Registration Details</h2>
                  <div className="mt-4">
                    <label className="block text-sm font-semibold text-primary-dark" htmlFor="attendeesCount">
                      Number of Attendees <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="attendeesCount"
                      name="attendeesCount"
                      type="number"
                      min={1}
                      max={50}
                      value={form.attendeesCount}
                      onChange={onChange}
                      required
                      className={classNames(INPUT_BASE, 'border-gray-300 focus:border-gold-main focus:ring-gold-main/40')}
                    />
                  </div>
                </div>

                {submitError && (
                  <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800">
                    {submitError}
                  </div>
                )}

                {created?.registrationId && created?.referenceCode && (
                  <div className="rounded-lg border border-green-200 bg-green-50 p-4">
                    <div className="text-sm text-green-900">
                      <div className="font-semibold">Registration created</div>
                      <div className="mt-1">Registration ID: <span className="font-mono">{created.registrationId}</span></div>
                      <div>Reference Code: <span className="font-mono">{created.referenceCode}</span></div>
                    </div>

                    <div className="mt-4 flex flex-col sm:flex-row gap-3">
                      <Link
                        href={`/briefing/${created.registrationId}?code=${encodeURIComponent(created.referenceCode)}`}
                        className="inline-flex justify-center rounded-lg bg-gold-main px-6 py-3 text-sm font-semibold text-primary-darker shadow-md hover:bg-gold-dark"
                      >
                        Continue
                      </Link>
                      <Link
                        href="/"
                        className="inline-flex justify-center rounded-lg border border-gray-300 bg-white px-6 py-3 text-sm font-semibold text-primary-dark hover:bg-gray-50"
                      >
                        Back home
                      </Link>
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className={classNames(
                    'w-full rounded-lg px-6 py-3 text-sm font-semibold shadow-md',
                    loading
                      ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                      : 'bg-gold-main text-primary-darker hover:bg-gold-dark'
                  )}
                >
                  {loading ? 'Submitting...' : 'Submit'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  )
}
