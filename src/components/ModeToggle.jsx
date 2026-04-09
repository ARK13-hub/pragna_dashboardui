import { useState } from 'react'
import { Zap, Brain } from 'lucide-react'

const ModeToggle = () => {
  const [mode, setMode] = useState('instant')

  return (
    <div className="inline-flex gap-1 p-1 bg-gray-100/80 rounded-xl">
      <button
        onClick={() => setMode('instant')}
        className={`
          flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200
          ${mode === 'instant' 
            ? 'bg-white shadow-sm text-accent-700' 
            : 'text-gray-500 hover:text-gray-700'
          }
        `}
      >
        <Zap size={14} />
        <span>Instant</span>
      </button>
      <button
        onClick={() => setMode('expert')}
        className={`
          flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200
          ${mode === 'expert' 
            ? 'bg-white shadow-sm text-accent-700' 
            : 'text-gray-500 hover:text-gray-700'
          }
        `}
      >
        <Brain size={14} />
        <span>Expert</span>
      </button>
    </div>
  )
}

export default ModeToggle
