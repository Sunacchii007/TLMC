import Head from 'next/head'
import Layout from '../components/Layout'
import { useState } from 'react'
import { submitContactMessage } from '../lib/api'

const budgets = [
  '$50k+',
  '$30k – $50k',
  '$15k – $30k',
  '$5k – $15k',
  'Exploring options',
]

const countries = [
  'United States',
  'United Kingdom',
  'United Arab Emirates',
  'Canada',
  'Australia',
  'France',
  'Germany',
  'Saudi Arabia',
  'Qatar',
  'Other',
]

export default function ContactPage() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    company: '',
    budget: '',
    country: '',
    details: '',
    marketingOptIn: false,
  })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [submitError, setSubmitError] = useState('')

  const validateForm = () => {
    const newErrors = {}

    if (!formData.firstName.trim()) {
      newErrors.firstName = 'First name is required'
    }
    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Last name is required'
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address'
    }
    if (!formData.budget) {
      newErrors.budget = 'Please select a budget'
    }
    if (!formData.country) {
      newErrors.country = 'Please select a country'
    }
    if (!formData.details.trim()) {
      newErrors.details = 'Please tell us about your project'
    } else if (formData.details.trim().length < 10) {
      newErrors.details = 'Please provide more details (at least 10 characters)'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }

    setLoading(true)
    setSubmitError('')

    try {
      await submitContactMessage({
        first_name: formData.firstName.trim(),
        last_name: formData.lastName.trim(),
        email: formData.email.trim(),
        company: formData.company.trim() || null,
        budget: formData.budget,
        country: formData.country,
        details: formData.details.trim(),
        marketing_opt_in: !!formData.marketingOptIn,
      })

      setSubmitted(true)
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        company: '',
        budget: '',
        country: '',
        details: '',
        marketingOptIn: false,
      })

      // Hide success message after 5 seconds
      setTimeout(() => {
        setSubmitted(false)
      }, 5000)
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Failed to submit. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Layout>
      <Head>
        <title>Contact | Leadership & Board Advisory</title>
        <meta
          name="description"
          content="Request a confidential briefing with our leadership advisory team."
        />
      </Head>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-dark via-[#041729] to-primary-darker" />
        <div className="relative isolate px-6 pt-20 pb-12 lg:px-8 sm:pt-24 lg:pt-28">
          <div className="mx-auto max-w-3xl text-center text-text-light">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-gold-main border border-gold-main/30 bg-gold-main/10">
              Confidential and direct
            </div>
            <h1 className="text-5xl font-bold tracking-tight sm:text-6xl">Contact</h1>
            <p className="mt-6 text-lg leading-8 text-text-light/80">
              Tell us your leadership priorities—board alignment, CEO support, or executive team enablement—and we will schedule a briefing within one business day.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="container px-4 py-16 md:py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div className="text-primary-dark">
              <h2 className="text-4xl font-bold tracking-tight">Hire us</h2>
              <p className="mt-4 text-lg text-gray-700">
                Whatever your goal—board alignment, CEO support, or executive team enablement—we will get you there. Expect a response within one business day.
              </p>

              <div className="border-t border-gray-200 my-6 w-32" />

              <figure className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-full bg-primary-dark text-white flex items-center justify-center text-sm font-semibold">
                    MC
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-primary-dark">Mailchimp</p>
                    <p className="text-xs text-gray-600">Project Manager | Lida Reidy</p>
                  </div>
                </div>
                <blockquote className="text-lg text-gray-800 leading-relaxed">
                  "It has many landing page variations to choose from, which is always a big advantage."
                </blockquote>
              </figure>
            </div>

            <div className="relative">
              <div className="absolute inset-0 rounded-3xl bg-primary-dark/5 blur-3xl" aria-hidden="true" />
              <div className="relative rounded-3xl bg-white shadow-2xl border border-gray-200 p-8">
                <div className="mb-6">
                  <h3 className="text-2xl font-semibold text-primary-dark">Tell us about your needs</h3>
                  <p className="mt-2 text-sm text-gray-600">Fill out the form and we'll be in touch as soon as possible.</p>
                </div>

                {submitted && (
                  <div className="mb-6 p-4 rounded-lg bg-green-50 border border-green-200">
                    <p className="text-green-800 font-semibold flex items-center gap-2">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      Your information got sent without a problem! We'll be in touch soon.
                    </p>
                  </div>
                )}

                {submitError && (
                  <div className="mb-6 p-4 rounded-lg bg-red-50 border border-red-200">
                    <p className="text-red-800 font-semibold">{submitError}</p>
                  </div>
                )}

                <form className="space-y-4" onSubmit={handleSubmit}>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="sr-only" htmlFor="firstName">First name</label>
                      <input
                        id="firstName"
                        type="text"
                        name="firstName"
                        placeholder="First name"
                        value={formData.firstName}
                        onChange={handleChange}
                        className={`w-full rounded-lg border px-4 py-3 text-sm text-primary-dark placeholder-gray-500 focus:outline-none focus:ring-2 ${
                          errors.firstName 
                            ? 'border-red-500 focus:border-red-500 focus:ring-red-500/40' 
                            : 'border-gray-300 focus:border-gold-main focus:ring-gold-main/40'
                        }`}
                      />
                      {errors.firstName && (
                        <p className="mt-1 text-xs text-red-600">{errors.firstName}</p>
                      )}
                    </div>
                    <div>
                      <label className="sr-only" htmlFor="lastName">Last name</label>
                      <input
                        id="lastName"
                        type="text"
                        name="lastName"
                        placeholder="Last name"
                        value={formData.lastName}
                        onChange={handleChange}
                        className={`w-full rounded-lg border px-4 py-3 text-sm text-primary-dark placeholder-gray-500 focus:outline-none focus:ring-2 ${
                          errors.lastName 
                            ? 'border-red-500 focus:border-red-500 focus:ring-red-500/40' 
                            : 'border-gray-300 focus:border-gold-main focus:ring-gold-main/40'
                        }`}
                      />
                      {errors.lastName && (
                        <p className="mt-1 text-xs text-red-600">{errors.lastName}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="sr-only" htmlFor="email">Email address</label>
                      <input
                        id="email"
                        type="email"
                        name="email"
                        placeholder="email@company.com"
                        value={formData.email}
                        onChange={handleChange}
                        className={`w-full rounded-lg border px-4 py-3 text-sm text-primary-dark placeholder-gray-500 focus:outline-none focus:ring-2 ${
                          errors.email 
                            ? 'border-red-500 focus:border-red-500 focus:ring-red-500/40' 
                            : 'border-gray-300 focus:border-gold-main focus:ring-gold-main/40'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-red-600">{errors.email}</p>
                      )}
                    </div>
                    <div>
                      <label className="sr-only" htmlFor="company">Company name</label>
                      <input
                        id="company"
                        type="text"
                        name="company"
                        placeholder="Company"
                        value={formData.company}
                        onChange={handleChange}
                        className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm text-primary-dark placeholder-gray-500 focus:border-gold-main focus:outline-none focus:ring-2 focus:ring-gold-main/40"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="sr-only" htmlFor="budget">Budget</label>
                      <select
                        id="budget"
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                        className={`w-full rounded-lg border px-4 py-3 text-sm text-primary-dark focus:outline-none focus:ring-2 ${
                          errors.budget 
                            ? 'border-red-500 focus:border-red-500 focus:ring-red-500/40' 
                            : 'border-gray-300 focus:border-gold-main focus:ring-gold-main/40'
                        }`}
                      >
                        <option value="">Budget</option>
                        {budgets.map((budget) => (
                          <option key={budget} value={budget}>{budget}</option>
                        ))}
                      </select>
                      {errors.budget && (
                        <p className="mt-1 text-xs text-red-600">{errors.budget}</p>
                      )}
                    </div>
                    <div>
                      <label className="sr-only" htmlFor="country">Country</label>
                      <select
                        id="country"
                        name="country"
                        value={formData.country}
                        onChange={handleChange}
                        className={`w-full rounded-lg border px-4 py-3 text-sm text-primary-dark focus:outline-none focus:ring-2 ${
                          errors.country 
                            ? 'border-red-500 focus:border-red-500 focus:ring-red-500/40' 
                            : 'border-gray-300 focus:border-gold-main focus:ring-gold-main/40'
                        }`}
                      >
                        <option value="">Country</option>
                        {countries.map((country) => (
                          <option key={country} value={country}>{country}</option>
                        ))}
                      </select>
                      {errors.country && (
                        <p className="mt-1 text-xs text-red-600">{errors.country}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="sr-only" htmlFor="details">Details</label>
                    <textarea
                      id="details"
                      name="details"
                      rows={4}
                      placeholder="Tell us about your project"
                      value={formData.details}
                      onChange={handleChange}
                      className={`w-full rounded-lg border px-4 py-3 text-sm text-primary-dark placeholder-gray-500 focus:outline-none focus:ring-2 ${
                        errors.details 
                          ? 'border-red-500 focus:border-red-500 focus:ring-red-500/40' 
                          : 'border-gray-300 focus:border-gold-main focus:ring-gold-main/40'
                      }`}
                    />
                    {errors.details && (
                      <p className="mt-1 text-xs text-red-600">{errors.details}</p>
                    )}
                  </div>

                  <label className="flex items-start gap-3 text-sm text-gray-700">
                    <input
                      type="checkbox"
                      checked={formData.marketingOptIn}
                      onChange={handleChange}
                      className="mt-1 h-4 w-4 rounded border-gray-300 text-gold-main focus:ring-gold-main"
                      name="marketingOptIn"
                    />
                    <span>
                      Yes, I'd like to receive occasional updates. I can opt out anytime.{' '}
                      <a href="/privacy" className="text-primary-dark underline">View privacy policy.</a>
                    </span>
                  </label>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full inline-flex items-center justify-center rounded-lg bg-primary-dark px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-primary-darker focus:outline-none focus:ring-2 focus:ring-gold-main disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {loading ? 'Sending...' : 'Send inquiry'}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  )
}

