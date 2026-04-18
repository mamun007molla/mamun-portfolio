export default function ProjectCard({ title, link, desc }) {
  return (
    <div className="bg-white/5 backdrop-blur-lg p-6 rounded-2xl border border-gray-800 hover:scale-105 transition">
      <h3 className="text-xl font-bold">{title}</h3>
      <p className="text-gray-400 mt-2">{desc}</p>
      <a href={link} className="text-blue-400 mt-3 inline-block">
        View Details →
      </a>
    </div>
  );
}
