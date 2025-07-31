'use client'

import { useRouter } from 'next/navigation';

interface CTAButtonProps {
  text: string;
  action?: 'email' | 'contact' | 'scroll' | 'custom';
  scrollTarget?: string;
  className?: string;
  style?: React.CSSProperties;
  disabled?: boolean;
  onClick?: () => void;
}

export default function CTAButton({ 
  text, 
  action = 'email', 
  scrollTarget,
  className = 'btn-primary',
  style,
  disabled = false,
  onClick
}: CTAButtonProps) {
  const router = useRouter();

  const handleClick = () => {
    if (disabled) return;

    // If custom onClick is provided, use it
    if (onClick) {
      onClick();
      return;
    }

    switch(action) {
      case 'email':
        // Navigate to contact page since email modals are removed
        router.push('/contact');
        break;
      
      case 'scroll':
        if (scrollTarget) {
          const element = document.getElementById(scrollTarget);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }
        break;
      
      case 'contact':
        router.push('/contact');
        break;
    }
  };

  return (
    <button 
      type="button"
      onClick={handleClick}
      className={className}
      style={style}
      disabled={disabled}
    >
      {text}
    </button>
  );
}
