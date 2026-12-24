import Image from 'next/image'

type CategoryImageProps = {
  path: string | null | undefined
  alt: string
  size?: 'icon' | 'card' | 'hero' | 'herocard'
}

export default function CategoryImage({
  path,
  alt,
  size = 'icon',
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