'use client'
import { useRouter } from 'next/navigation';

export function useCTA() {
  const router = useRouter();

  const handleCTA = (action?: string) => {
    // For now, all CTAs go to the contact page
    switch (action) {
      case 'contact':
      case 'get-started':
      case 'join':
      case 'subscribe':
      default:
        window.scrollTo(0, 0);
        router.push('/contact');
        break;
        
      case 'podcast':
        router.push('/podcast');
        break;
        
      case 'tools':
        router.push('/tools');
        break;
    }
  };

  return handleCTA;
}