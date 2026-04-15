import { useBuilder } from './context/BuilderContext'
import { marked } from 'marked'

export default function Preview() {
  const { blocks } = useBuilder()

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      
      {/* Page Container */}
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-lg p-8 space-y-6">

        {blocks.map(block => {
          switch (block.type) {

            case 'text':
              return (
                <p
                  key={block.id}
                  className="text-gray-700 text-lg leading-relaxed"
                >
                  {block.content}
                </p>
              )

            case 'header':
              const Tag = `h${block.level || 1}`

              const sizeMap = {
                1: "text-4xl",
                2: "text-3xl",
                3: "text-2xl",
                4: "text-xl",
                5: "text-lg",
                6: "text-base"
              }

              return (
                <Tag
                  key={block.id}
                  className={`font-bold text-gray-900 ${sizeMap[block.level] || "text-2xl"}`}
                >
                  {block.content}
                </Tag>
              )

           case 'image':
  return (
    <div key={block.id} className="overflow-hidden rounded-xl">
      <img
        src={block.content}
        alt={block.description || ''}
        className="w-full h-auto object-cover hover:scale-105 transition duration-300"
      />

      {block.description && (
        <p className="mt-2 text-sm text-gray-600 italic text-center">
          {block.description}
        </p>
      )}
    </div>
  )

            case 'markdown':
              return (
                <div
                  key={block.id}
                  className="prose prose-gray max-w-none"
                  dangerouslySetInnerHTML={{
                    __html: marked(block.content || '')
                  }}
                />
              )

            default:
              return null
          }
        })}

      </div>
    </div>
  )
}