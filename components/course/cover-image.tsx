import 'server-only'
import { coverSrcSet, coverUrl } from '@/lib/server/images'
import { cn } from '@/lib/utils'

interface CoverImageProps {
  imageKey: string | null
  sizes: string
  className?: string
}

export const CoverImage = ({ imageKey, sizes, className }: CoverImageProps) =>
  imageKey ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={coverUrl(imageKey, 640)}
      srcSet={coverSrcSet(imageKey)}
      sizes={sizes}
      alt=""
      width={1280}
      height={720}
      loading="lazy"
      decoding="async"
      className={cn('aspect-video w-full object-cover', className)}
    />
  ) : (
    <div className={cn('bg-muted aspect-video w-full', className)} />
  )
