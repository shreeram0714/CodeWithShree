import React from 'react'
import ResourceCard from '../components/ResourceCard'

export default function Resources() {
  React.useEffect(() => {
    document.title = 'Developer Resources | CodeWithShree'
    let desc = document.querySelector('meta[name="description"]')
    if (!desc) {
      desc = document.createElement('meta')
      desc.name = 'description'
      document.head.appendChild(desc)
    }
    desc.content = 'Curated developer resources, extensions, APIs, and tools at CodeWithShree.'
  }, [])

  return (
    <div className="max-w-4xl mx-auto px-4 py-16 text-white">
      <h1 className="text-4xl font-bold mb-6">Developer Resources</h1>
      <p className="mb-4">
        Collection of useful links, cheat sheets, extensions and tools for
        developers.
      </p>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mt-8">
        <ResourceCard
          title="Best VS Code Extensions"
          description="Boost productivity with these powerful extensions."
          link="https://marketplace.visualstudio.com/"
        />
        <ResourceCard
          title="Chrome Extensions for Developers"
          description="Must-have browser tools for web developers."
          link="https://chrome.google.com/webstore"
        />
        <ResourceCard
          title="Useful APIs for Developers"
          description="Public APIs every developer should explore."
          link="https://rapidapi.com/"
        />
        <ResourceCard
          title="GitHub Tips"
          description="Work smarter and collaborate efficiently using GitHub."
          link="https://github.com/features"
        />
      </div>
    </div>
  )
}
