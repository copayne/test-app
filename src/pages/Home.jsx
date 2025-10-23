import { useState } from 'react'
import { Link } from 'react-router-dom'

function Home() {
  const [count, setCount] = useState(0)

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
      <div className="bg-white rounded-lg shadow-2xl p-8 max-w-md w-full">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          Welcome to Your Dev Sandbox
        </h1>
        <p className="text-gray-600 mb-6">
          React + Vite + Tailwind CSS + React Router
        </p>

        <div className="bg-gray-100 rounded-lg p-6 mb-6">
          <p className="text-lg mb-4">Counter: {count}</p>
          <div className="flex gap-4">
            <button
              onClick={() => setCount(count + 1)}
              className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded transition duration-200"
            >
              Increment
            </button>
            <button
              onClick={() => setCount(0)}
              className="bg-gray-500 hover:bg-gray-600 text-white font-semibold py-2 px-4 rounded transition duration-200"
            >
              Reset
            </button>
          </div>
        </div>

        <div className="border-t pt-4">
          <Link
            to="/about"
            className="text-purple-600 hover:text-purple-800 font-semibold"
          >
            Go to About Page →
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Home
