import { useBuilder } from '../../context/BuilderContext'

export default function ImageBlock({ block }) {
  const { updateBlock, deleteBlock, duplicateBlock } = useBuilder()

  return (
    <div className="bg-white p-4 rounded shadow mb-4">
      {/* IMAGE URL INPUT */}
      <div className="mb-3">
        <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Image URL</label>
        <input
          className="w-full border p-2 rounded"
          placeholder="https://example.com/image.jpg"
          value={block.content || ''}
          onChange={(e) => updateBlock(block.id, { content: e.target.value })}
        />
      </div>

      {/* DESCRIPTION INPUT */}
      <div className="mb-3">
        <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Description</label>
        <textarea
          className="w-full border p-2 rounded"
          placeholder="Enter image description..."
          rows="2"
          value={block.description || ''}
          onChange={(e) => updateBlock(block.id, { description: e.target.value })}
        />
      </div>

      {/* PREVIEW SECTION */}
      {block.content && (
        <div className="mt-2">
          <img src={block.content} alt={block.description} className="max-h-60 rounded w-full object-cover" />
          {block.description && (
            <p className="mt-2 text-sm text-gray-600 italic text-center">
              {block.description}
            </p>
          )}
        </div>
      )}

      {/* ACTION BUTTONS */}
      <div className="flex gap-4 mt-4 border-t pt-3">
        
        <button
          onClick={() => deleteBlock(block.id)}
          className="text-red-500 text-sm font-medium hover:underline"
        >
          Delete
        </button>
      </div>
    </div>
  )
}