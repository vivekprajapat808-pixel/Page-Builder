import { DndContext, closestCenter } from '@dnd-kit/core'
import { SortableContext, verticalListSortingStrategy, arrayMove } from '@dnd-kit/sortable'
import { useBuilder } from '../context/BuilderContext'
import BlockRenderer from './blocks/BlockRenderer'
import { motion } from 'framer-motion'

export default function Canvas() {
  const { blocks, setBlocks } = useBuilder()

  const handleDragEnd = (event) => {
    const { active, over } = event
    if (!over || active.id === over.id) return

    const oldIndex = blocks.findIndex(b => b.id === active.id)
    const newIndex = blocks.findIndex(b => b.id === over.id)

    setBlocks(arrayMove(blocks, oldIndex, newIndex))
  }

  return (
    <div className="flex-1 p-6 overflow-auto bg-gray-100">
      <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={blocks.map(b => b.id)} strategy={verticalListSortingStrategy}>
          {blocks.map(block => (
            <motion.div key={block.id} layout>
              <BlockRenderer block={block} />
            </motion.div>
          ))}
        </SortableContext>
      </DndContext>
    </div>
  )
}