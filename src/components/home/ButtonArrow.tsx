export default function ButtonArrow() {
  const maskImage = 'url("/svgs/button-arrow.svg")'

  return (
    <span
      aria-hidden="true"
      className="inline-block h-[18px] w-[18px] bg-current"
      style={{
        maskImage,
        WebkitMaskImage: maskImage,
        maskPosition: 'center',
        WebkitMaskPosition: 'center',
        maskRepeat: 'no-repeat',
        WebkitMaskRepeat: 'no-repeat',
        maskSize: 'contain',
        WebkitMaskSize: 'contain',
      }}
    />
  )
}
