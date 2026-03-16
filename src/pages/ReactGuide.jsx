import React from 'react'

export default function ReactGuide() {
  React.useEffect(() => {
    document.title = 'React Guides | CodeWithShree'
    let desc = document.querySelector('meta[name="description"]')
    if (!desc) {
      desc = document.createElement('meta')
      desc.name = 'description'
      document.head.appendChild(desc)
    }
    desc.content = 'React tutorials, hooks guides, and coding tips at CodeWithShree.'
  }, [])

  return (
    <div className="max-w-4xl mx-auto px-4 py-16 text-white">
      <h1 className="text-4xl font-bold mb-6">React Guides</h1>
      <p className="mb-4">
        Dive into React tips, hooks, and state management tutorials.
      </p>
    </div>
  )
}
