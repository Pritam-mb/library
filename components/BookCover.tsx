'use client'

import Image from 'next/image'
import { useState } from 'react'

const FALLBACK_COVER = '/images/book-cover.jpg'

interface BookCoverProps {
  src?: string
  alt: string
  sizes?: string
  priority?: boolean
  className?: string
}

export default function BookCover({
  src,
  alt,
  sizes = '220px',
  priority = false,
  className = '',
}: BookCoverProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null)
  const trimmedSrc = src?.trim()
  const resolvedSrc =
    !trimmedSrc || failedSrc === trimmedSrc ? FALLBACK_COVER : trimmedSrc

  const isInlineOrSvg =
    resolvedSrc.startsWith('data:') ||
    resolvedSrc.startsWith('blob:') ||
    resolvedSrc.toLowerCase().endsWith('.svg')

  return (
    <Image
      src={resolvedSrc}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      unoptimized={isInlineOrSvg}
      onError={() => {
        if (trimmedSrc && failedSrc !== trimmedSrc) {
          setFailedSrc(trimmedSrc)
        }
      }}
      className={`object-cover ${className}`.trim()}
    />
  )
}
