'use client'

import React from 'react'

import { useState } from 'react'
import { Loader2 } from 'lucide-react'

interface EmailSubscribeFormProps {
  source?: string
  subscriberType?: 'general' | 'beta-tester' | 'inner-circle'
  tags?: string[]
  buttonText?: string
  successMessage?: string
  placeholder?: string
  className?: string
}

export function EmailSubscribeForm({
  source = 'website',
  subscriberType = 'general',
  // tags = [],  // Keeping for future use
  buttonText = 'Subscribe',
  successMessage = 'Thanks for subscribing! Check your email for confirmation.',
  placeholder = 'Enter your email',
  className = '',
}: EmailSubscribeFormProps) {
  const [email, setEmail] = useState<string>('')
  const [status, setStatus] = useState<
    'idle' | 'loading' | 'success' | 'error'
  >('idle')
  const [message, setMessage] = useState<string>('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!email) return

    setStatus('loading')
    setMessage('')

    try {
      const response = await fetch('/api/email/subscribe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email,
          source,
          subscriberType,
          tags,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to subscribe')
      }

      setStatus('success')
      setMessage(successMessage)
      setEmail('')
    } catch (error) {
      setStatus('error')
      setMessage(
        error instanceof Error ? error.message : 'Something went wrong'
      )
    }
  }

  return (
    <form onSubmit={handleSubmit} className={`space-y-4 ${className}`}>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={placeholder}
          required
          disabled={status === 'loading' || status === 'success'}
          className="flex-1 rounded-lg border border-gray-300 px-4 py-2 focus:border-transparent focus:ring-2 focus:ring-orange-500 focus:outline-none"
        />
        <button
          type="submit"
          disabled={status === 'loading' || status === 'success'}
          className="flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-orange-400 to-purple-600 px-6 py-2 font-medium text-white transition-all duration-200 hover:from-orange-500 hover:to-purple-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {status === 'loading' ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Subscribing...
            </>
          ) : (
            buttonText
          )}
        </button>
      </div>

      {message && (
        <p
          className={`text-sm ${status === 'error' ? 'text-red-600' : 'text-green-600'}`}
        >
          {message}
        </p>
      )}
    </form>
  )
}
