export default function Page() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-3xl w-full bg-white/5 backdrop-blur-lg p-8 rounded-2xl border border-gray-800 shadow-xl">
        <h1 className="text-4xl font-bold mb-4">Portfolio Website</h1>

        <p className="text-gray-400 mb-2">
          <span className="font-semibold text-white">Tech:</span> Next.js,
          Tailwind CSS
        </p>

        <p className="text-gray-400 mb-2">
          <span className="font-semibold text-white">Challenge:</span> UI/UX
          design and responsiveness
        </p>

        <p className="text-gray-400 mb-6">
          <span className="font-semibold text-white">Future:</span> Add
          animations & blog section
        </p>

        <a
          href="#"
          className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-xl shadow-lg transition inline-block"
        >
          Live Coming Soon 🚀
        </a>
      </div>
    </div>
  );
}
