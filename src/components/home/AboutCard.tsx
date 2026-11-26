import Image from 'next/image'
import ButtonArrow from './ButtonArrow'

export default function AboutCard() {
  return (
    <article className="grid grid-cols-[minmax(0,1fr)_4rem] items-center gap-x-3 gap-y-4 rounded-[24px] border border-light-outline-variant bg-light-surface-container-lowest p-5 sm:min-h-[316px] sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-6 sm:p-8 lg:col-span-7">
      <div className="col-span-2 flex items-center gap-2 sm:col-span-1 sm:col-start-1">
        <span className="h-0.5 w-5 bg-light-primary" />
        <h2 className="text-2xl font-bold">About Me</h2>
      </div>
      <p className="col-span-2 text-base leading-7 text-light-on-surface-variant sm:col-span-1 sm:col-start-1 sm:text-lg">
        I’m Reza, an independent{' '}
        <span className="font-medium text-light-primary">
          Telegram Mini Apps
        </span>{' '}
        &amp; portfolio developer experienced in React, Next.js, TON Connect,
        and bilingual Payload CMS sites.
      </p>
      <a
        href="mailto:rezavalidev@proton.me"
        className="col-start-1 flex w-fit items-center gap-1 rounded-full border border-light-outline-variant px-4 py-2 text-sm font-semibold text-light-primary transition-colors hover:bg-light-surface-container-low"
      >
        More About Me <ButtonArrow />
      </a>
      <Image
        src="/images/rezavali.webp"
        alt="Reza Vali"
        width={128}
        height={128}
        className="col-start-2 row-start-3 h-16 w-16 shrink-0 rounded-full border border-light-outline-variant object-cover sm:row-start-1 sm:row-span-3 sm:h-32 sm:w-32"
      />
    </article>
  )
}
