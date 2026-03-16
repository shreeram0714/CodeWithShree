import React from 'react'

export default function DeveloperTools() {
  React.useEffect(() => {
    document.title = 'Developer Tools | CodeWithShree'
    let desc = document.querySelector('meta[name="description"]')
    if (!desc) {
      desc = document.createElement('meta')
      desc.name = 'description'
      document.head.appendChild(desc)
    }
    desc.content = 'Information about powerful developer tools, extensions, and utilities at CodeWithShree.'
  }, [])

  return (
    <div className="max-w-4xl mx-auto px-4 py-16 text-white">
      <h1 className="text-4xl font-bold mb-6">Developer Tools</h1>
      <p className="mb-4">
        Reviews and shortcuts for essential developer tools like VS Code,
        Chrome DevTools, and CLI utilities.
      </p>
    </div>
  )
}
