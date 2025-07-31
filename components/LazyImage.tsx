'use client'

import { useState, useEffect, useRef } from 'react'
import Image, { ImageProps } from 'next/image'

interface LazyImageProps extends Omit<ImageProps, 'onLoad'> {
  className?: string
  wrapperClassName?: string
  threshold?: number
}

export default function LazyImage({
  src,
  alt,
  className,
  wrapperClassName,
  threshold = 0.1,
  ...props
}: LazyImageProps) {
  const [isLoaded, setIsLoaded] = useState(false)
  const [isInView, setIsInView] = useState(false)
  const imgRef = useRef<HTMLDivElement>(null)
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true)
          observer.disconnect()
        }
      },
      { threshold }
    )
    
    if (imgRef.current) {
      observer.observe(imgRef.current)
    }
    
    return () => {
      observer.disconnect()
    }
  }, [threshold])
  
  return (
    <div
      ref={imgRef}
      className={wrapperClassName}
      style={{
        position: 'relative',
        overflow: 'hidden',
        backgroundColor: isLoaded ? 'transparent' : '#1e293b',
        transition: 'background-color 0.3s ease'
      }}
    >
      {!isLoaded && (
        <div
          className="skeleton"
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            borderRadius: 'inherit'
          }}
        />
      )}
      
      {isInView && (
        <Image
          {...props}
          src={src}
          alt={alt}
          className={className}
          onLoad={() => setIsLoaded(true)}
          style={{
            ...props.style,
            opacity: isLoaded ? 1 : 0,
            transition: 'opacity 0.3s ease-in-out'
          }}
        />
      )}
    </div>
  )
}