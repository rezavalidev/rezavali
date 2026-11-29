import Image from 'next/image'

type ProjectPreviewCardProps = {
  caption: string
  videoSrc: string
}

export default function ProjectPreviewCard({
  caption,
  videoSrc,
}: ProjectPreviewCardProps) {
  return (
    <>
      <div className="border-light-outline-variant bg-light-inverse-surface w-full max-w-[260px] rounded-xl border-4 p-2">
        <div
          className="overflow-hidden rounded-lg"
          style={{ padding: '177.78% 0 0', position: 'relative' }}
        >
          <div
            style={{
              height: '100%',
              left: 0,
              position: 'absolute',
              top: 0,
              width: '100%',
            }}
          >
            {videoSrc.startsWith('/images/') ? (
              <Image
                src={videoSrc}
                alt={caption}
                fill
                sizes="260px"
                className="object-cover"
              />
            ) : (
              <iframe
                height="100%"
                width="100%"
                src={videoSrc}
                title="Project preview video"
                frameBorder={0}
                allow="autoplay; fullscreen"
                scrolling="no"
              />
            )}
          </div>
        </div>
      </div>
      <span className="text-light-on-surface-variant font-mono text-xs">
        {caption}
      </span>
    </>
  )
}
