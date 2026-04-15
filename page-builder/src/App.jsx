import { useState } from 'react'
import { BuilderProvider } from './context/BuilderContext'
import Sidebar from './components/Sidebar'
import Canvas from './components/Canvas'
import Preview from './Preview'

export default function App() {
  const [preview, setPreview] = useState(false)

  return (
    <BuilderProvider>
      <div className="h-screen relative bg-gray-50">

        {/* Toggle Button */}
        <button
          onClick={() => setPreview(!preview)}
          className="absolute top-4 right-4 z-50 bg-black text-white px-4 py-2 rounded shadow hover:bg-gray-800 transition"
        >
          {preview ? "Back to Editor" : "Preview Page"}
        </button>

        {/* Conditional Rendering */}
        {preview ? (
          <div className="h-full overflow-auto">
            <Preview />
          </div>
        ) : (
          <div className="flex h-full">
            <Sidebar />
            <Canvas />
          </div>
        )}

      </div>
    </BuilderProvider>
  )
}