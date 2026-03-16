export default function ResourceCard({ title, description, link }) {
  return (
    <div className="bg-black bg-opacity-40 backdrop-blur p-6 rounded-lg shadow-lg hover:shadow-2xl transition">
      <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
      <p className="text-gray-300 mb-4">{description}</p>
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block text-accent font-medium hover:underline"
      >
        Learn more →
      </a>
    </div>
  );
}
