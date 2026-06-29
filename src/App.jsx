import { useState, useEffect, useCallback } from 'react'

const STORAGE_KEY = 'p2p_lidcombe_july12'

const INITIAL_STOPS = [
  { id: 0, name: 'Street Opener', address: 'Joseph St strip, Lidcombe', type: 'special' },
  { id: 1, name: 'Cafe Rodem 2 (Mark)', address: '10 Joseph St', type: 'special' },
  { id: 2, name: 'Bakery Cafe Cael', address: '9 Joseph St', type: 'café' },
  { id: 3, name: 'Perm Perm Hair', address: '6 Joseph St', type: 'hair' },
  { id: 4, name: 'Ora no1', address: '5 Joseph St', type: 'hair' },
  { id: 5, name: 'Yellow Day Coffee Roasters', address: '18 Bridge St', type: 'café' },
  { id: 6, name: 'Hideout Signature Cafe', address: '4 John St', type: 'café' },
  { id: 7, name: 'The Issen Japanese Cafe', address: '9A John St', type: 'restaurant' },
  { id: 8, name: 'Play Coffee', address: '14/36-44 John St', type: 'café' },
  { id: 9, name: 'SOHO Korean Chinese Restaurant', address: '31 John St', type: 'restaurant' },
  { id: 10, name: 'End of Day Wrap', address: 'Joseph St strip', type: 'special' },
]

const STATUSES = ['Not Started', 'Approached', 'Interviewed', 'Said No']

const STATUS_CONFIG = {
  'Not Started': {
    border: 'border-zinc-700',
    pill: 'bg-zinc-700 text-zinc-200',
    activePill: 'bg-zinc-600 text-white ring-2 ring-white/20',
    dot: 'bg-zinc-600',
    header: '',
  },
  'Approached': {
    border: 'border-blue-500',
    pill: 'bg-blue-900/50 text-blue-300',
    activePill: 'bg-blue-500/30 text-blue-200 ring-2 ring-blue-400/40',
    dot: 'bg-blue-500',
    header: 'border-blue-500',
  },
  'Interviewed': {
    border: 'border-green-500',
    pill: 'bg-green-900/50 text-green-300',
    activePill: 'bg-green-500/30 text-green-200 ring-2 ring-green-400/40',
    dot: 'bg-green-500',
    header: 'border-green-500',
  },
  'Said No': {
    border: 'border-red-500',
    pill: 'bg-red-900/50 text-red-300',
    activePill: 'bg-red-500/30 text-red-200 ring-2 ring-red-400/40',
    dot: 'bg-red-500',
    header: 'border-red-500',
  },
}

const TYPE_CONFIG = {
  'café': 'bg-orange-500/15 text-orange-300',
  'hair': 'bg-purple-500/15 text-purple-300',
  'restaurant': 'bg-green-500/15 text-green-300',
  'special': 'bg-yellow-500/15 text-yellow-300',
}

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) {
      const parsed = JSON.parse(saved)
      if (Array.isArray(parsed) && parsed.length === INITIAL_STOPS.length) {
        return parsed
      }
    }
  } catch {}
  return INITIAL_STOPS.map(stop => ({ ...stop, status: 'Not Started', notes: '' }))
}

