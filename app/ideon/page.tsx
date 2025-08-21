'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

export default function IdeonPage() {
  const router = useRouter()

  useEffect(() => {
    // Redirect to about page since Ideon content has been removed
    router.push('/about')
  }, [router])

  return null
}
