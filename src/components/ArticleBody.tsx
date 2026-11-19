import ReactMarkdown from 'react-markdown'
import type { Components } from 'react-markdown'
import remarkGfm from 'remark-gfm'

type HastNode = { type: string; value?: string; children?: HastNode[] }

const textOf = (node?: HastNode): string => {
  if (!node) return ''
  if (node.type === 'text') return node.value ?? ''
  return (node.children ?? []).map(textOf).join('')
}

const OPENING_QUOTE = /^[“"]\s*/
const CLOSING_QUOTE = /\s*[”"]$/

const components: Components = {
  // A blockquote whose text starts with a quotation mark is a pull quote:
  //   > “Wisdom lives in the space between the two.”
  // Any other blockquote renders as a regular side note.
  blockquote: ({ node, children }) => {
    const text = textOf(node as unknown as HastNode).trim()

    if (OPENING_QUOTE.test(text)) {
      const quote = text.replace(OPENING_QUOTE, '').replace(CLOSING_QUOTE, '')
      return (
        <figure className="not-prose mx-auto my-14 max-w-xl text-center">
          <blockquote className="text-balance font-display text-[1.6rem] font-normal leading-[1.35] tracking-[-0.01em] text-plum md:text-[1.9rem]">
            <span className="text-accent">“</span>
            {quote}
            <span className="text-accent">”</span>
          </blockquote>
        </figure>
      )
    }

    return <blockquote>{children}</blockquote>
  },
}

const ArticleBody = ({ content }: { content: string }) => (
  <div className="prose prose-lg max-w-none font-serif text-ink/90 prose-headings:font-display prose-headings:font-normal prose-headings:tracking-[-0.015em] prose-headings:text-ink prose-p:leading-[1.8] prose-a:text-plum prose-a:decoration-plum/40 prose-a:underline-offset-4 hover:prose-a:text-accent prose-blockquote:border-l-accent/50 prose-blockquote:font-normal prose-blockquote:not-italic prose-blockquote:text-ink/80 prose-strong:text-ink prose-code:font-mono prose-code:text-[0.9em] prose-code:font-normal prose-code:before:content-none prose-code:after:content-none prose-pre:rounded-none prose-pre:font-mono prose-li:marker:text-accent/70 prose-hr:border-line [&_blockquote_p]:before:content-none [&_blockquote_p]:after:content-none">
    <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
      {content}
    </ReactMarkdown>
  </div>
)

export default ArticleBody
