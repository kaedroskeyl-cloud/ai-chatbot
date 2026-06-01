import React, { useState } from 'react'
import VoiceButton from './VoiceButton'
import '../styles/InputArea.css'

interface Props {
  onSendMessage: (text: string, voiceUsed?: boolean) => void
  loading: boolean
}

export default function InputArea({ onSendMessage, loading }: Props) {
  const [input, setInput] = useState('')

  const handleSend = () => {
    if (input.trim()) {
      onSendMessage(input)
      setInput('')
    }
  }

  const handleVoiceInput = (transcript: string) => {
    setInput((prev) => (prev ? `${prev} ${transcript}` : transcript))
    onSendMessage(transcript, true)
  }

  const handleKeyPress = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="input-area">
      <textarea
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyPress={handleKeyPress}
        placeholder="Type your message or use voice...\nTry: 'generate image of a cat'"
        disabled={loading}
        rows={3}
      />
      <div className="input-controls">
        <VoiceButton onTranscript={handleVoiceInput} disabled={loading} />
        <button onClick={handleSend} disabled={loading} className="send-btn">
          {loading ? '⏳ Sending...' : '📤 Send'}
        </button>
      </div>
    </div>
  )
}