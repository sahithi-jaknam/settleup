/** Renders `text` with the first case-insensitive match of `query` softly highlighted. */
export default function HighlightText({ text, query }) {
  const q = query?.trim()
  if (!q) return text
  const index = text.toLowerCase().indexOf(q.toLowerCase())
  if (index === -1) return text
  return (
    <>
      {text.slice(0, index)}
      <mark className="rounded bg-brand-100 px-0.5 text-brand-800">{text.slice(index, index + q.length)}</mark>
      {text.slice(index + q.length)}
    </>
  )
}
