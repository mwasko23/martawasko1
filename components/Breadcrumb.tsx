'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

interface BreadcrumbItem {
  label: string
  href?: string
}

export default function Breadcrumb() {
  const pathname = usePathname()

  const generateBreadcrumbs = (): BreadcrumbItem[] => {
    const paths = pathname.split('/').filter(Boolean)
    const breadcrumbs: BreadcrumbItem[] = [{ label: 'Home', href: '/' }]

    let currentPath = ''
    paths.forEach((path, index) => {
      currentPath += `/${path}`
      const label =
        path.charAt(0).toUpperCase() + path.slice(1).replace(/-/g, ' ')

      if (index === paths.length - 1) {
        breadcrumbs.push({ label })
      } else {
        breadcrumbs.push({ label, href: currentPath })
      }
    })

    return breadcrumbs
  }

  const breadcrumbs = generateBreadcrumbs()

  if (breadcrumbs.length <= 1) return null

  return (
    <nav
      aria-label="Breadcrumb"
      style={{
        padding: '16px 0',
        fontSize: '0.875rem',
        color: '#94a3b8',
      }}
    >
      <ol
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          listStyle: 'none',
          margin: 0,
          padding: 0,
        }}
      >
        {breadcrumbs.map((item, index) => (
          <li key={index} style={{ display: 'flex', alignItems: 'center' }}>
            {item.href ? (
              <>
                <Link
                  href={item.href}
                  style={{
                    color: '#94a3b8',
                    textDecoration: 'none',
                    transition: 'color 0.2s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = '#fb923c'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = '#94a3b8'
                  }}
                >
                  {item.label}
                </Link>
                <span style={{ margin: '0 8px', color: '#475569' }}>/</span>
              </>
            ) : (
              <span style={{ color: '#e2e8f0', fontWeight: '500' }}>
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}
