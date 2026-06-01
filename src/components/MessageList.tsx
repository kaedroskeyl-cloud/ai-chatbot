import React, { useEffect, useRef } from 'react'
import { Message } from '../types'
import '../styles/MessageList.css'

interface Props {
  messages: Message[]
}

export default function MessageList({ messages }: Props) {
  const endRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  return (
    <div className="message-list">
      {messages.length === 0 && (
        <div className="empty-state">
          <p>👋 Start a conversation!</p>
          <p>Type a message, use voice input, or ask for an image.</p>
        </div>
      )}
      {messages.map((msg) => (
        <div key={msg.id} className={`message ${msg.role}`}>
          <div className="message-content">
            <p>{msg.content}</p>
            {msg.imageUrl && (
              <img src={msg.imageUrl} alt="Generated" className="message-image" />
            )}
          </div>
          <span className="message-time">
            {new Date(msg.timestamp).toLocaleTimeString([], {
              hour: '2-digit',
              minute: '2-digit',
            })}
          </span>
        </div>
      ))}
      <div ref={endRef} />
    </div>
  )
}