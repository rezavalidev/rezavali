type ProjectTechnologyTagsProps = {
  items: string[]
}

export default function ProjectTechnologyTags({
  items,
}: ProjectTechnologyTagsProps) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li
          key={item}
          className="text-light-on-surface-variant border-light-outline-variant bg-light-surface-container-low rounded-full border px-3 py-1 font-mono text-xs"
        >
          {item}
        </li>
      ))}
    </ul>
  )
}
