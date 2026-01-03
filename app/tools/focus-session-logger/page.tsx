'use client'

import { useState, useEffect, useCallback } from 'react'
import Link from 'next/link'

interface Session {
  id: string
  startTime: Date
  endTime: Date
  duration: number // in seconds
  label: string
}

export default function FocusSessionLogger() {
  const [isRunning, setIsRunning] = useState(false)
  const [startTime, setStartTime] = useState<Date | null>(null)
  const [elapsed, setElapsed] = useState(0)
  const [sessions, setSessions] = useState<Session[]>([])
  const [sessionLabel, setSessionLabel] = useState('')

  // Load sessions from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('focusSessions')
    if (saved) {
      const parsed = JSON.parse(saved)
      setSessions(
        parsed.map((s: Session) => ({
          ...s,
          startTime: new Date(s.startTime),
          endTime: new Date(s.endTime),
        }))
      )
    }
  }, [])

  // Save sessions to localStorage
  useEffect(() => {
    if (sessions.length > 0) {
      localStorage.setItem('focusSessions', JSON.stringify(sessions))
    }
  }, [sessions])

  // Timer effect
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null
    if (isRunning && startTime) {
      interval = setInterval(() => {
        setElapsed(Math.floor((Date.now() - startTime.getTime()) / 1000))
      }, 1000)
    }
    return () => {
      if (interval) clearInterval(interval)
    }
  }, [isRunning, startTime])

  const startSession = () => {
    setStartTime(new Date())
    setElapsed(0)
    setIsRunning(true)
  }

  const stopSession = useCallback(() => {
    if (startTime) {
      const endTime = new Date()
      const newSession: Session = {
        id: Date.now().toString(),
        startTime,
        endTime,
        duration: Math.floor((endTime.getTime() - startTime.getTime()) / 1000),
        label: sessionLabel || 'Focus Session',
      }
      setSessions((prev) => [newSession, ...prev])
      setIsRunning(false)
      setStartTime(null)
      setElapsed(0)
      setSessionLabel('')
    }
  }, [startTime, sessionLabel])

  const deleteSession = (id: string) => {
    setSessions((prev) => prev.filter((s) => s.id !== id))
  }

  const clearAllSessions = () => {
    if (confirm('Are you sure you want to delete all sessions?')) {
      setSessions([])
      localStorage.removeItem('focusSessions')
    }
  }

  const formatTime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600)
    const mins = Math.floor((seconds % 3600) / 60)
    const secs = seconds % 60
    if (hrs > 0) {
      return `${hrs}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
    }
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const formatDuration = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600)
    const mins = Math.floor((seconds % 3600) / 60)
    if (hrs > 0) {
      return `${hrs}h ${mins}m`
    }
    return `${mins}m`
  }

  const getTodayTotal = () => {
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    return sessions
      .filter((s) => new Date(s.startTime) >= today)
      .reduce((acc, s) => acc + s.duration, 0)
  }

  const getWeekTotal = () => {
    const weekAgo = new Date()
    weekAgo.setDate(weekAgo.getDate() - 7)
    return sessions
      .filter((s) => new Date(s.startTime) >= weekAgo)
      .reduce((acc, s) => acc + s.duration, 0)
  }

  const exportData = () => {
    const data = sessions.map((s) => ({
      date: new Date(s.startTime).toLocaleDateString(),
      time: new Date(s.startTime).toLocaleTimeString(),
      duration: formatDuration(s.duration),
      label: s.label,
    }))
    const csv = [
      ['Date', 'Time', 'Duration', 'Label'].join(','),
      ...data.map((row) => Object.values(row).join(',')),
    ].join('\n')
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `focus-sessions-${new Date().toISOString().split('T')[0]}.csv`
    a.click()
  }

  return (
    <main>
      {/* Hero Section */}
      <section
        style={{
          paddingTop: '140px',
          paddingBottom: '40px',
          textAlign: 'center',
        }}
      >
        <div className="container">
          <Link
            href="/projects"
            style={{
              color: '#008080',
              textDecoration: 'none',
              fontSize: '0.9rem',
              display: 'inline-flex',
              alignItems: 'center',
              marginBottom: '24px',
            }}
          >
            ← Back to Projects
          </Link>
          <p
            style={{
              fontSize: '0.875rem',
              fontWeight: '600',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: '#C4841D',
              marginBottom: '16px',
            }}
          >
            Free Tool
          </p>
          <h1
            style={{
              fontSize: '2.5rem',
              fontWeight: '600',
              marginBottom: '16px',
              color: '#2D3748',
              fontFamily: "'Newsreader', Georgia, serif",
            }}
          >
            Focus Session Logger
          </h1>
          <p
            style={{
              fontSize: '1.1rem',
              color: '#4A5568',
              maxWidth: '500px',
              margin: '0 auto',
            }}
          >
            Track your deep work sessions. No account needed. Your data stays in your browser.
          </p>
        </div>
      </section>

      {/* Timer Section */}
      <section style={{ padding: '40px 0' }}>
        <div className="container">
          <div
            style={{
              maxWidth: '500px',
              margin: '0 auto',
              textAlign: 'center',
            }}
          >
            {/* Timer Display */}
            <div
              style={{
                backgroundColor: isRunning ? '#e0f7fa' : '#EDF2F7',
                borderRadius: '16px',
                padding: '48px',
                marginBottom: '24px',
                border: isRunning ? '2px solid #008080' : '2px solid transparent',
                transition: 'all 0.3s ease',
              }}
            >
              <div
                style={{
                  fontSize: '4rem',
                  fontWeight: '700',
                  fontFamily: 'monospace',
                  color: isRunning ? '#008080' : '#2D3748',
                  marginBottom: '16px',
                }}
              >
                {formatTime(elapsed)}
              </div>

              {!isRunning && (
                <input
                  type="text"
                  placeholder="What are you working on?"
                  value={sessionLabel}
                  onChange={(e) => setSessionLabel(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    borderRadius: '8px',
                    border: '1px solid #E2E8F0',
                    fontSize: '1rem',
                    marginBottom: '16px',
                    textAlign: 'center',
                  }}
                />
              )}

              {isRunning && sessionLabel && (
                <p style={{ color: '#4A5568', marginBottom: '16px' }}>
                  Working on: <strong>{sessionLabel}</strong>
                </p>
              )}

              <button
                onClick={isRunning ? stopSession : startSession}
                style={{
                  padding: '16px 48px',
                  fontSize: '1.1rem',
                  fontWeight: '600',
                  borderRadius: '8px',
                  border: 'none',
                  cursor: 'pointer',
                  backgroundColor: isRunning ? '#DC2626' : '#008080',
                  color: 'white',
                  transition: 'all 0.2s ease',
                }}
              >
                {isRunning ? 'Stop Session' : 'Start Focus Session'}
              </button>
            </div>

            {/* Stats */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '16px',
                marginBottom: '32px',
              }}
            >
              <div
                style={{
                  backgroundColor: 'white',
                  padding: '20px',
                  borderRadius: '12px',
                  border: '1px solid #E2E8F0',
                }}
              >
                <p style={{ color: '#718096', fontSize: '0.875rem', marginBottom: '4px' }}>
                  Today
                </p>
                <p
                  style={{
                    fontSize: '1.5rem',
                    fontWeight: '600',
                    color: '#2D3748',
                  }}
                >
                  {formatDuration(getTodayTotal())}
                </p>
              </div>
              <div
                style={{
                  backgroundColor: 'white',
                  padding: '20px',
                  borderRadius: '12px',
                  border: '1px solid #E2E8F0',
                }}
              >
                <p style={{ color: '#718096', fontSize: '0.875rem', marginBottom: '4px' }}>
                  This Week
                </p>
                <p
                  style={{
                    fontSize: '1.5rem',
                    fontWeight: '600',
                    color: '#2D3748',
                  }}
                >
                  {formatDuration(getWeekTotal())}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sessions List */}
      <section style={{ padding: '40px 0', backgroundColor: '#EDF2F7' }}>
        <div className="container">
          <div style={{ maxWidth: '600px', margin: '0 auto' }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '24px',
              }}
            >
              <h2
                style={{
                  fontSize: '1.5rem',
                  fontWeight: '600',
                  color: '#2D3748',
                  fontFamily: "'Newsreader', Georgia, serif",
                }}
              >
                Recent Sessions
              </h2>
              {sessions.length > 0 && (
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button
                    onClick={exportData}
                    style={{
                      padding: '8px 16px',
                      fontSize: '0.875rem',
                      borderRadius: '6px',
                      border: '1px solid #008080',
                      backgroundColor: 'white',
                      color: '#008080',
                      cursor: 'pointer',
                    }}
                  >
                    Export CSV
                  </button>
                  <button
                    onClick={clearAllSessions}
                    style={{
                      padding: '8px 16px',
                      fontSize: '0.875rem',
                      borderRadius: '6px',
                      border: '1px solid #DC2626',
                      backgroundColor: 'white',
                      color: '#DC2626',
                      cursor: 'pointer',
                    }}
                  >
                    Clear All
                  </button>
                </div>
              )}
            </div>

            {sessions.length === 0 ? (
              <div
                style={{
                  backgroundColor: 'white',
                  padding: '48px',
                  borderRadius: '12px',
                  textAlign: 'center',
                  color: '#718096',
                }}
              >
                <p>No sessions yet. Start your first focus session!</p>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {sessions.slice(0, 20).map((session) => (
                  <div
                    key={session.id}
                    style={{
                      backgroundColor: 'white',
                      padding: '16px 20px',
                      borderRadius: '12px',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      border: '1px solid #E2E8F0',
                    }}
                  >
                    <div>
                      <p
                        style={{
                          fontWeight: '600',
                          color: '#2D3748',
                          marginBottom: '4px',
                        }}
                      >
                        {session.label}
                      </p>
                      <p style={{ color: '#718096', fontSize: '0.875rem' }}>
                        {new Date(session.startTime).toLocaleDateString()} at{' '}
                        {new Date(session.startTime).toLocaleTimeString([], {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </p>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                      <span
                        style={{
                          fontWeight: '600',
                          color: '#008080',
                          fontSize: '1.1rem',
                        }}
                      >
                        {formatDuration(session.duration)}
                      </span>
                      <button
                        onClick={() => deleteSession(session.id)}
                        style={{
                          background: 'none',
                          border: 'none',
                          color: '#718096',
                          cursor: 'pointer',
                          fontSize: '1.25rem',
                          padding: '4px',
                        }}
                        title="Delete session"
                      >
                        ×
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section style={{ padding: '60px 0' }}>
        <div className="container">
          <div style={{ maxWidth: '600px', margin: '0 auto' }}>
            <h2
              style={{
                fontSize: '1.5rem',
                fontWeight: '600',
                color: '#2D3748',
                fontFamily: "'Newsreader', Georgia, serif",
                marginBottom: '24px',
                textAlign: 'center',
              }}
            >
              Why Track Focus Sessions?
            </h2>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                gap: '24px',
              }}
            >
              {[
                {
                  title: 'Build Awareness',
                  description:
                    'Understanding how much deep work you actually do is the first step to doing more.',
                },
                {
                  title: 'Stay Accountable',
                  description:
                    'A simple log creates a gentle accountability system without the complexity.',
                },
                {
                  title: 'See Progress',
                  description:
                    'Watch your focus time grow over days and weeks. Small wins compound.',
                },
              ].map((item) => (
                <div
                  key={item.title}
                  style={{
                    padding: '24px',
                    backgroundColor: '#F7FAFC',
                    borderRadius: '12px',
                  }}
                >
                  <h3
                    style={{
                      fontSize: '1.1rem',
                      fontWeight: '600',
                      color: '#2D3748',
                      marginBottom: '8px',
                    }}
                  >
                    {item.title}
                  </h3>
                  <p style={{ color: '#4A5568', fontSize: '0.95rem', lineHeight: '1.6' }}>
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
