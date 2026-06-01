import React, { useState } from 'react'
import { startVoiceRecognition } from '../services/speechRecognition'
import '../styles/VoiceButton.css'

interface Props {
  onTranscript: (text: string) => void
  disabled: boolean
}

export default function VoiceButton({ onTranscript, disabled }: Props) {
  const [isListening, setIsListening] = useState(false)

  const handleVoiceClick = async () => {
    try {
      setIsListening(true)
      const transcript = await startVoiceRecognition()
      if (transcript) {
        onTranscript(transcript)
      }
    } catch (error) {
      console.error('Voice error:', error)
      alert(`Voice recognition failed: ${error instanceof Error ? error.message : 'Unknown error'}`)
    } finally {
      setIsListening(false)
    }
  }

  return (
    <button
      onClick={handleVoiceClick}
      disabled={disabled || isListening}
      className={`voice-btn ${isListening ? 'listening' : ''}`}
      title="Click to speak"
    >
      {isListening ? '🎙️' : '🎤'}
    </button>
  )
}