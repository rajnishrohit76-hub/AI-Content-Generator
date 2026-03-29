import React, { useState, useRef, useEffect } from 'react'
import { 
  Plus, Lightbulb, Paperclip, Image,
  ChevronDown, Check, Sparkles, Zap, Brain, Bolt,
  SendHorizontal
} from 'lucide-react'

// MODEL SELECTOR
const models = [
  { id: 'gpt-4o', name: 'GPT-4o', description: 'OpenAI flagship', icon: <Sparkles className="size-4 text-green-400" />, badge: 'Pro' },
  { id: 'gemini-2.0', name: 'Gemini 2.0', description: 'Google AI', icon: <Brain className="size-4 text-cyan-400" />, badge: 'Default' },
  { id: 'sonnet-4.5', name: 'Sonnet 4.5', description: 'Fast & intelligent', icon: <Zap className="size-4 text-blue-400" /> },
  { id: 'opus-4.5', name: 'Opus 4.5', description: 'Most capable', icon: <Sparkles className="size-4 text-purple-400" /> },
  { id: 'haiku-4.5', name: 'Haiku 4.5', description: 'Lightning fast', icon: <Brain className="size-4 text-emerald-400" /> }
]

function ModelSelector({ selectedModel = 'gemini-2.0', onModelChange }) {
  const [isOpen, setIsOpen] = useState(false)
  const [selected, setSelected] = useState(models.find(m => m.id === selectedModel) || models[0])

  const handleSelect = (model) => {
    setSelected(model)
    setIsOpen(false)
    onModelChange?.(model)
  }

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs font-medium transition-all duration-200 text-gray-500 dark:text-[#8a8a8f] hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-white/5 active:scale-95"
      >
        {selected.icon}
        <span>{selected.name}</span>
        <ChevronDown className={`size-3.5 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
          <div className="absolute bottom-full left-0 mb-2 z-50 min-w-[220px] bg-white/95 dark:bg-[#1a1a1e]/95 backdrop-blur-xl border border-gray-200 dark:border-white/10 rounded-xl shadow-[0_10px_40px_rgba(0,0,0,0.1)] dark:shadow-2xl dark:shadow-black/50 overflow-hidden animate-in fade-in slide-in-from-bottom-2 duration-200">
            <div className="p-1.5">
              <div className="px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-gray-400 dark:text-[#5a5a5f]">
                Select Model
              </div>
              {models.map((model) => (
                <button
                  key={model.id}
                  type="button"
                  onClick={() => handleSelect(model)}
                  className={`w-full flex items-center gap-3 px-2.5 py-2 rounded-lg text-left transition-all duration-150 ${
                    selected.id === model.id ? 'bg-gray-100 dark:bg-white/10 text-gray-900 dark:text-white' : 'text-gray-600 dark:text-[#a0a0a5] hover:bg-gray-50 dark:hover:bg-white/5 hover:text-gray-900 dark:hover:text-white'
                  }`}
                >
                  <div className="flex-shrink-0">{model.icon}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">{model.name}</span>
                      {model.badge && (
                        <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-medium ${
                          model.badge === 'Pro' ? 'bg-purple-100 text-purple-600 dark:bg-purple-500/20 dark:text-purple-300' : 'bg-blue-100 text-blue-600 dark:bg-blue-500/20 dark:text-blue-300'
                        }`}>
                          {model.badge}
                        </span>
                      )}
                    </div>
                    <span className="text-[11px] text-gray-500 dark:text-[#6a6a6f]">{model.description}</span>
                  </div>
                  {selected.id === model.id && <Check className="size-4 text-blue-500 dark:text-blue-400 flex-shrink-0" />}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  )
}

