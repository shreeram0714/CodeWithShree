import React from 'react'

export default function CssGuide() {
  React.useEffect(() => {
    document.title = 'CSS Guides | CodeWithShree'
    let desc = document.querySelector('meta[name="description"]')
    if (!desc) {
      desc = document.createElement('meta')
      desc.name = 'description'
      document.head.appendChild(desc)
    }
    desc.content = 'CSS tips, tricks, and layout guides for developers at CodeWithShree.'
  }, [])

  return (
    <div className="max-w-4xl mx-auto px-4 py-16 text-white">
      <h1 className="text-4xl font-bold mb-6">CSS Guides</h1>
      <p className="mb-4">
        Learn styling tricks, layouts, and modern CSS techniques for developers.
      </p>
    </div>
  )
}
