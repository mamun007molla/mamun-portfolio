export default function Page() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-3xl w-full bg-white/5 backdrop-blur-lg p-8 rounded-2xl border border-gray-800 shadow-xl">
        <h1 className="text-4xl font-bold mb-4">Blood Donation Platform</h1>

        <p className="text-gray-400 mb-2">
          <span className="font-semibold text-white">Tech:</span> React,
          Node.js, MongoDB
        </p>

        <p className="text-gray-400 mb-2">
          <span className="font-semibold text-white">Challenge:</span>{" "}
          Authentication system
        </p>

        <p className="text-gray-400 mb-6">
          <span className="font-semibold text-white">Future:</span> Mobile app
        </p>

        <a
          href="https://bloodcare-app-64835.web.app/"
          target="_blank"
          className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-xl shadow-lg transition inline-block"
        >
          View Live Project 🚀
        </a>
      </div>
    </div>
  );
}
