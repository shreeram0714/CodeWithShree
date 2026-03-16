export default function Hero({ subtitle }) {
  return (
    <section className="bg-gradient-blue text-white py-20">
      <div className="max-w-4xl mx-auto text-center px-4">
        <h1 className="text-4xl md:text-5xl font-extrabold">
          Learn Web Development Faster
        </h1>
        <p className="mt-4 text-xl">
          {subtitle ||
            'Developer cheat sheets, coding tips, and tools to become a better programmer.'}
        </p>
        <div className="mt-8 space-x-4">
          <a
            href="#guides"
            className="px-6 py-3 bg-accent text-dark-bg rounded-md font-semibold hover:shadow-lg"
          >
            Explore Guides
          </a>
          <a
            href="#latest"
            className="px-6 py-3 bg-transparent border border-accent text-accent rounded-md font-semibold hover:bg-accent hover:text-dark-bg"
          >
            Latest Developer Tips
          </a>
        </div>
      </div>
    </section>
  );
}
