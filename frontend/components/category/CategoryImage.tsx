import Image from 'next/image'

type CategoryImageProps = {
  path: string | null | undefined
  alt: string
  size?: 'icon' | 'card' | 'hero' | 'herocard' | 'fill'
  /** Above-the-fold / LCP — use on the first visible hero only. */
  priority?: boolean
}

export default function CategoryImage({
  path,
  alt,
  size = 'icon',
  priority = false,
}: CategoryImageProps) {
  if (!path?.startsWith('https://')) {
    return null
  }

  if (size === 'card') {
    return (
      <Image
        className="aspect-[4/3] w-full rounded-2xl bg-[#f5f5f7] object-cover object-center dark:bg-zinc-800 dark:invert-0"
        src={path}
        alt={alt}
        width={1200}
        height={900}
        sizes="(max-width: 767px) 86vw, (max-width: 1023px) 62vw, 31vw"
        loading="eager"
      />
    )
  }

  if (size === 'hero') {
    return (
      <Image
        className="mx-auto h-auto w-full max-h-[420px] max-w-[min(100%,980px)] object-contain object-bottom sm:max-h-[520px]"
        src={path}
        alt={alt}
        width={1200}
        height={700}
        sizes="(max-width: 768px) 100vw, 980px"
        priority
      />
    )
  }

  if (size === 'herocard') {
    return (
      <Image
        className="mx-auto aspect-square w-full max-w-[min(100%,320px)] object-contain object-center"
        src={path}
        alt={alt}
        width={480}
        height={480}
        sizes="(max-width: 639px) 100vw, 50vw"
        loading="lazy"
      />
    )
  }

  if (size === 'fill') {
    return (
      <Image
        src={path}
        alt={alt}
        fill
        className="object-cover object-center"
        sizes={priority ? '100vw' : '(max-width: 639px) 100vw, 50vw'}
        priority={priority}
        loading={priority ? 'eager' : 'lazy'}
      />
    )
  }

  return (
    <Image
      className="h-[60px] w-[60px] object-contain dark:invert"
      src={path}
      alt={alt}
      width={60}
      height={60}
      loading="eager"
    />
  )
}