import TextBlock from './TextBlock'
import ImageBlock from './ImageBlock'
import MarkdownBlock from './MarkdownBlock'
import HeaderBlock from './HeaderBlock'

export default function BlockRenderer({ block }) {
  switch (block.type) {
    case 'header': return <HeaderBlock block={block} />
    case 'text': return <TextBlock block={block} />
    case 'image': return <ImageBlock block={block} />
    case 'markdown': return <MarkdownBlock block={block} />
    
    default: return null
  }
}