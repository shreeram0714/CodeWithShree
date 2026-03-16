import React from 'react'

export default function JavascriptGuide() {
  React.useEffect(() => {
    document.title = 'JavaScript Guides | CodeWithShree'
    let desc = document.querySelector('meta[name="description"]')
    if (!desc) {
      desc = document.createElement('meta')
      desc.name = 'description'
      document.head.appendChild(desc)
    }
    desc.content = 'JavaScript tutorials, interview prep, and cheat sheets at CodeWithShree.'
  }, [])

  return (
    <div className="max-w-4xl mx-auto px-4 py-16 text-white">
      <h1 className="text-4xl font-bold mb-6">JavaScript Guides</h1>
      <p className="mb-4">
        Explore comprehensive JavaScript articles, interview questions, and cheat
        sheets to sharpen your skills.
      </p>
      {/* Ideally show list or link to related articles */}
    </div>
  )
}
