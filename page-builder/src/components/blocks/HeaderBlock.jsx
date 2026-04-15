import { useBuilder } from '../../context/BuilderContext'

export default function HeaderBlock({ block }) {
  const { updateBlock, deleteBlock, duplicateBlock } = useBuilder()

  const Tag = `h${block.level || 1}`

  return (
    <div className="bg-white p-4 rounded shadow mb-4">

      <select
        value={block.level || 1}
        onChange={(e) => updateBlock(block.id, { level: e.target.value })}
      >
        {[1,2,3,4,5,6].map(l => (
          <option key={l} value={l}>H{l}</option>
        ))}
      </select>

      <input
        className="w-full border p-2 mt-2"
        placeholder="Header text"
        value={block.content}
        onChange={(e) => updateBlock(block.id, { content: e.target.value })}
      />

      <Tag className="mt-2 font-bold">{block.content}</Tag>

      {/* ACTION BUTTONS */}
      <div className="flex gap-2 mt-3">
        <button
          onClick={() => deleteBlock(block.id)}
          className="text-red-500"
        >
          Delete
        </button>

        
      </div>
    </div>
  )
}