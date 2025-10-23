import { Link } from 'react-router-dom'

function About() {
  const features = [
    { name: 'React 19', icon: '⚛️' },
    { name: 'Vite', icon: '⚡' },
    { name: 'Tailwind CSS', icon: '🎨' },
    { name: 'React Router', icon: '🛣️' },
    { name: 'ESLint', icon: '🔍' },
    { name: 'Prettier', icon: '✨' },
    { name: 'Vitest', icon: '🧪' },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-teal-500 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-2xl p-8 max-w-2xl w-full">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          About This Project
        </h1>
        <p className="text-gray-600 mb-8">
          A modern React development sandbox with all the latest tools and best
          practices.
        </p>

        <div className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Tech Stack
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {features.map(feature => (
              <div
                key={feature.name}
                className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-lg p-4 text-center"
              >
                <div className="text-3xl mb-2">{feature.icon}</div>
                <div className="font-semibold text-gray-700">
                  {feature.name}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t pt-4">
          <Link
            to="/"
            className="text-blue-600 hover:text-blue-800 font-semibold"
          >
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  )
}

export default About
