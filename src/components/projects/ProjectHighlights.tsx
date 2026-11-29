export type ProjectHighlight = {
  title: string
  detail: string
}

type ProjectHighlightsProps = {
  items: ProjectHighlight[]
}

export default function ProjectHighlights({ items }: ProjectHighlightsProps) {
  return (
    <ul className="grid grid-cols-1 gap-3 rounded-xl border border-light-outline-variant bg-light-surface-container-lowest p-4 sm:grid-cols-3">
      {items.map(({ title, detail }) => (
        <li key={title} className="flex flex-col gap-1">
          <span className="font-headline text-base font-semibold">{title}</span>
          <span className="text-light-on-surface-variant text-xs font-semibold">
            {detail}
          </span>
        </li>
      ))}
    </ul>
  )
}
