'use client'

interface VideoEmbedProps {
  videoId: string
  title: string
  className?: string
}

export default function VideoEmbed({ videoId, title, className = '' }: VideoEmbedProps) {
  return (
    <div className={`video-container ${className}`}>
      <iframe
        src={`https://www.youtube.com/embed/${videoId}?rel=0`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    </div>
  )
}
