import Head from 'next/head'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { useEffect, useMemo, useState } from 'react'
import Layout from '../../components/Layout'
import { completeBriefingRegistration, fetchBriefingRegistration, fetchMyProfile } from '../../lib/api'

const INPUT_BASE =
  'w-full rounded-lg border px-4 py-3 text-sm text-primary-dark placeholder-gray-500 focus:outline-none focus:ring-2'

function classNames(...values) {
  return values.filter(Boolean).join(' ')
}

function emptyAttendee() {
  return { prefix: '', first_name: '', last_name: '', position: '' }
}

export default function BriefingRegistrationDetailsPage() {
  const router = useRouter()

  const id = useMemo(() => {
    const raw = router.query?.id
    return typeof raw === 'string' ? raw : ''
  }, [router.query?.id])

  const referenceCode = useMemo(() => {
    const raw = router.query?.code
    return typeof raw === 'string' ? raw : ''
  }, [router.query?.code])

  const [registration, setRegistration] = useState(null)
  const [loading, setLoading] = useState(false)
  const [loadError, setLoadError] = useState('')

  const [attendees, setAttendees] = useState([emptyAttendee()])
  const [billing, setBilling] = useState({
    billing_prefix: '',
    billing_first_name: '',
    billing_last_name: '',
    billing_address_1: '',
    billing_address_2: '',
    billing_email: '',
    billing_phone: '',
    billing_country: '',
    billing_city: '',
    billing_company: '',
    training_purchase_role: '',
    hear_about_us: '',
    main_responsibility: '',
  })

  const [termsAccepted, setTermsAccepted] = useState(false)
  const [captcha, setCaptcha] = useState('')
  const [submitError, setSubmitError] = useState('')
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    let active = true

    if (!id || !referenceCode) return

    setLoading(true)
    setLoadError('')

    fetchBriefingRegistration(id, referenceCode)
      .then((data) => {
        if (!active) return
        setRegistration(data)

        const count = Math.max(1, Number(data?.attendees_count || 1))
        const existing = Array.isArray(data?.attendees) ? data.attendees : []
        const next = Array.from({ length: count }, (_, i) => existing[i] || emptyAttendee())
        setAttendees(next)
      })
      .catch((err) => {
        if (!active) return
        setLoadError(err instanceof Error ? err.message : 'Failed to load registration')
      })
      .finally(() => {
        if (!active) return
        setLoading(false)
      })

    return () => {
      active = false
    }
  }, [id, referenceCode])

  const updateAttendee = (index, field, value) => {
    setAttendees((prev) => prev.map((a, i) => (i === index ? { ...a, [field]: value } : a)))
  }

  const onBillingChange = (e) => {
    const { name, value } = e.target
    setBilling((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    setSubmitError('')
    setSubmitted(false)

    try {
      await completeBriefingRegistration(id, {
        reference_code: referenceCode,
        attendees,
        ...billing,
        payment_method: 'bank_transfer',
        terms_accepted: termsAccepted,
        captcha,
      })

      await fetchMyProfile().catch(() => {})

      setSubmitted(true)
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Failed to complete registration')
    }
  }

  const expectedCount = Number(registration?.attendees_count || attendees.length || 1)

  return (
    <Layout>
      <Head>
        <title>Registration Details | Schedule a Briefing</title>
        <meta name="description" content="Complete attendees and billing details." />
      </Head>

      <section className="bg-white">
        <div className="container px-4 py-14 md:py-20">
          <div className="mx-auto max-w-4xl">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h1 className="text-4xl font-bold tracking-tight text-primary-dark">Registration details</h1>
                <p className="mt-2 text-gray-600">
                  Registration ID: <span className="font-mono">{id || '—'}</span> · Reference Code:{' '}
                  <span className="font-mono">{referenceCode || '—'}</span>
                </p>
              </div>

              <Link
                href="/briefing"
                className="inline-flex justify-center rounded-lg border border-gray-300 bg-white px-5 py-2.5 text-sm font-semibold text-primary-dark hover:bg-gray-50"
              >
                Start over
              </Link>
            </div>

            {!referenceCode && (
              <div className="mt-8 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
                Missing reference code. Please start from the first step.
              </div>
            )}

            {loading && (
              <div className="mt-8 rounded-xl border border-gray-200 bg-gray-50 p-6 text-center text-gray-600">
                Loading registration...
              </div>
            )}

            {loadError && (
              <div className="mt-8 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800">
                {loadError}
              </div>
            )}

            {registration && (
              <div className="mt-8 rounded-2xl border border-gray-200 bg-white p-6 md:p-8 shadow-sm">
                <div className="rounded-lg border border-gray-200 bg-gray-50 p-4 text-sm text-gray-800">
                  <div className="font-semibold text-primary-dark">Program Information</div>
                  <div className="mt-1">
                    <div>Seminar Title: <span className="font-semibold">{registration.seminar_title}</span></div>
                    <div>City: <span className="font-semibold">{registration.city}</span></div>
                    <div>Starts: <span className="font-semibold">{registration.starts_on}</span></div>
                    <div>Ends: <span className="font-semibold">{registration.ends_on}</span></div>
                    <div>Fee: <span className="font-semibold">{registration.fee_text}</span></div>
                    <div>Attendees: <span className="font-semibold">{registration.attendees_count}</span></div>
                  </div>
                </div>

                <form onSubmit={onSubmit} className="mt-6 space-y-8">
                  <div>
                    <h2 className="text-lg font-semibold text-primary-dark">Attendees</h2>
                    <p className="mt-1 text-sm text-gray-600">Please add attendee details for all {expectedCount} participants.</p>

                    <div className="mt-4 space-y-4">
                      {attendees.map((a, idx) => (
                        <div key={idx} className="rounded-xl border border-gray-200 p-4">
                          <div className="text-sm font-semibold text-primary-dark mb-3">Attendee {idx + 1}</div>
                          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                            <div>
                              <label className="block text-sm font-semibold text-primary-dark" htmlFor={`prefix-${idx}`}>
                                Prefix
                              </label>
                              <input
                                id={`prefix-${idx}`}
                                type="text"
                                required
                                value={a.prefix}
                                onChange={(e) => updateAttendee(idx, 'prefix', e.target.value)}
                                className={classNames(INPUT_BASE, 'border-gray-300 focus:border-gold-main focus:ring-gold-main/40')}
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-semibold text-primary-dark" htmlFor={`first-${idx}`}>
                                First Name
                              </label>
                              <input
                                id={`first-${idx}`}
                                type="text"
                                required
                                value={a.first_name}
                                onChange={(e) => updateAttendee(idx, 'first_name', e.target.value)}
                                className={classNames(INPUT_BASE, 'border-gray-300 focus:border-gold-main focus:ring-gold-main/40')}
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-semibold text-primary-dark" htmlFor={`last-${idx}`}>
                                Last Name
                              </label>
                              <input
                                id={`last-${idx}`}
                                type="text"
                                required
                                value={a.last_name}
                                onChange={(e) => updateAttendee(idx, 'last_name', e.target.value)}
                                className={classNames(INPUT_BASE, 'border-gray-300 focus:border-gold-main focus:ring-gold-main/40')}
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-semibold text-primary-dark" htmlFor={`pos-${idx}`}>
                                Position
                              </label>
                              <input
                                id={`pos-${idx}`}
                                type="text"
                                required
                                value={a.position}
                                onChange={(e) => updateAttendee(idx, 'position', e.target.value)}
                                className={classNames(INPUT_BASE, 'border-gray-300 focus:border-gold-main focus:ring-gold-main/40')}
                              />
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="border-t border-gray-200 pt-8">
                    <h2 className="text-lg font-semibold text-primary-dark">Billing Information</h2>

                    <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-primary-dark" htmlFor="billing_prefix">Prefix</label>
                        <input
                          id="billing_prefix"
                          name="billing_prefix"
                          type="text"
                          required
                          value={billing.billing_prefix}
                          onChange={onBillingChange}
                          className={classNames(INPUT_BASE, 'border-gray-300 focus:border-gold-main focus:ring-gold-main/40')}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-primary-dark" htmlFor="billing_first_name">First Name</label>
                        <input
                          id="billing_first_name"
                          name="billing_first_name"
                          type="text"
                          required
                          value={billing.billing_first_name}
                          onChange={onBillingChange}
                          className={classNames(INPUT_BASE, 'border-gray-300 focus:border-gold-main focus:ring-gold-main/40')}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-primary-dark" htmlFor="billing_last_name">Last Name</label>
                        <input
                          id="billing_last_name"
                          name="billing_last_name"
                          type="text"
                          required
                          value={billing.billing_last_name}
                          onChange={onBillingChange}
                          className={classNames(INPUT_BASE, 'border-gray-300 focus:border-gold-main focus:ring-gold-main/40')}
                        />
                      </div>
                      <div className="sm:col-span-3">
                        <label className="block text-sm font-semibold text-primary-dark" htmlFor="billing_address_1">Address *</label>
                        <input
                          id="billing_address_1"
                          name="billing_address_1"
                          type="text"
                          required
                          value={billing.billing_address_1}
                          onChange={onBillingChange}
                          className={classNames(INPUT_BASE, 'border-gray-300 focus:border-gold-main focus:ring-gold-main/40')}
                        />
                      </div>
                      <div className="sm:col-span-3">
                        <label className="block text-sm font-semibold text-primary-dark" htmlFor="billing_address_2">Address 2</label>
                        <input
                          id="billing_address_2"
                          name="billing_address_2"
                          type="text"
                          value={billing.billing_address_2}
                          onChange={onBillingChange}
                          className={classNames(INPUT_BASE, 'border-gray-300 focus:border-gold-main focus:ring-gold-main/40')}
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="block text-sm font-semibold text-primary-dark" htmlFor="billing_email">Email *</label>
                        <input
                          id="billing_email"
                          name="billing_email"
                          type="email"
                          required
                          value={billing.billing_email}
                          onChange={onBillingChange}
                          className={classNames(INPUT_BASE, 'border-gray-300 focus:border-gold-main focus:ring-gold-main/40')}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-primary-dark" htmlFor="billing_phone">Phone *</label>
                        <input
                          id="billing_phone"
                          name="billing_phone"
                          type="text"
                          required
                          value={billing.billing_phone}
                          onChange={onBillingChange}
                          className={classNames(INPUT_BASE, 'border-gray-300 focus:border-gold-main focus:ring-gold-main/40')}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-primary-dark" htmlFor="billing_country">Country *</label>
                        <input
                          id="billing_country"
                          name="billing_country"
                          type="text"
                          required
                          value={billing.billing_country}
                          onChange={onBillingChange}
                          className={classNames(INPUT_BASE, 'border-gray-300 focus:border-gold-main focus:ring-gold-main/40')}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-primary-dark" htmlFor="billing_city">City *</label>
                        <input
                          id="billing_city"
                          name="billing_city"
                          type="text"
                          required
                          value={billing.billing_city}
                          onChange={onBillingChange}
                          className={classNames(INPUT_BASE, 'border-gray-300 focus:border-gold-main focus:ring-gold-main/40')}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-primary-dark" htmlFor="billing_company">Company *</label>
                        <input
                          id="billing_company"
                          name="billing_company"
                          type="text"
                          required
                          value={billing.billing_company}
                          onChange={onBillingChange}
                          className={classNames(INPUT_BASE, 'border-gray-300 focus:border-gold-main focus:ring-gold-main/40')}
                        />
                      </div>
                      <div className="sm:col-span-3">
                        <label className="block text-sm font-semibold text-primary-dark" htmlFor="training_purchase_role">
                          Role in purchasing training *
                        </label>
                        <input
                          id="training_purchase_role"
                          name="training_purchase_role"
                          type="text"
                          required
                          value={billing.training_purchase_role}
                          onChange={onBillingChange}
                          className={classNames(INPUT_BASE, 'border-gray-300 focus:border-gold-main focus:ring-gold-main/40')}
                        />
                      </div>
                      <div className="sm:col-span-3">
                        <label className="block text-sm font-semibold text-primary-dark" htmlFor="hear_about_us">
                          How did you hear about us? *
                        </label>
                        <input
                          id="hear_about_us"
                          name="hear_about_us"
                          type="text"
                          required
                          value={billing.hear_about_us}
                          onChange={onBillingChange}
                          className={classNames(INPUT_BASE, 'border-gray-300 focus:border-gold-main focus:ring-gold-main/40')}
                        />
                      </div>
                      <div className="sm:col-span-3">
                        <label className="block text-sm font-semibold text-primary-dark" htmlFor="main_responsibility">
                          Main area of responsibility *
                        </label>
                        <input
                          id="main_responsibility"
                          name="main_responsibility"
                          type="text"
                          required
                          value={billing.main_responsibility}
                          onChange={onBillingChange}
                          className={classNames(INPUT_BASE, 'border-gray-300 focus:border-gold-main focus:ring-gold-main/40')}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-gray-200 pt-8">
                    <h2 className="text-lg font-semibold text-primary-dark">Payment method</h2>
                    <p className="mt-1 text-sm text-gray-600">Bank transfer (no charge now).</p>
                    <div className="mt-3 rounded-lg border border-gray-200 bg-gray-50 p-4 text-sm text-gray-800">
                      Selected: <span className="font-semibold">Bank transfer</span>
                    </div>
                  </div>

                  <div className="border-t border-gray-200 pt-8">
                    <div className="flex items-start gap-3">
                      <input
                        id="terms"
                        type="checkbox"
                        checked={termsAccepted}
                        onChange={(e) => setTermsAccepted(e.target.checked)}
                        className="mt-1 h-4 w-4 rounded border-gray-300 text-gold-main focus:ring-gold-main"
                        required
                      />
                      <label htmlFor="terms" className="text-sm text-gray-700">
                        I have read and agree to the Terms of Use.
                      </label>
                    </div>

                    <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
                      <div>
                        <label className="block text-sm font-semibold text-primary-dark" htmlFor="captcha">
                          Captcha <span className="text-red-600">*</span>
                        </label>
                        <input
                          id="captcha"
                          type="text"
                          required
                          value={captcha}
                          onChange={(e) => setCaptcha(e.target.value)}
                          className={classNames(INPUT_BASE, 'border-gray-300 focus:border-gold-main focus:ring-gold-main/40')}
                        />
                      </div>
                      <div className="rounded-lg border border-gray-200 bg-gray-50 p-4 text-center text-xs text-gray-600">
                        CAPTCHA
                      </div>
                    </div>
                  </div>

                  {submitError && (
                    <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800">
                      {submitError}
                    </div>
                  )}

                  {submitted && (
                    <div className="rounded-lg border border-green-200 bg-green-50 p-4 text-sm text-green-900">
                      Registration completed successfully.
                    </div>
                  )}

                  <button
                    type="submit"
                    className="w-full rounded-lg bg-gold-main px-6 py-3 text-sm font-semibold text-primary-darker shadow-md hover:bg-gold-dark"
                  >
                    Submit
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      </section>
    </Layout>
  )
}
