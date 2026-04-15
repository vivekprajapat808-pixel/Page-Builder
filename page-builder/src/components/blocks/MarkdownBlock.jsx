import { marked } from 'marked'
import { useBuilder } from '../../context/BuilderContext'

export default function MarkdownBlock({ block }) {
  const { updateBlock, deleteBlock, duplicateBlock } = useBuilder()

  return (
    <div className="bg-white p-4 rounded shadow mb-4">

      <textarea
        className="w-full border p-2"
        placeholder="Markdown..."
        value={block.content}
        onChange={(e) => updateBlock(block.id, { content: e.target.value })}
      />

      <div
        className="prose mt-2"
        dangerouslySetInnerHTML={{ __html: marked(block.content) }}
      />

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