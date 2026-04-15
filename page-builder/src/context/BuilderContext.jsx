import { createContext, useContext, useEffect, useState } from 'react'
import { v4 as uuid } from 'uuid'

const BuilderContext = createContext()

export const useBuilder = () => useContext(BuilderContext)

export const BuilderProvider = ({ children }) => {
  const [blocks, setBlocks] = useState(() => {
    const saved = localStorage.getItem('builder-data')
    return saved ? JSON.parse(saved) : []
  })

  useEffect(() => {
    localStorage.setItem('builder-data', JSON.stringify(blocks))
  }, [blocks])

  const addBlock = (type) => {
    const newBlock = { id: uuid(), type, content: '' }
    setBlocks(prev => [...prev, newBlock])
  }

  const updateBlock = (id, data) => {
    setBlocks(prev => prev.map(b => b.id === id ? { ...b, ...data } : b))
  }

  const deleteBlock = (id) => {
    setBlocks(prev => prev.filter(b => b.id !== id))
  }

  const duplicateBlock = (id) => {
    const block = blocks.find(b => b.id === id)
    if (!block) return
    const copy = { ...block, id: uuid() }
    setBlocks(prev => [...prev, copy])
  }

  return (
    <BuilderContext.Provider value={{ blocks, setBlocks, addBlock, updateBlock, deleteBlock, duplicateBlock }}>
      {children}
    </BuilderContext.Provider>
  )
}