export default function ArticleCard({ title, description, link, category }) {
  return (
    <div className="bg-black bg-opacity-40 backdrop-blur p-6 rounded-lg shadow-lg hover:shadow-2xl transition flex flex-col justify-between">
      {category && (
        <div className="text-xs uppercase tracking-wide text-accent mb-2">
          {category}
        </div>
      )}
      <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
      {description && <p className="text-gray-300 mb-4">{description}</p>}
      <a
        href={link}
        className="inline-block mt-auto text-accent font-medium hover:underline"
      >
        Read more →
      </a>
    </div>
  );
}
