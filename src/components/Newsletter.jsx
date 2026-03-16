import { useState } from 'react'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    if (email) {
      // placeholder for actual subscription logic
      setSubscribed(true)
      setEmail('')
    }
  }

  return (
    <section className="bg-black bg-opacity-60 py-16">
      <div className="max-w-3xl mx-auto text-center text-white px-4">
        <h2 className="text-3xl font-bold">
          Get Free Developer Cheat Sheets
        </h2>
        <p className="mt-3">
          Subscribe to receive coding guides, developer tips, and interview
          preparation resources.
        </p>
        <form
          onSubmit={handleSubmit}
          className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-2"
        >
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@example.com"
            required
            className="px-4 py-2 rounded-md w-full sm:w-auto text-black"
          />
          <button
            type="submit"
            className="px-6 py-2 bg-accent text-dark-bg rounded-md font-semibold hover:shadow-lg"
          >
            Subscribe
          </button>
        </form>
        {subscribed && <p className="mt-4 text-green-400">Thank you for subscribing!</p>}
      </div>
    </section>
  )
}
