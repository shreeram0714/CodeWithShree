import { useState } from 'react'
import { Mail } from 'lucide-react'

const STORAGE_KEY = 'codewithshree-newsletter'

export default function NewsletterSignup({ compact = false, title, description }) {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    if (!email.trim()) {
      return
    }

    const previous = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
    const next = [...new Set([...previous, email.trim().toLowerCase()])]
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    setSubscribed(true)
    setEmail('')
  }

  return (
    <section className={compact ? 'rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl' : 'rounded-[32px] border border-white/10 bg-white/5 p-8 md:p-10 backdrop-blur-xl'}>
      <div className="flex items-start gap-4">
        <div className="rounded-2xl bg-brand/10 p-3 text-brand">
          <Mail className="h-6 w-6" />
        </div>
        <div className="w-full">
          <h2 className="font-display text-2xl font-bold text-white">
            {title || 'Get free cheat sheets and dev tips weekly'}
          </h2>
          <p className="mt-2 max-w-2xl text-slate-400">
            {description || 'Subscribe to receive coding guides, developer tips, interview prep resources, and future category launches.'}
          </p>
          <form className="mt-6 flex flex-col gap-3 sm:flex-row" onSubmit={handleSubmit}>
            <input
              className="flex-1 rounded-full border border-white/10 bg-[#0b1020] px-5 py-3 text-white outline-none placeholder:text-slate-500 focus:border-brand/60"
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Enter your email"
              required
              type="email"
              value={email}
            />
            <button
              className="rounded-full bg-brand px-6 py-3 font-semibold text-slate-950 transition hover:bg-brandDark"
              type="submit"
            >
              Subscribe
            </button>
          </form>
          {subscribed ? <p className="mt-3 text-sm text-emerald-400">You are subscribed. Future freebies will be saved for this browser.</p> : null}
        </div>
      </div>
    </section>
  )
}