// CHAT INPUT
function ChatInput({ onSend, placeholder = "What do you want to write?", loading = false }) {
  const [message, setMessage] = useState('')
  const [showAttachMenu, setShowAttachMenu] = useState(false)
  const textareaRef = useRef(null)

  useEffect(() => {
    const textarea = textareaRef.current
    if (textarea) {
      textarea.style.height = 'auto'
      textarea.style.height = `${Math.min(textarea.scrollHeight, 200)}px`
    }
  }, [message])

  const handleSubmit = () => {
    if (message.trim() && !loading) {
      onSend?.(message)
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit()
    }
  }

  return (
    <div className="relative w-full max-w-[680px] mx-auto">
      <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-b from-black/10 dark:from-white/[0.08] to-transparent pointer-events-none" />
      <div className="relative rounded-2xl bg-white dark:bg-[#1e1e22] ring-1 ring-black/5 dark:ring-white/[0.08] shadow-[0_15px_40px_rgba(0,0,0,0.08)] dark:shadow-[0_0_0_1px_rgba(255,255,255,0.05),0_2px_20px_rgba(0,0,0,0.4)]">
        <div className="relative">
          <textarea
            ref={textareaRef}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            disabled={loading}
            className="w-full resize-none bg-transparent text-[15px] text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-[#5a5a5f] px-5 pt-5 pb-3 focus:outline-none min-h-[80px] max-h-[200px]"
            style={{ height: '80px' }}
          />
        </div>

        <div className="flex items-center justify-between px-3 pb-3 pt-1">
          <div className="flex items-center gap-1">
            <div className="relative">
              <button
                type="button"
                onClick={() => setShowAttachMenu(!showAttachMenu)}
                className="flex items-center justify-center size-8 rounded-full bg-gray-100 dark:bg-white/[0.08] hover:bg-gray-200 dark:hover:bg-white/[0.12] text-gray-500 dark:text-[#8a8a8f] hover:text-gray-900 dark:hover:text-white transition-all duration-200 active:scale-95"
              >
                <Plus className={`size-4 transition-transform duration-200 ${showAttachMenu ? 'rotate-45' : ''}`} />
              </button>

              {showAttachMenu && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setShowAttachMenu(false)} />
                  <div className="absolute bottom-full left-0 mb-2 z-50 bg-white/95 dark:bg-[#1a1a1e]/95 backdrop-blur-xl border border-gray-200 dark:border-white/10 rounded-xl shadow-[0_10px_40px_rgba(0,0,0,0.1)] dark:shadow-2xl dark:shadow-black/50 overflow-hidden animate-in fade-in slide-in-from-bottom-2 duration-200">
                    <div className="p-1.5 min-w-[180px]">
                      {[
                        { icon: <Paperclip className="size-4" />, label: 'Upload document' },
                        { icon: <Image className="size-4" />, label: 'Add reference image' }
                      ].map((item, i) => (
                        <button type="button" key={i} className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-gray-600 dark:text-[#a0a0a5] hover:bg-gray-50 dark:hover:bg-white/5 hover:text-gray-900 dark:hover:text-white transition-all duration-150">
                          {item.icon}
                          <span className="text-sm">{item.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>
            <ModelSelector />
          </div>

          <div className="flex-1" />

          <div className="flex items-center gap-2">
            <button type="button" className="flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-medium text-gray-500 dark:text-[#6a6a6f] hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-white/5 transition-all duration-200">
              <Lightbulb className="size-4" />
              <span className="hidden sm:inline">Templates</span>
            </button>

            <button
              type="button"
              onClick={handleSubmit}
              disabled={!message.trim() || loading}
              className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium bg-[#1488fc] hover:bg-[#1a94ff] text-white transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed active:scale-95 shadow-[0_4px_15px_rgba(20,136,252,0.3)] dark:shadow-[0_0_20px_rgba(20,136,252,0.3)]"
            >
              <span className="hidden sm:inline">{loading ? 'Generating...' : 'Generate now'}</span>
              <SendHorizontal className="size-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

// Ray Background
function RayBackground() {
  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none select-none">
      <div className="absolute inset-0 bg-slate-50 dark:bg-[#0f0f0f] transition-colors duration-500" />
      
      {/* Light Mode Rays */}
      <div 
        className="absolute left-1/2 -translate-x-1/2 w-[4000px] h-[1800px] sm:w-[5000px] dark:opacity-0 transition-opacity duration-500"
        style={{
          background: `radial-gradient(circle at center 800px, rgba(59, 130, 246, 0.25) 0%, rgba(59, 130, 246, 0.15) 14%, rgba(59, 130, 246, 0.05) 18%, transparent 22%)`
        }}
      />
      
      {/* Dark Mode Rays */}
      <div 
        className="absolute left-1/2 -translate-x-1/2 w-[4000px] h-[1800px] sm:w-[6000px] opacity-0 dark:opacity-100 transition-opacity duration-500"
        style={{
          background: `radial-gradient(circle at center 800px, rgba(20, 136, 252, 0.8) 0%, rgba(20, 136, 252, 0.35) 14%, rgba(20, 136, 252, 0.18) 18%, rgba(20, 136, 252, 0.08) 22%, rgba(17, 17, 20, 0.2) 25%)`
        }}
      />
      <div 
        className="absolute top-[175px] left-1/2 w-[1600px] h-[1600px] sm:top-1/2 sm:w-[3043px] sm:h-[2865px] opacity-0 dark:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ transform: 'translate(-50%) rotate(180deg)' }}
      >
        <div className="absolute w-full h-full rounded-full -mt-[13px]" style={{ background: 'radial-gradient(43.89% 25.74% at 50.02% 97.24%, #111114 0%, #0f0f0f 100%)', border: '16px solid white', transform: 'rotate(180deg)', zIndex: 5 }} />
        <div className="absolute w-full h-full rounded-full bg-[#0f0f0f] -mt-[11px]" style={{ border: '23px solid #b7d7f6', transform: 'rotate(180deg)', zIndex: 4 }} />
        <div className="absolute w-full h-full rounded-full bg-[#0f0f0f] -mt-[8px]" style={{ border: '23px solid #8fc1f2', transform: 'rotate(180deg)', zIndex: 3 }} />
        <div className="absolute w-full h-full rounded-full bg-[#0f0f0f] -mt-[4px]" style={{ border: '23px solid #64acf6', transform: 'rotate(180deg)', zIndex: 2 }} />
        <div className="absolute w-full h-full rounded-full bg-[#0f0f0f]" style={{ border: '20px solid #1172e2', boxShadow: '0 -15px 24.8px rgba(17, 114, 226, 0.6)', transform: 'rotate(180deg)', zIndex: 1 }} />
      </div>

      {/* Light Mode Arc */}
      <div 
        className="absolute top-[175px] left-1/2 w-[1600px] h-[1600px] sm:top-1/2 sm:w-[3043px] sm:h-[2865px] dark:opacity-0 transition-opacity duration-500 pointer-events-none"
        style={{ transform: 'translate(-50%) rotate(180deg)' }}
      >
        <div className="absolute w-full h-full rounded-full -mt-[13px]" style={{ background: 'radial-gradient(43.89% 25.74% at 50.02% 97.24%, #e2e8f0 0%, #f8fafc 100%)', border: '16px solid #f1f5f9', transform: 'rotate(180deg)', zIndex: 5 }} />
        <div className="absolute w-full h-full rounded-full bg-[#f8fafc] -mt-[11px]" style={{ border: '23px solid #bfdbfe', transform: 'rotate(180deg)', zIndex: 4 }} />
        <div className="absolute w-full h-full rounded-full bg-[#f8fafc] -mt-[8px]" style={{ border: '23px solid #93c5fd', transform: 'rotate(180deg)', zIndex: 3 }} />
        <div className="absolute w-full h-full rounded-full bg-[#f8fafc] -mt-[4px]" style={{ border: '23px solid #60a5fa', transform: 'rotate(180deg)', zIndex: 2 }} />
        <div className="absolute w-full h-full rounded-full bg-[#f8fafc]" style={{ border: '20px solid #3b82f6', boxShadow: '0 -15px 24.8px rgba(59, 130, 246, 0.3)', transform: 'rotate(180deg)', zIndex: 1 }} />
      </div>
    </div>
  )
}

// ANNOUNCEMENT BADGE COMPONENT
function AnnouncementBadge({ text, href = "#" }) {
  const content = (
    <>
      <span className="absolute top-0 left-0 right-0 h-1/2 pointer-events-none opacity-70 mix-blend-overlay dark:opacity-70 opacity-30" style={{ background: 'radial-gradient(ellipse at center top, rgba(255, 255, 255, 0.15) 0%, transparent 70%)' }} />
      <span className="absolute -top-px left-1/2 -translate-x-1/2 h-[2px] w-[100px] opacity-60 dark:opacity-60 opacity-40" style={{ background: 'linear-gradient(90deg, transparent 0%, rgba(37, 119, 255, 0.8) 20%, rgba(126, 93, 225, 0.8) 50%, rgba(59, 130, 246, 0.8) 80%, transparent 100%)', filter: 'blur(0.5px)' }} />
      <Bolt className="size-4 relative z-10 text-gray-700 dark:text-white" />
      <span className="relative z-10 text-gray-900 dark:text-white font-semibold flex items-center">{text}</span>
    </>
  )

  const className = "relative inline-flex items-center gap-2 px-5 py-2 min-h-[40px] rounded-full text-sm overflow-hidden transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] cursor-pointer shadow-sm dark:shadow-none bg-white border border-gray-200 dark:bg-transparent dark:border-transparent"
  const style = {
    backdropFilter: 'blur(20px) saturate(140%)'
  }

  return href !== '#' ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className} style={style}>{content}</a>
  ) : (
    <button type="button" className={className} style={style}>{content}</button>
  )
}

export function BoltStyleChat({
  title = "What will you",
  subtitle = "Create stunning articles, emails & copy by chatting with AI.",
  announcementText = "Powered by AI Models",
  announcementHref = "#",
  placeholder = "e.g. Write a compelling product description for a premium AI tool...",
  onSend,
  loading = false,
  hasResult = false,
  children
}) {
  return (
    <div className="relative flex flex-col items-center justify-start w-full overflow-hidden bg-[#0f0f0f] rounded-3xl min-h-[600px] py-12">
      <RayBackground />
      <div className="relative z-10 mb-8 mt-4">
        {/* Announcement badge */}
        <AnnouncementBadge text={announcementText} href={announcementHref} />
      </div>
      
      {/* Content container */}
      <div className="relative z-10 flex flex-col items-center justify-center w-full px-4 shrink-0 transition-all duration-500">
        {/* Title section */}
        <div className={`text-center mb-6 transition-all duration-500 ${hasResult ? 'opacity-0 h-0 overflow-hidden mb-0' : 'opacity-100 h-auto'}`}>
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white tracking-tight mb-1">
            {title}{' '}
            <span className="bg-gradient-to-b from-[#1488fc] via-[#1488fc] to-[#8fc1f2] dark:from-[#4da5fc] dark:via-[#4da5fc] dark:to-white bg-clip-text text-transparent italic">
              generate
            </span>
            {' '}today?
          </h1>
          <p className="text-base font-semibold sm:text-lg text-gray-500 dark:text-[#8a8a8f]">{subtitle}</p>
        </div>

        {/* Chat input */}
        <div className={`w-full max-w-[700px] transition-all duration-500 ${hasResult ? 'scale-[0.98]' : ''}`}>
          <ChatInput placeholder={placeholder} onSend={onSend} loading={loading} />
        </div>
      </div>
      
      <div className={`relative z-20 w-full max-w-4xl mx-auto px-4 mt-8 flex-1 transition-all duration-500 ${hasResult ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8 pointer-events-none'}`}>
         {children}
      </div>
    </div>
  )
}