function StopCard({ stop, isExpanded, onToggle, onStatusChange, onNotesChange }) {
  const sc = STATUS_CONFIG[stop.status]
  const tc = TYPE_CONFIG[stop.type]

  return (
    <div className={`rounded-2xl border-2 ${sc.border} bg-[#1A1A1A] transition-colors duration-200 overflow-hidden`}>
      {/* Header row — always visible */}
      <button
        className="w-full text-left p-4 flex items-center gap-3"
        style={{ minHeight: '64px' }}
        onClick={onToggle}
        aria-expanded={isExpanded}
      >
        <div className={`w-3 h-3 rounded-full flex-shrink-0 ${sc.dot} transition-colors`} />
        <div className="flex-1 min-w-0">
          <div className="flex items-start gap-2 flex-wrap">
            <span className="font-bold text-white text-[15px] leading-snug">{stop.name}</span>
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider flex-shrink-0 ${tc}`}>
              {stop.type}
            </span>
          </div>
          <div className="text-zinc-500 text-[12px] mt-0.5 font-medium">{stop.address}</div>
        </div>
        <div className={`flex-shrink-0 text-zinc-600 text-[10px] font-bold tracking-widest transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}>
          ▼
        </div>
      </button>

      {/* Expanded body */}
      {isExpanded && (
        <div className="px-4 pb-4 pt-3 border-t border-zinc-800 space-y-4">
          {/* Status buttons */}
          <div>
            <div className="text-[10px] uppercase tracking-[0.15em] text-zinc-600 mb-2 font-bold">Status</div>
            <div className="grid grid-cols-2 gap-2">
              {STATUSES.map(status => {
                const isActive = stop.status === status
                const cfg = STATUS_CONFIG[status]
                return (
                  <button
                    key={status}
                    onClick={() => onStatusChange(status)}
                    style={{ minHeight: '48px' }}
                    className={`rounded-xl text-[13px] font-bold text-center transition-all duration-150 px-2 ${
                      isActive ? cfg.activePill : 'bg-zinc-800/80 text-zinc-500 active:bg-zinc-700'
                    }`}
                  >
                    {status}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Notes */}
          <div>
            <div className="text-[10px] uppercase tracking-[0.15em] text-zinc-600 mb-2 font-bold">Notes</div>
            <textarea
              className="w-full bg-[#0D0D0D] border border-zinc-800 rounded-xl p-3 text-[14px] text-white placeholder-zinc-700 focus:outline-none focus:border-[#FF4D00] transition-colors"
              style={{ minHeight: '80px' }}
              placeholder="What happened here…"
              value={stop.notes}
              onChange={e => onNotesChange(e.target.value)}
            />
          </div>
        </div>
      )}
    </div>
  )
}

const SECTIONS = [
  { label: 'Start Here', stopIds: [0, 1] },
  { label: 'Business Stops', stopIds: [2, 3, 4, 5, 6, 7, 8, 9] },
  { label: 'End of Day', stopIds: [10] },
]

export default function App() {
  const [stops, setStops] = useState(loadState)
  const [expandedId, setExpandedId] = useState(null)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(stops))
    } catch {}
  }, [stops])

  const updateStop = useCallback((id, changes) => {
    setStops(prev => prev.map(s => s.id === id ? { ...s, ...changes } : s))
  }, [])

  const total = stops.length
  const counts = {
    'Interviewed': stops.filter(s => s.status === 'Interviewed').length,
    'Said No': stops.filter(s => s.status === 'Said No').length,
    'Approached': stops.filter(s => s.status === 'Approached').length,
    'Not Started': stops.filter(s => s.status === 'Not Started').length,
  }
  const done = counts['Interviewed'] + counts['Said No']

  const handleExport = () => {
    const lines = [
      'PROBLEM TO PROFIT — LIDCOMBE RUN',
      'July 12, 2025',
      '',
      `Progress: ${done}/${total} stops done`,
      `Interviewed: ${counts['Interviewed']} | Said No: ${counts['Said No']} | Approached: ${counts['Approached']} | Not Started: ${counts['Not Started']}`,
      '',
      '─────────────────────────',
      '',
    ]

    SECTIONS.forEach(section => {
      lines.push(`[ ${section.label.toUpperCase()} ]`)
      section.stopIds.forEach(id => {
        const stop = stops.find(s => s.id === id)
        lines.push('')
        lines.push(`${stop.id}. ${stop.name}`)
        lines.push(`   ${stop.address}`)
        lines.push(`   Status: ${stop.status}`)
        if (stop.notes.trim()) lines.push(`   Notes: ${stop.notes.trim()}`)
      })
      lines.push('')
    })

    navigator.clipboard.writeText(lines.join('\n')).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    })
  }

  return (
    <div className="min-h-screen bg-[#0D0D0D]">
      {/* Sticky header */}
      <header
        className="sticky top-0 z-50 bg-[#0D0D0D]/95 backdrop-blur-md border-b border-zinc-900 px-4 py-3"
      >
        <div className="max-w-lg mx-auto">
          {/* Title row */}
          <div className="flex items-start justify-between mb-3">
            <div>
              <h1 className="text-[18px] font-black tracking-tight text-white leading-none">Lidcombe Run — July 12</h1>
              <p className="text-[11px] text-zinc-600 font-semibold tracking-wider mt-0.5">PROBLEM TO PROFIT</p>
            </div>
            <div className="text-right">
              <div className="text-[28px] font-black leading-none" style={{ color: '#FF4D00' }}>
                {done}<span className="text-zinc-700 text-[18px]">/{total}</span>
              </div>
              <div className="text-[10px] text-zinc-600 font-semibold tracking-wider">DONE</div>
            </div>
          </div>

          {/* Progress bar */}
          <div className="h-1 bg-zinc-900 rounded-full mb-3 overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{ width: `${(done / total) * 100}%`, backgroundColor: '#FF4D00' }}
            />
          </div>

          {/* Stat pills */}
          <div className="flex gap-1.5 flex-wrap">
            {[
              { label: `${counts['Interviewed']} Interviewed`, cls: 'bg-green-500/10 text-green-400' },
              { label: `${counts['Said No']} Said No`, cls: 'bg-red-500/10 text-red-400' },
              { label: `${counts['Approached']} Approached`, cls: 'bg-blue-500/10 text-blue-400' },
              { label: `${counts['Not Started']} Not Started`, cls: 'bg-zinc-800 text-zinc-500' },
            ].map(({ label, cls }) => (
              <span key={label} className={`text-[11px] px-2.5 py-1 rounded-full font-bold ${cls}`}>{label}</span>
            ))}
          </div>
        </div>
      </header>

      {/* Stops */}
      <main className="max-w-lg mx-auto px-4 pt-5 pb-36">
        {SECTIONS.map(section => (
          <section key={section.label} className="mb-7">
            {/* Section label */}
            <div className="flex items-center gap-3 mb-3">
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-600 whitespace-nowrap">
                {section.label}
              </span>
              <div className="flex-1 h-px bg-zinc-900" />
            </div>

            <div className="space-y-2.5">
              {section.stopIds.map(id => {
                const stop = stops.find(s => s.id === id)
                return (
                  <StopCard
                    key={id}
                    stop={stop}
                    isExpanded={expandedId === id}
                    onToggle={() => setExpandedId(prev => prev === id ? null : id)}
                    onStatusChange={status => updateStop(id, { status })}
                    onNotesChange={notes => updateStop(id, { notes })}
                  />
                )
              })}
            </div>
          </section>
        ))}
      </main>

      {/* Export button — fixed bottom */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-[#0D0D0D] via-[#0D0D0D]/90 to-transparent z-50">
        <div className="max-w-lg mx-auto">
          <button
            onClick={handleExport}
            style={{ minHeight: '56px', backgroundColor: copied ? '#22c55e' : '#FF4D00' }}
            className="w-full rounded-2xl text-white font-black text-[15px] tracking-tight transition-all duration-200 active:scale-95 shadow-lg"
          >
            {copied ? '✓ Copied to clipboard!' : '↑ Export Day Summary'}
          </button>
        </div>
      </div>
    </div>
  )
}
