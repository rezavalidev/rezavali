import Image from 'next/image'

const reviews = [
  {
    project: 'Portfolio · CMS',
    quote:
      '"Reza built a portfolio website that truly represents my woodturning craft. English and Persian switching works seamlessly, and with Payload CMS I can add new works, journal posts, and new events in minutes."',
    name: 'Morteza Khorsandi',
    role: 'Woodturning Artist & Educator',
    avatar: '/images/morteza-khorsandi.jpg',
    initials: 'MK',
  },
]

export default function ReviewSection() {
  return (
    <section
      id="review"
      className="from-light-surface-container-low to-light-surface-container-high bg-gradient-to-br via-sky-50 px-6 py-8 lg:py-10"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-7 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <span className="bg-light-primary h-[5px] w-9 rounded-full" />
            <h2 className="text-[30px] leading-[38px] font-bold tracking-[-0.02em] text-[#071f43] lg:text-[38px] lg:leading-[46px]">
              Client Review
            </h2>
          </div>
          {/* <a
            href="#review"
            className="shrink-0 text-sm font-semibold text-light-primary transition-colors hover:text-light-secondary"
          >
            All Reviews →
          </a> */}
        </div>

        <div className="grid grid-cols-1">
          {reviews.map((review) => (
            <article
              key={review.name}
              className="text-light-on-surface mx-auto grid w-full max-w-4xl grid-cols-1 gap-6 rounded-[24px] border border-[#bfc9d8] bg-white px-6 py-6 md:grid-cols-[1fr_auto] md:gap-10 md:px-10 md:py-9"
            >
              <div className="flex flex-col">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                  <div
                    className="text-rating-gold text-[17px] leading-none tracking-[1px]"
                    aria-label="5 out of 5 stars"
                  >
                    ★★★★★
                  </div>
                  <span className="text-light-primary font-mono text-[11px] leading-4 font-semibold tracking-[0.02em]">
                    {review.project}
                  </span>
                </div>
                <blockquote className="text-[16px] leading-[27px] md:text-[18px] md:leading-[30px]">
                  {review.quote}
                </blockquote>
              </div>

              <div className="border-light-outline-variant flex items-center gap-3 border-t pt-5 md:min-w-[220px] md:flex-col md:items-start md:justify-center md:border-t-0 md:border-l md:pt-0 md:pl-8">
                {review.avatar ? (
                  <div className="border-light-outline-variant relative h-12 w-12 shrink-0 overflow-hidden rounded-full border">
                    <Image
                      src={review.avatar}
                      alt=""
                      fill
                      sizes="48px"
                      className="object-cover"
                    />
                  </div>
                ) : (
                  <div
                    className="border-light-outline-variant from-light-surface-container-highest to-light-surface-container text-light-primary flex h-12 w-12 shrink-0 items-center justify-center rounded-full border bg-gradient-to-br text-sm font-bold"
                    aria-hidden="true"
                  >
                    {review.initials}
                  </div>
                )}
                <div className="min-w-0">
                  <p className="text-[16px] leading-5 font-bold">
                    {review.name}
                  </p>
                  <p className="text-light-primary mt-0.5 text-[12px] leading-4 font-semibold">
                    {review.role}
                  </p>
                </div>
                <a
                  href="https://mortezakhorsandi.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="text-light-primary decoration-light-outline-variant hover:text-light-secondary ml-auto shrink-0 text-sm font-semibold underline underline-offset-4 transition-colors md:ml-0"
                >
                  Visit website ↗
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
