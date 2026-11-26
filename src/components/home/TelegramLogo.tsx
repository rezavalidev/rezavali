import Image from 'next/image'

type TelegramLogoProps = {
  size?: number
}

export default function TelegramLogo({ size = 34 }: TelegramLogoProps) {
  return (
    <Image
      src="/svgs/telegram-logo.svg"
      alt=""
      aria-hidden="true"
      width={size}
      height={size}
    />
  )
}
