import { useBuilder } from '../context/BuilderContext'

export default function Sidebar() {
  const { addBlock } = useBuilder()

  const blocks = ['text', 'image', 'markdown', 'header']

  return (
    <div className="w-64 bg-gray-900 text-white p-4 space-y-4">
      <h2 className="text-xl font-bold">Page Builder</h2>
      {blocks.map(type => (
        <button
          key={type}
          onClick={() => addBlock(type)}
          className="w-full bg-gray-700 p-2 rounded hover:bg-gray-600"
        >
          {type}
        </button>
      ))}
    </div>
  )
}