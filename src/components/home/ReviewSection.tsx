import Image from 'next/image'

const reviews = [
  {
    project: 'Portfolio · CMS',
    quote:
      '"Reza built a portfolio website that truly represents my woodturning craft. English and Persian switching works seamlessly, and with Payload CMS I can add new works, journal posts, and new events in minutes."',
    name: 'Morteza Khorsandi',
    role: 'Woodturning Artist · Shiraz',
    avatar: '/images/morteza-khorsandi.webp',
    initials: 'MK',
  },
  {
    project: 'TON · Mini App',
    quote:
      '"Reza shipped our token-gated Telegram Mini App in three weeks. Wallet verification is instantaneous and our paid group onboarding conversion jumped immediately."',
    name: 'Alexei Morozov',
    role: 'Founder, TonPulse Alpha',
    initials: 'AM',
  },
  {
    project: 'TG Commerce',
    quote:
      '"He understands Telegram\'s Webview quirks better than anyone we interviewed. Our users complete checkout inside the Mini App in under 15 seconds with zero drop-off."',
    name: 'Sofia Lindqvist',
    role: 'Product Lead, Kinetik Labs',
    initials: 'SL',
  },
]

export default function ReviewSection() {
  return (
    <section
      id="review"
      className="bg-gradient-to-br from-light-surface-container-low via-sky-50 to-light-surface-container-high px-6 py-8 lg:py-10"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-7 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <span className="bg-light-primary h-[5px] w-9 rounded-full" />
            <h2 className="text-[30px] leading-[38px] font-bold tracking-[-0.02em] text-[#071f43] lg:text-[38px] lg:leading-[46px]">
              Client Reviews
            </h2>
          </div>
          {/* <a
            href="#review"
            className="shrink-0 text-sm font-semibold text-light-primary transition-colors hover:text-light-secondary"
          >
            All Reviews →
          </a> */}
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {reviews.map((review) => (
            <article
              key={review.name}
              className="text-light-on-surface flex min-h-[286px] flex-col rounded-[24px] border border-[#bfc9d8] bg-white px-6 py-6"
            >
              <div className="mb-3 flex items-center justify-between gap-3">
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

              <blockquote className="mb-5 text-[16px] leading-[27px]">
                {review.quote}
              </blockquote>

              <div className="border-light-outline-variant mt-auto flex items-center gap-3 border-t pt-4">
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
                  <p className="truncate text-[16px] leading-5 font-bold">
                    {review.name}
                  </p>
                  <p className="text-light-primary mt-0.5 truncate text-[12px] leading-4 font-semibold">
                    {review.role}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
