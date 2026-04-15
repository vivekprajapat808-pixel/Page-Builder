import { useBuilder } from '../../context/BuilderContext'

export default function TextBlock({ block }) {
  const { updateBlock, deleteBlock, duplicateBlock } = useBuilder()

  return (
    <div className="bg-white p-4 rounded shadow mb-4">

      {/* INPUT */}
      <textarea
        className="w-full border p-2 rounded"
        placeholder="Write text..."
        value={block.content}
        onChange={(e) => updateBlock(block.id, { content: e.target.value })}
      />

      {/* LIVE PREVIEW */}
      <p className="mt-2">{block.content}</p>

      {/* ACTION BUTTONS */}
      <div className="flex gap-2 mt-3">
        <button
          onClick={() => deleteBlock(block.id)}
          className="text-red-500 hover:underline"
        >
          Delete
        </button>

        
      </div>

    </div>
  )
}